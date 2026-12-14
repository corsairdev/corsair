// Generated from BreezyHR's OpenAPI spec (https://developer.breezy.hr/llms.txt,
// fetched 2026-12-08); breezyhr-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type BreezyHRJsonValue =
	| null
	| boolean
	| number
	| string
	| BreezyHRJsonValue[]
	| { [key: string]: BreezyHRJsonValue | undefined };

export const BREEZYHR_OPERATION_IDS = [
	'account.get',
	'account.getDetails',
	'candidates.addNote',
	'candidates.create',
	'candidates.createByResume',
	'candidates.createDocument',
	'candidates.createScorecard',
	'candidates.deleteAssessment',
	'candidates.get',
	'candidates.getAssessments',
	'candidates.getBackgroundChecks',
	'candidates.getConversation',
	'candidates.getCustomFields',
	'candidates.getDocuments',
	'candidates.getMany',
	'candidates.getMeta',
	'candidates.getQuestionnaires',
	'candidates.getResume',
	'candidates.getStream',
	'candidates.list',
	'candidates.move',
	'candidates.query',
	'candidates.requestScorecards',
	'candidates.search',
	'candidates.sendMessage',
	'candidates.sendQuestionnaire',
	'candidates.setStage',
	'candidates.setStageMany',
	'candidates.submitQuestionnaire',
	'candidates.update',
	'candidates.updateCustomAttribute',
	'candidates.updateCustomField',
	'candidates.updateEducation',
	'candidates.updateWorkHistory',
	'candidates.uploadResume',
	'candidates.upsertAssessment',
	'categories.list',
	'companies.get',
	'companies.getCustomAttributes',
	'companies.getCustomFields',
	'companies.list',
	'departments.list',
	'pipelines.get',
	'pipelines.list',
	'positions.create',
	'positions.get',
	'positions.getCustomFields',
	'positions.getStream',
	'positions.getSummary',
	'positions.getTeam',
	'positions.list',
	'positions.setState',
	'positions.update',
	'positions.updateCustomField',
	'questionnaires.get',
	'questionnaires.list',
	'reports.get',
	'tasks.list',
	'templates.get',
	'templates.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.pause',
	'webhooks.resume',
	'webhooks.update',
] as const;

export type BreezyHROperationId = (typeof BREEZYHR_OPERATION_IDS)[number];

/** Visibility setting for each application form field. Values are `required`, `optional`, or `hidden`. */
export type BreezyHRApplicationFormInput = {
	name?: 'required' | 'optional' | 'hidden';
	headline?: 'required' | 'optional' | 'hidden';
	summary?: 'required' | 'optional' | 'hidden';
	profile_photo?: 'required' | 'optional' | 'hidden';
	address?: 'required' | 'optional' | 'hidden';
	salary?: 'required' | 'optional' | 'hidden';
	email_address?: 'required' | 'optional' | 'hidden';
	phone_number?: 'required' | 'optional' | 'hidden';
	resume?: 'required' | 'optional' | 'hidden';
	work_history?: 'required' | 'optional' | 'hidden';
	education?: 'required' | 'optional' | 'hidden';
	cover_letter?: 'required' | 'optional' | 'hidden';
	preferred_location?: 'required' | 'optional' | 'hidden';
	questionnaire_in_experience?: boolean;
};

/** Named rows, each with a bar computed from value / max or a display badge. */
export type BreezyHRCandidateAssessmentAreasBlockInput = {
	type: 'areas';
	/** Plain-text heading for the block. */
	title: string;
	items: Array<{
		name: string;
		value?: number;
		max?: number;
		display?: string;
		description?: string;
	}>;
};

/** One result block. The type field is the discriminator across the eight variants. */
export type BreezyHRCandidateAssessmentBlockInput =
	| BreezyHRCandidateAssessmentScoreBlockInput
	| BreezyHRCandidateAssessmentTextBlockInput
	| BreezyHRCandidateAssessmentAreasBlockInput
	| BreezyHRCandidateAssessmentDetailsBlockInput
	| BreezyHRCandidateAssessmentLinksBlockInput
	| BreezyHRCandidateAssessmentTimerBlockInput
	| BreezyHRCandidateAssessmentRankingBlockInput
	| BreezyHRCandidateAssessmentFlagsBlockInput;

/** Plain label/value text rows and nothing else. No label produces a chart, ring, icon or badge. */
export type BreezyHRCandidateAssessmentDetailsBlockInput = {
	type: 'details';
	/** Plain-text heading for the block. */
	title: string;
	items: Array<{
		label: string;
		value: string;
	}>;
};

/** Pass/warn/fail integrity checks. severity states the meaning; Breezy maps meaning to icon and color. */
export type BreezyHRCandidateAssessmentFlagsBlockInput = {
	type: 'flags';
	/** Plain-text heading for the block. */
	title: string;
	items: Array<{
		severity: 'success' | 'warning' | 'failure' | 'info';
		description: string;
	}>;
};

/** Buttons opening a vendor-hosted report in a new tab. */
export type BreezyHRCandidateAssessmentLinksBlockInput = {
	type: 'links';
	/** Plain-text heading for the block. */
	title: string;
	items: Array<{
		/** Absolute https URL. Any other scheme, protocol-relative and scheme-less values are rejected. */
		url: string;
		label?: string;
	}>;
};

/** A distribution chart. height values are relative to one another; bars are sized in proportion to the largest height in the array. */
export type BreezyHRCandidateAssessmentRankingBlockInput = {
	type: 'ranking';
	/** Plain-text heading for the block. */
	title: string;
	items: Array<{
		height: number;
		highlighted?: boolean;
	}>;
	result?: string;
};

/** A headline score. Renders as a bar computed from value / max, or as a text badge when display is sent. */
export type BreezyHRCandidateAssessmentScoreBlockInput = {
	type: 'score';
	/** Plain-text heading for the block. */
	title: string;
	value?: number;
	max?: number;
	/** An outcome that is not the number, such as Pass or Top 10%. Omit when it would merely restate value. */
	display?: string;
	summary?: string;
};

/** Prose that is not attached to a score. */
export type BreezyHRCandidateAssessmentTextBlockInput = {
	type: 'text';
	/** Plain-text heading for the block. */
	title: string;
	body: string;
};

/** Time used against an allocation. Renders as a progress ring beside the used figure. used may exceed total; the ring fills to complete and no further. */
export type BreezyHRCandidateAssessmentTimerBlockInput = {
	type: 'timer';
	/** Plain-text heading for the block. */
	title: string;
	total: number;
	used?: number;
	period: 'seconds' | 'minutes' | 'hours' | 'days';
};

export type BreezyHRWebhookEventTypeInput =
	| 'candidateAdded'
	| 'candidateDeleted'
	| 'candidateStatusUpdated'
	| 'candidateResumeAdded'
	| 'candidateResumeUpdated'
	| 'companyPositionAdded'
	| 'companyPositionUpdated'
	| 'companyPositionDeleted'
	| 'companyPositionStateUpdated'
	| 'companyNotePosted'
	| 'companyNoteUpdated'
	| 'companyNoteDeleted';

/** The candidate's latest AI score (Applicant Insight). Absent when the candidate has never been scored. */
export type BreezyHRAiScore = {
	status?: string | null;
	/** Overall score from 0 to 10. Present when `status` is `completed`. */
	score?: number | null;
	/** The AI recommendation for the candidate. Present when `status` is `completed`. */
	recommendation?: string | null;
	/** When scoring completed. Present when `status` is `completed`. */
	completed_at?: string | null;
	/** Why scoring failed, when known. Present only when `status` is `failed`; for example `insufficient_credits` when the company has run out of AI credits. */
	reason_code?: string | null;
};

/** Visibility setting for each application form field. Values are `required`, `optional`, or `hidden`. */
export type BreezyHRApplicationForm = {
	name?: string | null;
	headline?: string | null;
	summary?: string | null;
	profile_photo?: string | null;
	address?: string | null;
	salary?: string | null;
	email_address?: string | null;
	phone_number?: string | null;
	resume?: string | null;
	work_history?: string | null;
	education?: string | null;
	cover_letter?: string | null;
	preferred_location?: string | null;
	questionnaire_in_experience?: boolean | null;
};

export type BreezyHRCandidate = {
	_id?: string | null;
	meta_id?: string | null;
	address?: string | null;
	assigned_to?: BreezyHRJsonValue | null;
	cover_letter?: string | null;
	creation_date?: string | null;
	education?: Array<BreezyHREducationEntry> | null;
	email_address?: string | null;
	followed_by?: BreezyHRJsonValue | null;
	headline?: string | null;
	initial?: string | null;
	name?: string | null;
	origin?: string | null;
	overall_score?: BreezyHROverallScore | null;
	phone_number?: string | null;
	profile_photo_url?: string | null;
	questionnaire?: BreezyHRJsonValue | null;
	recruited_by?: BreezyHRSimpleUser | null;
	referred_by?: BreezyHRSimpleUser | null;
	sourced_by?: BreezyHRSimpleUser | null;
	resume?: BreezyHRResume | null;
	social_profiles?: Array<BreezyHRSocialProfile> | null;
	source?: BreezyHRSource | null;
	stage?: BreezyHRStage | null;
	summary?: string | null;
	tags?: Array<string> | null;
	updated_date?: string | null;
	work_history?: Array<BreezyHRWorkHistoryEntry> | null;
	custom_attributes?: Array<BreezyHRCustomAttribute> | null;
	disposition_date?: string | null;
	disposition_reason?: BreezyHRJsonValue | null;
	disposition_reasons?: Array<BreezyHRJsonValue> | null;
	/** When the candidate entered their current pipeline stage */
	entered_stage?: string | null;
	/** When the candidate was moved into a Hired stage, oldest first, one entry per hire. Absent if the candidate has never been hired. */
	hired_dates?: Array<string> | null;
	bias_status?: string | null;
	ai_score?: BreezyHRAiScore | null;
};

/** A stored candidate assessment. Result content is returned as blocks, in stored order. */
export type BreezyHRCandidateAssessment = {
	_id?: string | null;
	/** The writer's own identifier for this assessment. Upsert key together with the authenticated provider identity. */
	external_id?: string | null;
	/** Assessment name shown on the card. */
	name?: string | null;
	/** Lifecycle status. */
	status?: string | null;
	/** Unverified display name for the writer. Verified branding comes from the authenticated partner key, never from the body. */
	provider_name?: string | null;
	/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
	sent_at?: string | null;
	/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
	started_at?: string | null;
	/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
	completed_at?: string | null;
	/** Ordered result content. Array order is render order. Every block type may appear any number of times. May be empty or absent. */
	blocks?: Array<BreezyHRCandidateAssessmentBlock> | null;
	/** True when branding was resolved from a verified partner API key. */
	provider_verified?: boolean | null;
	creation_date?: string | null;
	updated_date?: string | null;
};

/** Named rows, each with a bar computed from value / max or a display badge. */
export type BreezyHRCandidateAssessmentAreasBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	items?: Array<{
		name?: string | null;
		value?: number | null;
		max?: number | null;
		display?: string | null;
		description?: string | null;
	}> | null;
};

/** One result block. The type field is the discriminator across the eight variants. */
export type BreezyHRCandidateAssessmentBlock =
	| BreezyHRCandidateAssessmentScoreBlock
	| BreezyHRCandidateAssessmentTextBlock
	| BreezyHRCandidateAssessmentAreasBlock
	| BreezyHRCandidateAssessmentDetailsBlock
	| BreezyHRCandidateAssessmentLinksBlock
	| BreezyHRCandidateAssessmentTimerBlock
	| BreezyHRCandidateAssessmentRankingBlock
	| BreezyHRCandidateAssessmentFlagsBlock;

/** Plain label/value text rows and nothing else. No label produces a chart, ring, icon or badge. */
export type BreezyHRCandidateAssessmentDetailsBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	items?: Array<{
		label?: string | null;
		value?: string | null;
	}> | null;
};

/** Pass/warn/fail integrity checks. severity states the meaning; Breezy maps meaning to icon and color. */
export type BreezyHRCandidateAssessmentFlagsBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	items?: Array<{
		severity?: string | null;
		description?: string | null;
	}> | null;
};

/** Buttons opening a vendor-hosted report in a new tab. */
export type BreezyHRCandidateAssessmentLinksBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	items?: Array<{
		/** Absolute https URL. Any other scheme, protocol-relative and scheme-less values are rejected. */
		url?: string | null;
		label?: string | null;
	}> | null;
};

/** A distribution chart. height values are relative to one another; bars are sized in proportion to the largest height in the array. */
export type BreezyHRCandidateAssessmentRankingBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	items?: Array<{
		height?: number | null;
		highlighted?: boolean | null;
	}> | null;
	result?: string | null;
};

/** A headline score. Renders as a bar computed from value / max, or as a text badge when display is sent. */
export type BreezyHRCandidateAssessmentScoreBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	value?: number | null;
	max?: number | null;
	/** An outcome that is not the number, such as Pass or Top 10%. Omit when it would merely restate value. */
	display?: string | null;
	summary?: string | null;
};

/** Prose that is not attached to a score. */
export type BreezyHRCandidateAssessmentTextBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	body?: string | null;
};

/** Time used against an allocation. Renders as a progress ring beside the used figure. used may exceed total; the ring fills to complete and no further. */
export type BreezyHRCandidateAssessmentTimerBlock = {
	type?: string | null;
	/** Plain-text heading for the block. */
	title?: string | null;
	total?: number | null;
	used?: number | null;
	period?: string | null;
};

export type BreezyHRCandidateCustomField = {
	_id?: string | null;
	name?: string | null;
	type?: string | null;
	data_type?: string | null;
	value?: BreezyHRJsonValue | null;
	secure?: boolean | null;
	/** Field configuration. `values` lists the allowed choices for `dropdown` and `radio` fields; empty for other data types. */
	options?: {
		values?: Array<string> | null;
	} | null;
	company_custom_field_id?: string | null;
};

/** Candidate record returned by free-text candidate search. This is its own shape - it is deliberately not the ListCandidate projection, and fields are added to it only as a versioned change. */
export type BreezyHRCandidateSearchRecord = {
	/** Candidate record id. A candidate is a person on a position. */
	_id?: string | null;
	/** Stable person identifier, shared by every record for the same person across positions. */
	meta_id?: string | null;
	name?: string | null;
	email_address?: string | null;
	phone_number?: string | null;
	headline?: string | null;
	origin?: string | null;
	tags?: Array<string> | null;
	creation_date?: string | null;
	updated_date?: string | null;
	stage?: {
		id?: string | null;
		name?: string | null;
	} | null;
	source?: {
		id?: string | null;
		name?: string | null;
	} | null;
	position?: {
		_id?: string | null;
		name?: string | null;
	} | null;
};

/** Paginated free-text candidate search results. Page until `next_page` is `null`. */
export type BreezyHRCandidateSearchResults = {
	/** Matching candidate records. Records are position-scoped, so this counts records rather than distinct people. */
	total?: number | null;
	/** `true` when more records matched than the search index will count exactly; `total` then reports the ceiling rather than the real figure. */
	total_capped?: boolean | null;
	/** Zero-based index of the page returned. */
	page?: number | null;
	/** Records per page for this response. */
	page_size?: number | null;
	/** Index of the next page, or `null` when there are no more pages (including at the end of the result window). */
	next_page?: number | null;
	data?: Array<BreezyHRCandidateSearchRecord> | null;
};

export type BreezyHRCompany = {
	_id?: string | null;
	name?: string | null;
	friendly_id?: string | null;
	creation_date?: string | null;
	updated_date?: string | null;
	member_count?: number | null;
	initial?: string | null;
	/** True when the company can message candidates */
	verified?: boolean | null;
	/** Present only during a free trial, or after one ends without a paid plan */
	trial?: {
		status?: string | null;
		ends?: string | null;
	} | null;
};

export type BreezyHRCustomAttribute = {
	id?: string | null;
	name?: string | null;
	secure?: boolean | null;
	value?: string | null;
};

export type BreezyHRDocument = {
	_id?: string | null;
	file_name?: string | null;
	file_url?: string | null;
	file_size?: number | null;
	creation_date?: string | null;
	acting_user?: BreezyHRSimpleUser | null;
};

/** Note: the `start_date` / `end_date` nested shape reflects how the data is stored and returned in the candidate object. The `start_year` / `end_year` flat field names used in PUT /education requests differ from the nested response shape. */
export type BreezyHREducationEntry = {
	school_name?: string | null;
	field_of_study?: string | null;
	start_date?: {
		year?: number | null;
		month?: number | null;
	} | null;
	end_date?: {
		year?: number | null;
		month?: number | null;
	} | null;
};

export type BreezyHRError = {
	error?: {
		type?: string | null;
		message?: string | null;
	} | null;
};

export type BreezyHRGetCandidateBackgroundChecksResponse =
	Array<BreezyHRJsonValue>;

export type BreezyHRGetCandidateConversationItem = {
	_id?: string | null;
	type?: string | null;
	object?: {
		body?: string | null;
		subject?: string | null;
		attachments?: Array<BreezyHRJsonValue> | null;
		acting_user?: {
			_id?: string | null;
			email_address?: string | null;
			name?: string | null;
			username?: string | null;
			initial?: string | null;
		} | null;
	} | null;
	timestamp?: string | null;
	last_message_seen?: string | null;
	first_of_day?: boolean | null;
	mail?: {
		state?: string | null;
	} | null;
	first_activity?: boolean | null;
};

export type BreezyHRGetCandidateQuestionnairesItem = {
	_id?: string | null;
	name?: string | null;
	sections?: Array<{
		_id?: BreezyHRJsonValue | null;
		questions?: Array<{
			text?: string | null;
			options?: Array<BreezyHRJsonValue> | null;
			type?: {
				id?: BreezyHRJsonValue | null;
				name?: BreezyHRJsonValue | null;
			} | null;
			required?: boolean | null;
			_id?: string | null;
			move_to_stage_id?: string | null;
			has_actions?: boolean | null;
		}> | null;
		name?: string | null;
	}> | null;
	questions?: Array<{
		text?: string | null;
		options?: Array<{
			text?: string | null;
			enabledActions?: Array<BreezyHRJsonValue> | null;
		}> | null;
		type?: {
			id?: string | null;
			name?: string | null;
		} | null;
		required?: boolean | null;
		_id?: string | null;
		responses?: Array<boolean> | null;
		move_to_stage_id?: string | null;
		response?: string | null;
		body?: string | null;
		has_actions?: boolean | null;
		questionnaire_id?: string | null;
	}> | null;
	message_template?: {
		type?: string | null;
		body?: string | null;
	} | null;
	options?: {
		move_to?: Record<string, BreezyHRJsonValue> | null;
	} | null;
	acting_user?: {
		_id?: string | null;
		email_address?: string | null;
		name?: string | null;
		username?: string | null;
		initial?: string | null;
	} | null;
	questionnaire_id?: string | null;
	creation_date?: string | null;
	updated_date?: string | null;
	status?: string | null;
};

/** Keyed by identifier. */
export type BreezyHRGetUserDetailsResponse = Record<
	string,
	{
		company?: {
			_id?: string | null;
			name?: string | null;
			friendly_id?: string | null;
			creation_date?: string | null;
			updated_date?: string | null;
			member_count?: number | null;
			initial?: string | null;
		} | null;
		messaging?: {
			questionnaire_template?: {
				type?: string | null;
				body?: string | null;
			} | null;
			subject_template?: {
				type?: string | null;
				body?: string | null;
				_id?: string | null;
				company_id?: string | null;
			} | null;
		} | null;
		interview_guides?: Array<BreezyHRJsonValue> | null;
		tasks?: Array<BreezyHRJsonValue> | null;
		offers?: Array<{
			_id?: string | null;
			title?: string | null;
			approval_chain_id?: string | null;
			folder_id?: string | null;
			company_id?: string | null;
			creation_date?: string | null;
			updated_date?: string | null;
		}> | null;
		folders?: {
			position_description_templates?: Array<{
				_id?: string | null;
				name?: string | null;
				type?: string | null;
				company_id?: string | null;
				creation_date?: string | null;
				updated_date?: string | null;
			}> | null;
			templates?: Array<{
				_id?: string | null;
				name?: string | null;
				type?: string | null;
				company_id?: string | null;
				creation_date?: string | null;
				updated_date?: string | null;
			}> | null;
			scheduling_links?: Array<{
				_id?: string | null;
				name?: string | null;
				type?: string | null;
				company_id?: string | null;
				creation_date?: string | null;
				updated_date?: string | null;
			}> | null;
		} | null;
		approval_chains?: Array<{
			_id?: string | null;
			name?: string | null;
			approvers?: Array<string> | null;
			type?: string | null;
			category?: string | null;
			company_default?: boolean | null;
			company_id?: string | null;
			creation_date?: string | null;
			updated_date?: string | null;
		}> | null;
		scorecards?: Array<{
			_id?: string | null;
			name?: string | null;
			sections?: Array<{
				new?: boolean | null;
				id?: number | null;
				criteria?: Array<BreezyHRJsonValue> | null;
				name?: string | null;
			}> | null;
		}> | null;
		/** Keyed by id. */
		pipelines?: Record<
			string,
			{
				_id?: string | null;
				name?: string | null;
				pipeline?: Array<{
					id?: string | null;
					name?: string | null;
					icon?: string | null;
					action_count?: number | null;
					query_id?: string | null;
					actions?: {
						message_template_id?: BreezyHRJsonValue | null;
						should_avoid_nights_and_weekends?: BreezyHRJsonValue | null;
						template_force_no_reply?: BreezyHRJsonValue | null;
						message_delay?: BreezyHRJsonValue | null;
						questionnaire_delay?: BreezyHRJsonValue | null;
						templates?: BreezyHRJsonValue | null;
					} | null;
					type?: {
						id?: BreezyHRJsonValue | null;
						name?: BreezyHRJsonValue | null;
						icon?: BreezyHRJsonValue | null;
					} | null;
					visible_to?: Array<BreezyHRJsonValue> | null;
				}> | null;
				creation_date?: string | null;
				updated_date?: string | null;
				type?: string | null;
			}
		> | null;
		templates?: Array<{
			_id?: string | null;
			name?: string | null;
			body?: string | null;
		}> | null;
		reasons?: Array<BreezyHRJsonValue> | null;
		questionnaires?: Array<{
			_id?: string | null;
			name?: string | null;
			sections?: Array<{
				_id?: number | null;
				questions?: Array<BreezyHRJsonValue> | null;
				title?: string | null;
				description?: string | null;
			}> | null;
			message_template?: {
				type?: string | null;
				body?: string | null;
			} | null;
			options?: {
				move_to?: Record<string, BreezyHRJsonValue> | null;
			} | null;
		}> | null;
		/** Only the caller's company roles. Other per-user settings are not returned. */
		user_settings?: {
			grants?: {
				model?: {
					roles?: Array<string> | null;
				} | null;
			} | null;
		} | null;
		members?: Array<{
			_id?: string | null;
			email_address?: string | null;
			name?: string | null;
			username?: string | null;
			initial?: string | null;
			creation_date?: string | null;
			verified_email?: boolean | null;
			updated_date?: string | null;
			signature?: {
				enabled?: boolean | null;
				body?: string | null;
			} | null;
		}> | null;
		/** Keyed by id. */
		positions?: Record<
			string,
			{
				_id?: string | null;
				type?: {
					id?: string | null;
					name?: string | null;
				} | null;
				state?: string | null;
				name?: string | null;
				friendly_id?: string | null;
				experience?: {
					id?: string | null;
					name?: string | null;
				} | null;
				location?: {
					country?: {
						name?: string | null;
						id?: string | null;
					} | null;
					city?: string | null;
					name?: string | null;
					primary?: boolean | null;
					is_remote?: boolean | null;
					id?: string | null;
					streetAddress?: {
						location?: string | null;
						components?: Array<BreezyHRJsonValue> | null;
						isOther?: boolean | null;
						custom?: string | null;
					} | null;
					isOtherSelected?: boolean | null;
					state?: {
						id?: string | null;
						name?: string | null;
					} | null;
					remote_details?: {
						value?: string | null;
						label?: string | null;
					} | null;
				} | null;
				education?: string | null;
				department?: string | null;
				requisition_id?: string | null;
				description?: string | null;
				category?: {
					id?: string | null;
					name?: string | null;
					label?: string | null;
				} | null;
				application_form?: {
					name?: string | null;
					headline?: string | null;
					summary?: string | null;
					profile_photo?: string | null;
					address?: string | null;
					salary?: string | null;
					email_address?: string | null;
					phone_number?: string | null;
					resume?: string | null;
					work_history?: string | null;
					education?: string | null;
					cover_letter?: string | null;
					questionnaire_in_experience?: boolean | null;
					preferred_location?: string | null;
					salary_currency?: Array<{
						name?: BreezyHRJsonValue | null;
						symbol?: BreezyHRJsonValue | null;
						symbolNative?: BreezyHRJsonValue | null;
						decimalDigits?: BreezyHRJsonValue | null;
						rounding?: BreezyHRJsonValue | null;
						code?: BreezyHRJsonValue | null;
						namePlural?: BreezyHRJsonValue | null;
					}> | null;
					all_currency?: boolean | null;
					gdpr?: string | null;
				} | null;
				creator_id?: string | null;
				creation_date?: string | null;
				updated_date?: string | null;
				questionnaire_id?: string | null;
				scorecard_id?: string | null;
				all_users?: Array<string> | null;
				all_admins?: Array<string> | null;
				pipeline_id?: string | null;
				candidate_type?: string | null;
				tags?: Array<string> | null;
				bias_enabled?: boolean | null;
				salary?: {
					from?: number | null;
					to?: number | null;
					period?: string | null;
					currency?: string | null;
				} | null;
				org_type?: string | null;
				custom_attributes?: Array<BreezyHRJsonValue> | null;
			}
		> | null;
	}
>;

/** Abbreviated candidate shape returned in list responses. */
export type BreezyHRListCandidate = {
	_id?: string | null;
	meta_id?: string | null;
	assigned_to?: BreezyHRJsonValue | null;
	creation_date?: string | null;
	email_address?: string | null;
	headline?: string | null;
	initial?: string | null;
	name?: string | null;
	origin?: string | null;
	phone_number?: string | null;
	profile_photo_url?: string | null;
	resume?: BreezyHRResume | null;
	source?: BreezyHRSource | null;
	stage?: BreezyHRStage | null;
	tags?: Array<string> | null;
	disposition_date?: string | null;
	disposition_reason?: BreezyHRJsonValue | null;
	disposition_reasons?: BreezyHRJsonValue | null;
	/** When the candidate entered their current pipeline stage */
	entered_stage?: string | null;
	/** When the candidate was moved into a Hired stage, oldest first, one entry per hire. Absent if the candidate has never been hired. */
	hired_dates?: Array<string> | null;
	overall_score?: BreezyHROverallScore | null;
	updated_date?: string | null;
	bias_status?: string | null;
	ai_score?: BreezyHRAiScore | null;
};

/** Keyed by id. */
export type BreezyHRListPipelinesResponse = Record<
	string,
	{
		_id?: string | null;
		name?: string | null;
		pipeline?: Array<{
			id?: BreezyHRJsonValue | null;
			type?: {
				id?: string | null;
				name?: string | null;
				icon?: string | null;
			} | null;
			name?: string | null;
			icon?: string | null;
			action_count?: number | null;
			actions?: {
				templates?: Array<{
					message_template_id?: BreezyHRJsonValue | null;
					message_delay?: BreezyHRJsonValue | null;
					should_avoid_nights_and_weekends?: BreezyHRJsonValue | null;
					template_force_no_reply?: BreezyHRJsonValue | null;
					template?: BreezyHRJsonValue | null;
					_id?: BreezyHRJsonValue | null;
					template_force_sender_name?: BreezyHRJsonValue | null;
				}> | null;
				message_template_id?: string | null;
				message_delay?: number | null;
				questionnaire_delay?: number | null;
				template_sender_name?: string | null;
				template_force_no_reply?: boolean | null;
				should_avoid_nights_and_weekends?: boolean | null;
				questionnaire_id?: string | null;
				backgroundcheck_result?: {
					move_to_pass?: {
						id?: BreezyHRJsonValue | null;
						name?: BreezyHRJsonValue | null;
						icon?: BreezyHRJsonValue | null;
						action_count?: BreezyHRJsonValue | null;
						query_id?: BreezyHRJsonValue | null;
					} | null;
					move_to_fail?: {
						id?: BreezyHRJsonValue | null;
						name?: BreezyHRJsonValue | null;
						icon?: BreezyHRJsonValue | null;
						action_count?: BreezyHRJsonValue | null;
						query_id?: BreezyHRJsonValue | null;
					} | null;
				} | null;
			} | null;
			query_id?: string | null;
			visible_to?: Array<string> | null;
			temp_actions?: Array<string> | null;
			template_force_sender_name?: boolean | null;
		}> | null;
		updated_date?: string | null;
		type?: string | null;
		creation_date?: string | null;
	}
>;

export type BreezyHRLocation = {
	country?: {
		name?: string | null;
		id?: string | null;
	} | null;
	state?: {
		id?: string | null;
		name?: string | null;
	} | null;
	city?: string | null;
	is_remote?: boolean | null;
	remote_details?: {
		value?: string | null;
		label?: string | null;
	} | null;
	name?: string | null;
};

export type BreezyHROverallScore = {
	very_good?: Array<string> | null;
	good?: Array<string> | null;
	neutral?: Array<string> | null;
	poor?: Array<string> | null;
	very_poor?: Array<string> | null;
	scored_count?: number | null;
	average_score?: number | null;
	score?: number | null;
};

export type BreezyHRPipeline = {
	_id?: string | null;
	name?: string | null;
	pipeline?: Array<{
		id?: string | null;
		type?: {
			id?: string | null;
			name?: string | null;
			icon?: string | null;
		} | null;
		name?: string | null;
		icon?: string | null;
	}> | null;
	creation_date?: string | null;
	updated_date?: string | null;
	type?: string | null;
};

export type BreezyHRPosition = {
	_id?: string | null;
	type?: {
		id?: string | null;
		name?: string | null;
	} | null;
	state?: string | null;
	name?: string | null;
	friendly_id?: string | null;
	experience?: {
		id?: string | null;
		name?: string | null;
	} | null;
	location?: BreezyHRLocation | null;
	education?: string | null;
	department?: string | null;
	requisition_id?: string | null;
	description?: string | null;
	category?: {
		id?: string | null;
		name?: string | null;
		label?: string | null;
	} | null;
	application_form?: BreezyHRApplicationForm | null;
	creator_id?: string | null;
	creation_date?: string | null;
	updated_date?: string | null;
	questionnaire_id?: string | null;
	scorecard_id?: string | null;
	all_users?: Array<string> | null;
	all_admins?: Array<string> | null;
	pipeline_id?: string | null;
	candidate_type?: string | null;
	custom_attributes?: Array<BreezyHRCustomAttribute> | null;
	tags?: Array<string> | null;
	org_type?: string | null;
	pending_approval?: {
		status?: string | null;
		type?: string | null;
		note?: string | null;
		attachments?: Array<BreezyHRJsonValue> | null;
		approvers?: Array<BreezyHRSimpleUser> | null;
		approved_count?: number | null;
		total_approver_count?: number | null;
	} | null;
	bias_enabled?: boolean | null;
	/** Whether AI candidate scoring (Applicant Insight) is on for this position. Candidates are scored only when this and the company's AI candidate scoring setting are both on. Absent on positions created before AI scoring existed, which means off. */
	ai_scoring_enabled?: boolean | null;
	salary?: BreezyHRSalary | null;
};

export type BreezyHRPositionCustomField = {
	_id?: string | null;
	name?: string | null;
	type?: string | null;
	data_type?: string | null;
	value?: BreezyHRJsonValue | null;
	requirement?: string | null;
	/** Field configuration. `values` lists the allowed choices for `dropdown` and `radio` fields; empty for other data types. */
	options?: {
		values?: Array<string> | null;
	} | null;
	company_custom_field_id?: string | null;
};

/** A note on a position, as shown on the position's Notes tab. */
export type BreezyHRPositionNote = {
	_id?: string | null;
	body?: string | null;
	/** True for the token user's own private notes; false for public (team) notes. */
	private?: boolean | null;
	attachments?: Array<{
		file_name?: string | null;
		url?: string | null;
		file_size?: number | null;
		content_type?: string | null;
		formatted_size?: string | null;
	}> | null;
	acting_user?: BreezyHRSimpleUser | null;
	creation_date?: string | null;
	updated_date?: string | null;
};

/** An event recorded against a position. Distinct from `StreamActivity`, which covers candidate-level events and carries a different set of `type` values. */
export type BreezyHRPositionStreamActivity = {
	_id?: string | null;
	type?: string | null;
	stream_id?: string | null;
	object?: {
		acting_user?: BreezyHRSimpleUser | null;
		company_id?: string | null;
		position_id?: string | null;
		/** Snapshot of the position at the time of the event. */
		position?: Record<string, BreezyHRJsonValue> | null;
		/** Present on `companyPositionStateUpdated`. */
		state_was?: string | null;
		/** Present on `companyPositionStateUpdated`. */
		state_is?: string | null;
	} | null;
	timestamp?: string | null;
};

export type BreezyHRPositionSummaryCount = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
};

export type BreezyHRPositionUserRef = BreezyHRUser & {
	roles?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};

export type BreezyHRQuestionnaire = {
	_id?: string | null;
	name?: string | null;
	sections?: BreezyHRJsonValue | null;
	questions?: BreezyHRJsonValue | null;
	message_template?: BreezyHRJsonValue | null;
	options?: BreezyHRJsonValue | null;
};

export type BreezyHRResume = {
	file_name?: string | null;
	file_size?: number | null;
	url?: string | null;
	content_type?: string | null;
} | null;

export type BreezyHRSalary = {
	from?: number | null;
	to?: number | null;
	period?: string | null;
	currency?: string | null;
} | null;

export type BreezyHRSendCandidateMessageResponse = {
	_id?: string | null;
	type?: string | null;
	object?: {
		body?: string | null;
		subject?: string | null;
		attachments?: Array<BreezyHRJsonValue> | null;
		candidate?: {
			_id?: string | null;
			meta_id?: string | null;
			creation_date?: string | null;
			education?: Array<{
				school_name?: string | null;
				field_of_study?: string | null;
				degree?: string | null;
				start_date?: {
					year?: number | null;
				} | null;
				end_date?: {
					year?: number | null;
				} | null;
			}> | null;
			email_address?: string | null;
			followed_by?: Array<BreezyHRJsonValue> | null;
			headline?: string | null;
			initial?: string | null;
			name?: string | null;
			phone_number?: string | null;
			sourced_by?: {
				_id?: string | null;
				name?: string | null;
				username?: string | null;
				email_address?: string | null;
				type?: BreezyHRJsonValue | null;
				profile_photo_url?: string | null;
				initial?: string | null;
				hex_color?: string | null;
				tz_offset?: number | null;
				google_mail?: BreezyHRJsonValue | null;
				outlook_mail?: boolean | null;
				outlook_mail_graph?: boolean | null;
			} | null;
			summary?: string | null;
			updated_date?: string | null;
			work_history?: Array<{
				title?: string | null;
				company_name?: string | null;
				summary?: string | null;
				is_current?: boolean | null;
				duration?: {
					months?: number | null;
					calculated?: boolean | null;
				} | null;
				start_date?: {
					month?: number | null;
					year?: number | null;
				} | null;
				end_date?: {
					month?: number | null;
					year?: number | null;
				} | null;
				location?: {
					city?: string | null;
					state?: string | null;
					country_code?: string | null;
				} | null;
			}> | null;
			referred_by?: {
				_id?: string | null;
				name?: string | null;
				username?: BreezyHRJsonValue | null;
				email_address?: string | null;
				type?: string | null;
				profile_photo_url?: BreezyHRJsonValue | null;
				initial?: BreezyHRJsonValue | null;
				hex_color?: string | null;
				tz_offset?: BreezyHRJsonValue | null;
				google_mail?: BreezyHRJsonValue | null;
				outlook_mail?: BreezyHRJsonValue | null;
				outlook_mail_graph?: BreezyHRJsonValue | null;
			} | null;
			source?: {
				id?: string | null;
				name?: string | null;
				type?: string | null;
			} | null;
		} | null;
		candidate_id?: string | null;
		company?: {
			_id?: string | null;
			name?: string | null;
			friendly_id?: string | null;
		} | null;
		company_id?: string | null;
		position?: {
			_id?: string | null;
			name?: string | null;
			friendly_id?: string | null;
			location?: {
				country?: {
					name?: string | null;
					id?: string | null;
				} | null;
				state?: {
					id?: string | null;
					name?: string | null;
				} | null;
				city?: string | null;
				primary?: boolean | null;
				is_remote?: boolean | null;
				streetAddress?: {
					location?: string | null;
					isOther?: boolean | null;
					custom?: string | null;
					components?: Array<{
						long_name?: BreezyHRJsonValue | null;
						short_name?: BreezyHRJsonValue | null;
						types?: BreezyHRJsonValue | null;
					}> | null;
				} | null;
				isOtherSelected?: boolean | null;
				name?: string | null;
				id?: string | null;
			} | null;
			department?: string | null;
			requisition_id?: string | null;
			category?: {
				id?: string | null;
				name?: string | null;
				label?: string | null;
			} | null;
			all_users?: Array<string> | null;
			all_admins?: Array<string> | null;
		} | null;
		position_id?: string | null;
		acting_user?: {
			_id?: string | null;
			email_address?: string | null;
			name?: string | null;
			username?: string | null;
			initial?: string | null;
		} | null;
		deliver_to_candidate?: boolean | null;
		delivery_method?: string | null;
		bcc?: Array<BreezyHRJsonValue> | null;
		cc?: Array<BreezyHRJsonValue> | null;
		state?: string | null;
		message_delay?: {
			send_date?: string | null;
			job_id?: string | null;
		} | null;
	} | null;
	timestamp?: string | null;
};

export type BreezyHRSimpleUser = {
	_id?: string | null;
	email_address?: string | null;
	name?: string | null;
	username?: string | null;
	initial?: string | null;
};

export type BreezyHRSocialProfile = {
	type?: string | null;
	typeId?: string | null;
	typeName?: string | null;
	url?: string | null;
};

export type BreezyHRSource = {
	id?: string | null;
	name?: string | null;
} | null;

export type BreezyHRStage = {
	/** Built-in stages have string ids such as `applied`; custom stages have numeric ids. */
	id?: (string | number) | null;
	name?: string | null;
	type?: BreezyHRStageType | null;
};

export type BreezyHRStageType = {
	id?: string | null;
	name?: string | null;
	icon?: string | null;
};

export type BreezyHRStreamActivity = {
	_id?: string | null;
	type?: BreezyHRStreamActivityType | null;
	/** The company id the activity was recorded against. */
	stream_id?: string | null;
	object?: BreezyHRStreamActivityObject | null;
	timestamp?: string | null;
	/** Set on the first entry of each calendar day, for rendering date separators. Not meaningful to integrations. */
	first_of_day?: boolean | null;
};

/** Fields common to most stream event payloads. `candidate`, `company`, and `position` are snapshots taken at the time of the event, so they reflect the state then rather than now. */
export type BreezyHRStreamActivityBase = {
	acting_user?: BreezyHRSimpleUser | null;
	candidate_id?: string | null;
	company_id?: string | null;
	position_id?: string | null;
	/** Snapshot of the candidate at the time of the event. */
	candidate?: Record<string, BreezyHRJsonValue> | null;
	/** Snapshot of the company at the time of the event. */
	company?: Record<string, BreezyHRJsonValue> | null;
	/** Snapshot of the position at the time of the event. */
	position?: Record<string, BreezyHRJsonValue> | null;
};

/** The payload of a stream event. Its shape is determined by the sibling `type` field — select a type below to see the fields it carries. Most payloads share a common base (`acting_user`, `candidate_id`, `company_id`, `position_id`, plus `candidate`/`company`/`position` snapshots) and add a few… */
export type BreezyHRStreamActivityObject =
	| BreezyHRStreamCandidateAdded
	| BreezyHRStreamCandidateStatusUpdated
	| BreezyHRStreamCandidateMoved
	| BreezyHRStreamCandidateMerged
	| BreezyHRStreamCandidateArchived
	| BreezyHRStreamCandidateAssigned
	| BreezyHRStreamCandidateSalaryUpdated
	| BreezyHRStreamNotePosted
	| BreezyHRStreamInterview
	| BreezyHRStreamPanelInterview
	| BreezyHRStreamMeetingTimesProposed
	| BreezyHRStreamDocument
	| BreezyHRStreamResume
	| BreezyHRStreamEDocumentCompleted
	| BreezyHRStreamAssessment
	| BreezyHRStreamQuestionnaireSent
	| BreezyHRStreamQuestionnaireResponse
	| BreezyHRStreamReferrer
	| BreezyHRStreamSourcing
	| BreezyHRStreamLinkedInSync
	| BreezyHRStreamOnboardingCreateEmployee
	| BreezyHRStreamBlockedCandidate;

/** The kind of event a `StreamActivity` entry represents. `object` carries a different payload for each value — see `StreamActivityObject`. Which types a caller actually receives depends on the permissions of the user the token authenticates as. A user with `View candidate activity` (Administrator… */
export type BreezyHRStreamActivityType = string;

/** An assessment was sent to the candidate, or a completed result came back. */
export type BreezyHRStreamAssessment = BreezyHRStreamActivityBase & {
	type?: string | null;
	service_id?: string | null;
	service_name?: string | null;
	sent_by?: BreezyHRSimpleUser | null;
	creation_date?: string | null;
	updated_date?: string | null;
	/** Present on `candidateAssessmentCompleted`. */
	completed_date?: string | null;
	assessment?: {
		name?: string | null;
		status?: string | null;
		score?: BreezyHRJsonValue | null;
		source?: string | null;
		service_id?: string | null;
		service_name?: string | null;
		provider_logo?: string | null;
		provider_verified?: boolean | null;
	} | null;
};

/** A candidate email address was blocked or unblocked for the company. This payload does not follow the common base — it is keyed on email address and has no position context. */
export type BreezyHRStreamBlockedCandidate = {
	acting_user?: BreezyHRSimpleUser | null;
	company_id?: string | null;
	candidate_email?: string | null;
	/** Present on `companyUnblockedCandidate`. */
	candidate_data?: Record<string, BreezyHRJsonValue> | null;
	blocked_candidate?: {
		email?: string | null;
		reason?: string | null;
		addedBy?: string | null;
		dateAdded?: string | null;
	} | null;
};

/** Candidate was created on the position. Carries no fields beyond the common base. */
export type BreezyHRStreamCandidateAdded = BreezyHRStreamActivityBase;

/** Candidate was archived or restored from the archive. */
export type BreezyHRStreamCandidateArchived = BreezyHRStreamActivityBase & {
	/** `true` when archived, `false` when restored. */
	archived?: boolean | null;
	archived_by?: BreezyHRSimpleUser | null;
};

/** Candidate was assigned to a team member. */
export type BreezyHRStreamCandidateAssigned = BreezyHRStreamActivityBase & {
	member?: BreezyHRSimpleUser | null;
};

/** Two or more candidate profiles were merged into one. */
export type BreezyHRStreamCandidateMerged = BreezyHRStreamActivityBase & {
	position_id_was?: string | null;
	position_was?: Record<string, BreezyHRJsonValue> | null;
	merged_date?: string | null;
	merge?: {
		actingUser?: BreezyHRSimpleUser | null;
		auto_merge?: boolean | null;
		deleted_profiles?: Array<BreezyHRJsonValue> | null;
		updated_date?: string | null;
	} | null;
	errors?: Array<BreezyHRJsonValue> | null;
};

/** Candidate was moved to a different position. */
export type BreezyHRStreamCandidateMoved = BreezyHRStreamActivityBase & {
	position_id_was?: string | null;
	/** Snapshot of the position the candidate was moved from. */
	position_was?: Record<string, BreezyHRJsonValue> | null;
};

/** Candidate's salary expectation was changed. Only visible to callers with `View candidate contact details`. */
export type BreezyHRStreamCandidateSalaryUpdated =
	BreezyHRStreamActivityBase & {
		candidate_meta_id?: string | null;
		salary?: BreezyHRSalary | null;
		salary_was?: BreezyHRSalary | null;
	};

/** Candidate moved between pipeline stages, or their status changed. */
export type BreezyHRStreamCandidateStatusUpdated =
	BreezyHRStreamActivityBase & {
		stage?: BreezyHRStage | null;
		stage_was?: BreezyHRStage | null;
		status?: string | null;
		status_was?: string | null;
		/** When the candidate entered the new stage. */
		entered_stage?: string | null;
		/** When the candidate entered the stage they just left. */
		entered_previous_stage?: string | null;
	};

/** A document was attached to or removed from the candidate. Note that this payload is flat — the document fields sit directly on `object` rather than under a nested key. */
export type BreezyHRStreamDocument = BreezyHRStreamActivityBase & {
	_id?: string | null;
	file_name?: string | null;
	file_url?: string | null;
	file_size?: number | null;
	creation_date?: string | null;
};

/** An e-signature document was completed by all signers. */
export type BreezyHRStreamEDocumentCompleted = BreezyHRStreamActivityBase & {
	template_id?: string | null;
	type?: string | null;
	email_type?: string | null;
	email_template?: Record<string, BreezyHRJsonValue> | null;
	signature_template?: Record<string, BreezyHRJsonValue> | null;
	signatures?: Array<{
		_id?: string | null;
		signer_name?: string | null;
		signer_email_address?: string | null;
		signer_type?: string | null;
		signer_order?: number | null;
		status?: string | null;
		signed?: boolean | null;
		signed_ip?: string | null;
		confirmed?: boolean | null;
		last_sent?: string | null;
		last_viewed?: string | null;
		last_viewed_ip?: string | null;
		last_reminded?: string | null;
		template?: string | null;
		updated_date?: string | null;
	}> | null;
};

/** An interview was scheduled or cancelled. */
export type BreezyHRStreamInterview = BreezyHRStreamActivityBase & {
	interview?: {
		_id?: string | null;
		start_time?: string | null;
		end_time?: string | null;
		duration?: number | null;
		tz_offset?: number | null;
		location?: string | null;
		description?: string | null;
		video_session_id?: string | null;
		created_by?: string | null;
		additional_participants?: Array<BreezyHRJsonValue> | null;
	} | null;
};

/** Result of a LinkedIn candidate sync. This payload does not follow the common base — there is no `acting_user` and no `position_id`. */
export type BreezyHRStreamLinkedInSync = {
	candidate_id?: string | null;
	company?: Record<string, BreezyHRJsonValue> | null;
	status?: string | null;
	errors?: Array<BreezyHRJsonValue> | null;
};

/** Interview times were proposed to the candidate for selection. */
export type BreezyHRStreamMeetingTimesProposed = BreezyHRStreamActivityBase & {
	proposal?: {
		title?: string | null;
		description?: string | null;
		location?: string | null;
		tz_offset?: number | null;
		organizer?: BreezyHRSimpleUser | null;
		attendees?: Array<BreezyHRJsonValue> | null;
		video_session_id?: string | null;
	} | null;
};

/** An internal note was posted on the candidate. */
export type BreezyHRStreamNotePosted = BreezyHRStreamActivityBase & {
	/** The note text, as HTML from the rich-text editor. */
	body?: string | null;
	attachments?: Array<BreezyHRJsonValue> | null;
	/** Ids of users @-mentioned in the note. */
	mentioned_ids?: Array<string> | null;
};

/** The candidate was pushed to Breezy Onboarding as a new employee. This payload does not follow the common base — it carries only the candidate snapshot. */
export type BreezyHRStreamOnboardingCreateEmployee = {
	candidate?: Record<string, BreezyHRJsonValue> | null;
};

/** A panel interview was scheduled. */
export type BreezyHRStreamPanelInterview = BreezyHRStreamActivityBase & {
	panel_interview?: {
		_id?: string | null;
		candidate_interview_id?: string | null;
		interview_ids?: Array<string> | null;
		num_interviews?: number | null;
		start_time?: string | null;
		end_time?: string | null;
		participants?: Array<BreezyHRJsonValue> | null;
		creation_date?: string | null;
		updated_date?: string | null;
	} | null;
};

/** The candidate submitted a questionnaire response. */
export type BreezyHRStreamQuestionnaireResponse = BreezyHRStreamActivityBase & {
	questionnaire?: {
		_id?: string | null;
		name?: string | null;
		status?: string | null;
		sent_by?: BreezyHRSimpleUser | null;
		questions?: Array<BreezyHRJsonValue> | null;
		creation_date?: string | null;
		updated_date?: string | null;
	} | null;
};

/** A questionnaire was sent to the candidate. This payload is flat — the questionnaire fields sit directly on `object`. */
export type BreezyHRStreamQuestionnaireSent = BreezyHRStreamActivityBase & {
	_id?: string | null;
	name?: string | null;
	status?: string | null;
	sent_by?: BreezyHRSimpleUser | null;
	message_template?: Record<string, BreezyHRJsonValue> | null;
	creation_date?: string | null;
	updated_date?: string | null;
	questions?: Array<{
		text?: string | null;
		type?: string | null;
		required?: boolean | null;
	}> | null;
};

/** The candidate's referrer was added, changed, or removed. `referrer` is absent on `candidateReferrerRemoved`; `referrer_was` is absent on `candidateReferrerAdded`. */
export type BreezyHRStreamReferrer = BreezyHRStreamActivityBase & {
	referrer?: {
		_id?: string | null;
		name?: string | null;
		email_address?: string | null;
	} | null;
	referrer_was?: {
		_id?: string | null;
		name?: string | null;
		email_address?: string | null;
	} | null;
};

/** A resume was added to the candidate (`candidateResumeAdded`) or an existing one replaced with a different file (`candidateResumeUpdated`). Fires only for candidates that already existed at the time of the change — a resume arriving with the candidate is covered by `candidateAdded`. */
export type BreezyHRStreamResume = BreezyHRStreamActivityBase & {
	file_name?: string | null;
	updated_date?: string | null;
};

/** A candidate-sourcing event. `source` appears on `candidateSourcingInvited` and `candidateSourcingImported`; `overall_score` and `recommendation` on `candidateSourcingMatched`. */
export type BreezyHRStreamSourcing = BreezyHRStreamActivityBase & {
	sourcing_result_id?: string | null;
	target_position_id?: string | null;
	target_position_name?: string | null;
	message?: string | null;
	source?: string | null;
	source_candidate_id?: string | null;
	source_position_id?: string | null;
	imported_candidate_id?: string | null;
	overall_score?: BreezyHROverallScore | null;
	recommendation?: string | null;
};

/** A task, such as a scorecard request (`taskCandidateScorecard`, one per requested user and candidate, completed when that user submits the scorecard) or a to-do (`taskGeneral`). */
export type BreezyHRTask = {
	_id?: string | null;
	/** `taskCandidateScorecard` for a scorecard request, `taskGeneral` for a to-do; other types are possible */
	type?: string | null;
	title?: string | null;
	description?: string | null;
	/** User ids the task is assigned to */
	users?: Array<string> | null;
	attachments?: Array<Record<string, BreezyHRJsonValue>> | null;
	due_date?: string | null;
	completed?: boolean | null;
	completed_date?: string | null;
	completed_by?: BreezyHRSimpleUser | null;
	acting_user?: BreezyHRSimpleUser | null;
	position_id?: string | null;
	candidate_id?: string | null;
	candidate?: {
		_id?: string | null;
		name?: string | null;
	} | null;
	scorecard_id?: string | null;
	scorecard?: {
		_id?: string | null;
		name?: string | null;
	} | null;
	creation_date?: string | null;
	updated_date?: string | null;
};

export type BreezyHRTemplate = {
	_id?: string | null;
	name?: string | null;
	body?: string | null;
};

export type BreezyHRUser = {
	_id?: string | null;
	email_address?: string | null;
	name?: string | null;
	username?: string | null;
	initial?: string | null;
	creation_date?: string | null;
	verified_email?: boolean | null;
	signature?: {
		enabled?: boolean | null;
		body?: string | null;
	} | null;
	updated_date?: string | null;
};

export type BreezyHRWebhookEndpoint = {
	/** Webhook endpoint ID. Note — uses `id` not `_id`. */
	id?: string | null;
	url?: string | null;
	description?: string | null;
	events?: Array<BreezyHRWebhookEventType> | null;
	status?: string | null;
	enabled?: boolean | null;
	stats?: {
		successful_deliveries?: number | null;
		failed_deliveries?: number | null;
		last_delivery_at?: string | null;
		last_success_at?: string | null;
		last_failure_at?: string | null;
		last_failure_status_code?: BreezyHRJsonValue | null;
		last_failure_error_type?: BreezyHRJsonValue | null;
		last_failure_message?: BreezyHRJsonValue | null;
		consecutive_failures?: number | null;
	} | null;
	auto_disabled_at?: string | null;
	auto_disabled_reason?: BreezyHRJsonValue | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** First few characters of the signing secret. The full secret is only returned on creation. */
	secret_prefix?: string | null;
};

/** Webhook endpoint response on creation. Includes the full `secret` — store it securely. Subsequent reads return only `secret_prefix`. */
export type BreezyHRWebhookEndpointCreated = BreezyHRWebhookEndpoint & {
	/** Full HMAC signing secret. Only returned on creation. */
	secret?: string | null;
};

export type BreezyHRWebhookEventType = string;

/** Note: the `start_date` / `end_date` nested shape reflects how the data is stored and returned in the candidate object. The `start_year` / `start_month` flat field names used in PUT /work-history requests differ from the nested response shape. */
export type BreezyHRWorkHistoryEntry = {
	company_name?: string | null;
	title?: string | null;
	summary?: string | null;
	start_date?: {
		year?: number | null;
		month?: number | null;
	} | null;
	end_date?: {
		year?: number | null;
		month?: number | null;
	} | null;
};

export type BreezyHROperationInputs = {
	'account.get': Record<string, never>;
	'account.getDetails': Record<string, never>;
	'candidates.addNote': {
		companyId: string;
		positionId: string;
		candidateId: string;
		body: string;
	};
	'candidates.create': {
		companyId: string;
		positionId: string;
		/** When `origin` is `sourced`, whether to execute stage actions on add. Always `true` when `origin` is `applied`. */
		stage_actions_enabled?: boolean;
		name: string;
		/** Required when `origin` is `applied` */
		email_address?: string;
		phone_number?: string;
		address?: string;
		summary?: string;
		cover_letter?: string;
		tags?: Array<string>;
		origin?: 'sourced' | 'applied';
		/** Custom source label (e.g. `LinkedIn`) */
		source?: string;
		work_history?: Array<{
			company_name?: string;
			title?: string;
			summary?: string;
			start_month?: number;
			start_year?: number;
			end_month?: number;
			end_year?: number;
		}>;
		education?: Array<{
			school_name?: string;
			field_of_study?: string;
			start_year?: number;
			end_year?: number;
		}>;
		/** Valid keys: facebook, linkedin, twitter, dribbble, instagram, github, behance, angellist, flickr, youtube, skype, globe */
		social_profiles?: Record<string, string>;
		custom_attributes?: Array<{
			name: string;
			value: string;
			secure?: boolean;
		}>;
	};
	'candidates.createByResume': {
		companyId: string;
		positionId: string;
		stage_id?: string;
		stage_actions_enabled?: boolean;
		resume: FileInput;
	};
	'candidates.createDocument': {
		companyId: string;
		positionId: string;
		candidateId: string;
		document: FileInput;
	};
	'candidates.createScorecard': {
		companyId: string;
		positionId: string;
		candidateId: string;
		score: 'very_good' | 'good' | 'neutral' | 'poor' | 'very_poor';
		note?: string;
	};
	'candidates.deleteAssessment': {
		companyId: string;
		positionId: string;
		candidateId: string;
		assessmentId: string;
	};
	'candidates.get': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getAssessments': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getBackgroundChecks': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getConversation': {
		companyId: string;
		positionId: string;
		candidateId: string;
		/** Number of messages to skip. */
		skip?: number;
		/** Send 1 to include pending delayed messages. */
		include_delayed?: 0 | 1;
	};
	'candidates.getCustomFields': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getDocuments': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getMany': {
		companyId: string;
		positionId: string;
		/** Candidate ids on this position. Send this or `stage_id`, not both. */
		candidate_ids?: Array<string>;
		/** Pipeline stage id. Built-in stages are strings such as `applied` or `hired`, custom stages are numeric ids sent as strings. Send this or `candidate_ids`, not both. */
		stage_id?: string;
		/** With `stage_id`, the page to return, counting from 0. */
		page?: number;
		/** With `stage_id`, candidates per page. */
		page_size?: number;
		/** Extras to return with each candidate. Omit for the candidate records only. */
		include?: Array<
			| 'questionnaires'
			| 'documents'
			| 'scorecards'
			| 'conversation'
			| 'custom_fields'
			| 'stream'
		>;
	};
	'candidates.getMeta': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getQuestionnaires': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getResume': {
		companyId: string;
		positionId: string;
		candidateId: string;
	};
	'candidates.getStream': {
		companyId: string;
		positionId: string;
		candidateId: string;
		/** Number of records to skip, for pagination. Values above 10000 are clamped. */
		skip?: number;
	};
	'candidates.list': {
		companyId: string;
		positionId: string;
		/** Number of candidates per page, capped at 50. Omit `page_size` to receive the full unpaged list. */
		page_size?: number;
		/** Page number, only used when `page_size` is set. Paging is effectively 1-based - `page=1` returns the first page and `page=2` the second. `page=0` (and an omitted `page`) also returns the first page, so a client that counts from 0 receives the first page twice. This offset is long-standing… */
		page?: number;
		sort?: string;
		/** Optional. Only return candidates currently in this pipeline stage. Use the stage `id` values from `GET /company/{companyId}/pipeline/{pipelineId}` - built-in stages are strings such as `applied`, custom stages are numeric ids. Works with and without `page_size`. An unknown stage id returns an… */
		stage_id?: string;
	};
	'candidates.move': {
		companyId: string;
		positionId: string;
		candidateId: string;
		target_position_id: string;
		target_stage_id: string;
		stage_actions_enabled?: boolean;
	};
	'candidates.query': {
		companyId: string;
		/** The free-text search term. */
		query?: string;
		/** Deprecated alias for `query`, accepted so existing integrations keep working. Supplying both returns `400`, and responses to requests using it carry a `Deprecation` header. */
		filter_text?: string;
		/** `prefix` appends a trailing wildcard to the term, matching in-app search. `exact` searches the term exactly as supplied. */
		match?: 'prefix' | 'exact';
		/** `relevance` ranks best match first, as in-app search does. Relevance order can shift between requests, so use `updated` when paging through a whole result set. */
		sort?: 'relevance' | 'updated' | 'created';
		/** Records per page. Out of range returns `400` rather than being silently clamped. */
		page_size?: number;
		/** Zero-based page index. `page * page_size + page_size` must not exceed 1000; beyond that returns `400`. */
		page?: number;
		/** When `true` (default) the search spans archived candidates so it covers the company's full history. Set to `false` to exclude them. */
		archived?: boolean;
	};
	'candidates.requestScorecards': {
		companyId: string;
		positionId: string;
		candidateId: string;
		/** Position team members to ask, 1 to 100 user ids. Omit to ask the whole team. */
		user_ids?: Array<string>;
		/** One of the position's scorecards. Omit for the position's scorecard, or the candidate's stage scorecard. */
		scorecard_id?: string;
	};
	'candidates.search': {
		companyId: string;
		email_address: string;
		/** Deprecated free-text search on this verb, kept working for existing integrations only. When supplied without `email_address` the request is served by the POST form of this path and returns that paginated envelope instead of the array documented below, and the response carries a `Deprecation`… */
		filter_text?: string;
	};
	'candidates.sendMessage': {
		companyId: string;
		positionId: string;
		candidateId: string;
		/** Message body (HTML or plain text) */
		body: string;
	};
	'candidates.sendQuestionnaire': {
		companyId: string;
		positionId: string;
		candidateId: string;
		questionnaire_id: string;
		email_candidate?: boolean;
	};
	'candidates.setStage': {
		companyId: string;
		positionId: string;
		candidateId: string;
		stage_id: string;
	};
	'candidates.setStageMany': {
		companyId: string;
		positionId: string;
		/** 1 to 50 candidate ids on this position. */
		candidate_ids: Array<string>;
		/** The stage to move them to. Use the stage `id` values from `GET /company/{companyId}/pipeline/{pipelineId}`. */
		stage_id: string;
		/** Report what the move would do without changing anything. */
		dry_run?: boolean;
	};
	'candidates.submitQuestionnaire': {
		companyId: string;
		positionId: string;
		candidateId: string;
		questionnaireId: string;
		responses: Array<Record<string, BreezyHRJsonValue>>;
	};
	'candidates.update': {
		companyId: string;
		positionId: string;
		candidateId: string;
		name?: string;
		email_address?: string;
		phone_number?: string;
		address?: string;
		summary?: string;
		cover_letter?: string;
		headline?: string;
		tags?: Array<string>;
	};
	'candidates.updateCustomAttribute': {
		companyId: string;
		positionId: string;
		candidateId: string;
		name: string;
		value: string;
		secure?: boolean;
	};
	'candidates.updateCustomField': {
		companyId: string;
		positionId: string;
		candidateId: string;
		customFieldId: string;
		value: BreezyHRJsonValue;
	};
	'candidates.updateEducation': {
		companyId: string;
		positionId: string;
		candidateId: string;
		school_name: string;
		field_of_study?: string;
		degree?: string;
		start_year?: number;
		end_year?: number;
	};
	'candidates.updateWorkHistory': {
		companyId: string;
		positionId: string;
		candidateId: string;
		company_name: string;
		title?: string;
		summary?: string;
		start_year?: number;
		start_month?: number;
		end_year?: number;
		end_month?: number;
	};
	'candidates.uploadResume': {
		companyId: string;
		positionId: string;
		candidateId: string;
		resume: FileInput;
	};
	'candidates.upsertAssessment': {
		companyId: string;
		positionId: string;
		candidateId: string;
		/** The writer's own identifier for this assessment. Upsert key together with the authenticated provider identity. */
		external_id: string;
		/** Assessment name shown on the card. */
		name: string;
		/** Lifecycle status. */
		status: 'sent' | 'in_progress' | 'completed' | 'expired' | 'cancelled';
		/** Unverified display name for the writer. Verified branding comes from the authenticated partner key, never from the body. */
		provider_name?: string | null;
		/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
		sent_at?: string | null;
		/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
		started_at?: string | null;
		/** ISO 8601 date-time. Timestamps are stored as sent and are not validated against one another. */
		completed_at?: string | null;
		/** Ordered result content. Array order is render order. Every block type may appear any number of times. May be empty or absent. */
		blocks?: Array<BreezyHRCandidateAssessmentBlockInput>;
	};
	'categories.list': {
		companyId: string;
	};
	'companies.get': {
		companyId: string;
	};
	'companies.getCustomAttributes': {
		companyId: string;
		type: 'candidate' | 'position';
	};
	'companies.getCustomFields': {
		companyId: string;
		type: 'candidate' | 'position';
	};
	'companies.list': Record<string, never>;
	'departments.list': {
		companyId: string;
	};
	'pipelines.get': {
		companyId: string;
		/** Pipeline ID, or the special values `default` or `default_pool` */
		pipelineId: string;
	};
	'pipelines.list': {
		companyId: string;
	};
	'positions.create': {
		companyId: string;
		name: string;
		description: string;
		type: 'fullTime' | 'partTime' | 'contract' | 'temporary' | 'other';
		location: {
			/** ISO 3166-1 alpha-2 country code (e.g. `US`) */
			country: string;
			state?: string;
			city?: string;
			is_remote?: boolean;
		};
		requisition_id?: string;
		department?: string;
		/** `software | design | product | sysadmin | devops | finance | custserv | sales | marketing | pr | hr | management | operations | other` — or a custom category ID */
		category?: string;
		experience?:
			| 'na'
			| 'internship'
			| 'entry-level'
			| 'associate'
			| 'mid-level'
			| 'senior-level'
			| 'executive';
		education?:
			| 'unspecified'
			| 'high-school'
			| 'certification'
			| 'vocational'
			| 'associate-degree'
			| 'bachelors-degree'
			| 'masters-degree'
			| 'doctorate'
			| 'professional'
			| 'some-college'
			| 'vocational-diploma'
			| 'vocational-degree'
			| 'some-high-school';
		salary?: {
			from?: number;
			to?: number;
			period?: string;
			currency?: string;
		};
		pipeline_id?: string;
		scorecard_id?: string;
		questionnaire_id?: string;
		tags?: Array<string>;
		application_form?: BreezyHRApplicationFormInput;
	};
	'positions.get': {
		companyId: string;
		positionId: string;
	};
	'positions.getCustomFields': {
		companyId: string;
		positionId: string;
	};
	'positions.getStream': {
		companyId: string;
		positionId: string;
		/** Number of records to skip, for pagination. Values above 10000 are clamped. Ignored when `before` is set. */
		skip?: number;
		/** The `_id` of the last event you already have. Returns the 30 events older than it. Faster than `skip` on long histories, and reaches past 10,000 records. Returns 400 if the event is not in this position's stream. */
		before?: string;
	};
	'positions.getSummary': {
		companyId: string;
		positionId: string;
	};
	'positions.getTeam': {
		companyId: string;
		positionId: string;
	};
	'positions.list': {
		companyId: string;
		state?: 'published' | 'draft' | 'archived' | 'closed' | 'pending';
		/** Number of positions per page, capped at 50. Omit `page_size` to receive the full unpaged list. */
		page_size?: number;
		/** 1-based page number. Only used when `page_size` is set. */
		page?: number;
		sort?: string;
		/** `candidate_access` adds `candidate_access` to each position: whether the authenticated user can read its candidates. Omit it for the list without that check. */
		include?: 'candidate_access';
	};
	'positions.setState': {
		companyId: string;
		positionId: string;
		state: 'published' | 'draft' | 'archived' | 'closed';
	};
	'positions.update': {
		companyId: string;
		positionId: string;
		name?: string;
		description?: string;
		type?: 'fullTime' | 'partTime' | 'contract' | 'temporary' | 'other';
		department?: string;
		category?: string;
		experience?: string;
		education?: string;
		salary?: Record<string, BreezyHRJsonValue>;
		pipeline_id?: string;
		questionnaire_id?: string;
		scorecard_id?: string;
		tags?: Array<string>;
		/** Turn AI candidate scoring on or off for this position. Turning it on requires the company's AI candidate scoring setting. */
		ai_scoring_enabled?: boolean;
	};
	'positions.updateCustomField': {
		companyId: string;
		positionId: string;
		customFieldId: string;
		value: BreezyHRJsonValue;
	};
	'questionnaires.get': {
		companyId: string;
		questionnaireId: string;
	};
	'questionnaires.list': {
		companyId: string;
	};
	'reports.get': {
		companyId: string;
		/** The report, as named on the Reports page. */
		reportType:
			| 'overview-v3'
			| 'pipeline-performance-v3'
			| 'time-to-fill-v3'
			| 'hired'
			| 'questionnaires-v3';
		/** One position's report; leave it out for the whole company. */
		position_id?: string;
		/** The period the report covers (default last30Days). time-to-fill-v3 always covers all time. */
		date_range?:
			| 'today'
			| 'last7Days'
			| 'twoWeeks'
			| 'last30Days'
			| 'thisMonth'
			| 'lastMonth'
			| 'last90Days'
			| 'last180Days'
			| 'customRange';
		/** First day of a customRange, YYYY-MM-DD. */
		start_date?: string;
		/** Last day of a customRange, YYYY-MM-DD. */
		end_date?: string;
		/** The pipeline pipeline-performance-v3 reports on (default the default pipeline). */
		pipeline_id?: string;
	};
	'tasks.list': {
		companyId: string;
		/** The team's tasks on one position. Required unless `type` is sent or `assigned_to` is `me`. */
		position_id?: string;
		/** Only tasks about this candidate. Needs `position_id`. */
		candidate_id?: string;
		/** Only this type of task, for example `taskCandidateScorecard` (scorecard requests) or `taskGeneral`. Without `position_id`, lists this type of open task across the company. */
		type?: string;
		/** `me` for the authenticated user's own tasks, or a user id for the team tasks assigned to that user. */
		assigned_to?: string;
		/** `true` to include completed tasks. Needs `position_id`. */
		include_completed?: 'true' | 'false';
	};
	'templates.get': {
		companyId: string;
		templateId: string;
	};
	'templates.list': {
		companyId: string;
	};
	'webhooks.create': {
		companyId: string;
		/** Webhook delivery target. Must be an HTTPS URL. HTTP and private/internal IP ranges (RFC 1918, link-local, loopback, cloud metadata endpoints) are rejected at registration time. Hostname is resolved and validated to prevent DNS rebinding attacks. */
		url: string;
		description?: string;
		events: Array<BreezyHRWebhookEventTypeInput>;
	};
	'webhooks.delete': {
		companyId: string;
		endpointId: string;
	};
	'webhooks.get': {
		companyId: string;
		endpointId: string;
	};
	'webhooks.list': {
		companyId: string;
	};
	'webhooks.pause': {
		companyId: string;
		endpointId: string;
	};
	'webhooks.resume': {
		companyId: string;
		endpointId: string;
	};
	'webhooks.update': {
		companyId: string;
		endpointId: string;
		/** Webhook delivery target. Must be an HTTPS URL. HTTP and private/internal IP ranges are rejected. Same validation rules as creation apply. */
		url?: string;
		description?: string;
		events?: Array<BreezyHRWebhookEventTypeInput>;
		enabled?: boolean;
	};
};

export type BreezyHROperationOutputs = {
	'account.get': BreezyHRUser;
	'account.getDetails': BreezyHRGetUserDetailsResponse;
	'candidates.addNote': BreezyHRStreamActivity;
	'candidates.create': BreezyHRCandidate | BreezyHRError;
	'candidates.createByResume': BreezyHRCandidate;
	'candidates.createDocument': BreezyHRDocument;
	'candidates.createScorecard': {
		/** BreezyHR accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.deleteAssessment': BreezyHRCandidateAssessment;
	'candidates.get': BreezyHRCandidate;
	'candidates.getAssessments': Array<BreezyHRCandidateAssessment>;
	'candidates.getBackgroundChecks': BreezyHRGetCandidateBackgroundChecksResponse;
	'candidates.getConversation': Array<BreezyHRGetCandidateConversationItem>;
	'candidates.getCustomFields': Array<BreezyHRCandidateCustomField>;
	'candidates.getDocuments': Array<BreezyHRDocument>;
	'candidates.getMany': {
		candidates?: Array<
			BreezyHRCandidate & {
				questionnaires?: Array<BreezyHRGetCandidateQuestionnairesItem> | null;
				documents?: Array<BreezyHRDocument> | null;
				scorecards?: Array<{
					_id?: string | null;
					scorecard?: {
						_id?: string | null;
						name?: string | null;
						/** One of `very_good`, `good`, `neutral`, `poor` or `very_poor` */
						score?: string | null;
						sections?: Array<Record<string, BreezyHRJsonValue>> | null;
						updated_date?: string | null;
						note?: string | null;
					} | null;
					acting_user?: BreezyHRSimpleUser | null;
				}> | null;
				conversation?: Array<BreezyHRGetCandidateConversationItem> | null;
				custom_fields?: Array<BreezyHRCandidateCustomField> | null;
				stream?: Array<BreezyHRStreamActivity> | null;
			}
		> | null;
		/** Candidates the caller isn't allowed to see */
		denied?: Array<{
			_id?: string | null;
			reason?: string | null;
		}> | null;
		/** With `candidate_ids` only, the ids not found on this position */
		not_found?: Array<string> | null;
	};
	'candidates.getMeta': {
		tasks?: Record<string, BreezyHRJsonValue> | null;
		documents?: Array<BreezyHRDocument> | null;
		scorecards?: Array<Record<string, BreezyHRJsonValue>> | null;
		questionnaires?: Array<Record<string, BreezyHRJsonValue>> | null;
		stream?: Array<BreezyHRStreamActivity> | null;
		conversation?: Array<Record<string, BreezyHRJsonValue>> | null;
		background_checks?: Array<Record<string, BreezyHRJsonValue>> | null;
		assessments?: Array<Record<string, BreezyHRJsonValue>> | null;
		custom_fields?: Record<string, BreezyHRJsonValue> | null;
		offers?: Array<Record<string, BreezyHRJsonValue>> | null;
		notepad?: Array<Record<string, BreezyHRJsonValue>> | null;
		schedule?: Array<Record<string, BreezyHRJsonValue>> | null;
		edocs?: Array<Record<string, BreezyHRJsonValue>> | null;
		match_score?: Array<Record<string, BreezyHRJsonValue>> | null;
		references?: Array<Record<string, BreezyHRJsonValue>> | null;
	};
	'candidates.getQuestionnaires': Array<BreezyHRGetCandidateQuestionnairesItem>;
	'candidates.getResume': FileOutput;
	'candidates.getStream': Array<BreezyHRStreamActivity>;
	'candidates.list': Array<BreezyHRListCandidate>;
	'candidates.move': BreezyHRCandidate;
	'candidates.query': BreezyHRCandidateSearchResults;
	'candidates.requestScorecards': {
		user_ids?: Array<string> | null;
		scorecard_id?: string | null;
	};
	'candidates.search': Array<BreezyHRListCandidate>;
	'candidates.sendMessage': BreezyHRSendCandidateMessageResponse;
	'candidates.sendQuestionnaire': {
		_id?: string | null;
		name?: string | null;
		sections?: BreezyHRJsonValue | null;
		questions?: BreezyHRJsonValue | null;
		message_template?: BreezyHRJsonValue | null;
		options?: BreezyHRJsonValue | null;
		acting_user?: BreezyHRUser | null;
		questionnaire_id?: string | null;
		creation_date?: string | null;
		updated_date?: string | null;
		status?: string | null;
	};
	'candidates.setStage': {
		/** BreezyHR accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.setStageMany': {
		stage?: {
			id?: string | null;
			name?: string | null;
		} | null;
		dry_run?: boolean | null;
		/** With `dry_run`, the candidates that would move. */
		would_move?: Array<string> | null;
		/** Without `dry_run`, the candidates that moved. */
		moved?: Array<string> | null;
		/** Without `dry_run`, the candidates that could not be moved. Retry them. */
		failed?: Array<string> | null;
		/** Candidates already in the stage, left as they are. */
		already_in_stage?: Array<string> | null;
		denied?: Array<{
			_id?: string | null;
			reason?: string | null;
		}> | null;
		/** Ids that aren't candidates on this position. */
		not_found?: Array<string> | null;
		actions?: {
			messages?: Array<{
				template_id?: string | null;
				template_name?: string | null;
				/** How long after the move the message is sent. */
				delay_ms?: number | null;
			}> | null;
			/** Other stage actions that reach the candidate, such as `questionnaire_id`, `send_assessment`, `backgroundcheck`, `identity_verification`, `request_sms_consent` or `campaign_id`. */
			candidate_facing?: Array<string> | null;
			/** Stage actions for the hiring team, such as `add_tags`, `assign_to`, `create_task`, `request_scorecards`, `request_feedback` or `move_candidate`. */
			team?: Array<string> | null;
			/** Systems the candidate is added to as an employee, such as `bamboohr`. */
			hris?: Array<string> | null;
			/** The candidates the stage actions will run for. */
			runs_for?: Array<string> | null;
		} | null;
	};
	'candidates.submitQuestionnaire': {
		/** BreezyHR accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.update': BreezyHRCandidate;
	'candidates.updateCustomAttribute': BreezyHRCandidate;
	'candidates.updateCustomField': BreezyHRCandidateCustomField;
	'candidates.updateEducation': BreezyHRCandidate;
	'candidates.updateWorkHistory': BreezyHRCandidate;
	'candidates.uploadResume': {
		/** BreezyHR accepted the call; it answered with no body. */
		success: true;
	};
	'candidates.upsertAssessment': BreezyHRCandidateAssessment;
	'categories.list': Array<{
		id?: string | null;
		name?: string | null;
	}>;
	'companies.get': BreezyHRCompany;
	'companies.getCustomAttributes': Array<{
		id?: string | null;
		name?: string | null;
		secure?: boolean | null;
	}>;
	'companies.getCustomFields': Array<BreezyHRCandidateCustomField>;
	'companies.list': Array<BreezyHRCompany>;
	'departments.list': Array<{
		id?: string | null;
		name?: string | null;
	}>;
	'pipelines.get': BreezyHRPipeline;
	'pipelines.list': BreezyHRListPipelinesResponse;
	'positions.create': BreezyHRPosition;
	'positions.get': BreezyHRPosition & {
		notes?: Array<BreezyHRPositionNote> | null;
	};
	'positions.getCustomFields': Array<BreezyHRPositionCustomField>;
	'positions.getStream': Array<BreezyHRPositionStreamActivity>;
	'positions.getSummary': {
		/** Unarchived candidates on the position */
		total?: number | null;
		/** Candidates per stage, largest first; `id` and `name` are null for candidates with no stage */
		stages?: Array<BreezyHRPositionSummaryCount> | null;
		/** The 5 sources with the most candidates, leaving out private candidates; `id` and `name` are null for candidates with no source */
		sources?: Array<BreezyHRPositionSummaryCount> | null;
		applied_last_7_days?: number | null;
		applied_last_30_days?: number | null;
		/** Candidates in a stage whose id or type is `hired` */
		hired?: number | null;
		/** Candidates in a stage whose id or type is `disqualified` */
		disqualified?: number | null;
		/** Candidates neither hired nor disqualified who entered their current stage more than 7 days ago */
		stuck_7_days?: number | null;
	};
	'positions.getTeam': Array<BreezyHRPositionUserRef>;
	'positions.list': Array<
		BreezyHRPosition & {
			/** Whether the authenticated user can read this position's candidates. Only with `include=candidate_access`. */
			candidate_access?: boolean | null;
		}
	>;
	'positions.setState': {
		/** BreezyHR accepted the call; it answered with no body. */
		success: true;
	};
	'positions.update': BreezyHRPosition;
	'positions.updateCustomField': BreezyHRPositionCustomField;
	'questionnaires.get': BreezyHRQuestionnaire;
	'questionnaires.list': Array<BreezyHRQuestionnaire>;
	'reports.get': Record<string, BreezyHRJsonValue>;
	'tasks.list': {
		tasks?: Array<BreezyHRTask> | null;
		truncated?: boolean | null;
	};
	'templates.get': BreezyHRTemplate;
	'templates.list': Array<BreezyHRTemplate>;
	'webhooks.create': BreezyHRWebhookEndpointCreated;
	'webhooks.delete': {
		success?: boolean | null;
		message?: string | null;
		endpoint_id?: string | null;
	};
	'webhooks.get': BreezyHRWebhookEndpoint;
	'webhooks.list': {
		data?: Array<BreezyHRWebhookEndpoint> | null;
		meta?: {
			total?: number | null;
			quota?: {
				current?: number | null;
				limit?: number | null;
				available?: number | null;
				exceeded?: boolean | null;
			} | null;
		} | null;
	};
	'webhooks.pause': BreezyHRWebhookEndpoint;
	'webhooks.resume': BreezyHRWebhookEndpoint;
	'webhooks.update': BreezyHRWebhookEndpoint;
};
