// Generated from NationBuilder's OpenAPI spec (https://nationbuilder.com/api/docs/v2/released.yaml,
// fetched 2026-12-11); nationbuilder-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type NationBuilderJsonValue =
	| null
	| boolean
	| number
	| string
	| NationBuilderJsonValue[]
	| { [key: string]: NationBuilderJsonValue | undefined };

export const NATIONBUILDER_OPERATION_IDS = [
	'asyncProcesses.get',
	'automationEnrollments.create',
	'automationEnrollments.delete',
	'automationEnrollments.get',
	'automationEnrollments.list',
	'automations.archive',
	'automations.create',
	'automations.get',
	'automations.list',
	'automations.update',
	'ballots.create',
	'ballots.delete',
	'ballots.get',
	'ballots.list',
	'ballots.update',
	'broadcasters.get',
	'broadcasters.list',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'customFields.get',
	'customFields.list',
	'donationTrackingCodes.create',
	'donationTrackingCodes.delete',
	'donationTrackingCodes.get',
	'donationTrackingCodes.list',
	'donationTrackingCodes.update',
	'donations.create',
	'donations.delete',
	'donations.get',
	'donations.list',
	'donations.update',
	'elections.create',
	'elections.delete',
	'elections.get',
	'elections.list',
	'elections.update',
	'eventRsvps.create',
	'eventRsvps.delete',
	'eventRsvps.get',
	'eventRsvps.list',
	'eventRsvps.update',
	'eventTicketLevels.create',
	'eventTicketLevels.delete',
	'eventTicketLevels.get',
	'eventTicketLevels.list',
	'eventTicketLevels.update',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.update',
	'imports.get',
	'imports.list',
	'lists.addSignups',
	'lists.create',
	'lists.delete',
	'lists.get',
	'lists.list',
	'lists.listSignups',
	'lists.removeSignups',
	'lists.tag',
	'lists.untag',
	'lists.update',
	'mailings.get',
	'mailings.list',
	'membershipTypes.create',
	'membershipTypes.delete',
	'membershipTypes.get',
	'membershipTypes.list',
	'membershipTypes.update',
	'memberships.create',
	'memberships.delete',
	'memberships.get',
	'memberships.list',
	'memberships.update',
	'pages.create',
	'pages.delete',
	'pages.get',
	'pages.list',
	'pages.update',
	'pathHistories.get',
	'pathHistories.list',
	'pathJourneyStatusChanges.create',
	'pathJourneyStatusChanges.delete',
	'pathJourneyStatusChanges.get',
	'pathJourneyStatusChanges.list',
	'pathJourneyStatusChanges.update',
	'pathJourneys.abandon',
	'pathJourneys.complete',
	'pathJourneys.create',
	'pathJourneys.get',
	'pathJourneys.list',
	'pathJourneys.reactivate',
	'pathJourneys.update',
	'pathJourneys.void',
	'pathSteps.create',
	'pathSteps.delete',
	'pathSteps.get',
	'pathSteps.list',
	'pathSteps.update',
	'paths.create',
	'paths.delete',
	'paths.get',
	'paths.list',
	'paths.update',
	'petitionSignatures.create',
	'petitionSignatures.delete',
	'petitionSignatures.get',
	'petitionSignatures.list',
	'petitionSignatures.update',
	'petitions.create',
	'petitions.delete',
	'petitions.get',
	'petitions.list',
	'petitions.update',
	'pledges.create',
	'pledges.delete',
	'pledges.get',
	'pledges.list',
	'pledges.update',
	'precincts.create',
	'precincts.delete',
	'precincts.get',
	'precincts.list',
	'precincts.update',
	'recurringDonations.cancel',
	'recurringDonations.create',
	'recurringDonations.delete',
	'recurringDonations.get',
	'recurringDonations.list',
	'recurringDonations.update',
	'relationships.create',
	'relationships.delete',
	'relationships.get',
	'relationships.list',
	'relationships.update',
	'signupProfiles.create',
	'signupProfiles.delete',
	'signupProfiles.get',
	'signupProfiles.list',
	'signupProfiles.update',
	'signupTaggings.create',
	'signupTaggings.delete',
	'signupTaggings.get',
	'signupTaggings.list',
	'signupTags.create',
	'signupTags.delete',
	'signupTags.get',
	'signupTags.list',
	'signupTags.update',
	'signups.create',
	'signups.delete',
	'signups.get',
	'signups.getCurrent',
	'signups.list',
	'signups.push',
	'signups.update',
	'sites.list',
	'suggestionBoxes.create',
	'suggestionBoxes.delete',
	'suggestionBoxes.get',
	'suggestionBoxes.list',
	'suggestionBoxes.update',
	'suggestions.create',
	'suggestions.delete',
	'suggestions.get',
	'suggestions.list',
	'suggestions.update',
	'surveyQuestionPossibleResponses.create',
	'surveyQuestionPossibleResponses.delete',
	'surveyQuestionPossibleResponses.get',
	'surveyQuestionPossibleResponses.list',
	'surveyQuestionPossibleResponses.update',
	'surveyQuestionResponses.create',
	'surveyQuestionResponses.delete',
	'surveyQuestionResponses.get',
	'surveyQuestionResponses.list',
	'surveyQuestionResponses.update',
	'surveyQuestions.create',
	'surveyQuestions.delete',
	'surveyQuestions.get',
	'surveyQuestions.list',
	'surveyQuestions.update',
	'surveys.create',
	'surveys.delete',
	'surveys.get',
	'surveys.list',
	'surveys.update',
	'voters.create',
	'voters.delete',
	'voters.get',
	'voters.list',
	'voters.update',
] as const;

export type NationBuilderOperationId =
	(typeof NATIONBUILDER_OPERATION_IDS)[number];

/** Readable automation_enrollment attribute names selectable with sparse fieldsets (fields[automation_enrollments]). */
export type NationBuilderAutomationEnrollmentFieldValuesInput =
	| 'automation_id'
	| 'automation_step_number'
	| 'campaign_source'
	| 'campaign_url'
	| 'created_at'
	| 'excluded_at'
	| 'next_execution'
	| 'signup_id';

/** The attributes of a automation_enrollment that can be both read and written. */
export type NationBuilderAutomationEnrollmentReadWriteAttributesInput = {
	/** The automation in this enrollment */
	automation_id?: string;
	/** The campaign source. */
	campaign_source?: string | null;
	/** The campaign url */
	campaign_url?: string | null;
	/** The signup in this enrollment. */
	signup_id?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on automation_enrollment endpoints. */
export type NationBuilderAutomationEnrollmentSideloadValuesInput =
	| 'automation'
	| 'signup';

/** Opt-in automation attribute names requestable with extra_fields[automations]. */
export type NationBuilderAutomationExtraFieldValuesInput =
	| 'completed_enrollments_count'
	| 'conversions_enabled'
	| 'converted_enrollments_count'
	| 'removed_enrollments_count'
	| 'total_enrollments_count';

/** Readable automation attribute names selectable with sparse fieldsets (fields[automations]). */
export type NationBuilderAutomationFieldValuesInput =
	| 'created_at'
	| 'description'
	| 'name'
	| 'paused_at'
	| 'status';

/** The attributes of a automation that can be both read and written. */
export type NationBuilderAutomationReadWriteAttributesInput = {
	/** A description for the automation. */
	description?: string | null;
	/** The name of the automation. */
	name?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on automation endpoints. */
export type NationBuilderAutomationSideloadValuesInput = 'enrollments';

/** Readable ballot attribute names selectable with sparse fieldsets (fields[ballots]). */
export type NationBuilderBallotFieldValuesInput =
	| 'cast_at'
	| 'election_id'
	| 'party'
	| 'vote_method'
	| 'voter_id';

/** The attributes of a ballot that can be both read and written. */
export type NationBuilderBallotReadWriteAttributesInput = {
	/** When the ballot was cast. */
	cast_at?: string | null;
	/** The election associated with this ballot. */
	election_id?: string;
	/** Political party. */
	party?: string | null;
	/** One word description of the vote method. */
	vote_method?: 'voted' | 'absentee' | 'early' | null;
	/** The voter belonging to the ballot. */
	voter_id?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on ballot endpoints. */
export type NationBuilderBallotSideloadValuesInput = 'election' | 'voter';

/** Readable broadcaster attribute names selectable with sparse fieldsets (fields[broadcasters]). */
export type NationBuilderBroadcasterFieldValuesInput =
	| 'call_type_id'
	| 'created_at'
	| 'email'
	| 'emailer_tags'
	| 'emailers_need_followup'
	| 'is_bcc'
	| 'mailings_count'
	| 'name'
	| 'new_email_sender_marked_as_prospect'
	| 'point_person_id'
	| 'receive_email'
	| 'received_calls_count'
	| 'signup_id'
	| 'text_blasts_count'
	| 'text_needs_followup'
	| 'text_point_person_id'
	| 'text_tags'
	| 'updated_at'
	| 'voicemail_needs_followup'
	| 'voicemail_point_person_id'
	| 'voicemail_tags';

/** Relationship names that can be sideloaded with the include query parameter on broadcaster endpoints. */
export type NationBuilderBroadcasterSideloadValuesInput =
	| 'mailings'
	| 'point_person'
	| 'signups'
	| 'text_point_person'
	| 'voicemail_point_person';

/** Readable contact attribute names selectable with sparse fieldsets (fields[contacts]). */
export type NationBuilderContactFieldValuesInput =
	| 'author_id'
	| 'broadcaster_id'
	| 'contact_method'
	| 'contact_status'
	| 'content'
	| 'created_at'
	| 'path_id'
	| 'path_step_id'
	| 'pc_in_cents'
	| 'signup_id';

/** The attributes of a contact that can be both read and written. */
export type NationBuilderContactReadWriteAttributesInput = {
	/** The contact's author. */
	author_id?: string | null;
	/** The broadcaster of the contact. */
	broadcaster_id?: string | null;
	/** The contact method. */
	contact_method?:
		| 'delivery'
		| 'door_knock'
		| 'email'
		| 'email_blast'
		| 'face_to_face'
		| 'facebook'
		| 'meeting'
		| 'phone_call'
		| 'robocall'
		| 'snail_mail'
		| 'text'
		| 'text_1to1'
		| 'text_blast'
		| 'tweet'
		| 'video_call'
		| 'webinar'
		| 'linkedin'
		| 'other'
		| null;
	/** The status. */
	contact_status?:
		| 'other'
		| 'answered'
		| 'bad_info'
		| 'left_message'
		| 'meaningful_interaction'
		| 'send_information'
		| 'not_interested'
		| 'no_answer'
		| 'refused'
		| 'inaccessible'
		| null;
	/** The content of the contact. */
	content?: string | null;
	/** The path belonging to this contact. */
	path_id?: string | null;
	/** The path step belonging to this contact. */
	path_step_id?: string | null;
	/** Political capital awarded in this contact. */
	pc_in_cents?: number;
	/** The contact's signup. */
	signup_id?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on contact endpoints. */
export type NationBuilderContactSideloadValuesInput = 'author' | 'signup';

/** Readable custom_field attribute names selectable with sparse fieldsets (fields[custom_fields]). */
export type NationBuilderCustomFieldFieldValuesInput =
	| 'created_at'
	| 'field_type'
	| 'name'
	| 'options'
	| 'position'
	| 'resource_type'
	| 'slug'
	| 'updated_at';

/** Opt-in donation attribute names requestable with extra_fields[donations]. */
export type NationBuilderDonationExtraFieldValuesInput =
	| 'billing_address'
	| 'work_address';

/** Readable donation attribute names selectable with sparse fieldsets (fields[donations]). */
export type NationBuilderDonationFieldValuesInput =
	| 'actblue_order_number'
	| 'amount'
	| 'amount_in_cents'
	| 'canceled_at'
	| 'check_number'
	| 'created_at'
	| 'custom_values'
	| 'donation_tracking_code_id'
	| 'email'
	| 'employer'
	| 'external_id'
	| 'failed_at'
	| 'first_name'
	| 'import_id'
	| 'is_corporate_contribution'
	| 'is_private'
	| 'last_name'
	| 'mailing_id'
	| 'membership_id'
	| 'middle_name'
	| 'note'
	| 'occupation'
	| 'page_id'
	| 'payment_type_id'
	| 'payment_type_name'
	| 'payout_id'
	| 'pending_at'
	| 'pledge_id'
	| 'recurring_donation_id'
	| 'signup_id'
	| 'status'
	| 'succeeded_at'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on donation endpoints. */
export type NationBuilderDonationSideloadValuesInput =
	| 'author'
	| 'donation_tracking_code'
	| 'import'
	| 'mailing'
	| 'membership'
	| 'page'
	| 'payment_type'
	| 'pledge'
	| 'recruiter'
	| 'recurring_donation'
	| 'signup';

/** Readable donation_tracking_code attribute names selectable with sparse fieldsets (fields[donation_tracking_codes]). */
export type NationBuilderDonationTrackingCodeFieldValuesInput =
	| 'created_at'
	| 'name'
	| 'slug'
	| 'updated_at';

/** The attributes of a donation_tracking_code that can be both read and written. */
export type NationBuilderDonationTrackingCodeReadWriteAttributesInput = {
	/** The name of the tracking code. */
	name?: string | null;
	/** A unique identifier for the tracking code. */
	slug?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on donation_tracking_code endpoints. */
export type NationBuilderDonationTrackingCodeSideloadValuesInput = 'donations';

/** Readable election attribute names selectable with sparse fieldsets (fields[elections]). */
export type NationBuilderElectionFieldValuesInput =
	| 'country_code'
	| 'created_at'
	| 'donation_maximum'
	| 'donation_maximum_in_cents'
	| 'election_at'
	| 'election_cycle'
	| 'election_period'
	| 'registration_ends_at'
	| 'state'
	| 'updated_at';

/** The attributes of a election that can be both read and written. */
export type NationBuilderElectionReadWriteAttributesInput = {
	/** Two letter country code. */
	country_code?: string | null;
	/** Maximum donation amount in cents. */
	donation_maximum_in_cents?: number | null;
	/** The date the election is held. */
	election_at?: string | null;
	/** The election cycle. */
	election_cycle?: string | null;
	/** The election period. */
	election_period?:
		| 'primary'
		| 'general'
		| 'special'
		| 'recount'
		| 'runoff'
		| 'convention'
		| 'other'
		| 'unknown'
		| 'presidential_primary'
		| 'previous_campaign'
		| null;
	/** The date the registration ends. */
	registration_ends_at?: string | null;
	/** Two letter abbreviation of the state. */
	state?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on election endpoints. */
export type NationBuilderElectionSideloadValuesInput = 'ballots';

/** Opt-in event attribute names requestable with extra_fields[events]. */
export type NationBuilderEventExtraFieldValuesInput = 'venue_address';

/** Readable event attribute names selectable with sparse fieldsets (fields[events]). */
export type NationBuilderEventFieldValuesInput =
	| 'accept_rsvps'
	| 'additional_rsvps_count'
	| 'allow_guests'
	| 'attending_count'
	| 'auto_response_broadcaster_id'
	| 'auto_response_content'
	| 'auto_response_subject'
	| 'capacity_count'
	| 'contact_email'
	| 'contact_email_private'
	| 'contact_name'
	| 'contact_phone_number'
	| 'contact_phone_private'
	| 'content'
	| 'donation_tracking_code_id'
	| 'duration'
	| 'event_form_address'
	| 'event_form_phone'
	| 'gather_volunteers'
	| 'page_id'
	| 'point_person_id'
	| 'private'
	| 'sends_auto_response'
	| 'show_guests'
	| 'start_at'
	| 'time_zone'
	| 'user_ticket_currency'
	| 'user_ticket_price_in_cents'
	| 'user_ticket_purchase_url'
	| 'uses_shifts'
	| 'uses_tickets'
	| 'venue_name';

/** Readable event_rsvp attribute names selectable with sparse fieldsets (fields[event_rsvps]). */
export type NationBuilderEventRsvpFieldValuesInput =
	| 'amount_in_cents'
	| 'attendee'
	| 'canceled'
	| 'created_at'
	| 'email'
	| 'event_id'
	| 'first_name'
	| 'guests_count'
	| 'last_name'
	| 'page_id'
	| 'prepaid'
	| 'private'
	| 'tickets_count'
	| 'updated_at'
	| 'volunteer';

/** Relationship names that can be sideloaded with the include query parameter on event_rsvp endpoints. */
export type NationBuilderEventRsvpSideloadValuesInput =
	| 'author'
	| 'event'
	| 'event_ticket_level'
	| 'recruiter'
	| 'signup';

/** Relationship names that can be sideloaded with the include query parameter on event endpoints. */
export type NationBuilderEventSideloadValuesInput =
	| 'auto_response_broadcaster'
	| 'event_ticket_levels'
	| 'page'
	| 'point_person'
	| 'rsvps'
	| 'tracking_code';

/** Readable event_ticket_level attribute names selectable with sparse fieldsets (fields[event_ticket_levels]). */
export type NationBuilderEventTicketLevelFieldValuesInput =
	| 'amount_in_cents'
	| 'description'
	| 'event_id'
	| 'limit'
	| 'name'
	| 'number'
	| 'tickets_sold';

/** The attributes of a event_ticket_level that can be both read and written. */
export type NationBuilderEventTicketLevelReadWriteAttributesInput = {
	/** Price of the ticket in cents, must be positive. */
	amount_in_cents?: number | null;
	/** Optional description of the ticket level displayed on event pages. */
	description?: string | null;
	/** The ID of this ticket levels event */
	event_id?: string | null;
	/** The number of tickets that can be purchased for this ticket level for the associated event across all ticket buyers */
	limit?: number;
	/** Name of the ticket level */
	name?: string | null;
	/** This field indicates how many tickets a ticket level purchases. This is best used when you are giving a discounted rate for couples or group tickets. */
	number?: number | null;
	/** The number of tickets already sold for this ticket level for the associated event */
	tickets_sold?: number | null;
};

/** Relationship names that can be sideloaded with the include query parameter on event_ticket_level endpoints. */
export type NationBuilderEventTicketLevelSideloadValuesInput =
	| 'event'
	| 'event_rsvps';

/** Readable import attribute names selectable with sparse fieldsets (fields[imports]). */
export type NationBuilderImportFieldValuesInput =
	| 'content_head'
	| 'created_at'
	| 'error_lines'
	| 'file_name'
	| 'finished_at'
	| 'is_overwritable'
	| 'lines_count'
	| 'rows_successful'
	| 'rows_unsuccessful'
	| 'rows_updated'
	| 'started_at'
	| 'status'
	| 'tag_list'
	| 'type'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on import endpoints. */
export type NationBuilderImportSideloadValuesInput =
	| 'author'
	| 'point_person'
	| 'signups'
	| 'terminator';

/** Readable list attribute names selectable with sparse fieldsets (fields[lists]). */
export type NationBuilderListFieldValuesInput =
	| 'author_id'
	| 'created_at'
	| 'description'
	| 'is_sharing_writable'
	| 'name'
	| 'parent_id'
	| 'signup_id'
	| 'signups_count'
	| 'slug'
	| 'updated_at';

/** The attributes of a list that can be both read and written. */
export type NationBuilderListReadWriteAttributesInput = {
	/** The ID of the list's author. */
	author_id?: string | null;
	/** Describes what the list is for. */
	description?: string | null;
	/** Gives edit permission to people who the list is shared. */
	is_sharing_writable?: boolean | null;
	/** The name of the custom list. */
	name?: string | null;
	/** The id of the original list this was split off from. */
	parent_id?: string | null;
	/** The person who this list is assigned to, not the author. */
	signup_id?: string | null;
	/** A unique identifier for the list. Not required for groups. */
	slug?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on list endpoints. */
export type NationBuilderListSideloadValuesInput =
	| 'author'
	| 'lists'
	| 'mailings'
	| 'parent'
	| 'signup';

/** Opt-in mailing attribute names requestable with extra_fields[mailings]. */
export type NationBuilderMailingExtraFieldValuesInput =
	| 'body_html'
	| 'body_html_parsed';

/** Readable mailing attribute names selectable with sparse fieldsets (fields[mailings]). */
export type NationBuilderMailingFieldValuesInput =
	| 'broadcaster_id'
	| 'canceled_at'
	| 'created_at'
	| 'custom_list_id'
	| 'description'
	| 'from'
	| 'name'
	| 'preheader'
	| 'published_at'
	| 'queued_at'
	| 'send_at'
	| 'slug'
	| 'subject'
	| 'tag_list'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on mailing endpoints. */
export type NationBuilderMailingSideloadValuesInput = 'author';

/** Readable membership attribute names selectable with sparse fieldsets (fields[memberships]). */
export type NationBuilderMembershipFieldValuesInput =
	| 'created_at'
	| 'expires_on'
	| 'grace_period_num_time_periods'
	| 'grace_period_time_period_type'
	| 'membership_type_id'
	| 'signup_id'
	| 'started_at'
	| 'status'
	| 'status_reason'
	| 'suspended_at'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on membership endpoints. */
export type NationBuilderMembershipSideloadValuesInput =
	| 'donations'
	| 'membership_type'
	| 'signup';

/** Readable membership_type attribute names selectable with sparse fieldsets (fields[membership_types]). */
export type NationBuilderMembershipTypeFieldValuesInput =
	| 'created_at'
	| 'description'
	| 'expiration_warning_num_time_periods'
	| 'expiration_warning_time_period_type'
	| 'grace_period_num_time_periods'
	| 'grace_period_time_period_type'
	| 'name'
	| 'page_id'
	| 'updated_at';

/** The attributes of a membership_type that can be both read and written. */
export type NationBuilderMembershipTypeReadWriteAttributesInput = {
	/** Short explanation of the membership type. */
	description?: string | null;
	/** Amount of time to warn a signup ahead of their membership expiration. */
	expiration_warning_num_time_periods?: number | null;
	/** The unit of time used for expiration_warning_num_time_periods. */
	expiration_warning_time_period_type?:
		| 'days'
		| 'weeks'
		| 'months'
		| 'years'
		| null;
	/** Grace period to allow a signup to renew their membership after it expires. */
	grace_period_num_time_periods?: number | null;
	/** Unit of time to measure grace period. */
	grace_period_time_period_type?: 'days' | 'weeks' | 'months' | 'years' | null;
	/** Membership type name. */
	name?: string | null;
	/** The ID of the page to renew the membership. */
	page_id?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on membership_type endpoints. */
export type NationBuilderMembershipTypeSideloadValuesInput =
	| 'memberships'
	| 'page';

/** Opt-in page attribute names requestable with extra_fields[pages]. */
export type NationBuilderPageExtraFieldValuesInput =
	'featured_slider_image_urls';

/** Readable page attribute names selectable with sparse fieldsets (fields[pages]). */
export type NationBuilderPageFieldValuesInput =
	| 'ancestors_permission_level'
	| 'author_id'
	| 'effective_permission_level'
	| 'excerpt'
	| 'external_id'
	| 'headline'
	| 'meta_image_url'
	| 'name'
	| 'page_type_name'
	| 'parent_id'
	| 'parent_slug'
	| 'permission_level'
	| 'published_at'
	| 'site_id'
	| 'slug'
	| 'status'
	| 'title'
	| 'url_path';

/** The attributes of a page that can be both read and written. */
export type NationBuilderPageReadWriteAttributesInput = {
	/** The author of the page. */
	author_id?: string | null;
	/** Longer page description used for search engine optimization. */
	excerpt?: string | null;
	/** Optional reference for pages imported from an external service. */
	external_id?: string | null;
	/** This is a header rendered above the page content. */
	headline?: string | null;
	/** The name of the page. */
	name?: string;
	/** The name of the type of page to create. Must be 'Basic' for this endpoint. */
	page_type_name?: 'Basic';
	/** The parent page ID (null for top-level pages). */
	parent_id?: string | null;
	/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
	permission_level?:
		| 'anyone'
		| 'logged_in'
		| 'members'
		| 'control_panel_users'
		| 'admins';
	/** The site this page belongs to. */
	site_id?: string;
	/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
	slug?: string;
	/** The page status - describing the visibility of the page. */
	status?:
		| 'archived'
		| 'deleted'
		| 'expired'
		| 'hidden'
		| 'published'
		| 'rule_violated'
		| 'unlisted';
	/** Brief page description seen on search engines. */
	title?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on page endpoints. */
export type NationBuilderPageSideloadValuesInput =
	| 'membership_types'
	| 'parent'
	| 'site';

/** Readable path attribute names selectable with sparse fieldsets (fields[paths]). */
export type NationBuilderPathFieldValuesInput =
	| 'created_at'
	| 'default_due_date_interval'
	| 'default_point_person_id'
	| 'default_value_amount'
	| 'due_date_is_enabled'
	| 'name'
	| 'updated_at'
	| 'value_amount_is_enabled';

/** Readable path_history attribute names selectable with sparse fieldsets (fields[path_histories]). */
export type NationBuilderPathHistoryFieldValuesInput =
	| 'category'
	| 'created_at'
	| 'current_step_point_person_id'
	| 'path_journey_id'
	| 'path_journey_status_change_id'
	| 'path_step_id'
	| 'point_person_id'
	| 'recruiter_id'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on path_history endpoints. */
export type NationBuilderPathHistorySideloadValuesInput =
	| 'current_step_point_person'
	| 'path_journey'
	| 'path_journey_status_change'
	| 'point_person'
	| 'recruiter';

/** Readable path_journey attribute names selectable with sparse fieldsets (fields[path_journeys]). */
export type NationBuilderPathJourneyFieldValuesInput =
	| 'created_at'
	| 'current_step_due_date'
	| 'current_step_id'
	| 'current_step_point_person_id'
	| 'description'
	| 'due_date'
	| 'ended_at'
	| 'journey_status'
	| 'last_moved_at'
	| 'path_id'
	| 'path_journey_status_change_id'
	| 'point_person_id'
	| 'signup_id'
	| 'updated_at'
	| 'value_amount';

/** The attributes of a path_journey that can be both read and written. */
export type NationBuilderPathJourneyReadWriteAttributesInput = {
	/** When the current step is due. */
	current_step_due_date?: string | null;
	/** The ID of the current step. */
	current_step_id?: string | null;
	/** The point person of the current step. */
	current_step_point_person_id?: string | null;
	/** This is the description on the signup's path. */
	description?: string | null;
	/** When the path is due to be completed. */
	due_date?: string | null;
	/** The associated path. */
	path_id?: string | null;
	/** The point person of this path journey. */
	point_person_id?: string | null;
	/** The signup assigned to the path journey */
	signup_id?: string | null;
	/** Values are enabled by the path and assigned to the path journey. */
	value_amount?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on path_journey endpoints. */
export type NationBuilderPathJourneySideloadValuesInput =
	| 'current_step'
	| 'current_step_point_person'
	| 'path'
	| 'path_histories'
	| 'path_journey_status_change'
	| 'point_person'
	| 'signup';

/** Readable path_journey_status_change attribute names selectable with sparse fieldsets (fields[path_journey_status_changes]). */
export type NationBuilderPathJourneyStatusChangeFieldValuesInput =
	| 'created_at'
	| 'name'
	| 'path_id'
	| 'target_status'
	| 'updated_at';

/** The attributes of a path_journey_status_change that can be both read and written. */
export type NationBuilderPathJourneyStatusChangeReadWriteAttributesInput = {
	/** Short name describing the status change. */
	name?: string;
	/** The assigned path. */
	path_id?: string;
	/** The intended status of the path after this status change. */
	target_status?: 'abandoned' | 'completed';
};

/** Relationship names that can be sideloaded with the include query parameter on path_journey_status_change endpoints. */
export type NationBuilderPathJourneyStatusChangeSideloadValuesInput =
	| 'path'
	| 'path_histories'
	| 'path_journeys';

/** The attributes of a path that can be both read and written. */
export type NationBuilderPathReadWriteAttributesInput = {
	/** Default interval path is expected to be completed by when due date is enabled. */
	default_due_date_interval?:
		| 'none'
		| 'same_day'
		| 'one_day'
		| 'two_day'
		| 'three_day'
		| 'four_day'
		| 'five_day'
		| 'six_day'
		| 'one_week'
		| 'two_week'
		| 'thirty_day'
		| 'two_month'
		| 'three_month'
		| 'six_month'
		| 'one_year'
		| null;
	/** Default point person. */
	default_point_person_id?: string | null;
	/** Default value when value amount is enabled. */
	default_value_amount?: string | null;
	/** Enabled due dates for the path. */
	due_date_is_enabled?: boolean | null;
	/** Name of the path. */
	name?: string | null;
	/** Enables the path to have a value amount. */
	value_amount_is_enabled?: boolean | null;
};

/** Relationship names that can be sideloaded with the include query parameter on path endpoints. */
export type NationBuilderPathSideloadValuesInput =
	| 'default_point_person'
	| 'path_journey_status_changes'
	| 'path_journeys'
	| 'path_steps';

/** Readable path_step attribute names selectable with sparse fieldsets (fields[path_steps]). */
export type NationBuilderPathStepFieldValuesInput =
	| 'created_at'
	| 'default_due_date_interval'
	| 'default_point_person_id'
	| 'name'
	| 'path_id'
	| 'position'
	| 'updated_at';

/** The attributes of a path_step that can be both read and written. */
export type NationBuilderPathStepReadWriteAttributesInput = {
	/** The default amount of time the step is due after being started. */
	default_due_date_interval?:
		| 'none'
		| 'same_day'
		| 'one_day'
		| 'two_day'
		| 'three_day'
		| 'four_day'
		| 'five_day'
		| 'six_day'
		| 'one_week'
		| 'two_week'
		| 'thirty_day'
		| 'two_month'
		| 'three_month'
		| 'six_month'
		| 'one_year'
		| null;
	/** The default point person. */
	default_point_person_id?: string | null;
	/** Name of the step. */
	name?: string | null;
	/** The path the step is assigned to. */
	path_id?: string | null;
	/** The position in the path the step belongs to. */
	position?: number | null;
};

/** Relationship names that can be sideloaded with the include query parameter on path_step endpoints. */
export type NationBuilderPathStepSideloadValuesInput =
	| 'default_point_person'
	| 'path';

/** Readable petition attribute names selectable with sparse fieldsets (fields[petitions]). */
export type NationBuilderPetitionFieldValuesInput =
	| 'additional_signatures_count'
	| 'auto_response_broadcaster_id'
	| 'auto_response_content'
	| 'auto_response_subject'
	| 'content'
	| 'gather_volunteers'
	| 'goal'
	| 'intro'
	| 'is_auto_response'
	| 'page_id'
	| 'petition_form_address'
	| 'petition_form_phone'
	| 'signature_name';

/** The attributes of a petition that can be both read and written. */
export type NationBuilderPetitionReadWriteAttributesInput = {
	/** Number of offline signatures to add to the signature count total. */
	additional_signatures_count?: number | null;
	/** The broadcaster that sends the autoresponse. */
	auto_response_broadcaster_id?: string | null;
	/** The content of the autoresponse email. */
	auto_response_content?: string | null;
	/** The subject in the autoresponse email. */
	auto_response_subject?: string | null;
	/** The content is rendered on the petition page. */
	content?: string | null;
	/** Ask for signers to volunteer. */
	gather_volunteers?: boolean | null;
	/** The number of signatures you want this petition to receive. */
	goal?: number | null;
	/** The intro is rendered on the petition page above the content. */
	intro?: string | null;
	/** Sends an autoresponse to a signup after signing the petition. */
	is_auto_response?: boolean | null;
	/** ID of the page associated with the petition */
	page_id?: string | null;
	/** Require or ask signers to include their address in the signature. */
	petition_form_address?: 'required' | 'optional' | 'hidden' | null;
	/** Require or ask signers to include their phone number in the signature. */
	petition_form_phone?: 'required' | 'optional' | 'hidden' | null;
	/** What you call a signature. */
	signature_name?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on petition endpoints. */
export type NationBuilderPetitionSideloadValuesInput =
	| 'page'
	| 'petition_signatures';

/** Readable petition_signature attribute names selectable with sparse fieldsets (fields[petition_signatures]). */
export type NationBuilderPetitionSignatureFieldValuesInput =
	| 'comment'
	| 'created_at'
	| 'is_private'
	| 'page_id'
	| 'petition_id'
	| 'recruiter_id'
	| 'signup_id'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on petition_signature endpoints. */
export type NationBuilderPetitionSignatureSideloadValuesInput =
	| 'page'
	| 'petition'
	| 'recruiter'
	| 'signup';

/** Readable pledge attribute names selectable with sparse fieldsets (fields[pledges]). */
export type NationBuilderPledgeFieldValuesInput =
	| 'amount'
	| 'amount_in_cents'
	| 'amount_left_in_cents'
	| 'author_id'
	| 'created_at'
	| 'donation_tracking_code_id'
	| 'is_private'
	| 'page_id'
	| 'recruiter_id'
	| 'signup_id'
	| 'updated_at';

/** The attributes of a pledge that can be both read and written. */
export type NationBuilderPledgeReadWriteAttributesInput = {
	/** The amount of cents pledged. */
	amount_in_cents?: number | null;
	/** The author of the pledge. */
	author_id?: string | null;
	/** The associated donation tracking code. */
	donation_tracking_code_id?: string | null;
	/** Private pledges are not displayed on the site. */
	is_private?: boolean | null;
	/** The page this pledge belongs to. */
	page_id?: string | null;
	/** The recruiter of the pledge. */
	recruiter_id?: string | null;
	/** The signup is the person that made the pledge. */
	signup_id?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on pledge endpoints. */
export type NationBuilderPledgeSideloadValuesInput =
	| 'author'
	| 'donation_tracking_code'
	| 'page'
	| 'recruiter'
	| 'signup';

/** Readable precinct attribute names selectable with sparse fieldsets (fields[precincts]). */
export type NationBuilderPrecinctFieldValuesInput =
	| 'code'
	| 'name'
	| 'point_person_id';

/** The attributes of a precinct that can be both read and written. */
export type NationBuilderPrecinctReadWriteAttributesInput = {
	/** Precinct code */
	code?: string | null;
	/** Name of the precinct. */
	name?: string | null;
	/** The point person for this precinct. */
	point_person_id?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on precinct endpoints. */
export type NationBuilderPrecinctSideloadValuesInput =
	| 'point_person'
	| 'signups';

/** Readable recurring_donation attribute names selectable with sparse fieldsets (fields[recurring_donations]). */
export type NationBuilderRecurringDonationFieldValuesInput =
	| 'amount_in_cents'
	| 'canceled_date'
	| 'created_at'
	| 'description'
	| 'donation_tracking_code_id'
	| 'external_id'
	| 'frequency'
	| 'last_pay_date'
	| 'managed'
	| 'merchant_account_id'
	| 'next_bill_date'
	| 'page_id'
	| 'payment_type'
	| 'private'
	| 'recruiter_id'
	| 'signup_id'
	| 'start_date'
	| 'status'
	| 'updated_at';

/** Associates an existing membership with the recurring donation. Only the link is written: the membership, other recurring donations and donations are not changed. Create or update the membership with `/api/v2/memberships`. Send the membership `id` and no `included` entry; `method` is optional… */
export type NationBuilderRecurringDonationMembershipRelationshipInput = {
	membership?: {
		/** Identifies a related resource written in the same request (a sidepost), an extension to JSON:API. For method create, the temp-id links this relationship entry to the matching object in the request's top-level included array; the other methods identify an existing related resource by id. Omitting… */
		data: {
			/** The JSON:API type of the related resource. */
			type: 'memberships';
			/** The ID of an existing related resource; used with every method except create. */
			id: string;
			/** Client-generated temporary ID tying this relationship to an entry in the included array when creating the related resource. */
			'temp-id'?: string;
			/** The sidepost operation to perform on the related resource. */
			method?: 'update';
		};
	};
};

/** Relationship names that can be sideloaded with the include query parameter on recurring_donation endpoints. */
export type NationBuilderRecurringDonationSideloadValuesInput =
	| 'donation_tracking_code'
	| 'donations'
	| 'membership'
	| 'page'
	| 'recruiter'
	| 'signup';

/** Readable relationship attribute names selectable with sparse fieldsets (fields[relationships]). */
export type NationBuilderRelationshipFieldValuesInput =
	| 'created_at'
	| 'first_signup_id'
	| 'relationship_type'
	| 'second_signup_id'
	| 'title'
	| 'updated_at';

/** The attributes of a relationship that can be both read and written. */
export type NationBuilderRelationshipReadWriteAttributesInput = {
	/** The first signup listed in the relationship. */
	first_signup_id?: string;
	/** Describes the relationship as first_signup-second_signup. */
	relationship_type?:
		| 'affiliate-affiliate'
		| 'alum-school'
		| 'assistant-assisted'
		| 'board_member-organization'
		| 'candidate-committee'
		| 'chapter-parent'
		| 'child-parent'
		| 'consultant-organization'
		| 'employee-employer'
		| 'family_partner-family_partner'
		| 'friend-friend'
		| 'member-organization'
		| 'mentee-mentor'
		| 'partner-partner'
		| 'primary_contact-organization'
		| 'relative-relative'
		| 'representative-constituent'
		| 'resident-organization'
		| 'sibling-sibling'
		| 'spouse-spouse'
		| 'student-school'
		| 'student-teacher'
		| 'subordinate-manager'
		| 'subsidiary-parent'
		| 'treasurer-committee';
	/** The second signup listed in the relationship. */
	second_signup_id?: string;
	/** Optional description to provide to the relationship. */
	title?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on relationship endpoints. */
export type NationBuilderRelationshipSideloadValuesInput =
	| 'first_signup'
	| 'second_signup';

/** Opt-in signup attribute names requestable with extra_fields[signups]. */
export type NationBuilderSignupExtraFieldValuesInput =
	| 'billing_address'
	| 'home_address'
	| 'mailing_address'
	| 'primary_address'
	| 'profile_image_url'
	| 'registered_address'
	| 'user_submitted_address'
	| 'work_address';

/** Readable signup attribute names selectable with sparse fieldsets (fields[signups]). */
export type NationBuilderSignupFieldValuesInput =
	| 'author_id'
	| 'availability'
	| 'banned_at'
	| 'born_at'
	| 'capital_amount_in_cents'
	| 'church'
	| 'city_district'
	| 'city_sub_district'
	| 'civicrm_id'
	| 'contact_status'
	| 'could_vote_status'
	| 'county_district'
	| 'county_file_id'
	| 'created_at'
	| 'custom_values'
	| 'datatrust_id'
	| 'demo'
	| 'do_not_call'
	| 'do_not_contact'
	| 'donations_amount_in_cents'
	| 'donations_amount_this_cycle_in_cents'
	| 'donations_count'
	| 'donations_count_this_cycle'
	| 'donations_pledged_amount_in_cents'
	| 'donations_raised_amount_in_cents'
	| 'donations_raised_amount_this_cycle_in_cents'
	| 'donations_raised_count'
	| 'donations_raised_count_this_cycle'
	| 'donations_to_raise_amount_in_cents'
	| 'dw_id'
	| 'email'
	| 'email1'
	| 'email1_is_bad'
	| 'email1_is_bouncing'
	| 'email2'
	| 'email2_is_bad'
	| 'email2_is_bouncing'
	| 'email3'
	| 'email3_is_bad'
	| 'email3_is_bouncing'
	| 'email4'
	| 'email4_is_bad'
	| 'email4_is_bouncing'
	| 'email_opt_in'
	| 'employer'
	| 'ethnicity'
	| 'external_id'
	| 'fax_number'
	| 'federal_district'
	| 'federal_donotcall'
	| 'fire_district'
	| 'first_donated_at'
	| 'first_fundraised_at'
	| 'first_name'
	| 'first_prospect_at'
	| 'first_recruited_at'
	| 'first_supporter_at'
	| 'first_volunteer_at'
	| 'full_name'
	| 'import_id'
	| 'inferred_party'
	| 'inferred_support_level'
	| 'is_cpu'
	| 'is_deceased'
	| 'is_donor'
	| 'is_fundraiser'
	| 'is_ignore_donation_limits'
	| 'is_leaderboardable'
	| 'is_mobile_bad'
	| 'is_possible_duplicate'
	| 'is_profile_private'
	| 'is_profile_searchable'
	| 'is_prospect'
	| 'is_supporter'
	| 'is_survey_question_private'
	| 'is_volunteer'
	| 'judicial_district'
	| 'labour_region'
	| 'language'
	| 'last_call_id'
	| 'last_contacted_at'
	| 'last_contacted_by_id'
	| 'last_donated_at'
	| 'last_fundraised_at'
	| 'last_name'
	| 'last_rule_violation_at'
	| 'legal_name'
	| 'locale'
	| 'marital_status'
	| 'middle_name'
	| 'mobile_number'
	| 'mobile_opt_in'
	| 'ngp_id'
	| 'note'
	| 'note_updated_at'
	| 'occupation'
	| 'parent_id'
	| 'party'
	| 'party_member'
	| 'pf_strat_id'
	| 'phone_number'
	| 'phone_time'
	| 'precinct_id'
	| 'prefix'
	| 'previous_party'
	| 'primary_email_id'
	| 'priority_level'
	| 'priority_level_changed_at'
	| 'profile_content'
	| 'profile_content_html'
	| 'profile_headline'
	| 'received_capital_amount_in_cents'
	| 'recruiter_id'
	| 'registered_at'
	| 'religion'
	| 'rnc_id'
	| 'rnc_regid'
	| 'rule_violations_count'
	| 'salesforce_id'
	| 'school_district'
	| 'school_sub_district'
	| 'sex'
	| 'signup_type'
	| 'spent_capital_amount_in_cents'
	| 'state_file_id'
	| 'state_lower_district'
	| 'state_upper_district'
	| 'submitted_address'
	| 'suffix'
	| 'support_level'
	| 'support_level_changed_at'
	| 'supranational_district'
	| 'township'
	| 'unsubscribed_at'
	| 'updated_at'
	| 'username'
	| 'van_id'
	| 'village_district'
	| 'ward'
	| 'warnings_count'
	| 'work_phone_number';

/** Readable signup_profile attribute names selectable with sparse fieldsets (fields[signup_profiles]). */
export type NationBuilderSignupProfileFieldValuesInput =
	| 'bio'
	| 'signup_id'
	| 'website';

/** The attributes of a signup_profile that can be both read and written. */
export type NationBuilderSignupProfileReadWriteAttributesInput = {
	/** Content displayed on the profile page. */
	bio?: string | null;
	/** The signup that belongs to this profile. */
	signup_id?: string;
	/** Website belonging to the profile. Rendered alongside the bio. */
	website?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on signup_profile endpoints. */
export type NationBuilderSignupProfileSideloadValuesInput = 'signup';

/** Relationship names that can be sideloaded with the include query parameter on signup endpoints. */
export type NationBuilderSignupSideloadValuesInput =
	| 'author'
	| 'last_contacted_by'
	| 'memberships'
	| 'page'
	| 'parent'
	| 'path_journeys'
	| 'petition_signatures'
	| 'precinct'
	| 'recruiter'
	| 'signup_profile'
	| 'signup_tags'
	| 'taggings'
	| 'voter';

/** Readable signup_tag attribute names selectable with sparse fieldsets (fields[signup_tags]). */
export type NationBuilderSignupTagFieldValuesInput =
	| 'from_sharing_nation'
	| 'imported'
	| 'name'
	| 'shared_with_nations'
	| 'taggings_count';

/** The attributes of a signup_tag that can be both read and written. */
export type NationBuilderSignupTagReadWriteAttributesInput = {
	/** Must be a unique, case-insensitive string */
	name?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on signup_tag endpoints. */
export type NationBuilderSignupTagSideloadValuesInput = 'signups' | 'taggings';

/** Readable signup_tagging attribute names selectable with sparse fieldsets (fields[signup_taggings]). */
export type NationBuilderSignupTaggingFieldValuesInput =
	| 'created_at'
	| 'signup_id'
	| 'tag_id';

/** The attributes of a signup_tagging that can be both read and written. */
export type NationBuilderSignupTaggingReadWriteAttributesInput = {
	/** The signup that was tagged. */
	signup_id?: string;
	/** The tag assigned to the signup. */
	tag_id?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on signup_tagging endpoints. */
export type NationBuilderSignupTaggingSideloadValuesInput = 'signup' | 'tag';

/** Readable site attribute names selectable with sparse fieldsets (fields[sites]). */
export type NationBuilderSiteFieldValuesInput = 'domain' | 'name' | 'slug';

/** Readable suggestion_box attribute names selectable with sparse fieldsets (fields[suggestion_boxes]). */
export type NationBuilderSuggestionBoxFieldValuesInput =
	| 'allow_image'
	| 'auto_response_broadcaster'
	| 'content'
	| 'created_at'
	| 'external_id'
	| 'headline'
	| 'name'
	| 'official_response_notification_broadcaster'
	| 'page_id'
	| 'point_person_id'
	| 'require_image'
	| 'response_notification_broadcaster'
	| 'send_auto_responses'
	| 'send_official_response_notifications'
	| 'send_response_notifications'
	| 'site_id'
	| 'slug'
	| 'status'
	| 'tag_list'
	| 'title'
	| 'updated_at';

/** The attributes of a suggestion_box that can be both read and written. */
export type NationBuilderSuggestionBoxReadWriteAttributesInput = {
	/** Allow image attachments for submissions */
	allow_image?: boolean;
	/** Broadcaster ID for automatic thank you responses when suggestions are submitted */
	auto_response_broadcaster?: string | null;
	/** Instructions or description for this SuggestionBox */
	content?: string | null;
	/** Client-provided idempotency key stored on the related Page (unique across pages). */
	external_id?: string | null;
	/** Page headline. If not provided, will default to name */
	headline?: string | null;
	/** Page name for this SuggestionBox */
	name?: string;
	/** Broadcaster ID for official response notifications to suggestion authors */
	official_response_notification_broadcaster?: string | null;
	/** Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox */
	point_person_id?: string | null;
	/** Require image attachments for submissions */
	require_image?: boolean;
	/** Broadcaster ID for community response notifications */
	response_notification_broadcaster?: string | null;
	/** Whether to send automatic thank you email responses when suggestions are submitted */
	send_auto_responses?: boolean;
	/** Whether to send automatic email notifications to suggestion authors when officials provide answers/responses. When true, allows the notify_followers parameter to trigger email notifications when providing official responses to suggestions. */
	send_official_response_notifications?: boolean;
	/** Whether to send emails to suggestion authors when other users respond to suggestions */
	send_response_notifications?: boolean;
	/** Site where this content will be published */
	site_id?: string;
	/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
	slug?: string;
	/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
	status?:
		| 'archived'
		| 'deleted'
		| 'expired'
		| 'hidden'
		| 'published'
		| 'rule_violated'
		| 'unlisted';
	/** Comma-separated list of tags to be used for categorizing Suggestions */
	tag_list?: string | null;
	/** Page title. If not provided, or set to empty, will default to "name - site.name" */
	title?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on suggestion_box endpoints. */
export type NationBuilderSuggestionBoxSideloadValuesInput =
	| 'page'
	| 'point_person'
	| 'suggestions';

/** Readable suggestion attribute names selectable with sparse fieldsets (fields[suggestions]). */
export type NationBuilderSuggestionFieldValuesInput =
	| 'content'
	| 'created_at'
	| 'external_id'
	| 'has_image'
	| 'headline'
	| 'is_responded'
	| 'official_response'
	| 'page_id'
	| 'recruiter_id'
	| 'responded_at'
	| 'response_author_id'
	| 'response_type_id'
	| 'site_id'
	| 'slug'
	| 'status'
	| 'suggestion_box_id'
	| 'updated_at';

/** Relationship names that can be sideloaded with the include query parameter on suggestion endpoints. */
export type NationBuilderSuggestionSideloadValuesInput =
	| 'answer_author'
	| 'page'
	| 'recruiter';

/** Readable survey attribute names selectable with sparse fieldsets (fields[surveys]). */
export type NationBuilderSurveyFieldValuesInput =
	| 'created_at'
	| 'name'
	| 'updated_at';

/** Readable survey_question attribute names selectable with sparse fieldsets (fields[survey_questions]). */
export type NationBuilderSurveyQuestionFieldValuesInput =
	| 'content'
	| 'created_at'
	| 'intro'
	| 'is_randomized'
	| 'position'
	| 'published_at'
	| 'question_format'
	| 'slug'
	| 'status'
	| 'survey_id'
	| 'tag_list'
	| 'updated_at';

/** Readable survey_question_possible_response attribute names selectable with sparse fieldsets (fields[survey_question_possible_responses]). */
export type NationBuilderSurveyQuestionPossibleResponseFieldValuesInput =
	| 'created_at'
	| 'name'
	| 'outro'
	| 'position'
	| 'survey_question_id'
	| 'tag_list'
	| 'updated_at';

/** The attributes of a survey_question_possible_response that can be both read and written. */
export type NationBuilderSurveyQuestionPossibleResponseReadWriteAttributesInput =
	{
		/** The response to the question. */
		name?: string | null;
		/** A message to display after the response is selected. */
		outro?: string | null;
		/** The position this response appears in the list of responses. */
		position?: number | null;
		/** The survey question this response belongs to. */
		survey_question_id?: string | null;
		/** List of tags to assign the signup after selecting this response. */
		tag_list?: string | null;
	};

/** Relationship names that can be sideloaded with the include query parameter on survey_question_possible_response endpoints. */
export type NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput =
	| 'survey_question'
	| 'survey_question_responses';

/** The attributes of a survey_question that can be both read and written. */
export type NationBuilderSurveyQuestionReadWriteAttributesInput = {
	/** The question being asked. */
	content?: string | null;
	/** Short description of the question. */
	intro?: string | null;
	/** Displays responses in random order. */
	is_randomized?: boolean;
	/** The format of this question. */
	question_format?: 'multiple_choice' | 'yes_no' | 'text' | null;
	/** Unique identifier for the survey question. Has a maximum length of 20 characters. */
	slug?: string | null;
	status?:
		| 'archived'
		| 'deleted'
		| 'expired'
		| 'hidden'
		| 'published'
		| 'rule_violated'
		| 'unlisted'
		| null;
	/** The survey this question belongs to. */
	survey_id?: string | null;
	/** Tags to add to the signup after answering the question. */
	tag_list?: string | null;
};

/** Readable survey_question_response attribute names selectable with sparse fieldsets (fields[survey_question_responses]). */
export type NationBuilderSurveyQuestionResponseFieldValuesInput =
	| 'author_id'
	| 'content'
	| 'created_at'
	| 'is_skipped'
	| 'page_id'
	| 'question_format'
	| 'signup_id'
	| 'survey_question_id'
	| 'survey_question_possible_response_id'
	| 'updated_at';

/** The attributes of a survey_question_response that can be both read and written. */
export type NationBuilderSurveyQuestionResponseReadWriteAttributesInput = {
	/** The author of this response. */
	author_id?: string | null;
	/** The response to a text question. */
	content?: string | null;
	/** The format of the question. */
	question_format?: 'multiple_choice' | 'yes_no' | 'text' | null;
	/** The signup that answered the survey. */
	signup_id?: string | null;
	/** The survey question this response belongs to. */
	survey_question_id?: string | null;
	/** The response chosen by the signup. */
	survey_question_possible_response_id?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on survey_question_response endpoints. */
export type NationBuilderSurveyQuestionResponseSideloadValuesInput =
	| 'author'
	| 'page'
	| 'signup'
	| 'survey_question'
	| 'survey_question_possible_response';

/** Relationship names that can be sideloaded with the include query parameter on survey_question endpoints. */
export type NationBuilderSurveyQuestionSideloadValuesInput =
	| 'author'
	| 'survey'
	| 'survey_question_possible_responses'
	| 'survey_question_responses';

/** The attributes of a survey that can be both read and written. */
export type NationBuilderSurveyReadWriteAttributesInput = {
	/** The name of the survey. */
	name?: string | null;
};

/** Relationship names that can be sideloaded with the include query parameter on survey endpoints. */
export type NationBuilderSurveySideloadValuesInput = 'survey_questions';

/** Readable voter attribute names selectable with sparse fieldsets (fields[voters]). */
export type NationBuilderVoterFieldValuesInput =
	| 'is_absentee_voter'
	| 'is_active_voter'
	| 'is_dropped_from_file'
	| 'is_early_voter'
	| 'is_permanent_absentee_voter'
	| 'signup_id';

/** The attributes of a voter that can be both read and written. */
export type NationBuilderVoterReadWriteAttributesInput = {
	/** The voter voted via absentee ballot. */
	is_absentee_voter?: boolean;
	/** The voter actively votes. */
	is_active_voter?: boolean;
	/** When true this indicates the voter was in the file during the last refresh. */
	is_dropped_from_file?: boolean;
	/** Voter votes before the election date. */
	is_early_voter?: boolean;
	/** Voter permanently votes via absentee ballot. */
	is_permanent_absentee_voter?: boolean;
	/** The voter resource's associated Signup ID */
	signup_id?: string;
};

/** Relationship names that can be sideloaded with the include query parameter on voter endpoints. */
export type NationBuilderVoterSideloadValuesInput = 'ballots' | 'signup';

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderAutomationEnrollmentIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderAutomationEnrollmentResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderAutomationEnrollmentResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a automation_enrollment. */
	attributes?: {
		/** The automation in this enrollment */
		automation_id?: string | null;
		/** The campaign source. */
		campaign_source?: string | null;
		/** The campaign url */
		campaign_url?: string | null;
		/** The signup in this enrollment. */
		signup_id?: string | null;
		/** The step in the automation. */
		automation_step_number?: number | null;
		created_at?: string | null;
		/** When the enrollment was excluded. */
		excluded_at?: string | null;
		/** The next time the automation will be executed for this enrollment. */
		next_execution?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderAutomationEnrollmentShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a automation_enrollment. */
		attributes?: {
			/** The automation in this enrollment */
			automation_id?: string | null;
			/** The campaign source. */
			campaign_source?: string | null;
			/** The campaign url */
			campaign_url?: string | null;
			/** The signup in this enrollment. */
			signup_id?: string | null;
			/** The step in the automation. */
			automation_step_number?: number | null;
			created_at?: string | null;
			/** When the enrollment was excluded. */
			excluded_at?: string | null;
			/** The next time the automation will be executed for this enrollment. */
			next_execution?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderAutomationIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderAutomationResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderAutomationResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a automation. */
	attributes?: {
		/** A description for the automation. */
		description?: string | null;
		/** The name of the automation. */
		name?: string | null;
		created_at?: string | null;
		/** When the automation was paused. */
		paused_at?: string | null;
		/** The automation's status */
		status?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderAutomationShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a automation. */
		attributes?: {
			/** A description for the automation. */
			description?: string | null;
			/** The name of the automation. */
			name?: string | null;
			created_at?: string | null;
			/** When the automation was paused. */
			paused_at?: string | null;
			/** The automation's status */
			status?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderBallotIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderBallotResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a ballot that can be both read and written. */
export type NationBuilderBallotReadWriteAttributes = {
	/** When the ballot was cast. */
	cast_at?: string | null;
	/** The election associated with this ballot. */
	election_id?: string | null;
	/** Political party. */
	party?: string | null;
	/** One word description of the vote method. */
	vote_method?: string | null;
	/** The voter belonging to the ballot. */
	voter_id?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderBallotResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderBallotReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderBallotShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderBallotReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderBroadcasterIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderBroadcasterResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a broadcaster. */
export type NationBuilderBroadcasterReadOnlyAttributes = {
	/** The call type that belongs to the broadcaster. */
	call_type_id?: string | null;
	created_at?: string | null;
	/** The broadcaster's email address. */
	email?: string | null;
	/** Add these tags to signups that interact with this broadcaster. (comma separated list) */
	emailer_tags?: string | null;
	/** Mark interactions with the broadcaster as needing followup. */
	emailers_need_followup?: boolean | null;
	/** Enable BCC for this broadcaster. */
	is_bcc?: boolean | null;
	/** The number of email blasts created by the broadcaster. */
	mailings_count?: number | null;
	/** The name of the broadcaster. */
	name?: string | null;
	/** Signups that email this broadcaster for the first time are marked as a prospect. */
	new_email_sender_marked_as_prospect?: boolean | null;
	/** The point person for the broadcaster. */
	point_person_id?: string | null;
	/** Allow the broadcaster to receive emails. */
	receive_email?: boolean | null;
	/** The number of calls received. */
	received_calls_count?: number | null;
	/** Signup that belongs to the broadcaster. */
	signup_id?: string | null;
	/** The number of text blasts created by the broadcaster. */
	text_blasts_count?: number | null;
	/** Mark text received by the broadcaster as needing followup. */
	text_needs_followup?: boolean | null;
	/** The point person responsible for texts. */
	text_point_person_id?: string | null;
	/** Tag signups that interact with the broadcaster via text with these tags. (comma separated list) */
	text_tags?: string | null;
	updated_at?: string | null;
	/** Mark voicemails received by the broadcaster as needing followup. */
	voicemail_needs_followup?: boolean | null;
	/** The point person responsible for voicemails. */
	voicemail_point_person_id?: string | null;
	/** Tag signups that leave voicemails with these tags. (comma separated list) */
	voicemail_tags?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderBroadcasterResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderBroadcasterReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderBroadcasterShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderBroadcasterReadOnlyAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderContactIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderContactResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderContactResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a contact. */
	attributes?: {
		/** The contact's author. */
		author_id?: string | null;
		/** The broadcaster of the contact. */
		broadcaster_id?: string | null;
		/** The contact method. */
		contact_method?: string | null;
		/** The status. */
		contact_status?: string | null;
		/** The content of the contact. */
		content?: string | null;
		/** The path belonging to this contact. */
		path_id?: string | null;
		/** The path step belonging to this contact. */
		path_step_id?: string | null;
		/** Political capital awarded in this contact. */
		pc_in_cents?: number | null;
		/** The contact's signup. */
		signup_id?: string | null;
		created_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderContactShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a contact. */
		attributes?: {
			/** The contact's author. */
			author_id?: string | null;
			/** The broadcaster of the contact. */
			broadcaster_id?: string | null;
			/** The contact method. */
			contact_method?: string | null;
			/** The status. */
			contact_status?: string | null;
			/** The content of the contact. */
			content?: string | null;
			/** The path belonging to this contact. */
			path_id?: string | null;
			/** The path step belonging to this contact. */
			path_step_id?: string | null;
			/** Political capital awarded in this contact. */
			pc_in_cents?: number | null;
			/** The contact's signup. */
			signup_id?: string | null;
			created_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderCustomFieldIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderCustomFieldResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a custom_field. */
export type NationBuilderCustomFieldReadOnlyAttributes = {
	created_at?: string | null;
	/** The field type. */
	field_type?: string | null;
	/** The name of the field. */
	name?: string | null;
	/** Multiple choice options. */
	options?: Record<string, NationBuilderJsonValue> | null;
	/** The position in order of custom fields on the assigned model. */
	position?: number | null;
	/** The resource the field belongs to. Can be 'Signup' or 'Donation' */
	resource_type?: string | null;
	/** A unique identifier for the field. */
	slug?: string | null;
	updated_at?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderCustomFieldResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderCustomFieldReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderCustomFieldShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderCustomFieldReadOnlyAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The successful destroy response, an empty JSON:API meta-only document returned with status 200 (rather than JSON:API's commonly used 204 No Content). */
export type NationBuilderDeleteDocument = {
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderDonationIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderDonationResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderDonationResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a donation. */
	attributes?: {
		/** The ActBlue order. */
		actblue_order_number?: string | null;
		/** The order amount in cents. */
		amount_in_cents?: number | null;
		/** When the order was canceled. */
		canceled_at?: string | null;
		/** Check number. */
		check_number?: string | null;
		/** Values for nation-defined fields on donation */
		custom_values?: Record<string, NationBuilderJsonValue> | null;
		/** The associated donation tracking code. */
		donation_tracking_code_id?: string | null;
		/** Donor's email. */
		email?: string | null;
		/** Donor's employer. */
		employer?: string | null;
		/** A unique identifier from a third party. Must be unique across donations. */
		external_id?: string | null;
		/** When the donation failed. */
		failed_at?: string | null;
		/** Donor's first name. */
		first_name?: string | null;
		/** Marks the donation as a corporate donation. */
		is_corporate_contribution?: boolean | null;
		/** Marks the donation as private. */
		is_private?: boolean | null;
		/** Donor's last name. */
		last_name?: string | null;
		/** The mailing associated with this donation. */
		mailing_id?: string | null;
		/** The membership given from this donation. Set it to associate a membership, or to null to disassociate it. This works on any donation, including one backed by a merchant account. */
		membership_id?: string | null;
		/** Donor's middle name. */
		middle_name?: string | null;
		/** Short description. */
		note?: string | null;
		/** Donor's occupation. */
		occupation?: string | null;
		/** The page associated with this donation. */
		page_id?: string | null;
		/** The payment type used. */
		payment_type_id?: string | null;
		/** The name of the payment type */
		payment_type_name?: string | null;
		/** When the donation was marked as pending. */
		pending_at?: string | null;
		/** The associated pledge. */
		pledge_id?: string | null;
		/** The recurring donation this donation belongs to, if any. Set it to associate the donation, or to null to disassociate it. Both are allowed only for unmanaged recurring donations, which have no merchant account. The recurring donation must belong to the same signup as the donation, so signup_id… */
		recurring_donation_id?: string | null;
		/** The signup that donated. */
		signup_id?: string | null;
		/** When the donation succeeded. */
		succeeded_at?: string | null;
		/** The order amount. */
		amount?: string | null;
		created_at?: string | null;
		/** The import that created this donation. */
		import_id?: string | null;
		/** The ID of the payout in which this NationBuilder Payments donation was included */
		payout_id?: string | null;
		/** The status of the donation. */
		status?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderDonationShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a donation. */
		attributes?: {
			/** The ActBlue order. */
			actblue_order_number?: string | null;
			/** The order amount in cents. */
			amount_in_cents?: number | null;
			/** When the order was canceled. */
			canceled_at?: string | null;
			/** Check number. */
			check_number?: string | null;
			/** Values for nation-defined fields on donation */
			custom_values?: Record<string, NationBuilderJsonValue> | null;
			/** The associated donation tracking code. */
			donation_tracking_code_id?: string | null;
			/** Donor's email. */
			email?: string | null;
			/** Donor's employer. */
			employer?: string | null;
			/** A unique identifier from a third party. Must be unique across donations. */
			external_id?: string | null;
			/** When the donation failed. */
			failed_at?: string | null;
			/** Donor's first name. */
			first_name?: string | null;
			/** Marks the donation as a corporate donation. */
			is_corporate_contribution?: boolean | null;
			/** Marks the donation as private. */
			is_private?: boolean | null;
			/** Donor's last name. */
			last_name?: string | null;
			/** The mailing associated with this donation. */
			mailing_id?: string | null;
			/** The membership given from this donation. Set it to associate a membership, or to null to disassociate it. This works on any donation, including one backed by a merchant account. */
			membership_id?: string | null;
			/** Donor's middle name. */
			middle_name?: string | null;
			/** Short description. */
			note?: string | null;
			/** Donor's occupation. */
			occupation?: string | null;
			/** The page associated with this donation. */
			page_id?: string | null;
			/** The payment type used. */
			payment_type_id?: string | null;
			/** The name of the payment type */
			payment_type_name?: string | null;
			/** When the donation was marked as pending. */
			pending_at?: string | null;
			/** The associated pledge. */
			pledge_id?: string | null;
			/** The recurring donation this donation belongs to, if any. Set it to associate the donation, or to null to disassociate it. Both are allowed only for unmanaged recurring donations, which have no merchant account. The recurring donation must belong to the same signup as the donation, so signup_id… */
			recurring_donation_id?: string | null;
			/** The signup that donated. */
			signup_id?: string | null;
			/** When the donation succeeded. */
			succeeded_at?: string | null;
			/** The order amount. */
			amount?: string | null;
			created_at?: string | null;
			/** The import that created this donation. */
			import_id?: string | null;
			/** The ID of the payout in which this NationBuilder Payments donation was included */
			payout_id?: string | null;
			/** The status of the donation. */
			status?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderDonationTrackingCodeIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderDonationTrackingCodeResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderDonationTrackingCodeResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a donation_tracking_code. */
	attributes?: {
		/** The name of the tracking code. */
		name?: string | null;
		/** A unique identifier for the tracking code. */
		slug?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderDonationTrackingCodeShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a donation_tracking_code. */
		attributes?: {
			/** The name of the tracking code. */
			name?: string | null;
			/** A unique identifier for the tracking code. */
			slug?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderElectionIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderElectionResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderElectionResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a election. */
	attributes?: {
		/** Two letter country code. */
		country_code?: string | null;
		/** Maximum donation amount in cents. */
		donation_maximum_in_cents?: number | null;
		/** The date the election is held. */
		election_at?: string | null;
		/** The election cycle. */
		election_cycle?: string | null;
		/** The election period. */
		election_period?: string | null;
		/** The date the registration ends. */
		registration_ends_at?: string | null;
		/** Two letter abbreviation of the state. */
		state?: string | null;
		created_at?: string | null;
		/** Maximum donation amount. */
		donation_maximum?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderElectionShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a election. */
		attributes?: {
			/** Two letter country code. */
			country_code?: string | null;
			/** Maximum donation amount in cents. */
			donation_maximum_in_cents?: number | null;
			/** The date the election is held. */
			election_at?: string | null;
			/** The election cycle. */
			election_cycle?: string | null;
			/** The election period. */
			election_period?: string | null;
			/** The date the registration ends. */
			registration_ends_at?: string | null;
			/** Two letter abbreviation of the state. */
			state?: string | null;
			created_at?: string | null;
			/** Maximum donation amount. */
			donation_maximum?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderEventIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderEventResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderEventResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a event. */
	attributes?: {
		/** Allows people to RSVP for the event. If set to false, the event will display, but people will not be able to submit an RSVP to it. */
		accept_rsvps?: boolean | null;
		/** Number of offline RSVPs to add to event's total capacity */
		additional_rsvps_count?: number | null;
		/** Allows RSVP to enter the number of guests they will bring to the event. */
		allow_guests?: boolean | null;
		/** The number of attendees for the current event. */
		attending_count?: number | null;
		/** ID of the broadcaster that the event's auto response will be sent by */
		auto_response_broadcaster_id?: string | null;
		/** Email content of the auto response sent people RSVP-ing to the event. */
		auto_response_content?: string | null;
		/** Email subject of the auto response sent people RSVP-ing to the event. */
		auto_response_subject?: string | null;
		/** The number of RSVPs allowed. If set to 0, there is no limit to number of RSVPs. */
		capacity_count?: number | null;
		/** The email address of the contact person. */
		contact_email?: string | null;
		/** Flag used to hide the contact person's email address on public event pages. */
		contact_email_private?: boolean | null;
		/** The name of the contact person for the event. */
		contact_name?: string | null;
		/** The phone number of the contact person. */
		contact_phone_number?: string | null;
		/** Flag used to hide the contact person's phone number on public event pages. */
		contact_phone_private?: boolean | null;
		/** Content displayed on the public event page */
		content?: string | null;
		/** ID of the donation tracking code to be associated with ticket purchases for the event */
		donation_tracking_code_id?: string | null;
		/** Duration of the event in seconds. Updates the end_at time of the event. */
		duration?: number | null;
		/** Attribute used to set address input requirements for RSVPs */
		event_form_address?: string | null;
		/** Attribute used to set phone number input requirements for RSVPs */
		event_form_phone?: string | null;
		/** Attribute used to ask RSVPs if they want to volunteer in the public event form. */
		gather_volunteers?: boolean | null;
		/** ID of the point person assigned to RSVPs */
		point_person_id?: string | null;
		/** When true, the event is hidden in the website */
		private?: boolean | null;
		/** Automatically send person RSVPing an email */
		sends_auto_response?: boolean | null;
		/** Controls where RSVPs are shown on the event page */
		show_guests?: boolean | null;
		/** Start time of the event */
		start_at?: string | null;
		/** Time zone the event takes place in */
		time_zone?: string | null;
		/** Currency tickets are purchased in. Used only when selling tickets outside of NationBuilder */
		user_ticket_currency?: string | null;
		/** Price in cents of the ticket level. Used only when selling tickets outside of NationBuilder */
		user_ticket_price_in_cents?: number | null;
		/** URL to third-party seller where tickets are being sold. Used only when selling tickets outside of NationBuilder */
		user_ticket_purchase_url?: string | null;
		/** Flag controlling whether RSVPs will be asked to sign up for shifts during the event. */
		uses_shifts?: boolean | null;
		/** Flag controller whether tickets will be sold to people RSVPing to the event */
		uses_tickets?: boolean | null;
		/** Name of the venue */
		venue_name?: string | null;
		/** ID of the page associated with the event */
		page_id?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderEventRsvpIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderEventRsvpResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderEventRsvpResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a event_rsvp. */
	attributes?: {
		/** The cost of the RSVP in cents. */
		amount_in_cents?: number | null;
		/** The signup is attending the event. */
		attendee?: boolean | null;
		/** The RSVP was canceled. */
		canceled?: boolean | null;
		/** The email address of the attendee. */
		email?: string | null;
		/** The associated event. */
		event_id?: string | null;
		/** The attendee's first name. */
		first_name?: string | null;
		/** Number of guests on the RSVP. */
		guests_count?: number | null;
		/** The attendee's last name. */
		last_name?: string | null;
		/** The associated page. */
		page_id?: string | null;
		/** The RSVP has already been paid. */
		prepaid?: boolean | null;
		/** The RSVP is private. */
		private?: boolean | null;
		/** Number of tickets sold with this RSVP. */
		tickets_count?: number | null;
		/** The attendee is a volunteer. */
		volunteer?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderEventRsvpShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a event_rsvp. */
		attributes?: {
			/** The cost of the RSVP in cents. */
			amount_in_cents?: number | null;
			/** The signup is attending the event. */
			attendee?: boolean | null;
			/** The RSVP was canceled. */
			canceled?: boolean | null;
			/** The email address of the attendee. */
			email?: string | null;
			/** The associated event. */
			event_id?: string | null;
			/** The attendee's first name. */
			first_name?: string | null;
			/** Number of guests on the RSVP. */
			guests_count?: number | null;
			/** The attendee's last name. */
			last_name?: string | null;
			/** The associated page. */
			page_id?: string | null;
			/** The RSVP has already been paid. */
			prepaid?: boolean | null;
			/** The RSVP is private. */
			private?: boolean | null;
			/** Number of tickets sold with this RSVP. */
			tickets_count?: number | null;
			/** The attendee is a volunteer. */
			volunteer?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderEventShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a event. */
		attributes?: {
			/** Allows people to RSVP for the event. If set to false, the event will display, but people will not be able to submit an RSVP to it. */
			accept_rsvps?: boolean | null;
			/** Number of offline RSVPs to add to event's total capacity */
			additional_rsvps_count?: number | null;
			/** Allows RSVP to enter the number of guests they will bring to the event. */
			allow_guests?: boolean | null;
			/** The number of attendees for the current event. */
			attending_count?: number | null;
			/** ID of the broadcaster that the event's auto response will be sent by */
			auto_response_broadcaster_id?: string | null;
			/** Email content of the auto response sent people RSVP-ing to the event. */
			auto_response_content?: string | null;
			/** Email subject of the auto response sent people RSVP-ing to the event. */
			auto_response_subject?: string | null;
			/** The number of RSVPs allowed. If set to 0, there is no limit to number of RSVPs. */
			capacity_count?: number | null;
			/** The email address of the contact person. */
			contact_email?: string | null;
			/** Flag used to hide the contact person's email address on public event pages. */
			contact_email_private?: boolean | null;
			/** The name of the contact person for the event. */
			contact_name?: string | null;
			/** The phone number of the contact person. */
			contact_phone_number?: string | null;
			/** Flag used to hide the contact person's phone number on public event pages. */
			contact_phone_private?: boolean | null;
			/** Content displayed on the public event page */
			content?: string | null;
			/** ID of the donation tracking code to be associated with ticket purchases for the event */
			donation_tracking_code_id?: string | null;
			/** Duration of the event in seconds. Updates the end_at time of the event. */
			duration?: number | null;
			/** Attribute used to set address input requirements for RSVPs */
			event_form_address?: string | null;
			/** Attribute used to set phone number input requirements for RSVPs */
			event_form_phone?: string | null;
			/** Attribute used to ask RSVPs if they want to volunteer in the public event form. */
			gather_volunteers?: boolean | null;
			/** ID of the point person assigned to RSVPs */
			point_person_id?: string | null;
			/** When true, the event is hidden in the website */
			private?: boolean | null;
			/** Automatically send person RSVPing an email */
			sends_auto_response?: boolean | null;
			/** Controls where RSVPs are shown on the event page */
			show_guests?: boolean | null;
			/** Start time of the event */
			start_at?: string | null;
			/** Time zone the event takes place in */
			time_zone?: string | null;
			/** Currency tickets are purchased in. Used only when selling tickets outside of NationBuilder */
			user_ticket_currency?: string | null;
			/** Price in cents of the ticket level. Used only when selling tickets outside of NationBuilder */
			user_ticket_price_in_cents?: number | null;
			/** URL to third-party seller where tickets are being sold. Used only when selling tickets outside of NationBuilder */
			user_ticket_purchase_url?: string | null;
			/** Flag controlling whether RSVPs will be asked to sign up for shifts during the event. */
			uses_shifts?: boolean | null;
			/** Flag controller whether tickets will be sold to people RSVPing to the event */
			uses_tickets?: boolean | null;
			/** Name of the venue */
			venue_name?: string | null;
			/** ID of the page associated with the event */
			page_id?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderEventTicketLevelIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderEventTicketLevelResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a event_ticket_level that can be both read and written. */
export type NationBuilderEventTicketLevelReadWriteAttributes = {
	/** Price of the ticket in cents, must be positive. */
	amount_in_cents?: number | null;
	/** Optional description of the ticket level displayed on event pages. */
	description?: string | null;
	/** The ID of this ticket levels event */
	event_id?: string | null;
	/** The number of tickets that can be purchased for this ticket level for the associated event across all ticket buyers */
	limit?: number | null;
	/** Name of the ticket level */
	name?: string | null;
	/** This field indicates how many tickets a ticket level purchases. This is best used when you are giving a discounted rate for couples or group tickets. */
	number?: number | null;
	/** The number of tickets already sold for this ticket level for the associated event */
	tickets_sold?: number | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderEventTicketLevelResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderEventTicketLevelReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderEventTicketLevelShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderEventTicketLevelReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderImportIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderImportResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a import. */
export type NationBuilderImportReadOnlyAttributes = {
	/** Comma separated list containing attribute names for the import. */
	content_head?: string | null;
	created_at?: string | null;
	/** Errors created during the import. */
	error_lines?: string | null;
	/** File name of the import. */
	file_name?: string | null;
	/** When the import finished. */
	finished_at?: string | null;
	/** Flag used to determine whether non-empty fields are overwritten. Defaults to false. */
	is_overwritable?: boolean | null;
	/** Number of lines in the import. */
	lines_count?: number | null;
	/** Number of successfully imported rows. */
	rows_successful?: number | null;
	/** Number of unsuccessfully imported rows. */
	rows_unsuccessful?: number | null;
	/** Number of updated rows. */
	rows_updated?: number | null;
	/** When the import started. */
	started_at?: string | null;
	/** The status of the import. */
	status?: string | null;
	/** Assign these tags to the imported signups. */
	tag_list?: string | null;
	/** The import type. */
	type?: string | null;
	updated_at?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderImportResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderImportReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderImportShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderImportReadOnlyAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** Sideloaded resources requested via the include query parameter. Each entry is a full resource object whose shape is documented under its own resource type. */
export type NationBuilderIncluded = Array<NationBuilderResource>;

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderListIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderListResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderListResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a list. */
	attributes?: {
		/** The ID of the list's author. */
		author_id?: string | null;
		/** Describes what the list is for. */
		description?: string | null;
		/** Gives edit permission to people who the list is shared. */
		is_sharing_writable?: boolean | null;
		/** The name of the custom list. */
		name?: string | null;
		/** The id of the original list this was split off from. */
		parent_id?: string | null;
		/** The person who this list is assigned to, not the author. */
		signup_id?: string | null;
		/** A unique identifier for the list. Not required for groups. */
		slug?: string | null;
		/** When the list was created. */
		created_at?: string | null;
		/** The number of signups on the list. */
		signups_count?: number | null;
		/** The last time the list was updated. */
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderListShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a list. */
		attributes?: {
			/** The ID of the list's author. */
			author_id?: string | null;
			/** Describes what the list is for. */
			description?: string | null;
			/** Gives edit permission to people who the list is shared. */
			is_sharing_writable?: boolean | null;
			/** The name of the custom list. */
			name?: string | null;
			/** The id of the original list this was split off from. */
			parent_id?: string | null;
			/** The person who this list is assigned to, not the author. */
			signup_id?: string | null;
			/** A unique identifier for the list. Not required for groups. */
			slug?: string | null;
			/** When the list was created. */
			created_at?: string | null;
			/** The number of signups on the list. */
			signups_count?: number | null;
			/** The last time the list was updated. */
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderMailingIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderMailingResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a mailing. */
export type NationBuilderMailingReadOnlyAttributes = {
	/** The broadcaster that created the mailing. */
	broadcaster_id?: string | null;
	/** When the mailing was canceled. */
	canceled_at?: string | null;
	created_at?: string | null;
	/** The list used as the source of recipients for the mailing. */
	custom_list_id?: string | null;
	/** An internal description of the email. */
	description?: string | null;
	/** The from line in an email. */
	from?: string | null;
	/** The name of the email blast */
	name?: string | null;
	/** Preheader text that is displayed in an email cient's inbox */
	preheader?: string | null;
	/** When the mailing was published. */
	published_at?: string | null;
	/** When the mailing was queued to send. */
	queued_at?: string | null;
	/** When the mailing is scheduled to be sent. */
	send_at?: string | null;
	/** A unique identifier. */
	slug?: string | null;
	/** The email's subject line. */
	subject?: string | null;
	/** Comma separated list of tags used as the source of recipients for the mailing. */
	tag_list?: string | null;
	updated_at?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderMailingResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderMailingReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderMailingShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderMailingReadOnlyAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderMembershipIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderMembershipResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderMembershipResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a membership. */
	attributes?: {
		/** When the membership expires. */
		expires_on?: string | null;
		/** Grace period to allow a signup to renew their membership after it expires. */
		grace_period_num_time_periods?: number | null;
		/** Unit of time to measure grace period. */
		grace_period_time_period_type?: string | null;
		/** The ID of the membership type. */
		membership_type_id?: string | null;
		/** The ID of the signup. */
		signup_id?: string | null;
		/** When the membership went into effect. */
		started_at?: string | null;
		/** The membership status. */
		status?: string | null;
		/** Short text explaining why the membership is at its current status. */
		status_reason?: string | null;
		created_at?: string | null;
		/** When the membership was suspended. */
		suspended_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderMembershipShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a membership. */
		attributes?: {
			/** When the membership expires. */
			expires_on?: string | null;
			/** Grace period to allow a signup to renew their membership after it expires. */
			grace_period_num_time_periods?: number | null;
			/** Unit of time to measure grace period. */
			grace_period_time_period_type?: string | null;
			/** The ID of the membership type. */
			membership_type_id?: string | null;
			/** The ID of the signup. */
			signup_id?: string | null;
			/** When the membership went into effect. */
			started_at?: string | null;
			/** The membership status. */
			status?: string | null;
			/** Short text explaining why the membership is at its current status. */
			status_reason?: string | null;
			created_at?: string | null;
			/** When the membership was suspended. */
			suspended_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderMembershipTypeIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderMembershipTypeResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderMembershipTypeResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a membership_type. */
	attributes?: {
		/** Short explanation of the membership type. */
		description?: string | null;
		/** Amount of time to warn a signup ahead of their membership expiration. */
		expiration_warning_num_time_periods?: number | null;
		/** The unit of time used for expiration_warning_num_time_periods. */
		expiration_warning_time_period_type?: string | null;
		/** Grace period to allow a signup to renew their membership after it expires. */
		grace_period_num_time_periods?: number | null;
		/** Unit of time to measure grace period. */
		grace_period_time_period_type?: string | null;
		/** Membership type name. */
		name?: string | null;
		/** The ID of the page to renew the membership. */
		page_id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderMembershipTypeShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a membership_type. */
		attributes?: {
			/** Short explanation of the membership type. */
			description?: string | null;
			/** Amount of time to warn a signup ahead of their membership expiration. */
			expiration_warning_num_time_periods?: number | null;
			/** The unit of time used for expiration_warning_num_time_periods. */
			expiration_warning_time_period_type?: string | null;
			/** Grace period to allow a signup to renew their membership after it expires. */
			grace_period_num_time_periods?: number | null;
			/** Unit of time to measure grace period. */
			grace_period_time_period_type?: string | null;
			/** Membership type name. */
			name?: string | null;
			/** The ID of the page to renew the membership. */
			page_id?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPageIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPageResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPageResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a page. */
	attributes?: {
		/** The author of the page. */
		author_id?: string | null;
		/** Longer page description used for search engine optimization. */
		excerpt?: string | null;
		/** Optional reference for pages imported from an external service. */
		external_id?: string | null;
		/** This is a header rendered above the page content. */
		headline?: string | null;
		/** The name of the page. */
		name?: string | null;
		/** The name of the type of page to create. Must be 'Basic' for this endpoint. */
		page_type_name?: string | null;
		/** The parent page ID (null for top-level pages). */
		parent_id?: string | null;
		/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
		permission_level?: string | null;
		/** The site this page belongs to. */
		site_id?: string | null;
		/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
		slug?: string | null;
		/** The page status - describing the visibility of the page. */
		status?: string | null;
		/** Brief page description seen on search engines. */
		title?: string | null;
		/** The most restrictive permission level inherited from parent pages in the hierarchy. Returns null if the page has no parent. */
		ancestors_permission_level?: string | null;
		/** The actual permission level that will be enforced for this page. This is the most restrictive level between the page itself and its ancestors, ensuring users need the highest required access level to view the page. */
		effective_permission_level?: string | null;
		/** The social sharing image uploaded to this page (null if none). */
		meta_image_url?: string | null;
		/** The parent page slug (null for top-level pages). */
		parent_slug?: string | null;
		/** When this page was published. */
		published_at?: string | null;
		/** URL to the page. */
		url_path?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPageShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a page. */
		attributes?: {
			/** The author of the page. */
			author_id?: string | null;
			/** Longer page description used for search engine optimization. */
			excerpt?: string | null;
			/** Optional reference for pages imported from an external service. */
			external_id?: string | null;
			/** This is a header rendered above the page content. */
			headline?: string | null;
			/** The name of the page. */
			name?: string | null;
			/** The name of the type of page to create. Must be 'Basic' for this endpoint. */
			page_type_name?: string | null;
			/** The parent page ID (null for top-level pages). */
			parent_id?: string | null;
			/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
			permission_level?: string | null;
			/** The site this page belongs to. */
			site_id?: string | null;
			/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
			slug?: string | null;
			/** The page status - describing the visibility of the page. */
			status?: string | null;
			/** Brief page description seen on search engines. */
			title?: string | null;
			/** The most restrictive permission level inherited from parent pages in the hierarchy. Returns null if the page has no parent. */
			ancestors_permission_level?: string | null;
			/** The actual permission level that will be enforced for this page. This is the most restrictive level between the page itself and its ancestors, ensuring users need the highest required access level to view the page. */
			effective_permission_level?: string | null;
			/** The social sharing image uploaded to this page (null if none). */
			meta_image_url?: string | null;
			/** The parent page slug (null for top-level pages). */
			parent_slug?: string | null;
			/** When this page was published. */
			published_at?: string | null;
			/** URL to the page. */
			url_path?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** JSON:API pagination links for the pages of a collection. A key whose page is unavailable, or that the server's pagination strategy does not provide, is omitted or null. */
export type NationBuilderPaginationLinks = {
	/** Link to the current page. */
	self?: string | null;
	/** Link to the first page. */
	first?: string | null;
	/** Link to the last page. */
	last?: string | null;
	/** Link to the previous page. */
	prev?: string | null;
	/** Link to the next page. */
	next?: string | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPathHistoryIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPathHistoryResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a path_history. */
export type NationBuilderPathHistoryReadOnlyAttributes = {
	/** Categorizes the path history. */
	category?: string | null;
	created_at?: string | null;
	/** The point person for the current step. */
	current_step_point_person_id?: string | null;
	/** The associated path journey. */
	path_journey_id?: string | null;
	/** The associated path journey status change. */
	path_journey_status_change_id?: string | null;
	/** The associated path step. */
	path_step_id?: string | null;
	/** The point person. */
	point_person_id?: string | null;
	/** The recruiter. */
	recruiter_id?: string | null;
	updated_at?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPathHistoryResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderPathHistoryReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPathHistoryShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderPathHistoryReadOnlyAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPathIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPathResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPathJourneyIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPathJourneyResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPathJourneyResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a path_journey. */
	attributes?: {
		/** When the current step is due. */
		current_step_due_date?: string | null;
		/** The ID of the current step. */
		current_step_id?: string | null;
		/** The point person of the current step. */
		current_step_point_person_id?: string | null;
		/** This is the description on the signup's path. */
		description?: string | null;
		/** When the path is due to be completed. */
		due_date?: string | null;
		/** The associated path. */
		path_id?: string | null;
		/** The point person of this path journey. */
		point_person_id?: string | null;
		/** The signup assigned to the path journey */
		signup_id?: string | null;
		/** Values are enabled by the path and assigned to the path journey. */
		value_amount?: string | null;
		created_at?: string | null;
		/** When the path ended. */
		ended_at?: string | null;
		/** The current path journey status. */
		journey_status?: string | null;
		/** The last time the signup moved along the path journey. */
		last_moved_at?: string | null;
		/** The ID of the status change. */
		path_journey_status_change_id?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPathJourneyShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a path_journey. */
		attributes?: {
			/** When the current step is due. */
			current_step_due_date?: string | null;
			/** The ID of the current step. */
			current_step_id?: string | null;
			/** The point person of the current step. */
			current_step_point_person_id?: string | null;
			/** This is the description on the signup's path. */
			description?: string | null;
			/** When the path is due to be completed. */
			due_date?: string | null;
			/** The associated path. */
			path_id?: string | null;
			/** The point person of this path journey. */
			point_person_id?: string | null;
			/** The signup assigned to the path journey */
			signup_id?: string | null;
			/** Values are enabled by the path and assigned to the path journey. */
			value_amount?: string | null;
			created_at?: string | null;
			/** When the path ended. */
			ended_at?: string | null;
			/** The current path journey status. */
			journey_status?: string | null;
			/** The last time the signup moved along the path journey. */
			last_moved_at?: string | null;
			/** The ID of the status change. */
			path_journey_status_change_id?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPathJourneyStatusChangeIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPathJourneyStatusChangeResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPathJourneyStatusChangeResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a path_journey_status_change. */
	attributes?: {
		/** Short name describing the status change. */
		name?: string | null;
		/** The assigned path. */
		path_id?: string | null;
		/** The intended status of the path after this status change. */
		target_status?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPathJourneyStatusChangeShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a path_journey_status_change. */
		attributes?: {
			/** Short name describing the status change. */
			name?: string | null;
			/** The assigned path. */
			path_id?: string | null;
			/** The intended status of the path after this status change. */
			target_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPathResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a path. */
	attributes?: {
		/** Default interval path is expected to be completed by when due date is enabled. */
		default_due_date_interval?: string | null;
		/** Default point person. */
		default_point_person_id?: string | null;
		/** Default value when value amount is enabled. */
		default_value_amount?: string | null;
		/** Enabled due dates for the path. */
		due_date_is_enabled?: boolean | null;
		/** Name of the path. */
		name?: string | null;
		/** Enables the path to have a value amount. */
		value_amount_is_enabled?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPathShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a path. */
		attributes?: {
			/** Default interval path is expected to be completed by when due date is enabled. */
			default_due_date_interval?: string | null;
			/** Default point person. */
			default_point_person_id?: string | null;
			/** Default value when value amount is enabled. */
			default_value_amount?: string | null;
			/** Enabled due dates for the path. */
			due_date_is_enabled?: boolean | null;
			/** Name of the path. */
			name?: string | null;
			/** Enables the path to have a value amount. */
			value_amount_is_enabled?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPathStepIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPathStepResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPathStepResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a path_step. */
	attributes?: {
		/** The default amount of time the step is due after being started. */
		default_due_date_interval?: string | null;
		/** The default point person. */
		default_point_person_id?: string | null;
		/** Name of the step. */
		name?: string | null;
		/** The path the step is assigned to. */
		path_id?: string | null;
		/** The position in the path the step belongs to. */
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPathStepShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a path_step. */
		attributes?: {
			/** The default amount of time the step is due after being started. */
			default_due_date_interval?: string | null;
			/** The default point person. */
			default_point_person_id?: string | null;
			/** Name of the step. */
			name?: string | null;
			/** The path the step is assigned to. */
			path_id?: string | null;
			/** The position in the path the step belongs to. */
			position?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPetitionIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPetitionResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a petition that can be both read and written. */
export type NationBuilderPetitionReadWriteAttributes = {
	/** Number of offline signatures to add to the signature count total. */
	additional_signatures_count?: number | null;
	/** The broadcaster that sends the autoresponse. */
	auto_response_broadcaster_id?: string | null;
	/** The content of the autoresponse email. */
	auto_response_content?: string | null;
	/** The subject in the autoresponse email. */
	auto_response_subject?: string | null;
	/** The content is rendered on the petition page. */
	content?: string | null;
	/** Ask for signers to volunteer. */
	gather_volunteers?: boolean | null;
	/** The number of signatures you want this petition to receive. */
	goal?: number | null;
	/** The intro is rendered on the petition page above the content. */
	intro?: string | null;
	/** Sends an autoresponse to a signup after signing the petition. */
	is_auto_response?: boolean | null;
	/** ID of the page associated with the petition */
	page_id?: string | null;
	/** Require or ask signers to include their address in the signature. */
	petition_form_address?: string | null;
	/** Require or ask signers to include their phone number in the signature. */
	petition_form_phone?: string | null;
	/** What you call a signature. */
	signature_name?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPetitionResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderPetitionReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPetitionShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderPetitionReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPetitionShowResponseWithRequiredSidepost = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderPetitionReadWriteAttributes | null;
	} | null;
	/** Sideloaded resources requested via the include query parameter. Each entry is a full resource object whose shape is documented under its own resource type. */
	included?: Array<{
		type?: string | null;
		id?: string | null;
		/** The read-only attributes of a page. */
		attributes?: {
			/** The author of the page. */
			author_id?: string | null;
			/** Longer page description used for search engine optimization. */
			excerpt?: string | null;
			/** Optional reference for pages imported from an external service. */
			external_id?: string | null;
			/** This is a header rendered above the page content. */
			headline?: string | null;
			/** The name of the page. */
			name?: string | null;
			/** The parent page ID (null for top-level pages). */
			parent_id?: string | null;
			/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
			permission_level?: string | null;
			/** The site this page belongs to. */
			site_id?: string | null;
			/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
			slug?: string | null;
			/** The page status - describing the visibility of the page. */
			status?: string | null;
			/** Brief page description seen on search engines. */
			title?: string | null;
			/** The most restrictive permission level inherited from parent pages in the hierarchy. Returns null if the page has no parent. */
			ancestors_permission_level?: string | null;
			/** The actual permission level that will be enforced for this page. This is the most restrictive level between the page itself and its ancestors, ensuring users need the highest required access level to view the page. */
			effective_permission_level?: string | null;
			/** The social sharing image uploaded to this page (null if none). */
			meta_image_url?: string | null;
			/** The parent page slug (null for top-level pages). */
			parent_slug?: string | null;
			/** When this page was published. */
			published_at?: string | null;
			/** URL to the page. */
			url_path?: string | null;
			/** Must be 'Petition' since this is the page associated with the petition. */
			page_type_name?: string | null;
		} | null;
		'temp-id'?: string | null;
	}> | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPetitionSignatureIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPetitionSignatureResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPetitionSignatureResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a petition_signature. */
	attributes?: {
		/** Comment left by the signup displayed with their signature on the site. */
		comment?: string | null;
		/** Private signatures are not published on the website. */
		is_private?: boolean | null;
		/** The petition this signature belongs to. */
		petition_id?: string | null;
		/** The recruiter of this signature. */
		recruiter_id?: string | null;
		/** The signup is the person that signed the petition. */
		signup_id?: string | null;
		created_at?: string | null;
		/** The associated page. */
		page_id?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPetitionSignatureShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a petition_signature. */
		attributes?: {
			/** Comment left by the signup displayed with their signature on the site. */
			comment?: string | null;
			/** Private signatures are not published on the website. */
			is_private?: boolean | null;
			/** The petition this signature belongs to. */
			petition_id?: string | null;
			/** The recruiter of this signature. */
			recruiter_id?: string | null;
			/** The signup is the person that signed the petition. */
			signup_id?: string | null;
			created_at?: string | null;
			/** The associated page. */
			page_id?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPledgeIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPledgeResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPledgeResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a pledge. */
	attributes?: {
		/** The amount of cents pledged. */
		amount_in_cents?: number | null;
		/** The author of the pledge. */
		author_id?: string | null;
		/** The associated donation tracking code. */
		donation_tracking_code_id?: string | null;
		/** Private pledges are not displayed on the site. */
		is_private?: boolean | null;
		/** The page this pledge belongs to. */
		page_id?: string | null;
		/** The recruiter of the pledge. */
		recruiter_id?: string | null;
		/** The signup is the person that made the pledge. */
		signup_id?: string | null;
		/** Formatted amount of the pledge. */
		amount?: string | null;
		/** Amount donated by the signup minus the amount pledged. */
		amount_left_in_cents?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPledgeShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a pledge. */
		attributes?: {
			/** The amount of cents pledged. */
			amount_in_cents?: number | null;
			/** The author of the pledge. */
			author_id?: string | null;
			/** The associated donation tracking code. */
			donation_tracking_code_id?: string | null;
			/** Private pledges are not displayed on the site. */
			is_private?: boolean | null;
			/** The page this pledge belongs to. */
			page_id?: string | null;
			/** The recruiter of the pledge. */
			recruiter_id?: string | null;
			/** The signup is the person that made the pledge. */
			signup_id?: string | null;
			/** Formatted amount of the pledge. */
			amount?: string | null;
			/** Amount donated by the signup minus the amount pledged. */
			amount_left_in_cents?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderPrecinctIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderPrecinctResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a precinct that can be both read and written. */
export type NationBuilderPrecinctReadWriteAttributes = {
	/** Precinct code */
	code?: string | null;
	/** Name of the precinct. */
	name?: string | null;
	/** The point person for this precinct. */
	point_person_id?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderPrecinctResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderPrecinctReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderPrecinctShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderPrecinctReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderRecurringDonationIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderRecurringDonationResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderRecurringDonationResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a recurring_donation. */
	attributes?: {
		/** The amount billed each period, in cents. Read-only once NationBuilder bills the recurring donation. */
		amount_in_cents?: number | null;
		/** A free-text description. */
		description?: string | null;
		/** The tracking code attached to the recurring donation. */
		donation_tracking_code_id?: string | null;
		/** The identifier of the recurring donation in the external billing system. */
		external_id?: string | null;
		/** How often the recurring donation is billed. Set on create only. */
		frequency?: string | null;
		/** The page the recurring donation was created on. */
		page_id?: string | null;
		/** Whether the recurring donation is hidden from public displays. */
		private?: boolean | null;
		/** The signup credited with recruiting the donor. */
		recruiter_id?: string | null;
		/** The signup the recurring donation belongs to. Set on create only. */
		signup_id?: string | null;
		/** When the recurring donation started. */
		start_date?: string | null;
		/** The status of the recurring donation. */
		status?: string | null;
		/** When the recurring donation was canceled. */
		canceled_date?: string | null;
		/** When the recurring donation was created. */
		created_at?: string | null;
		/** When the last period was paid. */
		last_pay_date?: string | null;
		/** Whether NationBuilder bills the recurring donation. Unmanaged recurring donations are billed externally. */
		managed?: boolean | null;
		/** The merchant account that bills the recurring donation. Null for unmanaged recurring donations. Read-only: which account bills a recurring donation is a transition, not an edit. */
		merchant_account_id?: string | null;
		/** When the next period is billed. Set by the billing gateway for managed recurring donations; for unmanaged ones, derived from the last recorded donation plus one period. */
		next_bill_date?: string | null;
		/** Whether each period produces a donation or an invoice. */
		payment_type?: string | null;
		/** When the recurring donation was last updated. */
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderRecurringDonationShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a recurring_donation. */
		attributes?: {
			/** The amount billed each period, in cents. Read-only once NationBuilder bills the recurring donation. */
			amount_in_cents?: number | null;
			/** A free-text description. */
			description?: string | null;
			/** The tracking code attached to the recurring donation. */
			donation_tracking_code_id?: string | null;
			/** The identifier of the recurring donation in the external billing system. */
			external_id?: string | null;
			/** How often the recurring donation is billed. Set on create only. */
			frequency?: string | null;
			/** The page the recurring donation was created on. */
			page_id?: string | null;
			/** Whether the recurring donation is hidden from public displays. */
			private?: boolean | null;
			/** The signup credited with recruiting the donor. */
			recruiter_id?: string | null;
			/** The signup the recurring donation belongs to. Set on create only. */
			signup_id?: string | null;
			/** When the recurring donation started. */
			start_date?: string | null;
			/** The status of the recurring donation. */
			status?: string | null;
			/** When the recurring donation was canceled. */
			canceled_date?: string | null;
			/** When the recurring donation was created. */
			created_at?: string | null;
			/** When the last period was paid. */
			last_pay_date?: string | null;
			/** Whether NationBuilder bills the recurring donation. Unmanaged recurring donations are billed externally. */
			managed?: boolean | null;
			/** The merchant account that bills the recurring donation. Null for unmanaged recurring donations. Read-only: which account bills a recurring donation is a transition, not an edit. */
			merchant_account_id?: string | null;
			/** When the next period is billed. Set by the billing gateway for managed recurring donations; for unmanaged ones, derived from the last recorded donation plus one period. */
			next_bill_date?: string | null;
			/** Whether each period produces a donation or an invoice. */
			payment_type?: string | null;
			/** When the recurring donation was last updated. */
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderRelationshipIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderRelationshipResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderRelationshipResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a relationship. */
	attributes?: {
		/** The first signup listed in the relationship. */
		first_signup_id?: string | null;
		/** Describes the relationship as first_signup-second_signup. */
		relationship_type?: string | null;
		/** The second signup listed in the relationship. */
		second_signup_id?: string | null;
		/** Optional description to provide to the relationship. */
		title?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderRelationshipShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a relationship. */
		attributes?: {
			/** The first signup listed in the relationship. */
			first_signup_id?: string | null;
			/** Describes the relationship as first_signup-second_signup. */
			relationship_type?: string | null;
			/** The second signup listed in the relationship. */
			second_signup_id?: string | null;
			/** Optional description to provide to the relationship. */
			title?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderResource = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The attributes of the resource, as documented for its resource type. */
	attributes?: Record<string, NationBuilderJsonValue> | null;
	/** References from this resource to other resources in the document. */
	relationships?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSignupIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSignupResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSignupProfileIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSignupProfileResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a signup_profile that can be both read and written. */
export type NationBuilderSignupProfileReadWriteAttributes = {
	/** Content displayed on the profile page. */
	bio?: string | null;
	/** The signup that belongs to this profile. */
	signup_id?: string | null;
	/** Website belonging to the profile. Rendered alongside the bio. */
	website?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSignupProfileResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderSignupProfileReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSignupProfileShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderSignupProfileReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSignupResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a signup. */
	attributes?: {
		/** ID of the person interacting with the signup in the control panel. */
		author_id?: string | null;
		/** When can this signup be contacted? */
		availability?: string | null;
		/** When the signup was banned. */
		banned_at?: string | null;
		/** The date the signup was born. */
		born_at?: string | null;
		/** The amount of political capital this signup has accrued */
		capital_amount_in_cents?: number | null;
		/** The name of the church the signup belongs to. */
		church?: string | null;
		/** The city district code the signup belongs to. */
		city_district?: string | null;
		/** Political district. */
		city_sub_district?: string | null;
		/** The ID of the CiviCRM account the signup is associated with. */
		civicrm_id?: string | null;
		/** Name of the associated contact status. */
		contact_status?: string | null;
		/** Integer representing if the signup can vote. 1=can vote, -1=can't vote. */
		could_vote_status?: number | null;
		/** The county district the signup belongs to. */
		county_district?: string | null;
		/** The ID of the county voter file belonging to the signup. */
		county_file_id?: string | null;
		/** Values for nation-defined fields on signup */
		custom_values?: Record<string, NationBuilderJsonValue> | null;
		/** The ID of the associated Datatrust account. */
		datatrust_id?: string | null;
		/** Single letter representation of demographic. */
		demo?: string | null;
		/** Signup has asked not to be contacted via phone call. */
		do_not_call?: boolean | null;
		/** Signup has asked not to be contacted. */
		do_not_contact?: boolean | null;
		/** Sum of donations made by the signup. */
		donations_amount_in_cents?: number | null;
		/** Sum of donations made by the signup in the current cycle. */
		donations_amount_this_cycle_in_cents?: number | null;
		/** Number of donations made by the signup. */
		donations_count?: number | null;
		/** Number of donations made by the signup in the current cycle. */
		donations_count_this_cycle?: number | null;
		/** Sum of pledges made by the signup. */
		donations_pledged_amount_in_cents?: number | null;
		/** Sum of donations raised by the signup. */
		donations_raised_amount_in_cents?: number | null;
		/** Sum of donations raised by the signup in the current cycle. */
		donations_raised_amount_this_cycle_in_cents?: number | null;
		/** Number of donations raised by this signup. */
		donations_raised_count?: number | null;
		/** Number of donations raised by this signup in the current cycle. */
		donations_raised_count_this_cycle?: number | null;
		/** Sum of donations that need to be raised. */
		donations_to_raise_amount_in_cents?: number | null;
		/** The Catalist ID associated with the signup. */
		dw_id?: string | null;
		/** The signup's email address. */
		email?: string | null;
		/** Email address 1 for the signup. */
		email1?: string | null;
		/** Email address 1 is not emailable. */
		email1_is_bad?: boolean | null;
		/** Email address 2 for the signup. */
		email2?: string | null;
		/** Email address 2 is not emailable. */
		email2_is_bad?: boolean | null;
		/** Email address 3 for the signup. */
		email3?: string | null;
		/** Email address 3 is not emailable. */
		email3_is_bad?: boolean | null;
		/** Email address 4 for the signup. */
		email4?: string | null;
		/** Email address 4 is not emailable. */
		email4_is_bad?: boolean | null;
		/** The signup has opted in to receive emails. */
		email_opt_in?: boolean | null;
		/** The signup's employer. */
		employer?: string | null;
		/** Signup's ethnicity. */
		ethnicity?: string | null;
		/** A unique identifier from a third party. */
		external_id?: string | null;
		/** Signup's fax number. */
		fax_number?: string | null;
		/** Federal voting district the signup belongs to. */
		federal_district?: string | null;
		/** Is the signup on the federal do not call list? */
		federal_donotcall?: boolean | null;
		/** Fire district, only available in a voter file import. */
		fire_district?: string | null;
		/** The first time the signup made a donation. */
		first_donated_at?: string | null;
		/** The first time the signup fundraised. */
		first_fundraised_at?: string | null;
		/** Signup's first name. */
		first_name?: string | null;
		/** The first time the signup was marked as a prospect. */
		first_prospect_at?: string | null;
		/** The first time the signup recruited another signup. */
		first_recruited_at?: string | null;
		/** The first time the signup was marked as a supporter. */
		first_supporter_at?: string | null;
		/** The first time the signup volunteered. */
		first_volunteer_at?: string | null;
		/** The id of the import that added the signup. */
		import_id?: string | null;
		/** Single letter representation of the signup's inferred political party. */
		inferred_party?: string | null;
		/** The signup's inferred support level. 1=very strong support and 5=very strong opposition. */
		inferred_support_level?: number | null;
		/** The signup is deceased. */
		is_deceased?: boolean | null;
		/** The signup is a fundraiser. */
		is_fundraiser?: boolean | null;
		/** Ignore donation limits for this signup. */
		is_ignore_donation_limits?: boolean | null;
		/** The signup can appear on leaderboards. */
		is_leaderboardable?: boolean | null;
		/** The signup's mobile number is bad. */
		is_mobile_bad?: boolean | null;
		/** The signup could be a duplicate. */
		is_possible_duplicate?: boolean | null;
		/** The signup's profile is private. */
		is_profile_private?: boolean | null;
		/** The profile is searchable. */
		is_profile_searchable?: boolean | null;
		/** The signup is a prospect. */
		is_prospect?: boolean | null;
		/** The signup is a supporter. */
		is_supporter?: boolean | null;
		/** Survey questions are private for this signup. */
		is_survey_question_private?: boolean | null;
		/** The signup is a volunteer in your nation. */
		is_volunteer?: boolean | null;
		/** Judicial district, only available in a voter file import. */
		judicial_district?: string | null;
		/** British voting district. */
		labour_region?: string | null;
		/** The primary language of the signup. */
		language?: string | null;
		/** ID of the last call made to the signup. */
		last_call_id?: string | null;
		/** The last time the signup was contacted. */
		last_contacted_at?: string | null;
		/** The ID of the user that last contacted the signup. */
		last_contacted_by_id?: string | null;
		/** The last time the signup donated. */
		last_donated_at?: string | null;
		/** The last time the signup fundraised. */
		last_fundraised_at?: string | null;
		/** The signup's last name. */
		last_name?: string | null;
		/** The last time the signup violated a rule. */
		last_rule_violation_at?: string | null;
		/** The signup's legal name. */
		legal_name?: string | null;
		/** Letter code representing the signup\s language. */
		locale?: string | null;
		/** Single letter representation of the signup's marital status. */
		marital_status?: string | null;
		/** Signup's middle name. */
		middle_name?: string | null;
		/** The signup's cell phone number. */
		mobile_number?: string | null;
		/** The signup has opted in to mobile phone contact. */
		mobile_opt_in?: boolean | null;
		/** ID from associated NGP account. */
		ngp_id?: string | null;
		/** Important information to remember about the signup. */
		note?: string | null;
		/** The signup's occupation. */
		occupation?: string | null;
		/** Signup's parent ID. */
		parent_id?: string | null;
		/** Single letter abbreviation for political party. */
		party?: string | null;
		/** Political party membership. */
		party_member?: boolean | null;
		/** PoliticalFORCE ID. */
		pf_strat_id?: string | null;
		/** Signup's phone number. */
		phone_number?: string | null;
		/** Best time to contact the signup. */
		phone_time?: string | null;
		/** Voting precinct the signup belongs to. */
		precinct_id?: string | null;
		/** Signup's prefix. */
		prefix?: string | null;
		/** Single letter representing the signup's previous political party affiliation. */
		previous_party?: string | null;
		/** The email column containing the primary email of the signup. */
		primary_email_id?: number | null;
		/** Priority level of the signup. */
		priority_level?: number | null;
		/** The contents of the signup's profile. */
		profile_content?: string | null;
		/** Headline of the signup's profile. */
		profile_headline?: string | null;
		/** Amount of social capital received. */
		received_capital_amount_in_cents?: number | null;
		/** ID of the signup's recruiter (also a signup). */
		recruiter_id?: string | null;
		/** When was the signup registered. */
		registered_at?: string | null;
		/** Signup's religion. */
		religion?: string | null;
		/** RNC ID. */
		rnc_id?: string | null;
		/** RNC registration ID. */
		rnc_regid?: string | null;
		/** Number of rules the signup has violated. */
		rule_violations_count?: number | null;
		/** ID of the associated Salesforce account. */
		salesforce_id?: string | null;
		/** School district the signup belongs to. */
		school_district?: string | null;
		/** School sub-district the signup belongs to. */
		school_sub_district?: string | null;
		/** Must be a single letter: M, F, or O (male, female, or other). */
		sex?: string | null;
		/** Indicates whether the record represents a person or an organization. Must be a single digit: 0 or 1 (0=person, 1=organization). */
		signup_type?: number | null;
		/** Amount of social capital spent. */
		spent_capital_amount_in_cents?: number | null;
		/** Unique identifier if mapped with the registered state field. May be zero filled to number of digits defined by state. */
		state_file_id?: string | null;
		/** The state lower voting district. */
		state_lower_district?: string | null;
		/** The state upper voting district. */
		state_upper_district?: string | null;
		/** The address submitted by the signup. */
		submitted_address?: string | null;
		/** Signup's suffix. */
		suffix?: string | null;
		/** A number from 1-5. 1=very strong support and 5=very strong opposition. */
		support_level?: number | null;
		/** The supranational voting district. */
		supranational_district?: string | null;
		/** Township, only available in a voter file import. */
		township?: string | null;
		/** When the signup unsubscribed. */
		unsubscribed_at?: string | null;
		/** Signup's username. */
		username?: string | null;
		/** ID of the associated VAN account. */
		van_id?: string | null;
		/** Village district, only available in a voter file import. */
		village_district?: string | null;
		/** Ward, only available in a voter file import. */
		ward?: string | null;
		/** Number of warnings given to the signup. */
		warnings_count?: number | null;
		/** Signup's work phone number. */
		work_phone_number?: string | null;
		created_at?: string | null;
		/** Whether email address 1 is marked as bounced. */
		email1_is_bouncing?: boolean | null;
		/** Whether email address 2 is marked as bounced. */
		email2_is_bouncing?: boolean | null;
		/** Whether email address 3 is marked as bounced. */
		email3_is_bouncing?: boolean | null;
		/** Whether email address 4 is marked as bounced. */
		email4_is_bouncing?: boolean | null;
		/** Signup's full name. */
		full_name?: string | null;
		/** Is the signup a control panel user */
		is_cpu?: boolean | null;
		/** The signup is a donor. */
		is_donor?: boolean | null;
		/** Last time the note was updated. */
		note_updated_at?: string | null;
		/** The last time the priority level changed. */
		priority_level_changed_at?: string | null;
		/** HTML formatted version of the signup's profile contents. */
		profile_content_html?: string | null;
		/** When the signups support level changed. */
		support_level_changed_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSignupShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a signup. */
		attributes?: {
			/** ID of the person interacting with the signup in the control panel. */
			author_id?: string | null;
			/** When can this signup be contacted? */
			availability?: string | null;
			/** When the signup was banned. */
			banned_at?: string | null;
			/** The date the signup was born. */
			born_at?: string | null;
			/** The amount of political capital this signup has accrued */
			capital_amount_in_cents?: number | null;
			/** The name of the church the signup belongs to. */
			church?: string | null;
			/** The city district code the signup belongs to. */
			city_district?: string | null;
			/** Political district. */
			city_sub_district?: string | null;
			/** The ID of the CiviCRM account the signup is associated with. */
			civicrm_id?: string | null;
			/** Name of the associated contact status. */
			contact_status?: string | null;
			/** Integer representing if the signup can vote. 1=can vote, -1=can't vote. */
			could_vote_status?: number | null;
			/** The county district the signup belongs to. */
			county_district?: string | null;
			/** The ID of the county voter file belonging to the signup. */
			county_file_id?: string | null;
			/** Values for nation-defined fields on signup */
			custom_values?: Record<string, NationBuilderJsonValue> | null;
			/** The ID of the associated Datatrust account. */
			datatrust_id?: string | null;
			/** Single letter representation of demographic. */
			demo?: string | null;
			/** Signup has asked not to be contacted via phone call. */
			do_not_call?: boolean | null;
			/** Signup has asked not to be contacted. */
			do_not_contact?: boolean | null;
			/** Sum of donations made by the signup. */
			donations_amount_in_cents?: number | null;
			/** Sum of donations made by the signup in the current cycle. */
			donations_amount_this_cycle_in_cents?: number | null;
			/** Number of donations made by the signup. */
			donations_count?: number | null;
			/** Number of donations made by the signup in the current cycle. */
			donations_count_this_cycle?: number | null;
			/** Sum of pledges made by the signup. */
			donations_pledged_amount_in_cents?: number | null;
			/** Sum of donations raised by the signup. */
			donations_raised_amount_in_cents?: number | null;
			/** Sum of donations raised by the signup in the current cycle. */
			donations_raised_amount_this_cycle_in_cents?: number | null;
			/** Number of donations raised by this signup. */
			donations_raised_count?: number | null;
			/** Number of donations raised by this signup in the current cycle. */
			donations_raised_count_this_cycle?: number | null;
			/** Sum of donations that need to be raised. */
			donations_to_raise_amount_in_cents?: number | null;
			/** The Catalist ID associated with the signup. */
			dw_id?: string | null;
			/** The signup's email address. */
			email?: string | null;
			/** Email address 1 for the signup. */
			email1?: string | null;
			/** Email address 1 is not emailable. */
			email1_is_bad?: boolean | null;
			/** Email address 2 for the signup. */
			email2?: string | null;
			/** Email address 2 is not emailable. */
			email2_is_bad?: boolean | null;
			/** Email address 3 for the signup. */
			email3?: string | null;
			/** Email address 3 is not emailable. */
			email3_is_bad?: boolean | null;
			/** Email address 4 for the signup. */
			email4?: string | null;
			/** Email address 4 is not emailable. */
			email4_is_bad?: boolean | null;
			/** The signup has opted in to receive emails. */
			email_opt_in?: boolean | null;
			/** The signup's employer. */
			employer?: string | null;
			/** Signup's ethnicity. */
			ethnicity?: string | null;
			/** A unique identifier from a third party. */
			external_id?: string | null;
			/** Signup's fax number. */
			fax_number?: string | null;
			/** Federal voting district the signup belongs to. */
			federal_district?: string | null;
			/** Is the signup on the federal do not call list? */
			federal_donotcall?: boolean | null;
			/** Fire district, only available in a voter file import. */
			fire_district?: string | null;
			/** The first time the signup made a donation. */
			first_donated_at?: string | null;
			/** The first time the signup fundraised. */
			first_fundraised_at?: string | null;
			/** Signup's first name. */
			first_name?: string | null;
			/** The first time the signup was marked as a prospect. */
			first_prospect_at?: string | null;
			/** The first time the signup recruited another signup. */
			first_recruited_at?: string | null;
			/** The first time the signup was marked as a supporter. */
			first_supporter_at?: string | null;
			/** The first time the signup volunteered. */
			first_volunteer_at?: string | null;
			/** The id of the import that added the signup. */
			import_id?: string | null;
			/** Single letter representation of the signup's inferred political party. */
			inferred_party?: string | null;
			/** The signup's inferred support level. 1=very strong support and 5=very strong opposition. */
			inferred_support_level?: number | null;
			/** The signup is deceased. */
			is_deceased?: boolean | null;
			/** The signup is a fundraiser. */
			is_fundraiser?: boolean | null;
			/** Ignore donation limits for this signup. */
			is_ignore_donation_limits?: boolean | null;
			/** The signup can appear on leaderboards. */
			is_leaderboardable?: boolean | null;
			/** The signup's mobile number is bad. */
			is_mobile_bad?: boolean | null;
			/** The signup could be a duplicate. */
			is_possible_duplicate?: boolean | null;
			/** The signup's profile is private. */
			is_profile_private?: boolean | null;
			/** The profile is searchable. */
			is_profile_searchable?: boolean | null;
			/** The signup is a prospect. */
			is_prospect?: boolean | null;
			/** The signup is a supporter. */
			is_supporter?: boolean | null;
			/** Survey questions are private for this signup. */
			is_survey_question_private?: boolean | null;
			/** The signup is a volunteer in your nation. */
			is_volunteer?: boolean | null;
			/** Judicial district, only available in a voter file import. */
			judicial_district?: string | null;
			/** British voting district. */
			labour_region?: string | null;
			/** The primary language of the signup. */
			language?: string | null;
			/** ID of the last call made to the signup. */
			last_call_id?: string | null;
			/** The last time the signup was contacted. */
			last_contacted_at?: string | null;
			/** The ID of the user that last contacted the signup. */
			last_contacted_by_id?: string | null;
			/** The last time the signup donated. */
			last_donated_at?: string | null;
			/** The last time the signup fundraised. */
			last_fundraised_at?: string | null;
			/** The signup's last name. */
			last_name?: string | null;
			/** The last time the signup violated a rule. */
			last_rule_violation_at?: string | null;
			/** The signup's legal name. */
			legal_name?: string | null;
			/** Letter code representing the signup\s language. */
			locale?: string | null;
			/** Single letter representation of the signup's marital status. */
			marital_status?: string | null;
			/** Signup's middle name. */
			middle_name?: string | null;
			/** The signup's cell phone number. */
			mobile_number?: string | null;
			/** The signup has opted in to mobile phone contact. */
			mobile_opt_in?: boolean | null;
			/** ID from associated NGP account. */
			ngp_id?: string | null;
			/** Important information to remember about the signup. */
			note?: string | null;
			/** The signup's occupation. */
			occupation?: string | null;
			/** Signup's parent ID. */
			parent_id?: string | null;
			/** Single letter abbreviation for political party. */
			party?: string | null;
			/** Political party membership. */
			party_member?: boolean | null;
			/** PoliticalFORCE ID. */
			pf_strat_id?: string | null;
			/** Signup's phone number. */
			phone_number?: string | null;
			/** Best time to contact the signup. */
			phone_time?: string | null;
			/** Voting precinct the signup belongs to. */
			precinct_id?: string | null;
			/** Signup's prefix. */
			prefix?: string | null;
			/** Single letter representing the signup's previous political party affiliation. */
			previous_party?: string | null;
			/** The email column containing the primary email of the signup. */
			primary_email_id?: number | null;
			/** Priority level of the signup. */
			priority_level?: number | null;
			/** The contents of the signup's profile. */
			profile_content?: string | null;
			/** Headline of the signup's profile. */
			profile_headline?: string | null;
			/** Amount of social capital received. */
			received_capital_amount_in_cents?: number | null;
			/** ID of the signup's recruiter (also a signup). */
			recruiter_id?: string | null;
			/** When was the signup registered. */
			registered_at?: string | null;
			/** Signup's religion. */
			religion?: string | null;
			/** RNC ID. */
			rnc_id?: string | null;
			/** RNC registration ID. */
			rnc_regid?: string | null;
			/** Number of rules the signup has violated. */
			rule_violations_count?: number | null;
			/** ID of the associated Salesforce account. */
			salesforce_id?: string | null;
			/** School district the signup belongs to. */
			school_district?: string | null;
			/** School sub-district the signup belongs to. */
			school_sub_district?: string | null;
			/** Must be a single letter: M, F, or O (male, female, or other). */
			sex?: string | null;
			/** Indicates whether the record represents a person or an organization. Must be a single digit: 0 or 1 (0=person, 1=organization). */
			signup_type?: number | null;
			/** Amount of social capital spent. */
			spent_capital_amount_in_cents?: number | null;
			/** Unique identifier if mapped with the registered state field. May be zero filled to number of digits defined by state. */
			state_file_id?: string | null;
			/** The state lower voting district. */
			state_lower_district?: string | null;
			/** The state upper voting district. */
			state_upper_district?: string | null;
			/** The address submitted by the signup. */
			submitted_address?: string | null;
			/** Signup's suffix. */
			suffix?: string | null;
			/** A number from 1-5. 1=very strong support and 5=very strong opposition. */
			support_level?: number | null;
			/** The supranational voting district. */
			supranational_district?: string | null;
			/** Township, only available in a voter file import. */
			township?: string | null;
			/** When the signup unsubscribed. */
			unsubscribed_at?: string | null;
			/** Signup's username. */
			username?: string | null;
			/** ID of the associated VAN account. */
			van_id?: string | null;
			/** Village district, only available in a voter file import. */
			village_district?: string | null;
			/** Ward, only available in a voter file import. */
			ward?: string | null;
			/** Number of warnings given to the signup. */
			warnings_count?: number | null;
			/** Signup's work phone number. */
			work_phone_number?: string | null;
			created_at?: string | null;
			/** Whether email address 1 is marked as bounced. */
			email1_is_bouncing?: boolean | null;
			/** Whether email address 2 is marked as bounced. */
			email2_is_bouncing?: boolean | null;
			/** Whether email address 3 is marked as bounced. */
			email3_is_bouncing?: boolean | null;
			/** Whether email address 4 is marked as bounced. */
			email4_is_bouncing?: boolean | null;
			/** Signup's full name. */
			full_name?: string | null;
			/** Is the signup a control panel user */
			is_cpu?: boolean | null;
			/** The signup is a donor. */
			is_donor?: boolean | null;
			/** Last time the note was updated. */
			note_updated_at?: string | null;
			/** The last time the priority level changed. */
			priority_level_changed_at?: string | null;
			/** HTML formatted version of the signup's profile contents. */
			profile_content_html?: string | null;
			/** When the signups support level changed. */
			support_level_changed_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSignupTagIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSignupTagResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSignupTagResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a signup_tag. */
	attributes?: {
		/** Must be a unique, case-insensitive string */
		name?: string | null;
		/** This tag was shared from another nation. */
		from_sharing_nation?: boolean | null;
		/** The tag was created from an import. */
		imported?: boolean | null;
		/** This tag is shared with other nations. */
		shared_with_nations?: boolean | null;
		/** The number of signup taggings associated with this tag. */
		taggings_count?: number | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSignupTagShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a signup_tag. */
		attributes?: {
			/** Must be a unique, case-insensitive string */
			name?: string | null;
			/** This tag was shared from another nation. */
			from_sharing_nation?: boolean | null;
			/** The tag was created from an import. */
			imported?: boolean | null;
			/** This tag is shared with other nations. */
			shared_with_nations?: boolean | null;
			/** The number of signup taggings associated with this tag. */
			taggings_count?: number | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSignupTaggingIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSignupTaggingResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSignupTaggingResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a signup_tagging. */
	attributes?: {
		/** The signup that was tagged. */
		signup_id?: string | null;
		/** The tag assigned to the signup. */
		tag_id?: string | null;
		created_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSignupTaggingShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a signup_tagging. */
		attributes?: {
			/** The signup that was tagged. */
			signup_id?: string | null;
			/** The tag assigned to the signup. */
			tag_id?: string | null;
			created_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSiteIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSiteResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The read-only attributes of a site. */
export type NationBuilderSiteReadOnlyAttributes = {
	/** Custom domain the site is pointing to. */
	domain?: string | null;
	/** The name of the site. */
	name?: string | null;
	/** Unique identifier included in the url. */
	slug?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSiteResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderSiteReadOnlyAttributes | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSuggestionBoxIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSuggestionBoxResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSuggestionBoxResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a suggestion_box. */
	attributes?: {
		/** Allow image attachments for submissions */
		allow_image?: boolean | null;
		/** Broadcaster ID for automatic thank you responses when suggestions are submitted */
		auto_response_broadcaster?: string | null;
		/** Instructions or description for this SuggestionBox */
		content?: string | null;
		/** Client-provided idempotency key stored on the related Page (unique across pages). */
		external_id?: string | null;
		/** Page headline. If not provided, will default to name */
		headline?: string | null;
		/** Page name for this SuggestionBox */
		name?: string | null;
		/** Broadcaster ID for official response notifications to suggestion authors */
		official_response_notification_broadcaster?: string | null;
		/** Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox */
		point_person_id?: string | null;
		/** Require image attachments for submissions */
		require_image?: boolean | null;
		/** Broadcaster ID for community response notifications */
		response_notification_broadcaster?: string | null;
		/** Whether to send automatic thank you email responses when suggestions are submitted */
		send_auto_responses?: boolean | null;
		/** Whether to send automatic email notifications to suggestion authors when officials provide answers/responses. When true, allows the notify_followers parameter to trigger email notifications when providing official responses to suggestions. */
		send_official_response_notifications?: boolean | null;
		/** Whether to send emails to suggestion authors when other users respond to suggestions */
		send_response_notifications?: boolean | null;
		/** Site where this content will be published */
		site_id?: string | null;
		/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
		slug?: string | null;
		/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
		status?: string | null;
		/** Comma-separated list of tags to be used for categorizing Suggestions */
		tag_list?: string | null;
		/** Page title. If not provided, or set to empty, will default to "name - site.name" */
		title?: string | null;
		created_at?: string | null;
		/** Associated page ID (read-only) */
		page_id?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSuggestionBoxShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a suggestion_box. */
		attributes?: {
			/** Allow image attachments for submissions */
			allow_image?: boolean | null;
			/** Broadcaster ID for automatic thank you responses when suggestions are submitted */
			auto_response_broadcaster?: string | null;
			/** Instructions or description for this SuggestionBox */
			content?: string | null;
			/** Client-provided idempotency key stored on the related Page (unique across pages). */
			external_id?: string | null;
			/** Page headline. If not provided, will default to name */
			headline?: string | null;
			/** Page name for this SuggestionBox */
			name?: string | null;
			/** Broadcaster ID for official response notifications to suggestion authors */
			official_response_notification_broadcaster?: string | null;
			/** Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox */
			point_person_id?: string | null;
			/** Require image attachments for submissions */
			require_image?: boolean | null;
			/** Broadcaster ID for community response notifications */
			response_notification_broadcaster?: string | null;
			/** Whether to send automatic thank you email responses when suggestions are submitted */
			send_auto_responses?: boolean | null;
			/** Whether to send automatic email notifications to suggestion authors when officials provide answers/responses. When true, allows the notify_followers parameter to trigger email notifications when providing official responses to suggestions. */
			send_official_response_notifications?: boolean | null;
			/** Whether to send emails to suggestion authors when other users respond to suggestions */
			send_response_notifications?: boolean | null;
			/** Site where this content will be published */
			site_id?: string | null;
			/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
			slug?: string | null;
			/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
			status?: string | null;
			/** Comma-separated list of tags to be used for categorizing Suggestions */
			tag_list?: string | null;
			/** Page title. If not provided, or set to empty, will default to "name - site.name" */
			title?: string | null;
			created_at?: string | null;
			/** Associated page ID (read-only) */
			page_id?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSuggestionIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSuggestionResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSuggestionResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a suggestion. */
	attributes?: {
		/** Text content of the Suggestion (labeled "Further explanation" in the UI) */
		content?: string | null;
		/** Client-provided idempotency key stored on the related Page (unique across pages). */
		external_id?: string | null;
		/** Page headline for this Suggestion */
		headline?: string | null;
		/** Official response to the suggestion. Can be used alone or combined with `response_type_id` to provide both a status update and detailed explanation. */
		official_response?: string | null;
		/** Signup ID of the person who recruited the Suggestion author */
		recruiter_id?: string | null;
		/** Timestamp when the suggestion was responded to. Automatically set when `response` or `response_type_id` is first added. */
		responded_at?: string | null;
		/** Signup ID of the person who provided the response */
		response_author_id?: string | null;
		/** Status/stage of the suggestion in the review process. Response types: 0=Not Planned, 1=Considering, 2=Planned, 3=Started, 4=Completed, 5=Incomplete, 6=Duplicate, 7=Submitted (default/no response). A suggestion is considered "responded to" if it has `response` text OR a non-7 `response_type_id`. */
		response_type_id?: number | null;
		/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
		slug?: string | null;
		/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
		status?: string | null;
		/** SuggestionBox to which this Suggestion will be submitted */
		suggestion_box_id?: string | null;
		created_at?: string | null;
		/** Whether this Suggestion includes an image */
		has_image?: boolean | null;
		/** Whether this Suggestion has been responded to. A suggestion is considered "responded to" if it has `response` text OR `response_type_id` is not 7 (Submitted). */
		is_responded?: boolean | null;
		/** Associated page ID (read-only) */
		page_id?: string | null;
		/** Site where this Suggestion is published (inherited from SuggestionBox) */
		site_id?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSuggestionShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a suggestion. */
		attributes?: {
			/** Text content of the Suggestion (labeled "Further explanation" in the UI) */
			content?: string | null;
			/** Client-provided idempotency key stored on the related Page (unique across pages). */
			external_id?: string | null;
			/** Page headline for this Suggestion */
			headline?: string | null;
			/** Official response to the suggestion. Can be used alone or combined with `response_type_id` to provide both a status update and detailed explanation. */
			official_response?: string | null;
			/** Signup ID of the person who recruited the Suggestion author */
			recruiter_id?: string | null;
			/** Timestamp when the suggestion was responded to. Automatically set when `response` or `response_type_id` is first added. */
			responded_at?: string | null;
			/** Signup ID of the person who provided the response */
			response_author_id?: string | null;
			/** Status/stage of the suggestion in the review process. Response types: 0=Not Planned, 1=Considering, 2=Planned, 3=Started, 4=Completed, 5=Incomplete, 6=Duplicate, 7=Submitted (default/no response). A suggestion is considered "responded to" if it has `response` text OR a non-7 `response_type_id`. */
			response_type_id?: number | null;
			/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
			slug?: string | null;
			/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
			status?: string | null;
			/** SuggestionBox to which this Suggestion will be submitted */
			suggestion_box_id?: string | null;
			created_at?: string | null;
			/** Whether this Suggestion includes an image */
			has_image?: boolean | null;
			/** Whether this Suggestion has been responded to. A suggestion is considered "responded to" if it has `response` text OR `response_type_id` is not 7 (Submitted). */
			is_responded?: boolean | null;
			/** Associated page ID (read-only) */
			page_id?: string | null;
			/** Site where this Suggestion is published (inherited from SuggestionBox) */
			site_id?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSurveyIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSurveyResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSurveyQuestionIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSurveyQuestionResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSurveyQuestionPossibleResponseIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSurveyQuestionPossibleResponseResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSurveyQuestionPossibleResponseResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a survey_question_possible_response. */
	attributes?: {
		/** The response to the question. */
		name?: string | null;
		/** A message to display after the response is selected. */
		outro?: string | null;
		/** The position this response appears in the list of responses. */
		position?: number | null;
		/** The survey question this response belongs to. */
		survey_question_id?: string | null;
		/** List of tags to assign the signup after selecting this response. */
		tag_list?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSurveyQuestionPossibleResponseShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a survey_question_possible_response. */
		attributes?: {
			/** The response to the question. */
			name?: string | null;
			/** A message to display after the response is selected. */
			outro?: string | null;
			/** The position this response appears in the list of responses. */
			position?: number | null;
			/** The survey question this response belongs to. */
			survey_question_id?: string | null;
			/** List of tags to assign the signup after selecting this response. */
			tag_list?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSurveyQuestionResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a survey_question. */
	attributes?: {
		/** The question being asked. */
		content?: string | null;
		/** Short description of the question. */
		intro?: string | null;
		/** Displays responses in random order. */
		is_randomized?: boolean | null;
		/** The format of this question. */
		question_format?: string | null;
		/** Unique identifier for the survey question. Has a maximum length of 20 characters. */
		slug?: string | null;
		status?: string | null;
		/** The survey this question belongs to. */
		survey_id?: string | null;
		/** Tags to add to the signup after answering the question. */
		tag_list?: string | null;
		created_at?: string | null;
		/** The position this question appears in the list of survey questions. */
		position?: number | null;
		/** When the question was published. */
		published_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderSurveyQuestionResponseIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderSurveyQuestionResponseResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSurveyQuestionResponseResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a survey_question_response. */
	attributes?: {
		/** The author of this response. */
		author_id?: string | null;
		/** The response to a text question. */
		content?: string | null;
		/** The format of the question. */
		question_format?: string | null;
		/** The signup that answered the survey. */
		signup_id?: string | null;
		/** The survey question this response belongs to. */
		survey_question_id?: string | null;
		/** The response chosen by the signup. */
		survey_question_possible_response_id?: string | null;
		created_at?: string | null;
		is_skipped?: boolean | null;
		/** The page the survey belongs to, if any */
		page_id?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSurveyQuestionResponseShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a survey_question_response. */
		attributes?: {
			/** The author of this response. */
			author_id?: string | null;
			/** The response to a text question. */
			content?: string | null;
			/** The format of the question. */
			question_format?: string | null;
			/** The signup that answered the survey. */
			signup_id?: string | null;
			/** The survey question this response belongs to. */
			survey_question_id?: string | null;
			/** The response chosen by the signup. */
			survey_question_possible_response_id?: string | null;
			created_at?: string | null;
			is_skipped?: boolean | null;
			/** The page the survey belongs to, if any */
			page_id?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSurveyQuestionShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a survey_question. */
		attributes?: {
			/** The question being asked. */
			content?: string | null;
			/** Short description of the question. */
			intro?: string | null;
			/** Displays responses in random order. */
			is_randomized?: boolean | null;
			/** The format of this question. */
			question_format?: string | null;
			/** Unique identifier for the survey question. Has a maximum length of 20 characters. */
			slug?: string | null;
			status?: string | null;
			/** The survey this question belongs to. */
			survey_id?: string | null;
			/** Tags to add to the signup after answering the question. */
			tag_list?: string | null;
			created_at?: string | null;
			/** The position this question appears in the list of survey questions. */
			position?: number | null;
			/** When the question was published. */
			published_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderSurveyResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	/** The read-only attributes of a survey. */
	attributes?: {
		/** The name of the survey. */
		name?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderSurveyShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		/** The read-only attributes of a survey. */
		attributes?: {
			/** The name of the survey. */
			name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The JSON:API top-level document shape for paginated collection responses, with resource objects under data and pagination links. */
export type NationBuilderVoterIndexResponse = {
	/** The page of resource objects for this collection; each resource binds its concrete item schema here via allOf composition. */
	data?: Array<NationBuilderVoterResponseData> | null;
	links?: NationBuilderPaginationLinks | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document, such as requested statistics. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

/** The attributes of a voter that can be both read and written. */
export type NationBuilderVoterReadWriteAttributes = {
	/** The voter voted via absentee ballot. */
	is_absentee_voter?: boolean | null;
	/** The voter actively votes. */
	is_active_voter?: boolean | null;
	/** When true this indicates the voter was in the file during the last refresh. */
	is_dropped_from_file?: boolean | null;
	/** Voter votes before the election date. */
	is_early_voter?: boolean | null;
	/** Voter permanently votes via absentee ballot. */
	is_permanent_absentee_voter?: boolean | null;
	/** The voter resource's associated Signup ID */
	signup_id?: string | null;
};

/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
export type NationBuilderVoterResponseData = {
	/** Unique identifier of the resource. */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
	attributes?: NationBuilderVoterReadWriteAttributes | null;
};

/** The JSON:API top-level document shape for responses returning a single resource under the data member. */
export type NationBuilderVoterShowResponse = {
	/** A JSON:API resource identifier object, the type/id pair that uniquely identifies a single resource. */
	data?: {
		/** Unique identifier of the resource. */
		id?: string | null;
		/** The JSON:API resource type. */
		type?: string | null;
		attributes?: NationBuilderVoterReadWriteAttributes | null;
	} | null;
	included?: NationBuilderIncluded | null;
	/** Non-standard information about the document. Empty unless the endpoint has metadata to convey. */
	meta?: Record<string, NationBuilderJsonValue> | null;
};

export type NationBuilderOperationInputs = {
	'asyncProcesses.get': {
		/** id */
		id: string;
	};
	'automationEnrollments.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the automation enrollment index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationEnrollmentSideloadValuesInput>;
		/** Comma-delimited list of automation enrollment attributes to only return in the response */
		'fields[automation_enrollments]'?: Array<NationBuilderAutomationEnrollmentFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'automation_enrollments';
			attributes?: NationBuilderAutomationEnrollmentReadWriteAttributesInput;
		};
	};
	'automationEnrollments.delete': {
		/** id */
		id: string;
	};
	'automationEnrollments.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the automation enrollment response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationEnrollmentSideloadValuesInput>;
		/** Comma-delimited list of automation enrollment attributes to only return in the response */
		'fields[automation_enrollments]'?: Array<NationBuilderAutomationEnrollmentFieldValuesInput>;
	};
	'automationEnrollments.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the automation enrollment index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationEnrollmentSideloadValuesInput>;
		/** Comma-delimited list of automation enrollment attributes to only return in the response */
		'fields[automation_enrollments]'?: Array<NationBuilderAutomationEnrollmentFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'automations.archive': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the automation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationSideloadValuesInput>;
	};
	'automations.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the automation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of automation attributes to only return in the response */
		'fields[automations]'?: Array<NationBuilderAutomationFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'automations';
			attributes?: NationBuilderAutomationReadWriteAttributesInput;
		};
	};
	'automations.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the automation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationSideloadValuesInput>;
		/** Comma-delimited list of automation attributes to only return in the response */
		'fields[automations]'?: Array<NationBuilderAutomationFieldValuesInput>;
		/** Comma-delimited list of extra automation attributes, which are only returned in the response if requested. */
		'extra_fields[automations]'?: Array<NationBuilderAutomationExtraFieldValuesInput>;
	};
	'automations.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the automation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of automation attributes to only return in the response */
		'fields[automations]'?: Array<NationBuilderAutomationFieldValuesInput>;
		/** Comma-delimited list of extra automation attributes, which are only returned in the response if requested. */
		'extra_fields[automations]'?: Array<NationBuilderAutomationExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'automations.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the automation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderAutomationSideloadValuesInput>;
		/** Comma-delimited list of automation attributes to only return in the response */
		'fields[automations]'?: Array<NationBuilderAutomationFieldValuesInput>;
		/** Comma-delimited list of extra automation attributes, which are only returned in the response if requested. */
		'extra_fields[automations]'?: Array<NationBuilderAutomationExtraFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'automations';
			attributes?: NationBuilderAutomationReadWriteAttributesInput;
		};
	};
	'ballots.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the ballot index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBallotSideloadValuesInput>;
		/** Comma-delimited list of ballot attributes to only return in the response */
		'fields[ballots]'?: Array<NationBuilderBallotFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'ballots';
			attributes?: NationBuilderBallotReadWriteAttributesInput;
		};
	};
	'ballots.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the ballot response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBallotSideloadValuesInput>;
		/** Comma-delimited list of ballot attributes to only return in the response */
		'fields[ballots]'?: Array<NationBuilderBallotFieldValuesInput>;
	};
	'ballots.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the ballot response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBallotSideloadValuesInput>;
		/** Comma-delimited list of ballot attributes to only return in the response */
		'fields[ballots]'?: Array<NationBuilderBallotFieldValuesInput>;
	};
	'ballots.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the ballot index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBallotSideloadValuesInput>;
		/** Comma-delimited list of ballot attributes to only return in the response */
		'fields[ballots]'?: Array<NationBuilderBallotFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'ballots.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the ballot response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBallotSideloadValuesInput>;
		/** Comma-delimited list of ballot attributes to only return in the response */
		'fields[ballots]'?: Array<NationBuilderBallotFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'ballots';
			attributes?: NationBuilderBallotReadWriteAttributesInput;
		};
	};
	'broadcasters.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the broadcaster response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBroadcasterSideloadValuesInput>;
		/** Comma-delimited list of broadcaster attributes to only return in the response */
		'fields[broadcasters]'?: Array<NationBuilderBroadcasterFieldValuesInput>;
	};
	'broadcasters.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the broadcaster index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderBroadcasterSideloadValuesInput>;
		/** Comma-delimited list of broadcaster attributes to only return in the response */
		'fields[broadcasters]'?: Array<NationBuilderBroadcasterFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'contacts.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the contact index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderContactSideloadValuesInput>;
		/** Comma-delimited list of contact attributes to only return in the response */
		'fields[contacts]'?: Array<NationBuilderContactFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'contacts';
			attributes?: NationBuilderContactReadWriteAttributesInput;
		};
	};
	'contacts.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the contact response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderContactSideloadValuesInput>;
		/** Comma-delimited list of contact attributes to only return in the response */
		'fields[contacts]'?: Array<NationBuilderContactFieldValuesInput>;
	};
	'contacts.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the contact response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderContactSideloadValuesInput>;
		/** Comma-delimited list of contact attributes to only return in the response */
		'fields[contacts]'?: Array<NationBuilderContactFieldValuesInput>;
	};
	'contacts.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the contact index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderContactSideloadValuesInput>;
		/** Comma-delimited list of contact attributes to only return in the response */
		'fields[contacts]'?: Array<NationBuilderContactFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'contacts.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the contact response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderContactSideloadValuesInput>;
		/** Comma-delimited list of contact attributes to only return in the response */
		'fields[contacts]'?: Array<NationBuilderContactFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'contacts';
			attributes?: NationBuilderContactReadWriteAttributesInput;
		};
	};
	'customFields.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of custom field attributes to only return in the response */
		'fields[custom_fields]'?: Array<NationBuilderCustomFieldFieldValuesInput>;
	};
	'customFields.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the custom field response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of custom field attributes to only return in the response */
		'fields[custom_fields]'?: Array<NationBuilderCustomFieldFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'donationTrackingCodes.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the donation tracking code response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of donation tracking code attributes to only return in the response */
		'fields[donation_tracking_codes]'?: Array<NationBuilderDonationTrackingCodeFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'donation_tracking_codes';
			attributes?: NationBuilderDonationTrackingCodeReadWriteAttributesInput;
		};
	};
	'donationTrackingCodes.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation tracking code response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationTrackingCodeSideloadValuesInput>;
		/** Comma-delimited list of donation tracking code attributes to only return in the response */
		'fields[donation_tracking_codes]'?: Array<NationBuilderDonationTrackingCodeFieldValuesInput>;
	};
	'donationTrackingCodes.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation tracking code response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationTrackingCodeSideloadValuesInput>;
		/** Comma-delimited list of donation tracking code attributes to only return in the response */
		'fields[donation_tracking_codes]'?: Array<NationBuilderDonationTrackingCodeFieldValuesInput>;
	};
	'donationTrackingCodes.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the donation tracking code response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of donation tracking code attributes to only return in the response */
		'fields[donation_tracking_codes]'?: Array<NationBuilderDonationTrackingCodeFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'donationTrackingCodes.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation tracking code response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationTrackingCodeSideloadValuesInput>;
		/** Comma-delimited list of donation tracking code attributes to only return in the response */
		'fields[donation_tracking_codes]'?: Array<NationBuilderDonationTrackingCodeFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'donation_tracking_codes';
			attributes?: NationBuilderDonationTrackingCodeReadWriteAttributesInput;
		};
	};
	'donations.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the donation index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationSideloadValuesInput>;
		/** Comma-delimited list of donation attributes to only return in the response */
		'fields[donations]'?: Array<NationBuilderDonationFieldValuesInput>;
		/** Comma-delimited list of extra donation attributes, which are only returned in the response if requested. */
		'extra_fields[donations]'?: Array<NationBuilderDonationExtraFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'donations';
			/** The write-only attributes of a donation. */
			attributes?: {
				/** The ActBlue order. */
				actblue_order_number?: string | null;
				/** The order amount in cents. */
				amount_in_cents?: number | null;
				/** When the order was canceled. */
				canceled_at?: string | null;
				/** Check number. */
				check_number?: string | null;
				/** Values for nation-defined fields on donation */
				custom_values?: Record<string, NationBuilderJsonValue> | null;
				/** The associated donation tracking code. */
				donation_tracking_code_id?: string | null;
				/** Donor's email. */
				email?: string | null;
				/** Donor's employer. */
				employer?: string | null;
				/** A unique identifier from a third party. Must be unique across donations. */
				external_id?: string | null;
				/** When the donation failed. */
				failed_at?: string | null;
				/** Donor's first name. */
				first_name?: string | null;
				/** Marks the donation as a corporate donation. */
				is_corporate_contribution?: boolean | null;
				/** Marks the donation as private. */
				is_private?: boolean | null;
				/** Donor's last name. */
				last_name?: string | null;
				/** The mailing associated with this donation. */
				mailing_id?: string | null;
				/** The membership given from this donation. Set it to associate a membership, or to null to disassociate it. This works on any donation, including one backed by a merchant account. */
				membership_id?: string | null;
				/** Donor's middle name. */
				middle_name?: string | null;
				/** Short description. */
				note?: string | null;
				/** Donor's occupation. */
				occupation?: string | null;
				/** The page associated with this donation. */
				page_id?: string | null;
				/** The payment type used. */
				payment_type_id?: string | null;
				/** The name of the payment type */
				payment_type_name?: string | null;
				/** When the donation was marked as pending. */
				pending_at?: string | null;
				/** The associated pledge. */
				pledge_id?: string | null;
				/** The recurring donation this donation belongs to, if any. Set it to associate the donation, or to null to disassociate it. Both are allowed only for unmanaged recurring donations, which have no merchant account. The recurring donation must belong to the same signup as the donation, so signup_id… */
				recurring_donation_id?: string | null;
				/** The signup that donated. */
				signup_id?: string | null;
				/** When the donation succeeded. */
				succeeded_at?: string | null;
				/** Attribute used to write data to the given donation's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Whether admins who receive donation notifications are notified. Has no effect when the nation has email notifications turned off, or when no admin is subscribed to them. */
				send_admin_notifications?: boolean | null;
				send_donor_receipt?: boolean | null;
				/** Attribute used to write data to the given donation's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'donations.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationSideloadValuesInput>;
		/** Comma-delimited list of donation attributes to only return in the response */
		'fields[donations]'?: Array<NationBuilderDonationFieldValuesInput>;
		/** Comma-delimited list of extra donation attributes, which are only returned in the response if requested. */
		'extra_fields[donations]'?: Array<NationBuilderDonationExtraFieldValuesInput>;
	};
	'donations.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationSideloadValuesInput>;
		/** Comma-delimited list of donation attributes to only return in the response */
		'fields[donations]'?: Array<NationBuilderDonationFieldValuesInput>;
		/** Comma-delimited list of extra donation attributes, which are only returned in the response if requested. */
		'extra_fields[donations]'?: Array<NationBuilderDonationExtraFieldValuesInput>;
	};
	'donations.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the donation index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationSideloadValuesInput>;
		/** Comma-delimited list of donation attributes to only return in the response */
		'fields[donations]'?: Array<NationBuilderDonationFieldValuesInput>;
		/** Comma-delimited list of extra donation attributes, which are only returned in the response if requested. */
		'extra_fields[donations]'?: Array<NationBuilderDonationExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'donations.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderDonationSideloadValuesInput>;
		/** Comma-delimited list of donation attributes to only return in the response */
		'fields[donations]'?: Array<NationBuilderDonationFieldValuesInput>;
		/** Comma-delimited list of extra donation attributes, which are only returned in the response if requested. */
		'extra_fields[donations]'?: Array<NationBuilderDonationExtraFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'donations';
			/** The write-only attributes of a donation. */
			attributes?: {
				/** The ActBlue order. */
				actblue_order_number?: string | null;
				/** The order amount in cents. */
				amount_in_cents?: number | null;
				/** When the order was canceled. */
				canceled_at?: string | null;
				/** Check number. */
				check_number?: string | null;
				/** Values for nation-defined fields on donation */
				custom_values?: Record<string, NationBuilderJsonValue> | null;
				/** The associated donation tracking code. */
				donation_tracking_code_id?: string | null;
				/** Donor's email. */
				email?: string | null;
				/** Donor's employer. */
				employer?: string | null;
				/** A unique identifier from a third party. Must be unique across donations. */
				external_id?: string | null;
				/** When the donation failed. */
				failed_at?: string | null;
				/** Donor's first name. */
				first_name?: string | null;
				/** Marks the donation as a corporate donation. */
				is_corporate_contribution?: boolean | null;
				/** Marks the donation as private. */
				is_private?: boolean | null;
				/** Donor's last name. */
				last_name?: string | null;
				/** The mailing associated with this donation. */
				mailing_id?: string | null;
				/** The membership given from this donation. Set it to associate a membership, or to null to disassociate it. This works on any donation, including one backed by a merchant account. */
				membership_id?: string | null;
				/** Donor's middle name. */
				middle_name?: string | null;
				/** Short description. */
				note?: string | null;
				/** Donor's occupation. */
				occupation?: string | null;
				/** The page associated with this donation. */
				page_id?: string | null;
				/** The payment type used. */
				payment_type_id?: string | null;
				/** The name of the payment type */
				payment_type_name?: string | null;
				/** When the donation was marked as pending. */
				pending_at?: string | null;
				/** The associated pledge. */
				pledge_id?: string | null;
				/** The recurring donation this donation belongs to, if any. Set it to associate the donation, or to null to disassociate it. Both are allowed only for unmanaged recurring donations, which have no merchant account. The recurring donation must belong to the same signup as the donation, so signup_id… */
				recurring_donation_id?: string | null;
				/** The signup that donated. */
				signup_id?: string | null;
				/** When the donation succeeded. */
				succeeded_at?: string | null;
				/** Attribute used to write data to the given donation's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Whether admins who receive donation notifications are notified. Has no effect when the nation has email notifications turned off, or when no admin is subscribed to them. */
				send_admin_notifications?: boolean | null;
				send_donor_receipt?: boolean | null;
				/** Attribute used to write data to the given donation's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'elections.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the election response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of election attributes to only return in the response */
		'fields[elections]'?: Array<NationBuilderElectionFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'elections';
			attributes?: NationBuilderElectionReadWriteAttributesInput;
		};
	};
	'elections.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the election response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderElectionSideloadValuesInput>;
		/** Comma-delimited list of election attributes to only return in the response */
		'fields[elections]'?: Array<NationBuilderElectionFieldValuesInput>;
	};
	'elections.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the election response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderElectionSideloadValuesInput>;
		/** Comma-delimited list of election attributes to only return in the response */
		'fields[elections]'?: Array<NationBuilderElectionFieldValuesInput>;
	};
	'elections.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the election response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of election attributes to only return in the response */
		'fields[elections]'?: Array<NationBuilderElectionFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'elections.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the election response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderElectionSideloadValuesInput>;
		/** Comma-delimited list of election attributes to only return in the response */
		'fields[elections]'?: Array<NationBuilderElectionFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'elections';
			attributes?: NationBuilderElectionReadWriteAttributesInput;
		};
	};
	'eventRsvps.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the event rsvp index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventRsvpSideloadValuesInput>;
		/** Comma-delimited list of event rsvp attributes to only return in the response */
		'fields[event_rsvps]'?: Array<NationBuilderEventRsvpFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'event_rsvps';
			/** The write-only attributes of a event_rsvp. */
			attributes?: {
				/** The cost of the RSVP in cents. */
				amount_in_cents?: number | null;
				/** The signup is attending the event. */
				attendee?: boolean | null;
				/** The RSVP was canceled. */
				canceled?: boolean | null;
				/** The email address of the attendee. */
				email?: string | null;
				/** The associated event. */
				event_id?: string | null;
				/** The attendee's first name. */
				first_name?: string | null;
				/** Number of guests on the RSVP. */
				guests_count?: number | null;
				/** The attendee's last name. */
				last_name?: string | null;
				/** The associated page. */
				page_id?: string | null;
				/** The RSVP has already been paid. */
				prepaid?: boolean | null;
				/** The RSVP is private. */
				private?: boolean | null;
				/** Number of tickets sold with this RSVP. */
				tickets_count?: number | null;
				/** The attendee is a volunteer. */
				volunteer?: boolean | null;
				/** Attribute used to write data to the given event_rsvp's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's Home address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				home_address_attributes?: Record<string, NationBuilderJsonValue> | null;
				/** Attribute used to write data to the given event_rsvp's Mailing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				mailing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** The attendee's phone number */
				phone_number?: string | null;
				/** Attribute used to write data to the given event_rsvp's Registered address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				registered_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's User submitted address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				user_submitted_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'eventRsvps.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event rsvp response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventRsvpSideloadValuesInput>;
		/** Comma-delimited list of event rsvp attributes to only return in the response */
		'fields[event_rsvps]'?: Array<NationBuilderEventRsvpFieldValuesInput>;
	};
	'eventRsvps.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event rsvp response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventRsvpSideloadValuesInput>;
		/** Comma-delimited list of event rsvp attributes to only return in the response */
		'fields[event_rsvps]'?: Array<NationBuilderEventRsvpFieldValuesInput>;
	};
	'eventRsvps.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the event rsvp index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventRsvpSideloadValuesInput>;
		/** Comma-delimited list of event rsvp attributes to only return in the response */
		'fields[event_rsvps]'?: Array<NationBuilderEventRsvpFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'eventRsvps.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event rsvp response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventRsvpSideloadValuesInput>;
		/** Comma-delimited list of event rsvp attributes to only return in the response */
		'fields[event_rsvps]'?: Array<NationBuilderEventRsvpFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'event_rsvps';
			/** The write-only attributes of a event_rsvp. */
			attributes?: {
				/** The cost of the RSVP in cents. */
				amount_in_cents?: number | null;
				/** The signup is attending the event. */
				attendee?: boolean | null;
				/** The RSVP was canceled. */
				canceled?: boolean | null;
				/** The email address of the attendee. */
				email?: string | null;
				/** The associated event. */
				event_id?: string | null;
				/** The attendee's first name. */
				first_name?: string | null;
				/** Number of guests on the RSVP. */
				guests_count?: number | null;
				/** The attendee's last name. */
				last_name?: string | null;
				/** The associated page. */
				page_id?: string | null;
				/** The RSVP has already been paid. */
				prepaid?: boolean | null;
				/** The RSVP is private. */
				private?: boolean | null;
				/** Number of tickets sold with this RSVP. */
				tickets_count?: number | null;
				/** The attendee is a volunteer. */
				volunteer?: boolean | null;
				/** Attribute used to write data to the given event_rsvp's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's Home address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				home_address_attributes?: Record<string, NationBuilderJsonValue> | null;
				/** Attribute used to write data to the given event_rsvp's Mailing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				mailing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** The attendee's phone number */
				phone_number?: string | null;
				/** Attribute used to write data to the given event_rsvp's Registered address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				registered_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's User submitted address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				user_submitted_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given event_rsvp's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'eventTicketLevels.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the event ticket level index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventTicketLevelSideloadValuesInput>;
		/** Comma-delimited list of event ticket level attributes to only return in the response */
		'fields[event_ticket_levels]'?: Array<NationBuilderEventTicketLevelFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'event_ticket_levels';
			attributes?: NationBuilderEventTicketLevelReadWriteAttributesInput;
		};
	};
	'eventTicketLevels.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event ticket level response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventTicketLevelSideloadValuesInput>;
		/** Comma-delimited list of event ticket level attributes to only return in the response */
		'fields[event_ticket_levels]'?: Array<NationBuilderEventTicketLevelFieldValuesInput>;
	};
	'eventTicketLevels.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event ticket level response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventTicketLevelSideloadValuesInput>;
		/** Comma-delimited list of event ticket level attributes to only return in the response */
		'fields[event_ticket_levels]'?: Array<NationBuilderEventTicketLevelFieldValuesInput>;
	};
	'eventTicketLevels.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the event ticket level index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventTicketLevelSideloadValuesInput>;
		/** Comma-delimited list of event ticket level attributes to only return in the response */
		'fields[event_ticket_levels]'?: Array<NationBuilderEventTicketLevelFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'eventTicketLevels.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event ticket level response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventTicketLevelSideloadValuesInput>;
		/** Comma-delimited list of event ticket level attributes to only return in the response */
		'fields[event_ticket_levels]'?: Array<NationBuilderEventTicketLevelFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'event_ticket_levels';
			attributes?: NationBuilderEventTicketLevelReadWriteAttributesInput;
		};
	};
	'events.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the event index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventSideloadValuesInput>;
		/** Comma-delimited list of event attributes to only return in the response */
		'fields[events]'?: Array<NationBuilderEventFieldValuesInput>;
		/** Comma-delimited list of extra event attributes, which are only returned in the response if requested. */
		'extra_fields[events]'?: Array<NationBuilderEventExtraFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'events';
			/** The write-only attributes of a event. */
			attributes?: {
				/** Allows people to RSVP for the event. If set to false, the event will display, but people will not be able to submit an RSVP to it. */
				accept_rsvps?: boolean;
				/** Number of offline RSVPs to add to event's total capacity */
				additional_rsvps_count?: number | null;
				/** Allows RSVP to enter the number of guests they will bring to the event. */
				allow_guests?: boolean | null;
				/** The number of attendees for the current event. */
				attending_count?: number | null;
				/** ID of the broadcaster that the event's auto response will be sent by */
				auto_response_broadcaster_id?: string | null;
				/** Email content of the auto response sent people RSVP-ing to the event. */
				auto_response_content?: string | null;
				/** Email subject of the auto response sent people RSVP-ing to the event. */
				auto_response_subject?: string | null;
				/** The number of RSVPs allowed. If set to 0, there is no limit to number of RSVPs. */
				capacity_count?: number | null;
				/** The email address of the contact person. */
				contact_email?: string | null;
				/** Flag used to hide the contact person's email address on public event pages. */
				contact_email_private?: boolean | null;
				/** The name of the contact person for the event. */
				contact_name?: string | null;
				/** The phone number of the contact person. */
				contact_phone_number?: string | null;
				/** Flag used to hide the contact person's phone number on public event pages. */
				contact_phone_private?: boolean | null;
				/** Content displayed on the public event page */
				content?: string | null;
				/** ID of the donation tracking code to be associated with ticket purchases for the event */
				donation_tracking_code_id?: string | null;
				/** Duration of the event in seconds. Updates the end_at time of the event. */
				duration?: number | null;
				/** Attribute used to set address input requirements for RSVPs */
				event_form_address?: 'required' | 'optional' | 'hidden' | null;
				/** Attribute used to set phone number input requirements for RSVPs */
				event_form_phone?: 'required' | 'optional' | 'hidden' | null;
				/** Attribute used to ask RSVPs if they want to volunteer in the public event form. */
				gather_volunteers?: boolean | null;
				/** ID of the point person assigned to RSVPs */
				point_person_id?: string | null;
				/** When true, the event is hidden in the website */
				private?: boolean | null;
				/** Automatically send person RSVPing an email */
				sends_auto_response?: boolean | null;
				/** Controls where RSVPs are shown on the event page */
				show_guests?: boolean | null;
				/** Start time of the event */
				start_at?: string | null;
				/** Time zone the event takes place in */
				time_zone?:
					| 'Abu Dhabi'
					| 'Adelaide'
					| 'Alaska'
					| 'Almaty'
					| 'America/Adak'
					| 'America/Edmonton'
					| 'America/Inuvik'
					| 'America/Vancouver'
					| 'America/Winnipeg'
					| 'American Samoa'
					| 'Amsterdam'
					| 'Antarctica/Troll'
					| 'Arizona'
					| 'Astana'
					| 'Athens'
					| 'Atlantic Time (Canada)'
					| 'Auckland'
					| 'Australia/Eucla'
					| 'Australia/Lord_Howe'
					| 'Azores'
					| 'Baghdad'
					| 'Baku'
					| 'Bangkok'
					| 'Beijing'
					| 'Belgrade'
					| 'Berlin'
					| 'Bern'
					| 'Bogota'
					| 'Brasilia'
					| 'Bratislava'
					| 'Brisbane'
					| 'Brussels'
					| 'Bucharest'
					| 'Budapest'
					| 'Buenos Aires'
					| 'Cairo'
					| 'Canada/Yukon'
					| 'Canberra'
					| 'Cape Verde Is.'
					| 'Caracas'
					| 'Casablanca'
					| 'Central America'
					| 'Central Time (US & Canada)'
					| 'Chatham Is.'
					| 'Chennai'
					| 'Chihuahua'
					| 'Chongqing'
					| 'Copenhagen'
					| 'Darwin'
					| 'Dhaka'
					| 'Dublin'
					| 'Eastern Time (US & Canada)'
					| 'Edinburgh'
					| 'Ekaterinburg'
					| 'Fiji'
					| 'Georgetown'
					| 'Greenland'
					| 'Guadalajara'
					| 'Guam'
					| 'Hanoi'
					| 'Harare'
					| 'Hawaii'
					| 'Helsinki'
					| 'Hobart'
					| 'Hong Kong'
					| 'Indiana (East)'
					| 'International Date Line West'
					| 'Irkutsk'
					| 'Islamabad'
					| 'Istanbul'
					| 'Jakarta'
					| 'Jerusalem'
					| 'Kabul'
					| 'Kaliningrad'
					| 'Kamchatka'
					| 'Karachi'
					| 'Kathmandu'
					| 'Kolkata'
					| 'Krasnoyarsk'
					| 'Kuala Lumpur'
					| 'Kuwait'
					| 'Kyiv'
					| 'La Paz'
					| 'Lima'
					| 'Lisbon'
					| 'Ljubljana'
					| 'London'
					| 'Madrid'
					| 'Magadan'
					| 'Marshall Is.'
					| 'Mazatlan'
					| 'Melbourne'
					| 'Mexico City'
					| 'Mid-Atlantic'
					| 'Midway Island'
					| 'Minsk'
					| 'Monrovia'
					| 'Monterrey'
					| 'Montevideo'
					| 'Moscow'
					| 'Mountain Time (US & Canada)'
					| 'Mumbai'
					| 'Muscat'
					| 'Nairobi'
					| 'New Caledonia'
					| 'New Delhi'
					| 'Newfoundland'
					| 'Novosibirsk'
					| "Nuku'alofa"
					| 'Osaka'
					| 'Pacific Time (US & Canada)'
					| 'Pacific/Gambier'
					| 'Pacific/Kiritimati'
					| 'Pacific/Marquesas'
					| 'Pacific/Pitcairn'
					| 'Paris'
					| 'Perth'
					| 'Port Moresby'
					| 'Prague'
					| 'Pretoria'
					| 'Puerto Rico'
					| 'Quito'
					| 'Rangoon'
					| 'Riga'
					| 'Riyadh'
					| 'Rome'
					| 'Samara'
					| 'Samoa'
					| 'Santiago'
					| 'Sapporo'
					| 'Sarajevo'
					| 'Saskatchewan'
					| 'Seoul'
					| 'Singapore'
					| 'Skopje'
					| 'Sofia'
					| 'Solomon Is.'
					| 'Srednekolymsk'
					| 'Sri Jayawardenepura'
					| 'St. Petersburg'
					| 'Stockholm'
					| 'Sydney'
					| 'Taipei'
					| 'Tallinn'
					| 'Tashkent'
					| 'Tbilisi'
					| 'Tehran'
					| 'Tijuana'
					| 'Tokelau Is.'
					| 'Tokyo'
					| 'UTC'
					| 'Ulaanbaatar'
					| 'Urumqi'
					| 'Vienna'
					| 'Vilnius'
					| 'Vladivostok'
					| 'Volgograd'
					| 'Warsaw'
					| 'Wellington'
					| 'West Central Africa'
					| 'Yakutsk'
					| 'Yerevan'
					| 'Zagreb'
					| 'Zurich'
					| null;
				/** Currency tickets are purchased in. Used only when selling tickets outside of NationBuilder */
				user_ticket_currency?: string | null;
				/** Price in cents of the ticket level. Used only when selling tickets outside of NationBuilder */
				user_ticket_price_in_cents?: number | null;
				/** URL to third-party seller where tickets are being sold. Used only when selling tickets outside of NationBuilder */
				user_ticket_purchase_url?: string | null;
				/** Flag controlling whether RSVPs will be asked to sign up for shifts during the event. */
				uses_shifts?: boolean | null;
				/** Flag controller whether tickets will be sold to people RSVPing to the event */
				uses_tickets?: boolean | null;
				/** Name of the venue */
				venue_name?: string | null;
				/** Attribute used to write data to the given event's Venue address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				venue_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
			};
			relationships?: {
				page?: {
					/** Identifies a related resource written in the same request (a sidepost), an extension to JSON:API. For method create, the temp-id links this relationship entry to the matching object in the request's top-level included array; the other methods identify an existing related resource by id. Omitting… */
					data?: {
						/** The JSON:API type of the related resource. */
						type: 'pages';
						/** The ID of an existing related resource; used with every method except create. */
						id?: string;
						/** Client-generated temporary ID tying this relationship to an entry in the included array when creating the related resource. */
						'temp-id'?: string;
						/** The sidepost operation to perform on the related resource. */
						method?: 'create' | 'update' | 'destroy' | 'disassociate';
					};
				};
			};
		};
		included?: Array<{
			type?: 'pages';
			'temp-id'?: string;
			/** Writable page attributes for sideposting; excludes page_type_name which the parent resource sets. */
			attributes?: {
				/** The author of the page. */
				author_id?: string | null;
				/** Longer page description used for search engine optimization. */
				excerpt?: string | null;
				/** Optional reference for pages imported from an external service. */
				external_id?: string | null;
				/** This is a header rendered above the page content. */
				headline?: string | null;
				/** The name of the page. */
				name?: string;
				/** The parent page ID (null for top-level pages). */
				parent_id?: string | null;
				/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
				permission_level?:
					| 'anyone'
					| 'logged_in'
					| 'members'
					| 'control_panel_users'
					| 'admins';
				/** The site this page belongs to. */
				site_id?: string;
				/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
				slug?: string;
				/** The page status - describing the visibility of the page. */
				status?:
					| 'archived'
					| 'deleted'
					| 'expired'
					| 'hidden'
					| 'published'
					| 'rule_violated'
					| 'unlisted';
				/** Brief page description seen on search engines. */
				title?: string;
				/** Must be 'Event' for this endpoint. */
				page_type_name?: 'Event';
			};
		}>;
	};
	'events.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventSideloadValuesInput>;
		/** Comma-delimited list of event attributes to only return in the response */
		'fields[events]'?: Array<NationBuilderEventFieldValuesInput>;
		/** Comma-delimited list of extra event attributes, which are only returned in the response if requested. */
		'extra_fields[events]'?: Array<NationBuilderEventExtraFieldValuesInput>;
	};
	'events.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventSideloadValuesInput>;
		/** Comma-delimited list of event attributes to only return in the response */
		'fields[events]'?: Array<NationBuilderEventFieldValuesInput>;
		/** Comma-delimited list of extra event attributes, which are only returned in the response if requested. */
		'extra_fields[events]'?: Array<NationBuilderEventExtraFieldValuesInput>;
	};
	'events.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the event index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventSideloadValuesInput>;
		/** Comma-delimited list of event attributes to only return in the response */
		'fields[events]'?: Array<NationBuilderEventFieldValuesInput>;
		/** Comma-delimited list of extra event attributes, which are only returned in the response if requested. */
		'extra_fields[events]'?: Array<NationBuilderEventExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'events.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the event response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderEventSideloadValuesInput>;
		/** Comma-delimited list of event attributes to only return in the response */
		'fields[events]'?: Array<NationBuilderEventFieldValuesInput>;
		/** Comma-delimited list of extra event attributes, which are only returned in the response if requested. */
		'extra_fields[events]'?: Array<NationBuilderEventExtraFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'events';
			/** The write-only attributes of a event. */
			attributes?: {
				/** Allows people to RSVP for the event. If set to false, the event will display, but people will not be able to submit an RSVP to it. */
				accept_rsvps?: boolean;
				/** Number of offline RSVPs to add to event's total capacity */
				additional_rsvps_count?: number | null;
				/** Allows RSVP to enter the number of guests they will bring to the event. */
				allow_guests?: boolean | null;
				/** The number of attendees for the current event. */
				attending_count?: number | null;
				/** ID of the broadcaster that the event's auto response will be sent by */
				auto_response_broadcaster_id?: string | null;
				/** Email content of the auto response sent people RSVP-ing to the event. */
				auto_response_content?: string | null;
				/** Email subject of the auto response sent people RSVP-ing to the event. */
				auto_response_subject?: string | null;
				/** The number of RSVPs allowed. If set to 0, there is no limit to number of RSVPs. */
				capacity_count?: number | null;
				/** The email address of the contact person. */
				contact_email?: string | null;
				/** Flag used to hide the contact person's email address on public event pages. */
				contact_email_private?: boolean | null;
				/** The name of the contact person for the event. */
				contact_name?: string | null;
				/** The phone number of the contact person. */
				contact_phone_number?: string | null;
				/** Flag used to hide the contact person's phone number on public event pages. */
				contact_phone_private?: boolean | null;
				/** Content displayed on the public event page */
				content?: string | null;
				/** ID of the donation tracking code to be associated with ticket purchases for the event */
				donation_tracking_code_id?: string | null;
				/** Duration of the event in seconds. Updates the end_at time of the event. */
				duration?: number | null;
				/** Attribute used to set address input requirements for RSVPs */
				event_form_address?: 'required' | 'optional' | 'hidden' | null;
				/** Attribute used to set phone number input requirements for RSVPs */
				event_form_phone?: 'required' | 'optional' | 'hidden' | null;
				/** Attribute used to ask RSVPs if they want to volunteer in the public event form. */
				gather_volunteers?: boolean | null;
				/** ID of the point person assigned to RSVPs */
				point_person_id?: string | null;
				/** When true, the event is hidden in the website */
				private?: boolean | null;
				/** Automatically send person RSVPing an email */
				sends_auto_response?: boolean | null;
				/** Controls where RSVPs are shown on the event page */
				show_guests?: boolean | null;
				/** Start time of the event */
				start_at?: string | null;
				/** Time zone the event takes place in */
				time_zone?:
					| 'Abu Dhabi'
					| 'Adelaide'
					| 'Alaska'
					| 'Almaty'
					| 'America/Adak'
					| 'America/Edmonton'
					| 'America/Inuvik'
					| 'America/Vancouver'
					| 'America/Winnipeg'
					| 'American Samoa'
					| 'Amsterdam'
					| 'Antarctica/Troll'
					| 'Arizona'
					| 'Astana'
					| 'Athens'
					| 'Atlantic Time (Canada)'
					| 'Auckland'
					| 'Australia/Eucla'
					| 'Australia/Lord_Howe'
					| 'Azores'
					| 'Baghdad'
					| 'Baku'
					| 'Bangkok'
					| 'Beijing'
					| 'Belgrade'
					| 'Berlin'
					| 'Bern'
					| 'Bogota'
					| 'Brasilia'
					| 'Bratislava'
					| 'Brisbane'
					| 'Brussels'
					| 'Bucharest'
					| 'Budapest'
					| 'Buenos Aires'
					| 'Cairo'
					| 'Canada/Yukon'
					| 'Canberra'
					| 'Cape Verde Is.'
					| 'Caracas'
					| 'Casablanca'
					| 'Central America'
					| 'Central Time (US & Canada)'
					| 'Chatham Is.'
					| 'Chennai'
					| 'Chihuahua'
					| 'Chongqing'
					| 'Copenhagen'
					| 'Darwin'
					| 'Dhaka'
					| 'Dublin'
					| 'Eastern Time (US & Canada)'
					| 'Edinburgh'
					| 'Ekaterinburg'
					| 'Fiji'
					| 'Georgetown'
					| 'Greenland'
					| 'Guadalajara'
					| 'Guam'
					| 'Hanoi'
					| 'Harare'
					| 'Hawaii'
					| 'Helsinki'
					| 'Hobart'
					| 'Hong Kong'
					| 'Indiana (East)'
					| 'International Date Line West'
					| 'Irkutsk'
					| 'Islamabad'
					| 'Istanbul'
					| 'Jakarta'
					| 'Jerusalem'
					| 'Kabul'
					| 'Kaliningrad'
					| 'Kamchatka'
					| 'Karachi'
					| 'Kathmandu'
					| 'Kolkata'
					| 'Krasnoyarsk'
					| 'Kuala Lumpur'
					| 'Kuwait'
					| 'Kyiv'
					| 'La Paz'
					| 'Lima'
					| 'Lisbon'
					| 'Ljubljana'
					| 'London'
					| 'Madrid'
					| 'Magadan'
					| 'Marshall Is.'
					| 'Mazatlan'
					| 'Melbourne'
					| 'Mexico City'
					| 'Mid-Atlantic'
					| 'Midway Island'
					| 'Minsk'
					| 'Monrovia'
					| 'Monterrey'
					| 'Montevideo'
					| 'Moscow'
					| 'Mountain Time (US & Canada)'
					| 'Mumbai'
					| 'Muscat'
					| 'Nairobi'
					| 'New Caledonia'
					| 'New Delhi'
					| 'Newfoundland'
					| 'Novosibirsk'
					| "Nuku'alofa"
					| 'Osaka'
					| 'Pacific Time (US & Canada)'
					| 'Pacific/Gambier'
					| 'Pacific/Kiritimati'
					| 'Pacific/Marquesas'
					| 'Pacific/Pitcairn'
					| 'Paris'
					| 'Perth'
					| 'Port Moresby'
					| 'Prague'
					| 'Pretoria'
					| 'Puerto Rico'
					| 'Quito'
					| 'Rangoon'
					| 'Riga'
					| 'Riyadh'
					| 'Rome'
					| 'Samara'
					| 'Samoa'
					| 'Santiago'
					| 'Sapporo'
					| 'Sarajevo'
					| 'Saskatchewan'
					| 'Seoul'
					| 'Singapore'
					| 'Skopje'
					| 'Sofia'
					| 'Solomon Is.'
					| 'Srednekolymsk'
					| 'Sri Jayawardenepura'
					| 'St. Petersburg'
					| 'Stockholm'
					| 'Sydney'
					| 'Taipei'
					| 'Tallinn'
					| 'Tashkent'
					| 'Tbilisi'
					| 'Tehran'
					| 'Tijuana'
					| 'Tokelau Is.'
					| 'Tokyo'
					| 'UTC'
					| 'Ulaanbaatar'
					| 'Urumqi'
					| 'Vienna'
					| 'Vilnius'
					| 'Vladivostok'
					| 'Volgograd'
					| 'Warsaw'
					| 'Wellington'
					| 'West Central Africa'
					| 'Yakutsk'
					| 'Yerevan'
					| 'Zagreb'
					| 'Zurich'
					| null;
				/** Currency tickets are purchased in. Used only when selling tickets outside of NationBuilder */
				user_ticket_currency?: string | null;
				/** Price in cents of the ticket level. Used only when selling tickets outside of NationBuilder */
				user_ticket_price_in_cents?: number | null;
				/** URL to third-party seller where tickets are being sold. Used only when selling tickets outside of NationBuilder */
				user_ticket_purchase_url?: string | null;
				/** Flag controlling whether RSVPs will be asked to sign up for shifts during the event. */
				uses_shifts?: boolean | null;
				/** Flag controller whether tickets will be sold to people RSVPing to the event */
				uses_tickets?: boolean | null;
				/** Name of the venue */
				venue_name?: string | null;
				/** Attribute used to write data to the given event's Venue address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				venue_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
			};
		};
	};
	'imports.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the import response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderImportSideloadValuesInput>;
		/** Comma-delimited list of import attributes to only return in the response */
		'fields[imports]'?: Array<NationBuilderImportFieldValuesInput>;
	};
	'imports.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the import index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderImportSideloadValuesInput>;
		/** Comma-delimited list of import attributes to only return in the response */
		'fields[imports]'?: Array<NationBuilderImportFieldValuesInput>;
	};
	'lists.addSignups': {
		/** id */
		id: string;
		data?: {
			/** The ID of the list to add signups to. */
			id: string;
			/** Resource type. Must always be lists. */
			type: 'lists';
			/** IDs of the signups to add to custom list. */
			signup_ids: Array<NationBuilderJsonValue>;
		};
	};
	'lists.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the list index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderListSideloadValuesInput>;
		/** Comma-delimited list of list attributes to only return in the response */
		'fields[lists]'?: Array<NationBuilderListFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'lists';
			attributes?: NationBuilderListReadWriteAttributesInput;
		};
	};
	'lists.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the list response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderListSideloadValuesInput>;
		/** Comma-delimited list of list attributes to only return in the response */
		'fields[lists]'?: Array<NationBuilderListFieldValuesInput>;
	};
	'lists.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the list response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderListSideloadValuesInput>;
		/** Comma-delimited list of list attributes to only return in the response */
		'fields[lists]'?: Array<NationBuilderListFieldValuesInput>;
	};
	'lists.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the list index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderListSideloadValuesInput>;
		/** Comma-delimited list of list attributes to only return in the response */
		'fields[lists]'?: Array<NationBuilderListFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'lists.listSignups': {
		/** List id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'lists.removeSignups': {
		/** id */
		id: string;
		data?: {
			/** The ID of the list to remove signups from. */
			id: string;
			/** Resource type. Must always be lists. */
			type: 'lists';
			/** IDs of the signups to remove from custom list */
			signup_ids: Array<NationBuilderJsonValue>;
		};
	};
	'lists.tag': {
		/** id */
		id: string;
		data?: {
			/** The ID of the list whose signups will be tagged. */
			id: string;
			/** Resource type. Must always be lists. */
			type: 'lists';
			/** Tag name used to tag signups */
			tag: string;
		};
	};
	'lists.untag': {
		/** id */
		id: string;
		data?: {
			/** The ID of the list whose signups will be untagged. */
			id: string;
			/** Resource type. Must always be lists. */
			type: 'lists';
			/** Tag to remove from signups */
			tag: string;
		};
	};
	'lists.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the list response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderListSideloadValuesInput>;
		/** Comma-delimited list of list attributes to only return in the response */
		'fields[lists]'?: Array<NationBuilderListFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'lists';
			attributes?: NationBuilderListReadWriteAttributesInput;
		};
	};
	'mailings.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the mailing response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMailingSideloadValuesInput>;
		/** Comma-delimited list of mailing attributes to only return in the response */
		'fields[mailings]'?: Array<NationBuilderMailingFieldValuesInput>;
		/** Comma-delimited list of extra mailing attributes, which are only returned in the response if requested. */
		'extra_fields[mailings]'?: Array<NationBuilderMailingExtraFieldValuesInput>;
	};
	'mailings.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the mailing index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMailingSideloadValuesInput>;
		/** Comma-delimited list of mailing attributes to only return in the response */
		'fields[mailings]'?: Array<NationBuilderMailingFieldValuesInput>;
		/** Comma-delimited list of extra mailing attributes, which are only returned in the response if requested. */
		'extra_fields[mailings]'?: Array<NationBuilderMailingExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'membershipTypes.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the membership type index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipTypeSideloadValuesInput>;
		/** Comma-delimited list of membership type attributes to only return in the response */
		'fields[membership_types]'?: Array<NationBuilderMembershipTypeFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'membership_types';
			attributes?: NationBuilderMembershipTypeReadWriteAttributesInput;
		};
	};
	'membershipTypes.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership type response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipTypeSideloadValuesInput>;
		/** Comma-delimited list of membership type attributes to only return in the response */
		'fields[membership_types]'?: Array<NationBuilderMembershipTypeFieldValuesInput>;
	};
	'membershipTypes.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership type response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipTypeSideloadValuesInput>;
		/** Comma-delimited list of membership type attributes to only return in the response */
		'fields[membership_types]'?: Array<NationBuilderMembershipTypeFieldValuesInput>;
	};
	'membershipTypes.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the membership type index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipTypeSideloadValuesInput>;
		/** Comma-delimited list of membership type attributes to only return in the response */
		'fields[membership_types]'?: Array<NationBuilderMembershipTypeFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'membershipTypes.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership type response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipTypeSideloadValuesInput>;
		/** Comma-delimited list of membership type attributes to only return in the response */
		'fields[membership_types]'?: Array<NationBuilderMembershipTypeFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'membership_types';
			attributes?: NationBuilderMembershipTypeReadWriteAttributesInput;
		};
	};
	'memberships.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the membership index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipSideloadValuesInput>;
		/** Comma-delimited list of membership attributes to only return in the response */
		'fields[memberships]'?: Array<NationBuilderMembershipFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'memberships';
			/** The write-only attributes of a membership. */
			attributes?: {
				/** When the membership expires. */
				expires_on?: string | null;
				/** Grace period to allow a signup to renew their membership after it expires. */
				grace_period_num_time_periods?: number | null;
				/** Unit of time to measure grace period. */
				grace_period_time_period_type?:
					| 'days'
					| 'weeks'
					| 'months'
					| 'years'
					| null;
				/** The ID of the membership type. */
				membership_type_id?: string;
				/** The ID of the signup. */
				signup_id?: string;
				/** When the membership went into effect. */
				started_at?: string | null;
				/** The membership status. */
				status?: 'active' | 'canceled' | 'expired' | 'grace period' | null;
				/** Short text explaining why the membership is at its current status. */
				status_reason?: string | null;
				/** Signup ID to be used as the author of the Activity log of this API action */
				activity_author_id?: string | null;
				/** Whether updating the membership status to be "expired" or "grace period" should result in an autoresponse being sent to the member. Defaults to false. */
				trigger_autoresponses?: boolean | null;
			};
		};
	};
	'memberships.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipSideloadValuesInput>;
		/** Comma-delimited list of membership attributes to only return in the response */
		'fields[memberships]'?: Array<NationBuilderMembershipFieldValuesInput>;
	};
	'memberships.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipSideloadValuesInput>;
		/** Comma-delimited list of membership attributes to only return in the response */
		'fields[memberships]'?: Array<NationBuilderMembershipFieldValuesInput>;
	};
	'memberships.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the membership index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipSideloadValuesInput>;
		/** Comma-delimited list of membership attributes to only return in the response */
		'fields[memberships]'?: Array<NationBuilderMembershipFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'memberships.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the membership response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderMembershipSideloadValuesInput>;
		/** Comma-delimited list of membership attributes to only return in the response */
		'fields[memberships]'?: Array<NationBuilderMembershipFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'memberships';
			/** The write-only attributes of a membership. */
			attributes?: {
				/** When the membership expires. */
				expires_on?: string | null;
				/** Grace period to allow a signup to renew their membership after it expires. */
				grace_period_num_time_periods?: number | null;
				/** Unit of time to measure grace period. */
				grace_period_time_period_type?:
					| 'days'
					| 'weeks'
					| 'months'
					| 'years'
					| null;
				/** The ID of the membership type. */
				membership_type_id?: string;
				/** The ID of the signup. */
				signup_id?: string;
				/** When the membership went into effect. */
				started_at?: string | null;
				/** The membership status. */
				status?: 'active' | 'canceled' | 'expired' | 'grace period' | null;
				/** Short text explaining why the membership is at its current status. */
				status_reason?: string | null;
				/** Signup ID to be used as the author of the Activity log of this API action */
				activity_author_id?: string | null;
				/** Whether updating the membership status to be "expired" or "grace period" should result in an autoresponse being sent to the member. Defaults to false. */
				trigger_autoresponses?: boolean | null;
			};
		};
	};
	'pages.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the page index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPageSideloadValuesInput>;
		/** Comma-delimited list of page attributes to only return in the response */
		'fields[pages]'?: Array<NationBuilderPageFieldValuesInput>;
		/** Comma-delimited list of extra page attributes, which are only returned in the response if requested. */
		'extra_fields[pages]'?: Array<NationBuilderPageExtraFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'pages';
			attributes?: NationBuilderPageReadWriteAttributesInput;
		};
	};
	'pages.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the page response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPageSideloadValuesInput>;
		/** Comma-delimited list of page attributes to only return in the response */
		'fields[pages]'?: Array<NationBuilderPageFieldValuesInput>;
		/** Comma-delimited list of extra page attributes, which are only returned in the response if requested. */
		'extra_fields[pages]'?: Array<NationBuilderPageExtraFieldValuesInput>;
	};
	'pages.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the page response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPageSideloadValuesInput>;
		/** Comma-delimited list of page attributes to only return in the response */
		'fields[pages]'?: Array<NationBuilderPageFieldValuesInput>;
		/** Comma-delimited list of extra page attributes, which are only returned in the response if requested. */
		'extra_fields[pages]'?: Array<NationBuilderPageExtraFieldValuesInput>;
	};
	'pages.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the page index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPageSideloadValuesInput>;
		/** Comma-delimited list of page attributes to only return in the response */
		'fields[pages]'?: Array<NationBuilderPageFieldValuesInput>;
		/** Comma-delimited list of extra page attributes, which are only returned in the response if requested. */
		'extra_fields[pages]'?: Array<NationBuilderPageExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pages.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the page response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPageSideloadValuesInput>;
		/** Comma-delimited list of page attributes to only return in the response */
		'fields[pages]'?: Array<NationBuilderPageFieldValuesInput>;
		/** Comma-delimited list of extra page attributes, which are only returned in the response if requested. */
		'extra_fields[pages]'?: Array<NationBuilderPageExtraFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'pages';
			attributes?: NationBuilderPageReadWriteAttributesInput;
		};
	};
	'pathHistories.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path history response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathHistorySideloadValuesInput>;
		/** Comma-delimited list of path history attributes to only return in the response */
		'fields[path_histories]'?: Array<NationBuilderPathHistoryFieldValuesInput>;
	};
	'pathHistories.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the path history index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathHistorySideloadValuesInput>;
		/** Comma-delimited list of path history attributes to only return in the response */
		'fields[path_histories]'?: Array<NationBuilderPathHistoryFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pathJourneyStatusChanges.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the path journey status change index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneyStatusChangeSideloadValuesInput>;
		/** Comma-delimited list of path journey status change attributes to only return in the response */
		'fields[path_journey_status_changes]'?: Array<NationBuilderPathJourneyStatusChangeFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'path_journey_status_changes';
			attributes?: NationBuilderPathJourneyStatusChangeReadWriteAttributesInput;
		};
	};
	'pathJourneyStatusChanges.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey status change response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneyStatusChangeSideloadValuesInput>;
		/** Comma-delimited list of path journey status change attributes to only return in the response */
		'fields[path_journey_status_changes]'?: Array<NationBuilderPathJourneyStatusChangeFieldValuesInput>;
	};
	'pathJourneyStatusChanges.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey status change response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneyStatusChangeSideloadValuesInput>;
		/** Comma-delimited list of path journey status change attributes to only return in the response */
		'fields[path_journey_status_changes]'?: Array<NationBuilderPathJourneyStatusChangeFieldValuesInput>;
	};
	'pathJourneyStatusChanges.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the path journey status change index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneyStatusChangeSideloadValuesInput>;
		/** Comma-delimited list of path journey status change attributes to only return in the response */
		'fields[path_journey_status_changes]'?: Array<NationBuilderPathJourneyStatusChangeFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pathJourneyStatusChanges.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey status change response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneyStatusChangeSideloadValuesInput>;
		/** Comma-delimited list of path journey status change attributes to only return in the response */
		'fields[path_journey_status_changes]'?: Array<NationBuilderPathJourneyStatusChangeFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'path_journey_status_changes';
			attributes?: NationBuilderPathJourneyStatusChangeReadWriteAttributesInput;
		};
	};
	'pathJourneys.abandon': {
		/** id */
		id: string;
		/** ID of the path journey status change reason to record for this status transition. */
		path_journey_status_change_id?: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
	};
	'pathJourneys.complete': {
		/** id */
		id: string;
		/** ID of the path journey status change reason to record for this status transition. */
		path_journey_status_change_id?: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
	};
	'pathJourneys.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the path journey index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'path_journeys';
			attributes?: NationBuilderPathJourneyReadWriteAttributesInput;
		};
	};
	'pathJourneys.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
	};
	'pathJourneys.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the path journey index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pathJourneys.reactivate': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
	};
	'pathJourneys.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'path_journeys';
			attributes?: NationBuilderPathJourneyReadWriteAttributesInput;
		};
	};
	'pathJourneys.void': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path journey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathJourneySideloadValuesInput>;
		/** Comma-delimited list of path journey attributes to only return in the response */
		'fields[path_journeys]'?: Array<NationBuilderPathJourneyFieldValuesInput>;
	};
	'pathSteps.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the path step index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathStepSideloadValuesInput>;
		/** Comma-delimited list of path step attributes to only return in the response */
		'fields[path_steps]'?: Array<NationBuilderPathStepFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'path_steps';
			attributes?: NationBuilderPathStepReadWriteAttributesInput;
		};
	};
	'pathSteps.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path step response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathStepSideloadValuesInput>;
		/** Comma-delimited list of path step attributes to only return in the response */
		'fields[path_steps]'?: Array<NationBuilderPathStepFieldValuesInput>;
	};
	'pathSteps.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path step response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathStepSideloadValuesInput>;
		/** Comma-delimited list of path step attributes to only return in the response */
		'fields[path_steps]'?: Array<NationBuilderPathStepFieldValuesInput>;
	};
	'pathSteps.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the path step index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathStepSideloadValuesInput>;
		/** Comma-delimited list of path step attributes to only return in the response */
		'fields[path_steps]'?: Array<NationBuilderPathStepFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pathSteps.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path step response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathStepSideloadValuesInput>;
		/** Comma-delimited list of path step attributes to only return in the response */
		'fields[path_steps]'?: Array<NationBuilderPathStepFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'path_steps';
			attributes?: NationBuilderPathStepReadWriteAttributesInput;
		};
	};
	'paths.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the path index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathSideloadValuesInput>;
		/** Comma-delimited list of path attributes to only return in the response */
		'fields[paths]'?: Array<NationBuilderPathFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'paths';
			attributes?: NationBuilderPathReadWriteAttributesInput;
		};
	};
	'paths.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathSideloadValuesInput>;
		/** Comma-delimited list of path attributes to only return in the response */
		'fields[paths]'?: Array<NationBuilderPathFieldValuesInput>;
	};
	'paths.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathSideloadValuesInput>;
		/** Comma-delimited list of path attributes to only return in the response */
		'fields[paths]'?: Array<NationBuilderPathFieldValuesInput>;
	};
	'paths.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the path index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathSideloadValuesInput>;
		/** Comma-delimited list of path attributes to only return in the response */
		'fields[paths]'?: Array<NationBuilderPathFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'paths.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the path response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPathSideloadValuesInput>;
		/** Comma-delimited list of path attributes to only return in the response */
		'fields[paths]'?: Array<NationBuilderPathFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'paths';
			attributes?: NationBuilderPathReadWriteAttributesInput;
		};
	};
	'petitionSignatures.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the petition signature index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSignatureSideloadValuesInput>;
		/** Comma-delimited list of petition signature attributes to only return in the response */
		'fields[petition_signatures]'?: Array<NationBuilderPetitionSignatureFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'petition_signatures';
			/** The write-only attributes of a petition_signature. */
			attributes?: {
				/** Comment left by the signup displayed with their signature on the site. */
				comment?: string | null;
				/** Private signatures are not published on the website. */
				is_private?: boolean | null;
				/** The petition this signature belongs to. */
				petition_id?: string | null;
				/** The recruiter of this signature. */
				recruiter_id?: string | null;
				/** The signup is the person that signed the petition. */
				signup_id?: string | null;
				/** Whether the creation of this petition signature should result in an autoresponse being sent to the signer. Defaults to false. */
				trigger_autoresponses?: boolean | null;
			};
		};
	};
	'petitionSignatures.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition signature response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSignatureSideloadValuesInput>;
		/** Comma-delimited list of petition signature attributes to only return in the response */
		'fields[petition_signatures]'?: Array<NationBuilderPetitionSignatureFieldValuesInput>;
	};
	'petitionSignatures.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition signature response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSignatureSideloadValuesInput>;
		/** Comma-delimited list of petition signature attributes to only return in the response */
		'fields[petition_signatures]'?: Array<NationBuilderPetitionSignatureFieldValuesInput>;
	};
	'petitionSignatures.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the petition signature index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSignatureSideloadValuesInput>;
		/** Comma-delimited list of petition signature attributes to only return in the response */
		'fields[petition_signatures]'?: Array<NationBuilderPetitionSignatureFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'petitionSignatures.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition signature response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSignatureSideloadValuesInput>;
		/** Comma-delimited list of petition signature attributes to only return in the response */
		'fields[petition_signatures]'?: Array<NationBuilderPetitionSignatureFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'petition_signatures';
			/** The write-only attributes of a petition_signature. */
			attributes?: {
				/** Comment left by the signup displayed with their signature on the site. */
				comment?: string | null;
				/** Private signatures are not published on the website. */
				is_private?: boolean | null;
				/** The petition this signature belongs to. */
				petition_id?: string | null;
				/** The recruiter of this signature. */
				recruiter_id?: string | null;
				/** The signup is the person that signed the petition. */
				signup_id?: string | null;
				/** Whether the creation of this petition signature should result in an autoresponse being sent to the signer. Defaults to false. */
				trigger_autoresponses?: boolean | null;
			};
		};
	};
	'petitions.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the petition index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSideloadValuesInput>;
		/** Comma-delimited list of petition attributes to only return in the response */
		'fields[petitions]'?: Array<NationBuilderPetitionFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'petitions';
			attributes?: NationBuilderPetitionReadWriteAttributesInput;
			relationships?: {
				page?: {
					/** Identifies a related resource written in the same request (a sidepost), an extension to JSON:API. For method create, the temp-id links this relationship entry to the matching object in the request's top-level included array; the other methods identify an existing related resource by id. Omitting… */
					data?: {
						/** The JSON:API type of the related resource. */
						type: 'pages';
						/** The ID of an existing related resource; used with every method except create. */
						id?: string;
						/** Client-generated temporary ID tying this relationship to an entry in the included array when creating the related resource. */
						'temp-id'?: string;
						/** The sidepost operation to perform on the related resource. */
						method?: 'create' | 'update' | 'destroy' | 'disassociate';
					};
				};
			};
		};
		included?: Array<{
			type?: 'pages';
			'temp-id'?: string;
			/** Writable page attributes for sideposting; excludes page_type_name which the parent resource sets. */
			attributes?: {
				/** The author of the page. */
				author_id?: string | null;
				/** Longer page description used for search engine optimization. */
				excerpt?: string | null;
				/** Optional reference for pages imported from an external service. */
				external_id?: string | null;
				/** This is a header rendered above the page content. */
				headline?: string | null;
				/** The name of the page. */
				name?: string;
				/** The parent page ID (null for top-level pages). */
				parent_id?: string | null;
				/** The permission level required to view this page. Options: "anyone" (public access), "logged_in" (any authenticated user), "members" (site members only), "control_panel_users" (users with control panel access), "admins" (site administrators only). */
				permission_level?:
					| 'anyone'
					| 'logged_in'
					| 'members'
					| 'control_panel_users'
					| 'admins';
				/** The site this page belongs to. */
				site_id?: string;
				/** A unique identifier that also makes up the url of the page. www.yoursite.com/[slug] */
				slug?: string;
				/** The page status - describing the visibility of the page. */
				status?:
					| 'archived'
					| 'deleted'
					| 'expired'
					| 'hidden'
					| 'published'
					| 'rule_violated'
					| 'unlisted';
				/** Brief page description seen on search engines. */
				title?: string;
				/** Must be 'Petition' since this page is being created for the petition. */
				page_type_name?: 'Petition';
			};
		}>;
	};
	'petitions.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSideloadValuesInput>;
		/** Comma-delimited list of petition attributes to only return in the response */
		'fields[petitions]'?: Array<NationBuilderPetitionFieldValuesInput>;
	};
	'petitions.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSideloadValuesInput>;
		/** Comma-delimited list of petition attributes to only return in the response */
		'fields[petitions]'?: Array<NationBuilderPetitionFieldValuesInput>;
	};
	'petitions.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the petition index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSideloadValuesInput>;
		/** Comma-delimited list of petition attributes to only return in the response */
		'fields[petitions]'?: Array<NationBuilderPetitionFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'petitions.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the petition response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPetitionSideloadValuesInput>;
		/** Comma-delimited list of petition attributes to only return in the response */
		'fields[petitions]'?: Array<NationBuilderPetitionFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'petitions';
			attributes?: NationBuilderPetitionReadWriteAttributesInput;
		};
	};
	'pledges.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the pledge index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPledgeSideloadValuesInput>;
		/** Comma-delimited list of pledge attributes to only return in the response */
		'fields[pledges]'?: Array<NationBuilderPledgeFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'pledges';
			attributes?: NationBuilderPledgeReadWriteAttributesInput;
		};
	};
	'pledges.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the pledge response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPledgeSideloadValuesInput>;
		/** Comma-delimited list of pledge attributes to only return in the response */
		'fields[pledges]'?: Array<NationBuilderPledgeFieldValuesInput>;
	};
	'pledges.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the pledge response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPledgeSideloadValuesInput>;
		/** Comma-delimited list of pledge attributes to only return in the response */
		'fields[pledges]'?: Array<NationBuilderPledgeFieldValuesInput>;
	};
	'pledges.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the pledge index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPledgeSideloadValuesInput>;
		/** Comma-delimited list of pledge attributes to only return in the response */
		'fields[pledges]'?: Array<NationBuilderPledgeFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'pledges.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the pledge response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPledgeSideloadValuesInput>;
		/** Comma-delimited list of pledge attributes to only return in the response */
		'fields[pledges]'?: Array<NationBuilderPledgeFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'pledges';
			attributes?: NationBuilderPledgeReadWriteAttributesInput;
		};
	};
	'precincts.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the precinct index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPrecinctSideloadValuesInput>;
		/** Comma-delimited list of precinct attributes to only return in the response */
		'fields[precincts]'?: Array<NationBuilderPrecinctFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'precincts';
			attributes?: NationBuilderPrecinctReadWriteAttributesInput;
		};
	};
	'precincts.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the precinct response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPrecinctSideloadValuesInput>;
		/** Comma-delimited list of precinct attributes to only return in the response */
		'fields[precincts]'?: Array<NationBuilderPrecinctFieldValuesInput>;
	};
	'precincts.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the precinct response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPrecinctSideloadValuesInput>;
		/** Comma-delimited list of precinct attributes to only return in the response */
		'fields[precincts]'?: Array<NationBuilderPrecinctFieldValuesInput>;
	};
	'precincts.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the precinct index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPrecinctSideloadValuesInput>;
		/** Comma-delimited list of precinct attributes to only return in the response */
		'fields[precincts]'?: Array<NationBuilderPrecinctFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'precincts.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the precinct response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderPrecinctSideloadValuesInput>;
		/** Comma-delimited list of precinct attributes to only return in the response */
		'fields[precincts]'?: Array<NationBuilderPrecinctFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'precincts';
			attributes?: NationBuilderPrecinctReadWriteAttributesInput;
		};
	};
	'recurringDonations.cancel': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
		data: {
			/** Keep the membership this recurring donation pays for active until this date, instead of canceling it now. ISO 8601, today or later. Only valid when the recurring donation pays for an active membership. */
			membership_expires_on?: string;
			/** When the recurring donation was canceled, for importing a series that already ended. ISO 8601 date-time, or a date for the start of that day. Now or earlier, and not before `start_date` or the last successful payment. Defaults to now. */
			canceled_date?: string;
		};
	};
	'recurringDonations.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'recurring_donations';
			/** The attributes of a recurring_donation that can be both read and written. */
			attributes: {
				/** The amount billed each period, in cents. Must be above zero. */
				amount_in_cents: number | null;
				/** A free-text description. */
				description?: string | null;
				/** The tracking code attached to the recurring donation. */
				donation_tracking_code_id?: string | null;
				/** The identifier of the recurring donation in the external billing system. */
				external_id?: string | null;
				/** How often the recurring donation is billed. Set on create only. */
				frequency: 'monthly' | 'annual' | null;
				/** The page the recurring donation was created on. */
				page_id?: string | null;
				/** Whether the recurring donation is hidden from public displays. */
				private?: boolean | null;
				/** The signup credited with recruiting the donor. */
				recruiter_id?: string | null;
				/** The signup the recurring donation belongs to. Set on create only. */
				signup_id: string | null;
				/** When the recurring donation started. */
				start_date: string | null;
				/** `canceled` cannot be set here; use `PATCH /api/v2/recurring_donations/{id}/cancel`. */
				status?: 'active' | 'completed' | 'failed' | null;
			};
			relationships?: NationBuilderRecurringDonationMembershipRelationshipInput;
		};
	};
	'recurringDonations.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
	};
	'recurringDonations.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
	};
	'recurringDonations.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
		/** Filters by whether NationBuilder bills the recurring donation. `false` lists recurring donations an external processor bills. */
		'filter[managed]'?: boolean;
		/** Filters by status. Comma-delimited values act as OR. */
		'filter[status]'?: Array<
			'pending' | 'active' | 'canceled' | 'completed' | 'failed' | 'failing'
		>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'recurringDonations.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the recurring donation response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRecurringDonationSideloadValuesInput>;
		/** Comma-delimited list of recurring donation attributes to only return in the response */
		'fields[recurring_donations]'?: Array<NationBuilderRecurringDonationFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'recurring_donations';
			/** The attributes of a recurring_donation that can be both read and written. */
			attributes?: {
				/** Unmanaged recurring donations only. Sending it for a recurring donation NationBuilder bills returns 400. */
				amount_in_cents?: number | null;
				/** A free-text description. */
				description?: string | null;
				/** The tracking code attached to the recurring donation. */
				donation_tracking_code_id?: string | null;
				/** The identifier of the recurring donation in the external billing system. */
				external_id?: string | null;
				/** How often the recurring donation is billed. Set on create only. */
				frequency?: 'monthly' | 'annual' | null;
				/** The page the recurring donation was created on. */
				page_id?: string | null;
				/** Whether the recurring donation is hidden from public displays. */
				private?: boolean | null;
				/** The signup credited with recruiting the donor. */
				recruiter_id?: string | null;
				/** The signup the recurring donation belongs to. Set on create only. */
				signup_id?: string | null;
				/** When the recurring donation started. */
				start_date?: string | null;
				/** Unmanaged recurring donations only. Sending it for a recurring donation NationBuilder bills returns 400. `canceled` cannot be set here; use `PATCH /api/v2/recurring_donations/{id}/cancel`. */
				status?: 'active' | 'completed' | 'failed' | null;
			};
			relationships?: NationBuilderRecurringDonationMembershipRelationshipInput;
		};
	};
	'relationships.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the relationship index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRelationshipSideloadValuesInput>;
		/** Comma-delimited list of relationship attributes to only return in the response */
		'fields[relationships]'?: Array<NationBuilderRelationshipFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'relationships';
			attributes?: NationBuilderRelationshipReadWriteAttributesInput;
		};
	};
	'relationships.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the relationship response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRelationshipSideloadValuesInput>;
		/** Comma-delimited list of relationship attributes to only return in the response */
		'fields[relationships]'?: Array<NationBuilderRelationshipFieldValuesInput>;
	};
	'relationships.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the relationship response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRelationshipSideloadValuesInput>;
		/** Comma-delimited list of relationship attributes to only return in the response */
		'fields[relationships]'?: Array<NationBuilderRelationshipFieldValuesInput>;
	};
	'relationships.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the relationship index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRelationshipSideloadValuesInput>;
		/** Comma-delimited list of relationship attributes to only return in the response */
		'fields[relationships]'?: Array<NationBuilderRelationshipFieldValuesInput>;
	};
	'relationships.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the relationship response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderRelationshipSideloadValuesInput>;
		/** Comma-delimited list of relationship attributes to only return in the response */
		'fields[relationships]'?: Array<NationBuilderRelationshipFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'relationships';
			attributes?: NationBuilderRelationshipReadWriteAttributesInput;
		};
	};
	'signupProfiles.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup profile index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupProfileSideloadValuesInput>;
		/** Comma-delimited list of signup profile attributes to only return in the response */
		'fields[signup_profiles]'?: Array<NationBuilderSignupProfileFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'signup_profiles';
			attributes?: NationBuilderSignupProfileReadWriteAttributesInput;
		};
	};
	'signupProfiles.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup profile response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupProfileSideloadValuesInput>;
		/** Comma-delimited list of signup profile attributes to only return in the response */
		'fields[signup_profiles]'?: Array<NationBuilderSignupProfileFieldValuesInput>;
	};
	'signupProfiles.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup profile response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupProfileSideloadValuesInput>;
		/** Comma-delimited list of signup profile attributes to only return in the response */
		'fields[signup_profiles]'?: Array<NationBuilderSignupProfileFieldValuesInput>;
	};
	'signupProfiles.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup profile index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupProfileSideloadValuesInput>;
		/** Comma-delimited list of signup profile attributes to only return in the response */
		'fields[signup_profiles]'?: Array<NationBuilderSignupProfileFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'signupProfiles.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup profile response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupProfileSideloadValuesInput>;
		/** Comma-delimited list of signup profile attributes to only return in the response */
		'fields[signup_profiles]'?: Array<NationBuilderSignupProfileFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'signup_profiles';
			attributes?: NationBuilderSignupProfileReadWriteAttributesInput;
		};
	};
	'signupTaggings.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup tagging index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTaggingSideloadValuesInput>;
		/** Comma-delimited list of signup tagging attributes to only return in the response */
		'fields[signup_taggings]'?: Array<NationBuilderSignupTaggingFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'signup_taggings';
			attributes?: NationBuilderSignupTaggingReadWriteAttributesInput;
		};
	};
	'signupTaggings.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup tagging response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTaggingSideloadValuesInput>;
		/** Comma-delimited list of signup tagging attributes to only return in the response */
		'fields[signup_taggings]'?: Array<NationBuilderSignupTaggingFieldValuesInput>;
	};
	'signupTaggings.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup tagging response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTaggingSideloadValuesInput>;
		/** Comma-delimited list of signup tagging attributes to only return in the response */
		'fields[signup_taggings]'?: Array<NationBuilderSignupTaggingFieldValuesInput>;
	};
	'signupTaggings.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup tagging index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTaggingSideloadValuesInput>;
		/** Comma-delimited list of signup tagging attributes to only return in the response */
		'fields[signup_taggings]'?: Array<NationBuilderSignupTaggingFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'signupTags.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup tag response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of signup tag attributes to only return in the response */
		'fields[signup_tags]'?: Array<NationBuilderSignupTagFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'signup_tags';
			attributes?: NationBuilderSignupTagReadWriteAttributesInput;
		};
	};
	'signupTags.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup tag response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTagSideloadValuesInput>;
		/** Comma-delimited list of signup tag attributes to only return in the response */
		'fields[signup_tags]'?: Array<NationBuilderSignupTagFieldValuesInput>;
	};
	'signupTags.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup tag response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTagSideloadValuesInput>;
		/** Comma-delimited list of signup tag attributes to only return in the response */
		'fields[signup_tags]'?: Array<NationBuilderSignupTagFieldValuesInput>;
	};
	'signupTags.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup tag response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of signup tag attributes to only return in the response */
		'fields[signup_tags]'?: Array<NationBuilderSignupTagFieldValuesInput>;
		/** Filters signup tags by signup_id, the id of a signup they are applied to. */
		'filter[signup_id]'?: string;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'signupTags.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the signup tag response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupTagSideloadValuesInput>;
		/** Comma-delimited list of signup tag attributes to only return in the response */
		'fields[signup_tags]'?: Array<NationBuilderSignupTagFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'signup_tags';
			attributes?: NationBuilderSignupTagReadWriteAttributesInput;
		};
	};
	'signups.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'signups';
			/** The write-only attributes of a signup. */
			attributes?: {
				/** ID of the person interacting with the signup in the control panel. */
				author_id?: string | null;
				/** When can this signup be contacted? */
				availability?: string | null;
				/** When the signup was banned. */
				banned_at?: string | null;
				/** The date the signup was born. */
				born_at?: string | null;
				/** The amount of political capital this signup has accrued */
				capital_amount_in_cents?: number | null;
				/** The name of the church the signup belongs to. */
				church?: string | null;
				/** The city district code the signup belongs to. */
				city_district?: string | null;
				/** Political district. */
				city_sub_district?: string | null;
				/** The ID of the CiviCRM account the signup is associated with. */
				civicrm_id?: string | null;
				/** Name of the associated contact status. */
				contact_status?:
					| 'other'
					| 'answered'
					| 'bad_info'
					| 'left_message'
					| 'meaningful_interaction'
					| 'send_information'
					| 'not_interested'
					| 'no_answer'
					| 'refused'
					| 'inaccessible'
					| null;
				/** Integer representing if the signup can vote. 1=can vote, -1=can't vote. */
				could_vote_status?: number | null;
				/** The county district the signup belongs to. */
				county_district?: string | null;
				/** The ID of the county voter file belonging to the signup. */
				county_file_id?: string | null;
				/** Values for nation-defined fields on signup */
				custom_values?: Record<string, NationBuilderJsonValue> | null;
				/** The ID of the associated Datatrust account. */
				datatrust_id?: string | null;
				/** Single letter representation of demographic. */
				demo?: string | null;
				/** Signup has asked not to be contacted via phone call. */
				do_not_call?: boolean | null;
				/** Signup has asked not to be contacted. */
				do_not_contact?: boolean | null;
				/** Sum of donations made by the signup. */
				donations_amount_in_cents?: number | null;
				/** Sum of donations made by the signup in the current cycle. */
				donations_amount_this_cycle_in_cents?: number | null;
				/** Number of donations made by the signup. */
				donations_count?: number | null;
				/** Number of donations made by the signup in the current cycle. */
				donations_count_this_cycle?: number | null;
				/** Sum of pledges made by the signup. */
				donations_pledged_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup. */
				donations_raised_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup in the current cycle. */
				donations_raised_amount_this_cycle_in_cents?: number | null;
				/** Number of donations raised by this signup. */
				donations_raised_count?: number | null;
				/** Number of donations raised by this signup in the current cycle. */
				donations_raised_count_this_cycle?: number | null;
				/** Sum of donations that need to be raised. */
				donations_to_raise_amount_in_cents?: number | null;
				/** The Catalist ID associated with the signup. */
				dw_id?: string | null;
				/** The signup's email address. */
				email?: string | null;
				/** Email address 1 for the signup. */
				email1?: string | null;
				/** Email address 1 is not emailable. */
				email1_is_bad?: boolean | null;
				/** Email address 2 for the signup. */
				email2?: string | null;
				/** Email address 2 is not emailable. */
				email2_is_bad?: boolean | null;
				/** Email address 3 for the signup. */
				email3?: string | null;
				/** Email address 3 is not emailable. */
				email3_is_bad?: boolean | null;
				/** Email address 4 for the signup. */
				email4?: string | null;
				/** Email address 4 is not emailable. */
				email4_is_bad?: boolean | null;
				/** The signup has opted in to receive emails. */
				email_opt_in?: boolean | null;
				/** The signup's employer. */
				employer?: string | null;
				/** Signup's ethnicity. */
				ethnicity?: string | null;
				/** A unique identifier from a third party. */
				external_id?: string | null;
				/** Signup's fax number. */
				fax_number?: string | null;
				/** Federal voting district the signup belongs to. */
				federal_district?: string | null;
				/** Is the signup on the federal do not call list? */
				federal_donotcall?: boolean | null;
				/** Fire district, only available in a voter file import. */
				fire_district?: string | null;
				/** The first time the signup made a donation. */
				first_donated_at?: string | null;
				/** The first time the signup fundraised. */
				first_fundraised_at?: string | null;
				/** Signup's first name. */
				first_name?: string | null;
				/** The first time the signup was marked as a prospect. */
				first_prospect_at?: string | null;
				/** The first time the signup recruited another signup. */
				first_recruited_at?: string | null;
				/** The first time the signup was marked as a supporter. */
				first_supporter_at?: string | null;
				/** The first time the signup volunteered. */
				first_volunteer_at?: string | null;
				/** The id of the import that added the signup. */
				import_id?: string | null;
				/** Single letter representation of the signup's inferred political party. */
				inferred_party?: string | null;
				/** The signup's inferred support level. 1=very strong support and 5=very strong opposition. */
				inferred_support_level?: number | null;
				/** The signup is deceased. */
				is_deceased?: boolean | null;
				/** The signup is a fundraiser. */
				is_fundraiser?: boolean | null;
				/** Ignore donation limits for this signup. */
				is_ignore_donation_limits?: boolean | null;
				/** The signup can appear on leaderboards. */
				is_leaderboardable?: boolean | null;
				/** The signup's mobile number is bad. */
				is_mobile_bad?: boolean | null;
				/** The signup could be a duplicate. */
				is_possible_duplicate?: boolean | null;
				/** The signup's profile is private. */
				is_profile_private?: boolean | null;
				/** The profile is searchable. */
				is_profile_searchable?: boolean | null;
				/** The signup is a prospect. */
				is_prospect?: boolean | null;
				/** The signup is a supporter. */
				is_supporter?: boolean | null;
				/** Survey questions are private for this signup. */
				is_survey_question_private?: boolean | null;
				/** The signup is a volunteer in your nation. */
				is_volunteer?: boolean | null;
				/** Judicial district, only available in a voter file import. */
				judicial_district?: string | null;
				/** British voting district. */
				labour_region?: string | null;
				/** The primary language of the signup. */
				language?: string | null;
				/** ID of the last call made to the signup. */
				last_call_id?: string | null;
				/** The last time the signup was contacted. */
				last_contacted_at?: string | null;
				/** The ID of the user that last contacted the signup. */
				last_contacted_by_id?: string | null;
				/** The last time the signup donated. */
				last_donated_at?: string | null;
				/** The last time the signup fundraised. */
				last_fundraised_at?: string | null;
				/** The signup's last name. */
				last_name?: string | null;
				/** The last time the signup violated a rule. */
				last_rule_violation_at?: string | null;
				/** The signup's legal name. */
				legal_name?: string | null;
				/** Letter code representing the signup\s language. */
				locale?: string | null;
				/** Single letter representation of the signup's marital status. */
				marital_status?: string | null;
				/** Signup's middle name. */
				middle_name?: string | null;
				/** The signup's cell phone number. */
				mobile_number?: string | null;
				/** The signup has opted in to mobile phone contact. */
				mobile_opt_in?: boolean | null;
				/** ID from associated NGP account. */
				ngp_id?: string | null;
				/** Important information to remember about the signup. */
				note?: string | null;
				/** The signup's occupation. */
				occupation?: string | null;
				/** Signup's parent ID. */
				parent_id?: string | null;
				/** Single letter abbreviation for political party. */
				party?: string | null;
				/** Political party membership. */
				party_member?: boolean | null;
				/** PoliticalFORCE ID. */
				pf_strat_id?: string | null;
				/** Signup's phone number. */
				phone_number?: string | null;
				/** Best time to contact the signup. */
				phone_time?: string | null;
				/** Voting precinct the signup belongs to. */
				precinct_id?: string | null;
				/** Signup's prefix. */
				prefix?: string | null;
				/** Single letter representing the signup's previous political party affiliation. */
				previous_party?: string | null;
				/** The email column containing the primary email of the signup. */
				primary_email_id?: 1 | 2 | 3 | 4 | null;
				/** Priority level of the signup. */
				priority_level?: number | null;
				/** The contents of the signup's profile. */
				profile_content?: string | null;
				/** Headline of the signup's profile. */
				profile_headline?: string | null;
				/** Amount of social capital received. */
				received_capital_amount_in_cents?: number | null;
				/** ID of the signup's recruiter (also a signup). */
				recruiter_id?: string | null;
				/** When was the signup registered. */
				registered_at?: string | null;
				/** Signup's religion. */
				religion?: string | null;
				/** RNC ID. */
				rnc_id?: string | null;
				/** RNC registration ID. */
				rnc_regid?: string | null;
				/** Number of rules the signup has violated. */
				rule_violations_count?: number | null;
				/** ID of the associated Salesforce account. */
				salesforce_id?: string | null;
				/** School district the signup belongs to. */
				school_district?: string | null;
				/** School sub-district the signup belongs to. */
				school_sub_district?: string | null;
				/** Must be a single letter: M, F, or O (male, female, or other). */
				sex?: string | null;
				/** Indicates whether the record represents a person or an organization. Must be a single digit: 0 or 1 (0=person, 1=organization). */
				signup_type?: number;
				/** Amount of social capital spent. */
				spent_capital_amount_in_cents?: number | null;
				/** Unique identifier if mapped with the registered state field. May be zero filled to number of digits defined by state. */
				state_file_id?: string | null;
				/** The state lower voting district. */
				state_lower_district?: string | null;
				/** The state upper voting district. */
				state_upper_district?: string | null;
				/** The address submitted by the signup. */
				submitted_address?: string | null;
				/** Signup's suffix. */
				suffix?: string | null;
				/** A number from 1-5. 1=very strong support and 5=very strong opposition. */
				support_level?: number | null;
				/** The supranational voting district. */
				supranational_district?: string | null;
				/** Township, only available in a voter file import. */
				township?: string | null;
				/** When the signup unsubscribed. */
				unsubscribed_at?: string | null;
				/** Signup's username. */
				username?: string | null;
				/** ID of the associated VAN account. */
				van_id?: string | null;
				/** Village district, only available in a voter file import. */
				village_district?: string | null;
				/** Ward, only available in a voter file import. */
				ward?: string | null;
				/** Number of warnings given to the signup. */
				warnings_count?: number | null;
				/** Signup's work phone number. */
				work_phone_number?: string | null;
				/** Attribute used to write data to the given signup's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Home address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				home_address_attributes?: Record<string, NationBuilderJsonValue> | null;
				/** Attribute used to write data to the given signup's Mailing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				mailing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Registered address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				registered_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's User submitted address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				user_submitted_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'signups.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
	};
	'signups.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
	};
	'signups.getCurrent': {
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
	};
	'signups.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the signup response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'signups.push': {
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'signups';
			/** The write-only attributes of a signup. */
			attributes?: {
				/** ID of the person interacting with the signup in the control panel. */
				author_id?: string | null;
				/** When can this signup be contacted? */
				availability?: string | null;
				/** When the signup was banned. */
				banned_at?: string | null;
				/** The date the signup was born. */
				born_at?: string | null;
				/** The amount of political capital this signup has accrued */
				capital_amount_in_cents?: number | null;
				/** The name of the church the signup belongs to. */
				church?: string | null;
				/** The city district code the signup belongs to. */
				city_district?: string | null;
				/** Political district. */
				city_sub_district?: string | null;
				/** The ID of the CiviCRM account the signup is associated with. */
				civicrm_id?: string | null;
				/** Name of the associated contact status. */
				contact_status?:
					| 'other'
					| 'answered'
					| 'bad_info'
					| 'left_message'
					| 'meaningful_interaction'
					| 'send_information'
					| 'not_interested'
					| 'no_answer'
					| 'refused'
					| 'inaccessible'
					| null;
				/** Integer representing if the signup can vote. 1=can vote, -1=can't vote. */
				could_vote_status?: number | null;
				/** The county district the signup belongs to. */
				county_district?: string | null;
				/** The ID of the county voter file belonging to the signup. */
				county_file_id?: string | null;
				/** Values for nation-defined fields on signup */
				custom_values?: Record<string, NationBuilderJsonValue> | null;
				/** The ID of the associated Datatrust account. */
				datatrust_id?: string | null;
				/** Single letter representation of demographic. */
				demo?: string | null;
				/** Signup has asked not to be contacted via phone call. */
				do_not_call?: boolean | null;
				/** Signup has asked not to be contacted. */
				do_not_contact?: boolean | null;
				/** Sum of donations made by the signup. */
				donations_amount_in_cents?: number | null;
				/** Sum of donations made by the signup in the current cycle. */
				donations_amount_this_cycle_in_cents?: number | null;
				/** Number of donations made by the signup. */
				donations_count?: number | null;
				/** Number of donations made by the signup in the current cycle. */
				donations_count_this_cycle?: number | null;
				/** Sum of pledges made by the signup. */
				donations_pledged_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup. */
				donations_raised_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup in the current cycle. */
				donations_raised_amount_this_cycle_in_cents?: number | null;
				/** Number of donations raised by this signup. */
				donations_raised_count?: number | null;
				/** Number of donations raised by this signup in the current cycle. */
				donations_raised_count_this_cycle?: number | null;
				/** Sum of donations that need to be raised. */
				donations_to_raise_amount_in_cents?: number | null;
				/** The Catalist ID associated with the signup. */
				dw_id?: string | null;
				/** The signup's email address. */
				email?: string | null;
				/** Email address 1 for the signup. */
				email1?: string | null;
				/** Email address 1 is not emailable. */
				email1_is_bad?: boolean | null;
				/** Email address 2 for the signup. */
				email2?: string | null;
				/** Email address 2 is not emailable. */
				email2_is_bad?: boolean | null;
				/** Email address 3 for the signup. */
				email3?: string | null;
				/** Email address 3 is not emailable. */
				email3_is_bad?: boolean | null;
				/** Email address 4 for the signup. */
				email4?: string | null;
				/** Email address 4 is not emailable. */
				email4_is_bad?: boolean | null;
				/** The signup has opted in to receive emails. */
				email_opt_in?: boolean | null;
				/** The signup's employer. */
				employer?: string | null;
				/** Signup's ethnicity. */
				ethnicity?: string | null;
				/** A unique identifier from a third party. */
				external_id?: string | null;
				/** Signup's fax number. */
				fax_number?: string | null;
				/** Federal voting district the signup belongs to. */
				federal_district?: string | null;
				/** Is the signup on the federal do not call list? */
				federal_donotcall?: boolean | null;
				/** Fire district, only available in a voter file import. */
				fire_district?: string | null;
				/** The first time the signup made a donation. */
				first_donated_at?: string | null;
				/** The first time the signup fundraised. */
				first_fundraised_at?: string | null;
				/** Signup's first name. */
				first_name?: string | null;
				/** The first time the signup was marked as a prospect. */
				first_prospect_at?: string | null;
				/** The first time the signup recruited another signup. */
				first_recruited_at?: string | null;
				/** The first time the signup was marked as a supporter. */
				first_supporter_at?: string | null;
				/** The first time the signup volunteered. */
				first_volunteer_at?: string | null;
				/** The id of the import that added the signup. */
				import_id?: string | null;
				/** Single letter representation of the signup's inferred political party. */
				inferred_party?: string | null;
				/** The signup's inferred support level. 1=very strong support and 5=very strong opposition. */
				inferred_support_level?: number | null;
				/** The signup is deceased. */
				is_deceased?: boolean | null;
				/** The signup is a fundraiser. */
				is_fundraiser?: boolean | null;
				/** Ignore donation limits for this signup. */
				is_ignore_donation_limits?: boolean | null;
				/** The signup can appear on leaderboards. */
				is_leaderboardable?: boolean | null;
				/** The signup's mobile number is bad. */
				is_mobile_bad?: boolean | null;
				/** The signup could be a duplicate. */
				is_possible_duplicate?: boolean | null;
				/** The signup's profile is private. */
				is_profile_private?: boolean | null;
				/** The profile is searchable. */
				is_profile_searchable?: boolean | null;
				/** The signup is a prospect. */
				is_prospect?: boolean | null;
				/** The signup is a supporter. */
				is_supporter?: boolean | null;
				/** Survey questions are private for this signup. */
				is_survey_question_private?: boolean | null;
				/** The signup is a volunteer in your nation. */
				is_volunteer?: boolean | null;
				/** Judicial district, only available in a voter file import. */
				judicial_district?: string | null;
				/** British voting district. */
				labour_region?: string | null;
				/** The primary language of the signup. */
				language?: string | null;
				/** ID of the last call made to the signup. */
				last_call_id?: string | null;
				/** The last time the signup was contacted. */
				last_contacted_at?: string | null;
				/** The ID of the user that last contacted the signup. */
				last_contacted_by_id?: string | null;
				/** The last time the signup donated. */
				last_donated_at?: string | null;
				/** The last time the signup fundraised. */
				last_fundraised_at?: string | null;
				/** The signup's last name. */
				last_name?: string | null;
				/** The last time the signup violated a rule. */
				last_rule_violation_at?: string | null;
				/** The signup's legal name. */
				legal_name?: string | null;
				/** Letter code representing the signup\s language. */
				locale?: string | null;
				/** Single letter representation of the signup's marital status. */
				marital_status?: string | null;
				/** Signup's middle name. */
				middle_name?: string | null;
				/** The signup's cell phone number. */
				mobile_number?: string | null;
				/** The signup has opted in to mobile phone contact. */
				mobile_opt_in?: boolean | null;
				/** ID from associated NGP account. */
				ngp_id?: string | null;
				/** Important information to remember about the signup. */
				note?: string | null;
				/** The signup's occupation. */
				occupation?: string | null;
				/** Signup's parent ID. */
				parent_id?: string | null;
				/** Single letter abbreviation for political party. */
				party?: string | null;
				/** Political party membership. */
				party_member?: boolean | null;
				/** PoliticalFORCE ID. */
				pf_strat_id?: string | null;
				/** Signup's phone number. */
				phone_number?: string | null;
				/** Best time to contact the signup. */
				phone_time?: string | null;
				/** Voting precinct the signup belongs to. */
				precinct_id?: string | null;
				/** Signup's prefix. */
				prefix?: string | null;
				/** Single letter representing the signup's previous political party affiliation. */
				previous_party?: string | null;
				/** The email column containing the primary email of the signup. */
				primary_email_id?: 1 | 2 | 3 | 4 | null;
				/** Priority level of the signup. */
				priority_level?: number | null;
				/** The contents of the signup's profile. */
				profile_content?: string | null;
				/** Headline of the signup's profile. */
				profile_headline?: string | null;
				/** Amount of social capital received. */
				received_capital_amount_in_cents?: number | null;
				/** ID of the signup's recruiter (also a signup). */
				recruiter_id?: string | null;
				/** When was the signup registered. */
				registered_at?: string | null;
				/** Signup's religion. */
				religion?: string | null;
				/** RNC ID. */
				rnc_id?: string | null;
				/** RNC registration ID. */
				rnc_regid?: string | null;
				/** Number of rules the signup has violated. */
				rule_violations_count?: number | null;
				/** ID of the associated Salesforce account. */
				salesforce_id?: string | null;
				/** School district the signup belongs to. */
				school_district?: string | null;
				/** School sub-district the signup belongs to. */
				school_sub_district?: string | null;
				/** Must be a single letter: M, F, or O (male, female, or other). */
				sex?: string | null;
				/** Indicates whether the record represents a person or an organization. Must be a single digit: 0 or 1 (0=person, 1=organization). */
				signup_type?: number;
				/** Amount of social capital spent. */
				spent_capital_amount_in_cents?: number | null;
				/** Unique identifier if mapped with the registered state field. May be zero filled to number of digits defined by state. */
				state_file_id?: string | null;
				/** The state lower voting district. */
				state_lower_district?: string | null;
				/** The state upper voting district. */
				state_upper_district?: string | null;
				/** The address submitted by the signup. */
				submitted_address?: string | null;
				/** Signup's suffix. */
				suffix?: string | null;
				/** A number from 1-5. 1=very strong support and 5=very strong opposition. */
				support_level?: number | null;
				/** The supranational voting district. */
				supranational_district?: string | null;
				/** Township, only available in a voter file import. */
				township?: string | null;
				/** When the signup unsubscribed. */
				unsubscribed_at?: string | null;
				/** Signup's username. */
				username?: string | null;
				/** ID of the associated VAN account. */
				van_id?: string | null;
				/** Village district, only available in a voter file import. */
				village_district?: string | null;
				/** Ward, only available in a voter file import. */
				ward?: string | null;
				/** Number of warnings given to the signup. */
				warnings_count?: number | null;
				/** Signup's work phone number. */
				work_phone_number?: string | null;
				/** Attribute used to write data to the given signup's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Home address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				home_address_attributes?: Record<string, NationBuilderJsonValue> | null;
				/** Attribute used to write data to the given signup's Mailing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				mailing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Registered address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				registered_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's User submitted address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				user_submitted_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'signups.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSignupSideloadValuesInput>;
		/** Comma-delimited list of signup attributes to only return in the response */
		'fields[signups]'?: Array<NationBuilderSignupFieldValuesInput>;
		/** Comma-delimited list of extra attributes, which are only returned in the response if requested. */
		'extra_fields[signups]'?: Array<NationBuilderSignupExtraFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'signups';
			/** The write-only attributes of a signup. */
			attributes?: {
				/** ID of the person interacting with the signup in the control panel. */
				author_id?: string | null;
				/** When can this signup be contacted? */
				availability?: string | null;
				/** When the signup was banned. */
				banned_at?: string | null;
				/** The date the signup was born. */
				born_at?: string | null;
				/** The amount of political capital this signup has accrued */
				capital_amount_in_cents?: number | null;
				/** The name of the church the signup belongs to. */
				church?: string | null;
				/** The city district code the signup belongs to. */
				city_district?: string | null;
				/** Political district. */
				city_sub_district?: string | null;
				/** The ID of the CiviCRM account the signup is associated with. */
				civicrm_id?: string | null;
				/** Name of the associated contact status. */
				contact_status?:
					| 'other'
					| 'answered'
					| 'bad_info'
					| 'left_message'
					| 'meaningful_interaction'
					| 'send_information'
					| 'not_interested'
					| 'no_answer'
					| 'refused'
					| 'inaccessible'
					| null;
				/** Integer representing if the signup can vote. 1=can vote, -1=can't vote. */
				could_vote_status?: number | null;
				/** The county district the signup belongs to. */
				county_district?: string | null;
				/** The ID of the county voter file belonging to the signup. */
				county_file_id?: string | null;
				/** Values for nation-defined fields on signup */
				custom_values?: Record<string, NationBuilderJsonValue> | null;
				/** The ID of the associated Datatrust account. */
				datatrust_id?: string | null;
				/** Single letter representation of demographic. */
				demo?: string | null;
				/** Signup has asked not to be contacted via phone call. */
				do_not_call?: boolean | null;
				/** Signup has asked not to be contacted. */
				do_not_contact?: boolean | null;
				/** Sum of donations made by the signup. */
				donations_amount_in_cents?: number | null;
				/** Sum of donations made by the signup in the current cycle. */
				donations_amount_this_cycle_in_cents?: number | null;
				/** Number of donations made by the signup. */
				donations_count?: number | null;
				/** Number of donations made by the signup in the current cycle. */
				donations_count_this_cycle?: number | null;
				/** Sum of pledges made by the signup. */
				donations_pledged_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup. */
				donations_raised_amount_in_cents?: number | null;
				/** Sum of donations raised by the signup in the current cycle. */
				donations_raised_amount_this_cycle_in_cents?: number | null;
				/** Number of donations raised by this signup. */
				donations_raised_count?: number | null;
				/** Number of donations raised by this signup in the current cycle. */
				donations_raised_count_this_cycle?: number | null;
				/** Sum of donations that need to be raised. */
				donations_to_raise_amount_in_cents?: number | null;
				/** The Catalist ID associated with the signup. */
				dw_id?: string | null;
				/** The signup's email address. */
				email?: string | null;
				/** Email address 1 for the signup. */
				email1?: string | null;
				/** Email address 1 is not emailable. */
				email1_is_bad?: boolean | null;
				/** Email address 2 for the signup. */
				email2?: string | null;
				/** Email address 2 is not emailable. */
				email2_is_bad?: boolean | null;
				/** Email address 3 for the signup. */
				email3?: string | null;
				/** Email address 3 is not emailable. */
				email3_is_bad?: boolean | null;
				/** Email address 4 for the signup. */
				email4?: string | null;
				/** Email address 4 is not emailable. */
				email4_is_bad?: boolean | null;
				/** The signup has opted in to receive emails. */
				email_opt_in?: boolean | null;
				/** The signup's employer. */
				employer?: string | null;
				/** Signup's ethnicity. */
				ethnicity?: string | null;
				/** A unique identifier from a third party. */
				external_id?: string | null;
				/** Signup's fax number. */
				fax_number?: string | null;
				/** Federal voting district the signup belongs to. */
				federal_district?: string | null;
				/** Is the signup on the federal do not call list? */
				federal_donotcall?: boolean | null;
				/** Fire district, only available in a voter file import. */
				fire_district?: string | null;
				/** The first time the signup made a donation. */
				first_donated_at?: string | null;
				/** The first time the signup fundraised. */
				first_fundraised_at?: string | null;
				/** Signup's first name. */
				first_name?: string | null;
				/** The first time the signup was marked as a prospect. */
				first_prospect_at?: string | null;
				/** The first time the signup recruited another signup. */
				first_recruited_at?: string | null;
				/** The first time the signup was marked as a supporter. */
				first_supporter_at?: string | null;
				/** The first time the signup volunteered. */
				first_volunteer_at?: string | null;
				/** The id of the import that added the signup. */
				import_id?: string | null;
				/** Single letter representation of the signup's inferred political party. */
				inferred_party?: string | null;
				/** The signup's inferred support level. 1=very strong support and 5=very strong opposition. */
				inferred_support_level?: number | null;
				/** The signup is deceased. */
				is_deceased?: boolean | null;
				/** The signup is a fundraiser. */
				is_fundraiser?: boolean | null;
				/** Ignore donation limits for this signup. */
				is_ignore_donation_limits?: boolean | null;
				/** The signup can appear on leaderboards. */
				is_leaderboardable?: boolean | null;
				/** The signup's mobile number is bad. */
				is_mobile_bad?: boolean | null;
				/** The signup could be a duplicate. */
				is_possible_duplicate?: boolean | null;
				/** The signup's profile is private. */
				is_profile_private?: boolean | null;
				/** The profile is searchable. */
				is_profile_searchable?: boolean | null;
				/** The signup is a prospect. */
				is_prospect?: boolean | null;
				/** The signup is a supporter. */
				is_supporter?: boolean | null;
				/** Survey questions are private for this signup. */
				is_survey_question_private?: boolean | null;
				/** The signup is a volunteer in your nation. */
				is_volunteer?: boolean | null;
				/** Judicial district, only available in a voter file import. */
				judicial_district?: string | null;
				/** British voting district. */
				labour_region?: string | null;
				/** The primary language of the signup. */
				language?: string | null;
				/** ID of the last call made to the signup. */
				last_call_id?: string | null;
				/** The last time the signup was contacted. */
				last_contacted_at?: string | null;
				/** The ID of the user that last contacted the signup. */
				last_contacted_by_id?: string | null;
				/** The last time the signup donated. */
				last_donated_at?: string | null;
				/** The last time the signup fundraised. */
				last_fundraised_at?: string | null;
				/** The signup's last name. */
				last_name?: string | null;
				/** The last time the signup violated a rule. */
				last_rule_violation_at?: string | null;
				/** The signup's legal name. */
				legal_name?: string | null;
				/** Letter code representing the signup\s language. */
				locale?: string | null;
				/** Single letter representation of the signup's marital status. */
				marital_status?: string | null;
				/** Signup's middle name. */
				middle_name?: string | null;
				/** The signup's cell phone number. */
				mobile_number?: string | null;
				/** The signup has opted in to mobile phone contact. */
				mobile_opt_in?: boolean | null;
				/** ID from associated NGP account. */
				ngp_id?: string | null;
				/** Important information to remember about the signup. */
				note?: string | null;
				/** The signup's occupation. */
				occupation?: string | null;
				/** Signup's parent ID. */
				parent_id?: string | null;
				/** Single letter abbreviation for political party. */
				party?: string | null;
				/** Political party membership. */
				party_member?: boolean | null;
				/** PoliticalFORCE ID. */
				pf_strat_id?: string | null;
				/** Signup's phone number. */
				phone_number?: string | null;
				/** Best time to contact the signup. */
				phone_time?: string | null;
				/** Voting precinct the signup belongs to. */
				precinct_id?: string | null;
				/** Signup's prefix. */
				prefix?: string | null;
				/** Single letter representing the signup's previous political party affiliation. */
				previous_party?: string | null;
				/** The email column containing the primary email of the signup. */
				primary_email_id?: 1 | 2 | 3 | 4 | null;
				/** Priority level of the signup. */
				priority_level?: number | null;
				/** The contents of the signup's profile. */
				profile_content?: string | null;
				/** Headline of the signup's profile. */
				profile_headline?: string | null;
				/** Amount of social capital received. */
				received_capital_amount_in_cents?: number | null;
				/** ID of the signup's recruiter (also a signup). */
				recruiter_id?: string | null;
				/** When was the signup registered. */
				registered_at?: string | null;
				/** Signup's religion. */
				religion?: string | null;
				/** RNC ID. */
				rnc_id?: string | null;
				/** RNC registration ID. */
				rnc_regid?: string | null;
				/** Number of rules the signup has violated. */
				rule_violations_count?: number | null;
				/** ID of the associated Salesforce account. */
				salesforce_id?: string | null;
				/** School district the signup belongs to. */
				school_district?: string | null;
				/** School sub-district the signup belongs to. */
				school_sub_district?: string | null;
				/** Must be a single letter: M, F, or O (male, female, or other). */
				sex?: string | null;
				/** Indicates whether the record represents a person or an organization. Must be a single digit: 0 or 1 (0=person, 1=organization). */
				signup_type?: number;
				/** Amount of social capital spent. */
				spent_capital_amount_in_cents?: number | null;
				/** Unique identifier if mapped with the registered state field. May be zero filled to number of digits defined by state. */
				state_file_id?: string | null;
				/** The state lower voting district. */
				state_lower_district?: string | null;
				/** The state upper voting district. */
				state_upper_district?: string | null;
				/** The address submitted by the signup. */
				submitted_address?: string | null;
				/** Signup's suffix. */
				suffix?: string | null;
				/** A number from 1-5. 1=very strong support and 5=very strong opposition. */
				support_level?: number | null;
				/** The supranational voting district. */
				supranational_district?: string | null;
				/** Township, only available in a voter file import. */
				township?: string | null;
				/** When the signup unsubscribed. */
				unsubscribed_at?: string | null;
				/** Signup's username. */
				username?: string | null;
				/** ID of the associated VAN account. */
				van_id?: string | null;
				/** Village district, only available in a voter file import. */
				village_district?: string | null;
				/** Ward, only available in a voter file import. */
				ward?: string | null;
				/** Number of warnings given to the signup. */
				warnings_count?: number | null;
				/** Signup's work phone number. */
				work_phone_number?: string | null;
				/** Attribute used to write data to the given signup's Billing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				billing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Home address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				home_address_attributes?: Record<string, NationBuilderJsonValue> | null;
				/** Attribute used to write data to the given signup's Mailing address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				mailing_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Registered address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				registered_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's User submitted address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new… */
				user_submitted_address_attributes?: Record<
					string,
					NationBuilderJsonValue
				> | null;
				/** Attribute used to write data to the given signup's Work address. When an address already exists, provided values will be used to patch the existing address data, only overwriting values provided in the payload. When no address exists, the existing data will be used to persist a new address. */
				work_address_attributes?: Record<string, NationBuilderJsonValue> | null;
			};
		};
	};
	'sites.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the site response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of site attributes to only return in the response */
		'fields[sites]'?: Array<NationBuilderSiteFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'suggestionBoxes.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion box index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionBoxSideloadValuesInput>;
		/** Comma-delimited list of suggestion box attributes to only return in the response */
		'fields[suggestion_boxes]'?: Array<NationBuilderSuggestionBoxFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'suggestion_boxes';
			attributes?: NationBuilderSuggestionBoxReadWriteAttributesInput;
		};
	};
	'suggestionBoxes.delete': {
		/** id */
		id: string;
	};
	'suggestionBoxes.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion box response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionBoxSideloadValuesInput>;
		/** Comma-delimited list of suggestion box attributes to only return in the response */
		'fields[suggestion_boxes]'?: Array<NationBuilderSuggestionBoxFieldValuesInput>;
	};
	'suggestionBoxes.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion box index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionBoxSideloadValuesInput>;
		/** Comma-delimited list of suggestion box attributes to only return in the response */
		'fields[suggestion_boxes]'?: Array<NationBuilderSuggestionBoxFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'suggestionBoxes.update': {
		/** id */
		id: string;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'suggestion_boxes';
			attributes?: NationBuilderSuggestionBoxReadWriteAttributesInput;
		};
	};
	'suggestions.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionSideloadValuesInput>;
		/** Comma-delimited list of suggestion attributes to only return in the response */
		'fields[suggestions]'?: Array<NationBuilderSuggestionFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'suggestions';
			/** The write-only attributes of a suggestion. */
			attributes?: {
				/** Text content of the Suggestion (labeled "Further explanation" in the UI) */
				content?: string | null;
				/** Client-provided idempotency key stored on the related Page (unique across pages). */
				external_id?: string | null;
				/** Page headline for this Suggestion */
				headline?: string;
				/** Official response to the suggestion. Can be used alone or combined with `response_type_id` to provide both a status update and detailed explanation. */
				official_response?: string | null;
				/** Signup ID of the person who recruited the Suggestion author */
				recruiter_id?: string | null;
				/** Timestamp when the suggestion was responded to. Automatically set when `response` or `response_type_id` is first added. */
				responded_at?: string | null;
				/** Signup ID of the person who provided the response */
				response_author_id?: string | null;
				/** Status/stage of the suggestion in the review process. Response types: 0=Not Planned, 1=Considering, 2=Planned, 3=Started, 4=Completed, 5=Incomplete, 6=Duplicate, 7=Submitted (default/no response). A suggestion is considered "responded to" if it has `response` text OR a non-7 `response_type_id`. */
				response_type_id?: number | null;
				/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
				slug?: string;
				/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
				status?:
					| 'archived'
					| 'deleted'
					| 'expired'
					| 'hidden'
					| 'published'
					| 'rule_violated'
					| 'unlisted';
				/** SuggestionBox to which this Suggestion will be submitted */
				suggestion_box_id?: string;
				/** Whether to send email notification to the suggestion author when providing an official response. Only applies when the parent SuggestionBox has email notifications enabled (send_official_response_notifications is true). This is a write-only field used during updates when adding a response. */
				notify_followers?: boolean | null;
			};
		};
	};
	'suggestions.delete': {
		/** id */
		id: string;
	};
	'suggestions.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionSideloadValuesInput>;
		/** Comma-delimited list of suggestion attributes to only return in the response */
		'fields[suggestions]'?: Array<NationBuilderSuggestionFieldValuesInput>;
	};
	'suggestions.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the suggestion index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSuggestionSideloadValuesInput>;
		/** Comma-delimited list of suggestion attributes to only return in the response */
		'fields[suggestions]'?: Array<NationBuilderSuggestionFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'suggestions.update': {
		/** id */
		id: string;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'suggestions';
			/** The write-only attributes of a suggestion. */
			attributes?: {
				/** Text content of the Suggestion (labeled "Further explanation" in the UI) */
				content?: string | null;
				/** Client-provided idempotency key stored on the related Page (unique across pages). */
				external_id?: string | null;
				/** Page headline for this Suggestion */
				headline?: string;
				/** Official response to the suggestion. Can be used alone or combined with `response_type_id` to provide both a status update and detailed explanation. */
				official_response?: string | null;
				/** Signup ID of the person who recruited the Suggestion author */
				recruiter_id?: string | null;
				/** Timestamp when the suggestion was responded to. Automatically set when `response` or `response_type_id` is first added. */
				responded_at?: string | null;
				/** Signup ID of the person who provided the response */
				response_author_id?: string | null;
				/** Status/stage of the suggestion in the review process. Response types: 0=Not Planned, 1=Considering, 2=Planned, 3=Started, 4=Completed, 5=Incomplete, 6=Duplicate, 7=Submitted (default/no response). A suggestion is considered "responded to" if it has `response` text OR a non-7 `response_type_id`. */
				response_type_id?: number | null;
				/** URL path for this content. Must be unique within the site. Auto-generated from name if not provided. */
				slug?: string;
				/** Publication status of the page. Must be one of: archived, deleted, expired, hidden, published, rule_violated, unlisted */
				status?:
					| 'archived'
					| 'deleted'
					| 'expired'
					| 'hidden'
					| 'published'
					| 'rule_violated'
					| 'unlisted';
				/** SuggestionBox to which this Suggestion will be submitted */
				suggestion_box_id?: string;
				/** Whether to send email notification to the suggestion author when providing an official response. Only applies when the parent SuggestionBox has email notifications enabled (send_official_response_notifications is true). This is a write-only field used during updates when adding a response. */
				notify_followers?: boolean | null;
			};
		};
	};
	'surveyQuestionPossibleResponses.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question possible response index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question possible response attributes to only return in the response */
		'fields[survey_question_possible_responses]'?: Array<NationBuilderSurveyQuestionPossibleResponseFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'survey_question_possible_responses';
			attributes?: NationBuilderSurveyQuestionPossibleResponseReadWriteAttributesInput;
		};
	};
	'surveyQuestionPossibleResponses.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question possible response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question possible response attributes to only return in the response */
		'fields[survey_question_possible_responses]'?: Array<NationBuilderSurveyQuestionPossibleResponseFieldValuesInput>;
	};
	'surveyQuestionPossibleResponses.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question possible response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question possible response attributes to only return in the response */
		'fields[survey_question_possible_responses]'?: Array<NationBuilderSurveyQuestionPossibleResponseFieldValuesInput>;
	};
	'surveyQuestionPossibleResponses.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question possible response index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question possible response attributes to only return in the response */
		'fields[survey_question_possible_responses]'?: Array<NationBuilderSurveyQuestionPossibleResponseFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'surveyQuestionPossibleResponses.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question possible response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionPossibleResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question possible response attributes to only return in the response */
		'fields[survey_question_possible_responses]'?: Array<NationBuilderSurveyQuestionPossibleResponseFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'survey_question_possible_responses';
			attributes?: NationBuilderSurveyQuestionPossibleResponseReadWriteAttributesInput;
		};
	};
	'surveyQuestionResponses.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question response attributes to only return in the response */
		'fields[survey_question_responses]'?: Array<NationBuilderSurveyQuestionResponseFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'survey_question_responses';
			attributes?: NationBuilderSurveyQuestionResponseReadWriteAttributesInput;
		};
	};
	'surveyQuestionResponses.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question response attributes to only return in the response */
		'fields[survey_question_responses]'?: Array<NationBuilderSurveyQuestionResponseFieldValuesInput>;
	};
	'surveyQuestionResponses.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question response attributes to only return in the response */
		'fields[survey_question_responses]'?: Array<NationBuilderSurveyQuestionResponseFieldValuesInput>;
	};
	'surveyQuestionResponses.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question response attributes to only return in the response */
		'fields[survey_question_responses]'?: Array<NationBuilderSurveyQuestionResponseFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'surveyQuestionResponses.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionResponseSideloadValuesInput>;
		/** Comma-delimited list of survey question response attributes to only return in the response */
		'fields[survey_question_responses]'?: Array<NationBuilderSurveyQuestionResponseFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'survey_question_responses';
			attributes?: NationBuilderSurveyQuestionResponseReadWriteAttributesInput;
		};
	};
	'surveyQuestions.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionSideloadValuesInput>;
		/** Comma-delimited list of survey question attributes to only return in the response */
		'fields[survey_questions]'?: Array<NationBuilderSurveyQuestionFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'survey_questions';
			attributes?: NationBuilderSurveyQuestionReadWriteAttributesInput;
		};
	};
	'surveyQuestions.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionSideloadValuesInput>;
		/** Comma-delimited list of survey question attributes to only return in the response */
		'fields[survey_questions]'?: Array<NationBuilderSurveyQuestionFieldValuesInput>;
	};
	'surveyQuestions.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionSideloadValuesInput>;
		/** Comma-delimited list of survey question attributes to only return in the response */
		'fields[survey_questions]'?: Array<NationBuilderSurveyQuestionFieldValuesInput>;
	};
	'surveyQuestions.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey question index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionSideloadValuesInput>;
		/** Comma-delimited list of survey question attributes to only return in the response */
		'fields[survey_questions]'?: Array<NationBuilderSurveyQuestionFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'surveyQuestions.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey question response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveyQuestionSideloadValuesInput>;
		/** Comma-delimited list of survey question attributes to only return in the response */
		'fields[survey_questions]'?: Array<NationBuilderSurveyQuestionFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'survey_questions';
			attributes?: NationBuilderSurveyQuestionReadWriteAttributesInput;
		};
	};
	'surveys.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of survey attributes to only return in the response */
		'fields[surveys]'?: Array<NationBuilderSurveyFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'surveys';
			attributes?: NationBuilderSurveyReadWriteAttributesInput;
		};
	};
	'surveys.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveySideloadValuesInput>;
		/** Comma-delimited list of survey attributes to only return in the response */
		'fields[surveys]'?: Array<NationBuilderSurveyFieldValuesInput>;
	};
	'surveys.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveySideloadValuesInput>;
		/** Comma-delimited list of survey attributes to only return in the response */
		'fields[surveys]'?: Array<NationBuilderSurveyFieldValuesInput>;
	};
	'surveys.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the survey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. Supported sideloads: (none) */
		include?: string;
		/** Comma-delimited list of survey attributes to only return in the response */
		'fields[surveys]'?: Array<NationBuilderSurveyFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'surveys.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the survey response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderSurveySideloadValuesInput>;
		/** Comma-delimited list of survey attributes to only return in the response */
		'fields[surveys]'?: Array<NationBuilderSurveyFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'surveys';
			attributes?: NationBuilderSurveyReadWriteAttributesInput;
		};
	};
	'voters.create': {
		/** Comma-delimited list of sideloaded resources to include as part of the voter index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderVoterSideloadValuesInput>;
		/** Comma-delimited list of voter attributes to only return in the response */
		'fields[voters]'?: Array<NationBuilderVoterFieldValuesInput>;
		data: {
			/** The JSON:API resource type of the resource being created. */
			type: 'voters';
			attributes?: NationBuilderVoterReadWriteAttributesInput;
		};
	};
	'voters.delete': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the voter response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderVoterSideloadValuesInput>;
		/** Comma-delimited list of voter attributes to only return in the response */
		'fields[voters]'?: Array<NationBuilderVoterFieldValuesInput>;
	};
	'voters.get': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the voter response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderVoterSideloadValuesInput>;
		/** Comma-delimited list of voter attributes to only return in the response */
		'fields[voters]'?: Array<NationBuilderVoterFieldValuesInput>;
	};
	'voters.list': {
		/** Comma-delimited list of sideloaded resources to include as part of the voter index response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderVoterSideloadValuesInput>;
		/** Comma-delimited list of voter attributes to only return in the response */
		'fields[voters]'?: Array<NationBuilderVoterFieldValuesInput>;
		/** Page number to list (starting at 1) */
		'page[number]'?: string;
		/** Number of results to display per page (default: 20, max: 100, min: 1) */
		'page[size]'?: string;
	};
	'voters.update': {
		/** id */
		id: string;
		/** Comma-delimited list of sideloaded resources to include as part of the voter response. See guidance [here](https://support.nationbuilder.com/en/articles/9899245-api-v2-walkthrough#h_2d5333adab) about sideloading large numbers of resources and pagination. */
		include?: Array<NationBuilderVoterSideloadValuesInput>;
		/** Comma-delimited list of voter attributes to only return in the response */
		'fields[voters]'?: Array<NationBuilderVoterFieldValuesInput>;
		data: {
			/** The ID of the resource being updated. */
			id: string;
			/** The JSON:API resource type of the resource being updated. */
			type: 'voters';
			attributes?: NationBuilderVoterReadWriteAttributesInput;
		};
	};
};

export type NationBuilderOperationOutputs = {
	'asyncProcesses.get': {
		id?: string | null;
		status?: string | null;
		message?: string | null;
	};
	'automationEnrollments.create': NationBuilderAutomationEnrollmentShowResponse;
	'automationEnrollments.delete': NationBuilderDeleteDocument;
	'automationEnrollments.get': NationBuilderAutomationEnrollmentShowResponse;
	'automationEnrollments.list': NationBuilderAutomationEnrollmentIndexResponse;
	'automations.archive': NationBuilderAutomationShowResponse;
	'automations.create': NationBuilderAutomationShowResponse;
	'automations.get': NationBuilderAutomationShowResponse;
	'automations.list': NationBuilderAutomationIndexResponse;
	'automations.update': NationBuilderAutomationShowResponse;
	'ballots.create': NationBuilderBallotShowResponse;
	'ballots.delete': NationBuilderDeleteDocument;
	'ballots.get': NationBuilderBallotShowResponse;
	'ballots.list': NationBuilderBallotIndexResponse;
	'ballots.update': NationBuilderBallotShowResponse;
	'broadcasters.get': NationBuilderBroadcasterShowResponse;
	'broadcasters.list': NationBuilderBroadcasterIndexResponse;
	'contacts.create': NationBuilderContactShowResponse;
	'contacts.delete': NationBuilderDeleteDocument;
	'contacts.get': NationBuilderContactShowResponse;
	'contacts.list': NationBuilderContactIndexResponse;
	'contacts.update': NationBuilderContactShowResponse;
	'customFields.get': NationBuilderCustomFieldShowResponse;
	'customFields.list': NationBuilderCustomFieldIndexResponse;
	'donationTrackingCodes.create': NationBuilderDonationTrackingCodeShowResponse;
	'donationTrackingCodes.delete': NationBuilderDeleteDocument;
	'donationTrackingCodes.get': NationBuilderDonationTrackingCodeShowResponse;
	'donationTrackingCodes.list': NationBuilderDonationTrackingCodeIndexResponse;
	'donationTrackingCodes.update': NationBuilderDonationTrackingCodeShowResponse;
	'donations.create': NationBuilderDonationShowResponse;
	'donations.delete': NationBuilderDeleteDocument;
	'donations.get': NationBuilderDonationShowResponse;
	'donations.list': NationBuilderDonationIndexResponse;
	'donations.update': NationBuilderDonationShowResponse;
	'elections.create': NationBuilderElectionShowResponse;
	'elections.delete': NationBuilderDeleteDocument;
	'elections.get': NationBuilderElectionShowResponse;
	'elections.list': NationBuilderElectionIndexResponse;
	'elections.update': NationBuilderElectionShowResponse;
	'eventRsvps.create': NationBuilderEventRsvpShowResponse;
	'eventRsvps.delete': NationBuilderDeleteDocument;
	'eventRsvps.get': NationBuilderEventRsvpShowResponse;
	'eventRsvps.list': NationBuilderEventRsvpIndexResponse;
	'eventRsvps.update': NationBuilderEventRsvpShowResponse;
	'eventTicketLevels.create': NationBuilderEventTicketLevelShowResponse;
	'eventTicketLevels.delete': NationBuilderDeleteDocument;
	'eventTicketLevels.get': NationBuilderEventTicketLevelShowResponse;
	'eventTicketLevels.list': NationBuilderEventTicketLevelIndexResponse;
	'eventTicketLevels.update': NationBuilderEventTicketLevelShowResponse;
	'events.create': NationBuilderEventShowResponse;
	'events.delete': NationBuilderDeleteDocument;
	'events.get': NationBuilderEventShowResponse;
	'events.list': NationBuilderEventIndexResponse;
	'events.update': NationBuilderEventShowResponse;
	'imports.get': NationBuilderImportShowResponse;
	'imports.list': NationBuilderImportIndexResponse;
	'lists.addSignups': {
		token?: string | null;
	};
	'lists.create': NationBuilderListShowResponse;
	'lists.delete': NationBuilderDeleteDocument;
	'lists.get': NationBuilderListShowResponse;
	'lists.list': NationBuilderListIndexResponse;
	'lists.listSignups': NationBuilderSignupIndexResponse;
	'lists.removeSignups': {
		token?: string | null;
	};
	'lists.tag': {
		token?: string | null;
	};
	'lists.untag': {
		token?: string | null;
	};
	'lists.update': NationBuilderListShowResponse;
	'mailings.get': NationBuilderMailingShowResponse;
	'mailings.list': NationBuilderMailingIndexResponse;
	'membershipTypes.create': NationBuilderMembershipTypeShowResponse;
	'membershipTypes.delete': NationBuilderDeleteDocument;
	'membershipTypes.get': NationBuilderMembershipTypeShowResponse;
	'membershipTypes.list': NationBuilderMembershipTypeIndexResponse;
	'membershipTypes.update': NationBuilderMembershipTypeShowResponse;
	'memberships.create': NationBuilderMembershipShowResponse;
	'memberships.delete': NationBuilderDeleteDocument;
	'memberships.get': NationBuilderMembershipShowResponse;
	'memberships.list': NationBuilderMembershipIndexResponse;
	'memberships.update': NationBuilderMembershipShowResponse;
	'pages.create': NationBuilderPageShowResponse;
	'pages.delete': NationBuilderDeleteDocument;
	'pages.get': NationBuilderPageShowResponse;
	'pages.list': NationBuilderPageIndexResponse;
	'pages.update': NationBuilderPageShowResponse;
	'pathHistories.get': NationBuilderPathHistoryShowResponse;
	'pathHistories.list': NationBuilderPathHistoryIndexResponse;
	'pathJourneyStatusChanges.create': NationBuilderPathJourneyStatusChangeShowResponse;
	'pathJourneyStatusChanges.delete': NationBuilderDeleteDocument;
	'pathJourneyStatusChanges.get': NationBuilderPathJourneyStatusChangeShowResponse;
	'pathJourneyStatusChanges.list': NationBuilderPathJourneyStatusChangeIndexResponse;
	'pathJourneyStatusChanges.update': NationBuilderPathJourneyStatusChangeShowResponse;
	'pathJourneys.abandon': NationBuilderPathJourneyShowResponse;
	'pathJourneys.complete': NationBuilderPathJourneyShowResponse;
	'pathJourneys.create': NationBuilderPathJourneyShowResponse;
	'pathJourneys.get': NationBuilderPathJourneyShowResponse;
	'pathJourneys.list': NationBuilderPathJourneyIndexResponse;
	'pathJourneys.reactivate': NationBuilderPathJourneyShowResponse;
	'pathJourneys.update': NationBuilderPathJourneyShowResponse;
	'pathJourneys.void': NationBuilderPathJourneyShowResponse;
	'pathSteps.create': NationBuilderPathStepShowResponse;
	'pathSteps.delete': NationBuilderDeleteDocument;
	'pathSteps.get': NationBuilderPathStepShowResponse;
	'pathSteps.list': NationBuilderPathStepIndexResponse;
	'pathSteps.update': NationBuilderPathStepShowResponse;
	'paths.create': NationBuilderPathShowResponse;
	'paths.delete': NationBuilderDeleteDocument;
	'paths.get': NationBuilderPathShowResponse;
	'paths.list': NationBuilderPathIndexResponse;
	'paths.update': NationBuilderPathShowResponse;
	'petitionSignatures.create': NationBuilderPetitionSignatureShowResponse;
	'petitionSignatures.delete': NationBuilderDeleteDocument;
	'petitionSignatures.get': NationBuilderPetitionSignatureShowResponse;
	'petitionSignatures.list': NationBuilderPetitionSignatureIndexResponse;
	'petitionSignatures.update': NationBuilderPetitionSignatureShowResponse;
	'petitions.create': NationBuilderPetitionShowResponseWithRequiredSidepost;
	'petitions.delete': NationBuilderDeleteDocument;
	'petitions.get': NationBuilderPetitionShowResponse;
	'petitions.list': NationBuilderPetitionIndexResponse;
	'petitions.update': NationBuilderPetitionShowResponse;
	'pledges.create': NationBuilderPledgeShowResponse;
	'pledges.delete': NationBuilderDeleteDocument;
	'pledges.get': NationBuilderPledgeShowResponse;
	'pledges.list': NationBuilderPledgeIndexResponse;
	'pledges.update': NationBuilderPledgeShowResponse;
	'precincts.create': NationBuilderPrecinctShowResponse;
	'precincts.delete': NationBuilderDeleteDocument;
	'precincts.get': NationBuilderPrecinctShowResponse;
	'precincts.list': NationBuilderPrecinctIndexResponse;
	'precincts.update': NationBuilderPrecinctShowResponse;
	'recurringDonations.cancel': NationBuilderRecurringDonationShowResponse;
	'recurringDonations.create': NationBuilderRecurringDonationShowResponse;
	'recurringDonations.delete': NationBuilderDeleteDocument;
	'recurringDonations.get': NationBuilderRecurringDonationShowResponse;
	'recurringDonations.list': NationBuilderRecurringDonationIndexResponse;
	'recurringDonations.update': NationBuilderRecurringDonationShowResponse;
	'relationships.create': NationBuilderRelationshipShowResponse;
	'relationships.delete': NationBuilderDeleteDocument;
	'relationships.get': NationBuilderRelationshipShowResponse;
	'relationships.list': NationBuilderRelationshipIndexResponse;
	'relationships.update': NationBuilderRelationshipShowResponse;
	'signupProfiles.create': NationBuilderSignupProfileShowResponse;
	'signupProfiles.delete': NationBuilderDeleteDocument;
	'signupProfiles.get': NationBuilderSignupProfileShowResponse;
	'signupProfiles.list': NationBuilderSignupProfileIndexResponse;
	'signupProfiles.update': NationBuilderSignupProfileShowResponse;
	'signupTaggings.create': NationBuilderSignupTaggingShowResponse;
	'signupTaggings.delete': NationBuilderDeleteDocument;
	'signupTaggings.get': NationBuilderSignupTaggingShowResponse;
	'signupTaggings.list': NationBuilderSignupTaggingIndexResponse;
	'signupTags.create': NationBuilderSignupTagShowResponse;
	'signupTags.delete': NationBuilderDeleteDocument;
	'signupTags.get': NationBuilderSignupTagShowResponse;
	'signupTags.list': NationBuilderSignupTagIndexResponse;
	'signupTags.update': NationBuilderSignupTagShowResponse;
	'signups.create': NationBuilderSignupShowResponse;
	'signups.delete': NationBuilderDeleteDocument;
	'signups.get': NationBuilderSignupShowResponse;
	'signups.getCurrent': NationBuilderSignupShowResponse;
	'signups.list': NationBuilderSignupIndexResponse;
	'signups.push': NationBuilderSignupShowResponse;
	'signups.update': NationBuilderSignupShowResponse;
	'sites.list': NationBuilderSiteIndexResponse;
	'suggestionBoxes.create': NationBuilderSuggestionBoxShowResponse;
	'suggestionBoxes.delete': {
		/** NationBuilder accepted the call; it answered with no body. */
		success: true;
	};
	'suggestionBoxes.get': NationBuilderSuggestionBoxShowResponse;
	'suggestionBoxes.list': NationBuilderSuggestionBoxIndexResponse;
	'suggestionBoxes.update': NationBuilderSuggestionBoxShowResponse;
	'suggestions.create': NationBuilderSuggestionShowResponse;
	'suggestions.delete': {
		/** NationBuilder accepted the call; it answered with no body. */
		success: true;
	};
	'suggestions.get': NationBuilderSuggestionShowResponse;
	'suggestions.list': NationBuilderSuggestionIndexResponse;
	'suggestions.update': NationBuilderSuggestionShowResponse;
	'surveyQuestionPossibleResponses.create': NationBuilderSurveyQuestionPossibleResponseShowResponse;
	'surveyQuestionPossibleResponses.delete': NationBuilderDeleteDocument;
	'surveyQuestionPossibleResponses.get': NationBuilderSurveyQuestionPossibleResponseShowResponse;
	'surveyQuestionPossibleResponses.list': NationBuilderSurveyQuestionPossibleResponseIndexResponse;
	'surveyQuestionPossibleResponses.update': NationBuilderSurveyQuestionPossibleResponseShowResponse;
	'surveyQuestionResponses.create': NationBuilderSurveyQuestionResponseShowResponse;
	'surveyQuestionResponses.delete': NationBuilderDeleteDocument;
	'surveyQuestionResponses.get': NationBuilderSurveyQuestionResponseShowResponse;
	'surveyQuestionResponses.list': NationBuilderSurveyQuestionResponseIndexResponse;
	'surveyQuestionResponses.update': NationBuilderSurveyQuestionResponseShowResponse;
	'surveyQuestions.create': NationBuilderSurveyQuestionShowResponse;
	'surveyQuestions.delete': NationBuilderDeleteDocument;
	'surveyQuestions.get': NationBuilderSurveyQuestionShowResponse;
	'surveyQuestions.list': NationBuilderSurveyQuestionIndexResponse;
	'surveyQuestions.update': NationBuilderSurveyQuestionShowResponse;
	'surveys.create': NationBuilderSurveyShowResponse;
	'surveys.delete': NationBuilderDeleteDocument;
	'surveys.get': NationBuilderSurveyShowResponse;
	'surveys.list': NationBuilderSurveyIndexResponse;
	'surveys.update': NationBuilderSurveyShowResponse;
	'voters.create': NationBuilderVoterShowResponse;
	'voters.delete': NationBuilderDeleteDocument;
	'voters.get': NationBuilderVoterShowResponse;
	'voters.list': NationBuilderVoterIndexResponse;
	'voters.update': NationBuilderVoterShowResponse;
};
