import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference types these as plain text or not at all, also where a record or list comes back, so any JSON is taken.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// Named values the API reference does not list.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({
	offset: true,
	message: 'Give a date and time with its zone, such as 2027-06-01T12:00:00Z',
});
const day = z.iso.date();
const email = z.email();
const address = z.url({ protocol: /^https$/ });
/** Bonzo calls these parts of the path optional, so 0 or "null" could mean something else than one record. */
const record = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/, 'Give the id of one record'),
]);

const apiProspectSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	external_id: text.nullish(),
	business_entity_id: text.nullish(),
	full_name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	avatar: text.nullish(),
});
const apiMessageResourceReplySchema = z.looseObject({
	id: open.nullish(),
	campaign_id: open.nullish(),
	prospect_id: open.nullish(),
	prospect: apiProspectSimpleResourceReply.nullish(),
	type: open.nullish(),
	content: open.nullish(),
	subject: open.nullish(),
	source: open.nullish(),
	status: open.nullish(),
	direction: open.nullish(),
	user_name: open.nullish(),
	avatar_url: open.nullish(),
	user_id: open.nullish(),
	event_id: open.nullish(),
	error_message: open.nullish(),
	image_path: open.nullish(),
	audio_path: open.nullish(),
	created_at: open.nullish(),
	updated_at: open.nullish(),
	custom_source: open.nullish(),
	call_duration: open.nullish(),
});
export interface ApiMessageResourceReply
	extends z.infer<typeof apiMessageResourceReplySchema> {}
const apiMessageResourceReply: z.ZodType<ApiMessageResourceReply> =
	apiMessageResourceReplySchema;
const apiSequenceResourceReplySchema = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	campaign_id: text.nullish(),
	enabled: flag.nullish(),
	enable_date: text.nullish(),
	type: text.nullish(),
	prospect_zapier_uuid: text.nullish(),
	description: text.nullish(),
	locked: count.nullish(),
	is_template: flag.nullish(),
	round_robin: flag.nullish(),
	stop_on_response: flag.nullish(),
	cutoff_start: open.nullish(),
	cutoff_stop: open.nullish(),
	enabled_days: z.array(open).nullish(),
	label: open.nullish(),
	loop: z
		.looseObject({ delay: count.nullish(), campaign_id: text.nullish() })
		.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
export interface ApiSequenceResourceReply
	extends z.infer<typeof apiSequenceResourceReplySchema> {}
const apiSequenceResourceReply: z.ZodType<ApiSequenceResourceReply> =
	apiSequenceResourceReplySchema;
const apiCampaignResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	lead_zapier_uuid: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	prospects_count: open.nullish(),
	sequence: apiSequenceResourceReply.nullish(),
	business: open.nullish(),
});
const campaignReplySchema = z.looseObject({
	id: text.nullish(),
	business_entity_id: text.nullish(),
	name: open.nullish(),
	zapier_uuid: text.nullish(),
	type: text.nullish(),
	user_id: text.nullish(),
	local_timezone: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	deleted_at: text.nullish(),
	disclaimer_disabled: count.nullish(),
	nudge_enabled: count.nullish(),
	exclude_national_holidays: count.nullish(),
	pipeline_stage_id: text.nullish(),
	ring_all_enabled: count.nullish(),
	slot: count.nullish(),
	org_id: text.nullish(),
});
export interface CampaignReply extends z.infer<typeof campaignReplySchema> {}
const campaignReply: z.ZodType<CampaignReply> = campaignReplySchema;
const complianceStatusReply = z.looseObject({
	id: text.nullish(),
	model_type: open.nullish(),
	model_id: text.nullish(),
	status: count.nullish(),
	rejection_reason: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	org_id: text.nullish(),
});
const sequenceReplySchema = z.looseObject({
	id: text.nullish(),
	uuid: text.nullish(),
	campaign_id: text.nullish(),
	name: open.nullish(),
	business_tag: count.nullish(),
	enabled: flag.nullish(),
	round_robin: flag.nullish(),
	stop_on_response: flag.nullish(),
	zapier_uuid: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	cutoff_start: open.nullish(),
	cutoff_stop: open.nullish(),
	is_template: flag.nullish(),
	locked: count.nullish(),
	loop_days: count.nullish(),
	loop_id: text.nullish(),
	overwrite_assignee: count.nullish(),
	enable_date: text.nullish(),
	business_entity_id: text.nullish(),
	deleted_at: text.nullish(),
	type: text.nullish(),
	description: text.nullish(),
	buffer_email: text.nullish(),
	buffer_sms: text.nullish(),
	tag: text.nullish(),
	pipeline_stage_id: text.nullish(),
	locked_for_team_members: count.nullish(),
	email_provider_type: count.nullish(),
	user_id: text.nullish(),
	sender_identification: count.nullish(),
	locked_disclaimer: flag.nullish(),
	locked_stop_on_response: flag.nullish(),
	disclaimer_disabled: flag.nullish(),
	org_id: text.nullish(),
	complianceStatus: complianceStatusReply.nullish(),
});
export interface SequenceReply extends z.infer<typeof sequenceReplySchema> {}
const sequenceReply: z.ZodType<SequenceReply> = sequenceReplySchema;
const messageReplySchema = z.looseObject({
	id: text.nullish(),
	campaign_id: text.nullish(),
	sequence_id: text.nullish(),
	prospect_id: text.nullish(),
	user_id: text.nullish(),
	conversationalist_id: text.nullish(),
	type: text.nullish(),
	subject: text.nullish(),
	content: open.nullish(),
	status: open.nullish(),
	response_time: count.nullish(),
	call_duration: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	event_date: text.nullish(),
	event_id: text.nullish(),
	pipeline_event_id: text.nullish(),
	image_path: text.nullish(),
	audio_path: text.nullish(),
	source: text.nullish(),
	batch_id: text.nullish(),
	deleted_at: text.nullish(),
	send_at: text.nullish(),
	error_message: text.nullish(),
	email_message_id: text.nullish(),
	thread_id: text.nullish(),
	external_id: text.nullish(),
	business_id: text.nullish(),
	segments: count.nullish(),
	group_conversation_id: text.nullish(),
	custom_source: text.nullish(),
	org_id: text.nullish(),
});
export interface MessageReply extends z.infer<typeof messageReplySchema> {}
const messageReply: z.ZodType<MessageReply> = messageReplySchema;
const apiSequenceEventDayResourceReply = z.looseObject({
	id: text.nullish(),
	sequence_id: text.nullish(),
	day: count.nullish(),
	start_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	events: open.nullish(),
});
const chatRoomReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	topic: text.nullish(),
	description: text.nullish(),
	owner_id: text.nullish(),
	type: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	business_id: text.nullish(),
	external_thread_id: text.nullish(),
	bot_type: text.nullish(),
	org_id: text.nullish(),
	is_read_only: flag.nullish(),
	bot: open.nullish(),
});
const apiChatMemberResourceReply = z.looseObject({
	id: text.nullish(),
	business_id: text.nullish(),
	avatar_url: text.nullish(),
	email: open.nullish(),
	phone: text.nullish(),
	name: open.nullish(),
	chat_rooms: z.array(chatRoomReply).nullish(),
});
const apiFileSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	display_name: open.nullish(),
	mime_type: open.nullish(),
	disk: open.nullish(),
	private: flag.nullish(),
	size: count.nullish(),
	url: text.nullish(),
	additional_data: z.array(open).nullish(),
	extension: open.nullish(),
});
const apiUserSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	email: open.nullish(),
	phone: text.nullish(),
	avatar_url: text.nullish(),
});
const apiReactionResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	reaction: open.nullish(),
	user: apiUserSimpleResourceReply.nullish(),
});
const apiChatMessageResourceReply = z.looseObject({
	id: text.nullish(),
	chat_room_id: text.nullish(),
	content: open.nullish(),
	sender_id: text.nullish(),
	updated_at: open.nullish(),
	created_at: open.nullish(),
	sender: apiChatMemberResourceReply.nullish(),
	attachment: apiFileSimpleResourceReply.nullish(),
	reactions: z.array(apiReactionResourceReply).nullish(),
});
const apiChatRoomResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	type: count.nullish(),
	owner_id: text.nullish(),
	new_messages: open.nullish(),
	topic: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	members: z.array(apiChatMemberResourceReply).nullish(),
	owner: apiUserSimpleResourceReply.nullish(),
});
const messageIncomingReplySchema = z.looseObject({
	id: text.nullish(),
	message_id: text.nullish(),
	prospect_id: text.nullish(),
	recipient_id: text.nullish(),
	subject: text.nullish(),
	content: open.nullish(),
	audio_path: text.nullish(),
	call_duration: count.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	type: open.nullish(),
	email_message_id: text.nullish(),
	thread_id: text.nullish(),
	group_conversation_id: text.nullish(),
	external_id: text.nullish(),
	custom_source: text.nullish(),
	org_id: text.nullish(),
});
export interface MessageIncomingReply
	extends z.infer<typeof messageIncomingReplySchema> {}
const messageIncomingReply: z.ZodType<MessageIncomingReply> =
	messageIncomingReplySchema;
const prospectConversationSidebarResourceReplySchema = z.looseObject({
	id: text.nullish(),
	is_new: open.nullish(),
	unread_messages_count: open.nullish(),
	conversation_hidden: flag.nullish(),
	avatar: text.nullish(),
	full_name: text.nullish(),
	shared_users_count: open.nullish(),
	do_not_call: flag.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_type: text.nullish(),
	new_response: flag.nullish(),
	last_contact: text.nullish(),
	is_favorite: flag.nullish(),
	last_outgoing_message: messageReply.nullish(),
	last_incoming_message: messageIncomingReply.nullish(),
});
export interface ProspectConversationSidebarResourceReply
	extends z.infer<typeof prospectConversationSidebarResourceReplySchema> {}
const prospectConversationSidebarResourceReply: z.ZodType<ProspectConversationSidebarResourceReply> =
	prospectConversationSidebarResourceReplySchema;
const emailSignatureResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	content: text.nullish(),
	is_primary: flag.nullish(),
	name: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiEntityListReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	name: open.nullish(),
	filters: open.nullish(),
	is_shared: count.nullish(),
	is_pinned: count.nullish(),
	type: count.nullish(),
});
const prospectImportReplySchema = z.looseObject({
	id: text.nullish(),
	uuid: open.nullish(),
	type: text.nullish(),
	user_id: text.nullish(),
	business_id: text.nullish(),
	file_name: text.nullish(),
	file_path: text.nullish(),
	crm_name: text.nullish(),
	crm_import_account_id: text.nullish(),
	prospect_count: count.nullish(),
	import_started_at: text.nullish(),
	finished_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	pruned_at: text.nullish(),
	merge_duplicates: count.nullish(),
	campaign_id: text.nullish(),
	pipeline_stage_id: text.nullish(),
	routing_id: text.nullish(),
	successfully_imported_count: count.nullish(),
	not_imported_count: count.nullish(),
	options: z.array(open).nullish(),
	jobs_dispatched: count.nullish(),
	jobs_failed: count.nullish(),
	jobs_succeeded: count.nullish(),
	status: count.nullish(),
	run_scrubber: flag.nullish(),
	run_enrichment: flag.nullish(),
	org_id: text.nullish(),
	duplicate_resolution: text.nullish(),
});
export interface ProspectImportReply
	extends z.infer<typeof prospectImportReplySchema> {}
const prospectImportReply: z.ZodType<ProspectImportReply> =
	prospectImportReplySchema;
const apiVoicemailResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	business_id: text.nullish(),
	friendly_name: text.nullish(),
	file_name: open.nullish(),
	type: open.nullish(),
	is_visible: flag.nullish(),
	url: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const voicemailResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	business_id: text.nullish(),
	friendly_name: text.nullish(),
	file_name: open.nullish(),
	type: open.nullish(),
	is_visible: flag.nullish(),
	url: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiNotificationResourceReply = z.looseObject({
	id: text.nullish(),
	type: open.nullish(),
	type_name: open.nullish(),
	title: open.nullish(),
	prospect_id: open.nullish(),
	read_at: text.nullish(),
	viewed_at: text.nullish(),
	created_at: text.nullish(),
});
const apiBusinessSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	external_id: text.nullish(),
	name: open.nullish(),
});
const apiPipelineStageResourceReply = z.looseObject({
	id: text.nullish(),
	pipeline_id: text.nullish(),
	name: open.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	prospects_count: open.nullish(),
	events_count: open.nullish(),
	campaign: apiCampaignResourceReply.nullish(),
	related_sequences_count: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiPipelineResourceReplySchema = z.looseObject({
	id: text.nullish(),
	business_id: text.nullish(),
	business: apiBusinessSimpleResourceReply.nullish(),
	name: open.nullish(),
	description: text.nullish(),
	order: count.nullish(),
	is_default: flag.nullish(),
	is_template: flag.nullish(),
	business_tag: count.nullish(),
	start: open.nullish(),
	end: open.nullish(),
	local_timezone: flag.nullish(),
	exclude_national_holidays: flag.nullish(),
	public_access: count.nullish(),
	stages: z.array(apiPipelineStageResourceReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
export interface ApiPipelineResourceReply
	extends z.infer<typeof apiPipelineResourceReplySchema> {}
const apiPipelineResourceReply: z.ZodType<ApiPipelineResourceReply> =
	apiPipelineResourceReplySchema;
const apiCampaignSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	sequence_start: open.nullish(),
});
const apiPipelineSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
});
const apiPipelineStageSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	pipeline_id: text.nullish(),
});
const apiProspectSubStatusResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiProspectStatusResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	sub_statuses: z.array(apiProspectSubStatusResourceReply).nullish(),
	business_tag: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const mortgageFieldsReplySchema = z.looseObject({
	prospect_id: text.nullish(),
	lead_id: text.nullish(),
	company_name: text.nullish(),
	birthday: text.nullish(),
	zip: text.nullish(),
	loan_amount: text.nullish(),
	down_payment: text.nullish(),
	loan_program: text.nullish(),
	credit_score: text.nullish(),
	loan_type: text.nullish(),
	loan_purpose: text.nullish(),
	property_value: text.nullish(),
	property_address: text.nullish(),
	property_unit_number: text.nullish(),
	property_city: text.nullish(),
	property_state: text.nullish(),
	property_zip: text.nullish(),
	property_county: text.nullish(),
	found_home: count.nullish(),
	bankruptcy: count.nullish(),
	foreclosure: count.nullish(),
	working_with_agent: count.nullish(),
	agent_name: text.nullish(),
	lead_source: text.nullish(),
	interest_rate: text.nullish(),
	requested_apr: text.nullish(),
	property_type: text.nullish(),
	property_use: text.nullish(),
	bankruptcy_details: text.nullish(),
	foreclosure_details: text.nullish(),
	occupation: text.nullish(),
	household_income: text.nullish(),
	current_step: text.nullish(),
	purchase_price: text.nullish(),
	cash_out_amount: text.nullish(),
	application_date: text.nullish(),
	close_date: text.nullish(),
	rate_is_locked: count.nullish(),
	other_income: text.nullish(),
	lien_position: count.nullish(),
	amortization_type: count.nullish(),
	amortization_term: count.nullish(),
	monthly_payment: text.nullish(),
	new_loan_amount: text.nullish(),
	lender: text.nullish(),
	agent_phone: text.nullish(),
	agent_email: text.nullish(),
	agent_address: text.nullish(),
	seller_agent_name: text.nullish(),
	seller_agent_phone: text.nullish(),
	seller_agent_email: text.nullish(),
	seller_agent_address: text.nullish(),
	rate_lock_date: text.nullish(),
	monthly_income: text.nullish(),
	org_id: text.nullish(),
});
export interface MortgageFieldsReply
	extends z.infer<typeof mortgageFieldsReplySchema> {}
const mortgageFieldsReply: z.ZodType<MortgageFieldsReply> =
	mortgageFieldsReplySchema;
const recruitingFieldsReplySchema = z.looseObject({
	prospect_id: text.nullish(),
	job_title: text.nullish(),
	company_name: text.nullish(),
	linkedin_url: text.nullish(),
	start_date: text.nullish(),
	nmls: text.nullish(),
	consumer_facing: text.nullish(),
	types_of_loan: text.nullish(),
	volume_monetary: text.nullish(),
	volume_amount: text.nullish(),
	software_utilized: text.nullish(),
	lead_sources: text.nullish(),
	state_licenses: text.nullish(),
	work_from_home: count.nullish(),
	compensation_range: text.nullish(),
	org_id: text.nullish(),
});
export interface RecruitingFieldsReply
	extends z.infer<typeof recruitingFieldsReplySchema> {}
const recruitingFieldsReply: z.ZodType<RecruitingFieldsReply> =
	recruitingFieldsReplySchema;
const insuranceFieldsReplySchema = z.looseObject({
	prospect_id: text.nullish(),
	referral_source: text.nullish(),
	company_name: text.nullish(),
	zip: text.nullish(),
	insurance_city: text.nullish(),
	insurance_state: text.nullish(),
	insurance_address: text.nullish(),
	birthday: text.nullish(),
	apartment_number: text.nullish(),
	marital_status: text.nullish(),
	height: text.nullish(),
	weight: text.nullish(),
	weight_change: text.nullish(),
	income: text.nullish(),
	occupation: text.nullish(),
	work_phone: text.nullish(),
	net_worth: text.nullish(),
	insurance_declined: count.nullish(),
	gender: count.nullish(),
	dependents: count.nullish(),
	smoker: count.nullish(),
	created_at: open.nullish(),
	updated_at: open.nullish(),
	credit_standing: text.nullish(),
	flood_interest: count.nullish(),
	earthquake_interest: count.nullish(),
	deductible: text.nullish(),
	coverage_amount: text.nullish(),
	liability_amount: text.nullish(),
	dui: count.nullish(),
	occupancy_status: text.nullish(),
	property_use: text.nullish(),
	property_type: text.nullish(),
	license_status: text.nullish(),
	org_id: text.nullish(),
});
export interface InsuranceFieldsReply
	extends z.infer<typeof insuranceFieldsReplySchema> {}
const insuranceFieldsReply: z.ZodType<InsuranceFieldsReply> =
	insuranceFieldsReplySchema;
const apiProspectCustomDetailsResourceReply = z.looseObject({
	id: text.nullish(),
	prospect_id: text.nullish(),
	custom_field_id: text.nullish(),
	body: text.nullish(),
});
const apiContactInformationResourceReply = z.looseObject({
	id: text.nullish(),
	prospect_id: text.nullish(),
	type: open.nullish(),
	content: open.nullish(),
	phone_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiProspectResourceReplySchema = z.looseObject({
	id: text.nullish(),
	business_entity_id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	full_name: text.nullish(),
	avatar: text.nullish(),
	source: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_type: text.nullish(),
	status: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	unit_number: text.nullish(),
	birthday: text.nullish(),
	state: text.nullish(),
	zip: text.nullish(),
	assigned_to: count.nullish(),
	assigned_user: apiUserSimpleResourceReply.nullish(),
	do_not_call: flag.nullish(),
	last_contact: text.nullish(),
	last_conversation: text.nullish(),
	last_subject: open.nullish(),
	timezone: open.nullish(),
	shared_users: z.array(apiUserSimpleResourceReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	business: apiBusinessSimpleResourceReply.nullish(),
	campaigns: z.array(apiCampaignSimpleResourceReply).nullish(),
	tags: z.array(apiCampaignSimpleResourceReply).nullish(),
	pipeline: apiPipelineSimpleResourceReply.nullish(),
	pipeline_stage: apiPipelineStageSimpleResourceReply.nullish(),
	custom_status: apiProspectStatusResourceReply.nullish(),
	custom_sub_status: apiProspectSubStatusResourceReply.nullish(),
	opt_outs: z.array(open).nullish(),
	mortgage: mortgageFieldsReply.nullish(),
	recruiting: recruitingFieldsReply.nullish(),
	insurance: insuranceFieldsReply.nullish(),
	custom: z.array(apiProspectCustomDetailsResourceReply).nullish(),
	contact_information: z.array(apiContactInformationResourceReply).nullish(),
	external_id: text.nullish(),
	tasks_due_today_count: open.nullish(),
	tasks_overdue_count: open.nullish(),
});
export interface ApiProspectResourceReply
	extends z.infer<typeof apiProspectResourceReplySchema> {}
const apiProspectResourceReply: z.ZodType<ApiProspectResourceReply> =
	apiProspectResourceReplySchema;
const apiCommunicationHistoryResourceReplySchema = z.looseObject({
	id: open.nullish(),
	prospect_id: open.nullish(),
	user_id: open.nullish(),
	created_at: open.nullish(),
	status: text.nullish(),
	audio_path: open.nullish(),
	image_path: open.nullish(),
	sequence_id: open.nullish(),
	subject: open.nullish(),
	content: open.nullish(),
	type: open.nullish(),
	custom_source: open.nullish(),
	direction: open.nullish(),
	event_id: open.nullish(),
	pipeline_event_id: open.nullish(),
	source: open.nullish(),
	user_name: open.nullish(),
	avatar_url: open.nullish(),
	error_message: open.nullish(),
	send_at: open.nullish(),
	event_date: open.nullish(),
});
export interface ApiCommunicationHistoryResourceReply
	extends z.infer<typeof apiCommunicationHistoryResourceReplySchema> {}
const apiCommunicationHistoryResourceReply: z.ZodType<ApiCommunicationHistoryResourceReply> =
	apiCommunicationHistoryResourceReplySchema;
const prospectTcpaDataReply = z.looseObject({
	phone: open.nullish(),
	status: text.nullish(),
	updated_at: text.nullish(),
});
const apiTagResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
});
const userSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	email: open.nullish(),
	phone: text.nullish(),
	avatar_url: text.nullish(),
});
const fileSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	display_name: open.nullish(),
	mime_type: open.nullish(),
	disk: open.nullish(),
	private: flag.nullish(),
	size: count.nullish(),
	url: text.nullish(),
	additional_data: z.array(open).nullish(),
	extension: open.nullish(),
});
const apiNoteResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	prospect_id: text.nullish(),
	content: open.nullish(),
	is_pinned: flag.nullish(),
	include_in_conversation: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	user: userSimpleResourceReply.nullish(),
	attachment: fileSimpleResourceReply.nullish(),
});
const availableNumberReply = z.looseObject({
	number: open.nullish(),
	postal_code: text.nullish(),
	locality: text.nullish(),
	region: text.nullish(),
});
const userEmailFooterResourceReply = z.looseObject({
	user_id: text.nullish(),
	content: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const userResourceReplySchema = z.looseObject({
	id: text.nullish(),
	tos_accepted_date: text.nullish(),
	business: open.nullish(),
	uuid: text.nullish(),
	name: open.nullish(),
	org_id: text.nullish(),
	campaign_name: text.nullish(),
	email: open.nullish(),
	notification_email: text.nullish(),
	phone: text.nullish(),
	phone_type: text.nullish(),
	phone_forward: text.nullish(),
	disabled: flag.nullish(),
	round_robin: flag.nullish(),
	daily_email: count.nullish(),
	campaign_phone_number: open.nullish(),
	avatar_url: text.nullish(),
	roles: open.nullish(),
	permissions: open.nullish(),
	internal_permissions: open.nullish(),
	email_forward: text.nullish(),
	email_footer: userEmailFooterResourceReply.nullish(),
	ads_enabled: text.nullish(),
	last_login_date: text.nullish(),
	bam_logo_disabled: count.nullish(),
	timezone: open.nullish(),
	local_timezone: open.nullish(),
	last_login_at: text.nullish(),
	email_verified_at: text.nullish(),
	phone_verified_at: text.nullish(),
	created_at: text.nullish(),
	created_at_timestamp: open.nullish(),
	updated_at: text.nullish(),
	deleted_at: text.nullish(),
	must_change_password: flag.nullish(),
	password_changed_at: text.nullish(),
	is_impersonating: flag.nullish(),
	impersonator: z
		.looseObject({ role: open.nullish(), email: open.nullish() })
		.nullish(),
	onboarding_completed: count.nullish(),
	application_link: open.nullish(),
	survey_review_link: open.nullish(),
	shared_prospect_notifications: open.nullish(),
	enable_realtor_automation: open.nullish(),
	send_merge_notifications: open.nullish(),
	token_limit: count.nullish(),
	token_usage: count.nullish(),
	two_factor: open.nullish(),
	nmls: open.nullish(),
	emails: z
		.looseObject({ bulk: open.nullish(), integrated: open.nullish() })
		.nullish(),
});
export interface UserResourceReply
	extends z.infer<typeof userResourceReplySchema> {}
const userResourceReply: z.ZodType<UserResourceReply> = userResourceReplySchema;
const businessEntityResourceReplySchema = z.looseObject({
	id: text.nullish(),
	parent_id: text.nullish(),
	independent_billing: flag.nullish(),
	is_enterprise: count.nullish(),
	name: open.nullish(),
	is_active: flag.nullish(),
	email_disclaimer: text.nullish(),
	sms_disclaimer: text.nullish(),
	sequence_timezone: open.nullish(),
	sequence_settings: z.array(open).nullish(),
	stripe_id: text.nullish(),
	pm_type: text.nullish(),
	pm_last_four: text.nullish(),
	trial_ends_at: text.nullish(),
	active_until: text.nullish(),
	setup_fee_paid: flag.nullish(),
	logo_url: text.nullish(),
	disallow_shared_duplicates: flag.nullish(),
	twilio_account_id: text.nullish(),
	verification_profile_id: text.nullish(),
	tokens: count.nullish(),
	monthly_tokens: count.nullish(),
	texting_provider: count.nullish(),
	calling_provider: count.nullish(),
	internal_name: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	deleted_at: text.nullish(),
});
export interface BusinessEntityResourceReply
	extends z.infer<typeof businessEntityResourceReplySchema> {}
const businessEntityResourceReply: z.ZodType<BusinessEntityResourceReply> =
	businessEntityResourceReplySchema;
const generalSettingsResourceReply = z.looseObject({
	user: userResourceReply.nullish(),
	business: businessEntityResourceReply.nullish(),
	campaignNumber: open.nullish(),
});
const designPreviewDataReply = z.looseObject({
	id: open.nullish(),
	preview: text.nullish(),
	title: open.nullish(),
	design_type: open.nullish(),
});
const roleReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	description: text.nullish(),
	guard_name: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	business_entity_id: text.nullish(),
	org_id: text.nullish(),
});
const nmlsStateReply = z.looseObject({
	id: text.nullish(),
	org_id: text.nullish(),
	nmls_data_id: text.nullish(),
	state: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const nmlsDataReply = z.looseObject({
	id: text.nullish(),
	org_id: text.nullish(),
	model_type: open.nullish(),
	model_id: text.nullish(),
	nmls_number: open.nullish(),
	last_synced_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	states: z.array(nmlsStateReply).nullish(),
});
const twoFactorAuthReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	method: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	org_id: text.nullish(),
});
const apiUserResourceReplySchema = z.looseObject({
	id: text.nullish(),
	external_id: text.nullish(),
	business_id: text.nullish(),
	name: open.nullish(),
	email: open.nullish(),
	phone_number: text.nullish(),
	phone: text.nullish(),
	disabled: flag.nullish(),
	round_robin: flag.nullish(),
	campaign_phone_number: text.nullish(),
	avatar_url: text.nullish(),
	roles: z.array(roleReply).nullish(),
	last_login_at: text.nullish(),
	email_verified_at: text.nullish(),
	phone_verified_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	deleted_at: text.nullish(),
	nmls: nmlsDataReply.nullish(),
	two_factor: twoFactorAuthReply.nullish(),
	business: apiBusinessSimpleResourceReply.nullish(),
});
export interface ApiUserResourceReply
	extends z.infer<typeof apiUserResourceReplySchema> {}
const apiUserResourceReply: z.ZodType<ApiUserResourceReply> =
	apiUserResourceReplySchema;
const prospectSimpleResourceReply = z.looseObject({
	id: text.nullish(),
	external_id: text.nullish(),
	business_entity_id: text.nullish(),
	full_name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_type: text.nullish(),
	avatar: text.nullish(),
	owner: count.nullish(),
	shared_users: open.nullish(),
});
const apiTaskItemResourceReply = z.looseObject({
	id: text.nullish(),
	task_id: text.nullish(),
	title: open.nullish(),
	order: count.nullish(),
	completed_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const taskDispositionResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	is_completed: flag.nullish(),
});
const apiTaskResourceReplySchema = z.looseObject({
	id: text.nullish(),
	owner_id: text.nullish(),
	prospect_id: text.nullish(),
	business_id: text.nullish(),
	assignee_id: text.nullish(),
	event_id: text.nullish(),
	type: text.nullish(),
	frequency: text.nullish(),
	priority: count.nullish(),
	date: open.nullish(),
	time: text.nullish(),
	title: open.nullish(),
	details: text.nullish(),
	remind_before: text.nullish(),
	calendar_sync: flag.nullish(),
	length: count.nullish(),
	notification_channels: z.array(open).nullish(),
	completed_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	assignee: userSimpleResourceReply.nullish(),
	prospect: prospectSimpleResourceReply.nullish(),
	owner: userSimpleResourceReply.nullish(),
	items: z.array(apiTaskItemResourceReply).nullish(),
	dispositions: z.array(taskDispositionResourceReply).nullish(),
});
export interface ApiTaskResourceReply
	extends z.infer<typeof apiTaskResourceReplySchema> {}
const apiTaskResourceReply: z.ZodType<ApiTaskResourceReply> =
	apiTaskResourceReplySchema;
const apiTaskDispositionResourceReply = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	is_completed: flag.nullish(),
});
const taskTemplateItemResourceReply = z.looseObject({
	id: text.nullish(),
	task_template_id: text.nullish(),
	title: open.nullish(),
	order: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const taskTemplateResourceReply = z.looseObject({
	id: text.nullish(),
	user_id: text.nullish(),
	type: text.nullish(),
	priority: count.nullish(),
	time: text.nullish(),
	title: open.nullish(),
	details: text.nullish(),
	remind_before: text.nullish(),
	calendar_sync: count.nullish(),
	length: count.nullish(),
	items: z.array(taskTemplateItemResourceReply).nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const apiTemplateEventResourceReplySchema = z.looseObject({
	id: text.nullish(),
	name: open.nullish(),
	notes: text.nullish(),
	type: text.nullish(),
	order: count.nullish(),
	delay: count.nullish(),
	user_id: text.nullish(),
	parent_id: text.nullish(),
	folder_id: text.nullish(),
	target_type: count.nullish(),
	assigned_to: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	is_public: count.nullish(),
	template: open.nullish(),
	user: apiUserSimpleResourceReply.nullish(),
	is_favorite: open.nullish(),
	folder: open.nullish(),
});
export interface ApiTemplateEventResourceReply
	extends z.infer<typeof apiTemplateEventResourceReplySchema> {}
const apiTemplateEventResourceReply: z.ZodType<ApiTemplateEventResourceReply> =
	apiTemplateEventResourceReplySchema;
const apiAuthUserResourceReplySchema = z.looseObject({
	id: text.nullish(),
	external_id: text.nullish(),
	name: open.nullish(),
	email: open.nullish(),
	phone_number: text.nullish(),
	phone: text.nullish(),
	disabled: flag.nullish(),
	round_robin: flag.nullish(),
	campaign_phone_number: text.nullish(),
	primary_phone: z
		.looseObject({ number: open.nullish(), texting_status: open.nullish() })
		.nullish(),
	avatar_url: text.nullish(),
	roles: open.nullish(),
	permissions: open.nullish(),
	timezone: open.nullish(),
	local_timezone: open.nullish(),
	last_login_at: text.nullish(),
	email_verified_at: text.nullish(),
	phone_verified_at: text.nullish(),
	created_at: text.nullish(),
	created_at_timestamp: open.nullish(),
	updated_at: text.nullish(),
	deleted_at: text.nullish(),
	application_link: open.nullish(),
	survey_review_link: open.nullish(),
	shared_prospect_notifications: open.nullish(),
	send_merge_notifications: open.nullish(),
	enable_realtor_automation: open.nullish(),
	must_change_password: flag.nullish(),
	internal_permissions: open.nullish(),
	business: open.nullish(),
	token_limit: count.nullish(),
	token_usage: count.nullish(),
	notification_email: text.nullish(),
	daily_email: count.nullish(),
	bam_logo_disabled: count.nullish(),
	campaign_name: text.nullish(),
	nmls: open.nullish(),
});
export interface ApiAuthUserResourceReply
	extends z.infer<typeof apiAuthUserResourceReplySchema> {}
const apiAuthUserResourceReply: z.ZodType<ApiAuthUserResourceReply> =
	apiAuthUserResourceReplySchema;
const singleBrandSubmissionResourceReply = z.looseObject({
	version: count.nullish(),
	brand: open.nullish(),
	campaign: open.nullish(),
	template: open.nullish(),
	calling_brand: open.nullish(),
	calling_attestation: open.nullish(),
	voice_integrity_attestation: open.nullish(),
	service: open.nullish(),
});
const apiVideoResourceReplySchema = z.looseObject({
	id: text.nullish(),
	uuid: open.nullish(),
	title: text.nullish(),
	personalized_title: text.nullish(),
	status: text.nullish(),
	views: open.nullish(),
	watch_url: open.nullish(),
	thumbnail_url: open.nullish(),
	still_url: open.nullish(),
	video_url: open.nullish(),
	url: open.nullish(),
	mms_compatible: open.nullish(),
	published_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
export interface ApiVideoResourceReply
	extends z.infer<typeof apiVideoResourceReplySchema> {}
const apiVideoResourceReply: z.ZodType<ApiVideoResourceReply> =
	apiVideoResourceReplySchema;

export const bonzoEndpointInputSchemas = {
	'compliance.list': z.strictObject({
		type: z.enum(['campaign', 'pipeline', 'broadcast']).describe('Which kind.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'compliance.approve': z.strictObject({
		type: z
			.enum(['campaign', 'pipeline', 'broadcast'])
			.describe('What the id belongs to.'),
		id: segment,
		send_at: instant.optional().describe('When it may start sending.'),
	}),
	'compliance.reject': z.strictObject({
		type: z
			.enum(['campaign', 'pipeline', 'broadcast'])
			.describe('What the id belongs to.'),
		id: segment,
		reason: z.string().nullable().optional(),
	}),
	'messages.get': z.strictObject({
		message: segment.describe('The message ID'),
	}),
	'prospects.listMessages': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'account.getUsageTypes': z.strictObject({}),
	'campaigns.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'campaigns.get': z.strictObject({
		campaign: record.describe('The campaign ID'),
	}),
	'campaigns.getNextEvent': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'campaigns.cancelNextEvent': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		next_event_id: id,
	}),
	'campaigns.listSequenceDays': z.strictObject({
		sequence: segment.describe('The sequence ID'),
	}),
	'chat.sendGif': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		url: z.string(),
	}),
	'chat.listPhotos': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'chat.listDocuments': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'chat.listUsers': z.strictObject({}),
	'chat.addMembers': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		selectedUsers: z
			.array(z.number().int())
			.min(1)
			.describe('Ids of the colleagues. chat.listUsers has them.'),
	}),
	'chat.removeMember': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		user: segment.describe('The user ID'),
	}),
	'chat.listMessages': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'chat.send': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		content: z.string().min(1).max(4096),
	}),
	'chat.updateRoom': z
		.strictObject({
			chatRoom: segment.describe('The chat room ID'),
			name: z.string().nullable().optional(),
			description: z.string().nullable().optional(),
			topic: z.string().nullable().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'chat.search': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		search: z.string().min(1),
	}),
	'chat.markRead': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
		chatMessage: segment.describe('The chat message ID'),
	}),
	'chat.deleteMessage': z.strictObject({
		chatMessage: segment.describe('The chat message ID'),
	}),
	'chat.listRooms': z.strictObject({}),
	'chat.createRoom': z.strictObject({
		selectedUsers: z
			.array(z.number().int())
			.min(1)
			.describe('Ids of the colleagues. chat.listUsers has them.'),
		type: z
			.literal([1, 2, 3, 4])
			.optional()
			.describe(
				'The reference gives numbers without names: read an existing record to see which one you need. Left out, Bonzo uses 1.',
			),
		name: z.string(),
		isReadOnly: z
			.boolean()
			.optional()
			.describe('Only read, not write. Default: false.'),
	}),
	'chat.leaveRoom': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
	}),
	'chat.deleteRoom': z.strictObject({
		chatRoom: segment.describe('The chat room ID'),
	}),
	'chat.openDirect': z.strictObject({ user: segment.describe('The user ID') }),
	'conversations.list': z.strictObject({
		exclude: z.string().optional(),
		view: z.string().optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'conversations.markRead': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'conversations.count': z.strictObject({}),
	'conversations.listGroups': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'conversations.createGroup': z
		.strictObject({
			prospect: segment,
			prospect_ids: z
				.array(id)
				.nullable()
				.optional()
				.describe('Ids of more prospects.'),
			phones: z.array(z.string()).nullable().optional(),
		})
		.refine(
			(value) => value.prospect_ids?.length || value.phones?.length,
			'Give prospect_ids or phones',
		),
	'conversations.renameGroup': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		groupConversation: segment.describe('The group conversation ID'),
		name: z.string().max(128),
	}),
	'conversations.getGroupHistory': z.strictObject({
		groupConversation: segment.describe('The group conversation ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'signatures.list': z.strictObject({}),
	'signatures.create': z.strictObject({
		content: z.string(),
		is_primary: z.boolean(),
		name: z.string().nullable().optional(),
	}),
	'signatures.get': z.strictObject({
		signature: segment.describe('The signature ID'),
	}),
	'signatures.update': z.strictObject({
		signature: segment.describe('The signature ID'),
		content: z.string(),
		is_primary: z.boolean(),
		name: z.string().nullable().optional(),
	}),
	'signatures.delete': z.strictObject({
		signature: segment.describe('The signature ID'),
	}),
	'lists.list': z.strictObject({ type: z.literal([0, 1, 2, 3]).optional() }),
	'lists.delete': z.strictObject({
		entityList: segment.describe('The entity list ID'),
	}),
	'lists.setPinned': z.strictObject({
		entityList: segment.describe('The entity list ID'),
		value: z.boolean(),
	}),
	'favorites.add': z.strictObject({
		type: z
			.enum(['sequence', 'prospect', 'prospect_list', 'template_event'])
			.describe('What the id belongs to.'),
		id: segment,
	}),
	'favorites.remove': z.strictObject({
		type: z
			.enum(['sequence', 'prospect', 'prospect_list', 'template_event'])
			.describe('What the id belongs to.'),
		id: segment,
	}),
	'fields.listGroups': z.strictObject({}),
	'fields.createGroup': z.strictObject({
		name: z.string(),
		is_public: z.boolean(),
		order: z.number().int().nullable().optional(),
		roles: z.array(z.string()).optional(),
		template_tag: z.number().int().nullable().optional(),
		parent_id: id.nullable().optional(),
		hide_if_empty: z
			.boolean()
			.optional()
			.describe('Left out, Bonzo uses false.'),
		webhook_id: id.nullable().optional(),
	}),
	'fields.getGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
	}),
	'fields.updateGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
		name: z.string(),
		is_public: z.boolean(),
		order: z.number().int().nullable().optional(),
		roles: z.array(z.string()).optional(),
		template_tag: z.number().int().nullable().optional(),
		parent_id: id.nullable().optional(),
		hide_if_empty: z
			.boolean()
			.optional()
			.describe('Left out, Bonzo uses false.'),
		webhook_id: id.nullable().optional(),
	}),
	'fields.deleteGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
	}),
	'fields.duplicateGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
	}),
	'fields.moveGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
		order: z.number().min(0),
	}),
	'fields.useGroupTemplate': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
	}),
	'prospects.listFields': z.strictObject({ prospect: segment }),
	'prospects.getFieldGroup': z.strictObject({
		fieldGroup: segment.describe('The field group ID'),
		prospect: segment.describe('The prospect ID'),
	}),
	'imports.list': z.strictObject({}),
	'imports.listFields': z.strictObject({
		import: segment.describe('The import UUID'),
	}),
	'imports.getProgress': z.strictObject({
		import: segment.describe('The import UUID'),
	}),
	'imports.retry': z.strictObject({
		import: segment.describe('The import UUID'),
	}),
	'templates.listMergeTags': z.strictObject({}),
	'voicemails.updateBroadcast': z.strictObject({
		voicemail: segment.describe('The voicemail ID'),
		friendly_name: z.string().min(1).describe('Name of the voicemail.'),
	}),
	'voicemails.deleteBroadcast': z.strictObject({
		voicemail: segment.describe('The voicemail ID'),
	}),
	'voicemails.list': z.strictObject({}),
	'voicemails.update': z.strictObject({
		voicemail: segment.describe('The voicemail ID'),
		friendly_name: z.string().min(1).describe('Name of the voicemail.'),
	}),
	'voicemails.delete': z.strictObject({
		voicemail: segment.describe('The voicemail ID'),
	}),
	'messages.sendEmail': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		message: z.string().describe('Text of the email. HTML is allowed.'),
		subject: z.string(),
		attach_signature: z
			.boolean()
			.nullable()
			.optional()
			.describe('Add your signature.'),
		send_as: z
			.enum(['owner', 'me'])
			.nullable()
			.optional()
			.describe('Send as you (me) or as the owner of the prospect (owner).'),
	}),
	'messages.sendSms': z
		.strictObject({
			prospect: segment.describe('The prospect ID'),
			message: z
				.string()
				.optional()
				.describe('required if attachment_url is empty'),
			attachment_url: z
				.string()
				.max(512)
				.optional()
				.describe('Address of a picture to send with it.'),
			send_as: z
				.enum(['owner', 'me'])
				.nullable()
				.optional()
				.describe('Send as you (me) or as the owner of the prospect (owner).'),
		})
		.refine(
			(value) => value.message || value.attachment_url,
			'Give message or attachment_url',
		),
	'messages.uploadSmsAttachment': z.strictObject({
		attachment: FileInputSchema,
	}),
	'conversations.sendToGroup': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		conversation: record,
		send_at: instant
			.optional()
			.describe('When to send it. Without it the text goes out at once.'),
		message: z.string().min(1),
	}),
	'messages.sendVoicemail': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		voicemail: segment.describe('The voicemail ID'),
		send_at: instant
			.optional()
			.describe('When to send it. Without it the voicemail goes out at once.'),
		send_as: z
			.enum(['owner', 'me'])
			.nullable()
			.optional()
			.describe('Send as you (me) or as the owner of the prospect (owner).'),
	}),
	'messages.log': z.strictObject({
		prospectIdentifier: segment.describe('Id of the prospect.'),
		message_type: z.enum(['sms', 'mms', 'call', 'email', 'voicemail']),
		content: z.string().nullable().optional(),
		subject: z.string().nullable().optional(),
		is_incoming: z
			.boolean()
			.optional()
			.describe('True when the prospect wrote or called. Default: false.'),
		user_id: id.nullable().optional(),
		call_duration: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Length of the call, in seconds.'),
		custom_source: z
			.string()
			.nullable()
			.optional()
			.describe('Where it came from. Default: api_log.'),
		sent_at: instant.optional().describe('When it happened.'),
		call_disposition: z.string().nullable().optional(),
	}),
	'notifications.list': z.strictObject({
		paginate: z.string().optional().describe('Left out, Bonzo uses 10.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'notifications.count': z.strictObject({}),
	'notifications.delete': z.strictObject({
		notification: segment.describe('The notification ID'),
	}),
	'notifications.markRead': z.strictObject({
		notification: segment.describe('The notification ID'),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'pipelines.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'pipelines.get': z.strictObject({
		pipeline: segment.describe('The pipeline ID'),
	}),
	'prospects.moveToPipelineStage': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		pipelineStage: record.describe('The pipeline stage ID'),
	}),
	'prospects.removeFromPipelineStage': z.strictObject({
		pipelineStage: record.describe('The pipeline stage ID'),
		prospect: segment.describe('The prospect ID'),
	}),
	'pipelines.listStageProspects': z.strictObject({
		pipelineStage: record.describe('The pipeline stage ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'account.listTimezones': z.strictObject({}),
	'prospects.enrich': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'messages.call': z.strictObject({
		number: z.string().describe('Phone number to call.'),
	}),
	'prospects.getCommunication': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		only_activity: z
			.boolean()
			.optional()
			.describe('Left out, Bonzo uses false.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'fields.listDatasets': z.strictObject({
		businessEntity: segment.describe('The business entity ID'),
	}),
	'fields.listAll': z.strictObject({}),
	'consent.listOptOutPreferences': z.strictObject({
		type: z.enum(['dnc', 'unsubscribed']).describe('Which kind.'),
	}),
	'prospects.list': z.strictObject({
		order: z.string().optional().describe('Left out, Bonzo uses desc.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'prospects.create': z.strictObject({
		first_name: z.string().max(50),
		last_name: z.string().max(50).nullable().optional(),
		alias: z.string().max(50).nullable().optional(),
		email: email.nullable().optional(),
		phone: z.string().nullable().optional(),
		birthday: day
			.nullable()
			.optional()
			.describe('Date of birth, such as 1980-04-23.'),
		assigned_to: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				'Id of the person who gets the prospect. team.listMembers has the ids.',
			),
		address: z.string().max(200).nullable().optional(),
		prospect_zip: z.string().max(50).nullable().optional(),
		prospect_state: z.string().max(200).nullable().optional(),
		city: z.string().max(200).nullable().optional(),
		marital_status: z
			.literal([0, 1, 2])
			.optional()
			.describe(
				'0 is not married, 1 is married. The reference does not explain 2.',
			),
		unit_number: z.string().max(32).nullable().optional(),
		type: z
			.literal([0, 1])
			.optional()
			.describe(
				'The reference gives numbers without names: read an existing record to see which one you need.',
			),
		external_id: id
			.nullable()
			.optional()
			.describe('The id your own system has for this person.'),
		coborrower: z
			.strictObject({
				first_name: z.string().max(64).nullable().optional(),
				last_name: z.string().max(64).nullable().optional(),
				email: email.nullable().optional(),
				phone: z.string().max(64).nullable().optional(),
				birthday: day.nullable().optional(),
				address: z.string().max(128).nullable().optional(),
				unit_number: z.string().max(32).nullable().optional(),
				city: z.string().max(64).nullable().optional(),
				zip: z.string().max(6).nullable().optional(),
				state: z.string().max(20).nullable().optional(),
				marital_status: z.enum(['NotMarried', 'Married']).optional(),
				monthly_income: z.string().max(64).nullable().optional(),
			})
			.optional()
			.describe('A second person on the same loan.'),
	}),
	'prospects.get': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'prospects.update': z
		.strictObject({
			prospect: segment.describe('The prospect ID'),
			first_name: z.string().max(50).optional(),
			last_name: z.string().max(50).nullable().optional(),
			email: email.nullable().optional(),
			phone: z.string().nullable().optional(),
			birthday: day
				.nullable()
				.optional()
				.describe('Date of birth, such as 1980-04-23.'),
			assigned_to: z
				.union([z.number().int(), z.string()])
				.optional()
				.describe(
					'Id of the person who gets the prospect. team.listMembers has the ids.',
				),
			address: z.string().max(200).nullable().optional(),
			unit_number: z.string().max(32).nullable().optional(),
			prospect_zip: z.string().max(50).nullable().optional(),
			prospect_state: z.string().max(200).nullable().optional(),
			city: z.string().max(200).nullable().optional(),
			marital_status: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 is not married, 1 is married. The reference does not explain 2.',
				),
			type: z
				.literal([0, 1])
				.optional()
				.describe(
					'The reference gives numbers without names: read an existing record to see which one you need.',
				),
			custom_id: id.nullable().optional(),
			coborrower: z
				.strictObject({
					first_name: z.string().max(64).nullable().optional(),
					last_name: z.string().max(64).nullable().optional(),
					email: email.nullable().optional(),
					phone: z.string().max(64).nullable().optional(),
					birthday: day.nullable().optional(),
					address: z.string().max(128).nullable().optional(),
					unit_number: z.string().max(32).nullable().optional(),
					city: z.string().max(64).nullable().optional(),
					zip: z.string().max(6).nullable().optional(),
					state: z.string().max(20).nullable().optional(),
					marital_status: z.enum(['NotMarried', 'Married']).optional(),
					monthly_income: z.string().max(64).nullable().optional(),
				})
				.optional()
				.describe('A second person on the same loan.'),
			external_id: id
				.optional()
				.describe('The id your own system has for this person.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'prospects.delete': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'prospects.setDoNotCall': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		value: z
			.boolean()
			.describe('true stops all contact, false allows it again.'),
	}),
	'prospects.setStatus': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		status: z.enum(['active', 'responded', 'non-active']),
	}),
	'prospects.moveToCampaign': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		campaign: record,
	}),
	'prospects.createInCampaign': z.strictObject({
		campaign: record,
		first_name: z.string().max(50),
		last_name: z.string().max(50).nullable().optional(),
		alias: z.string().max(50).nullable().optional(),
		email: email.nullable().optional(),
		phone: z.string().nullable().optional(),
		birthday: day
			.nullable()
			.optional()
			.describe('Date of birth, such as 1980-04-23.'),
		assigned_to: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				'Id of the person who gets the prospect. team.listMembers has the ids.',
			),
		address: z.string().max(200).nullable().optional(),
		prospect_zip: z.string().max(50).nullable().optional(),
		prospect_state: z.string().max(200).nullable().optional(),
		city: z.string().max(200).nullable().optional(),
		marital_status: z
			.literal([0, 1, 2])
			.optional()
			.describe(
				'0 is not married, 1 is married. The reference does not explain 2.',
			),
		unit_number: z.string().max(32).nullable().optional(),
		type: z
			.literal([0, 1])
			.optional()
			.describe(
				'The reference gives numbers without names: read an existing record to see which one you need.',
			),
		external_id: id
			.nullable()
			.optional()
			.describe('The id your own system has for this person.'),
		coborrower: z
			.strictObject({
				first_name: z.string().max(64).nullable().optional(),
				last_name: z.string().max(64).nullable().optional(),
				email: email.nullable().optional(),
				phone: z.string().max(64).nullable().optional(),
				birthday: day.nullable().optional(),
				address: z.string().max(128).nullable().optional(),
				unit_number: z.string().max(32).nullable().optional(),
				city: z.string().max(64).nullable().optional(),
				zip: z.string().max(6).nullable().optional(),
				state: z.string().max(20).nullable().optional(),
				marital_status: z.enum(['NotMarried', 'Married']).optional(),
				monthly_income: z.string().max(64).nullable().optional(),
			})
			.optional()
			.describe('A second person on the same loan.'),
	}),
	'prospects.createInPipelineStage': z.strictObject({
		pipelineStage: record,
		first_name: z.string().max(50),
		last_name: z.string().max(50).nullable().optional(),
		alias: z.string().max(50).nullable().optional(),
		email: email.nullable().optional(),
		phone: z.string().nullable().optional(),
		birthday: day
			.nullable()
			.optional()
			.describe('Date of birth, such as 1980-04-23.'),
		assigned_to: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				'Id of the person who gets the prospect. team.listMembers has the ids.',
			),
		address: z.string().max(200).nullable().optional(),
		prospect_zip: z.string().max(50).nullable().optional(),
		prospect_state: z.string().max(200).nullable().optional(),
		city: z.string().max(200).nullable().optional(),
		marital_status: z
			.literal([0, 1, 2])
			.optional()
			.describe(
				'0 is not married, 1 is married. The reference does not explain 2.',
			),
		unit_number: z.string().max(32).nullable().optional(),
		type: z
			.literal([0, 1])
			.optional()
			.describe(
				'The reference gives numbers without names: read an existing record to see which one you need.',
			),
		external_id: id
			.nullable()
			.optional()
			.describe('The id your own system has for this person.'),
		coborrower: z
			.strictObject({
				first_name: z.string().max(64).nullable().optional(),
				last_name: z.string().max(64).nullable().optional(),
				email: email.nullable().optional(),
				phone: z.string().max(64).nullable().optional(),
				birthday: day.nullable().optional(),
				address: z.string().max(128).nullable().optional(),
				unit_number: z.string().max(32).nullable().optional(),
				city: z.string().max(64).nullable().optional(),
				zip: z.string().max(6).nullable().optional(),
				state: z.string().max(20).nullable().optional(),
				marital_status: z.enum(['NotMarried', 'Married']).optional(),
				monthly_income: z.string().max(64).nullable().optional(),
			})
			.optional()
			.describe('A second person on the same loan.'),
	}),
	'prospects.count': z.strictObject({}),
	'messages.createProspectAndSend': z
		.strictObject({
			first_name: z.string().max(50),
			last_name: z.string().max(50).nullable().optional(),
			alias: z.string().max(50).nullable().optional(),
			birthday: day
				.nullable()
				.optional()
				.describe('Date of birth, such as 1980-04-23.'),
			assigned_to: z
				.union([z.number().int(), z.string()])
				.optional()
				.describe(
					'Id of the person who gets the prospect. team.listMembers has the ids.',
				),
			address: z.string().max(200).nullable().optional(),
			prospect_zip: z.string().max(50).nullable().optional(),
			prospect_state: z.string().max(200).nullable().optional(),
			city: z.string().max(200).nullable().optional(),
			marital_status: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 is not married, 1 is married. The reference does not explain 2.',
				),
			unit_number: z.string().max(32).nullable().optional(),
			type: z
				.literal([0, 1])
				.optional()
				.describe(
					'The reference gives numbers without names: read an existing record to see which one you need.',
				),
			external_id: id
				.nullable()
				.optional()
				.describe('The id your own system has for this person.'),
			message: z
				.string()
				.optional()
				.describe(
					'The text to send. Without it and attachment_url nothing can be sent.',
				),
			attachment_url: z.string().max(512).optional(),
			send_as: z
				.enum(['owner', 'me'])
				.nullable()
				.optional()
				.describe('Send as you (me) or as the owner of the prospect (owner).'),
			email: email.nullable().optional(),
			phone: z.string().nullable().optional(),
			coborrower: z
				.strictObject({
					first_name: z.string().max(64).nullable().optional(),
					last_name: z.string().max(64).nullable().optional(),
					email: email.nullable().optional(),
					phone: z.string().max(64).nullable().optional(),
					birthday: day.nullable().optional(),
					address: z.string().max(128).nullable().optional(),
					unit_number: z.string().max(32).nullable().optional(),
					city: z.string().max(64).nullable().optional(),
					zip: z.string().max(6).nullable().optional(),
					state: z.string().max(20).nullable().optional(),
					marital_status: z.enum(['NotMarried', 'Married']).optional(),
					monthly_income: z.string().max(64).nullable().optional(),
				})
				.optional()
				.describe('A second person on the same loan.'),
		})
		.refine(
			(value) => value.message || value.attachment_url,
			'Give message or attachment_url',
		)
		.refine((value) => value.phone, {
			message: 'A text needs the phone number of the prospect',
			path: ['phone'],
		}),
	'prospects.linkIntegration': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		integration_id: id,
	}),
	'prospects.listSharedUsers': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'consent.listTcpa': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'consent.setTcpa': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		phone: z.string(),
		status: z
			.enum(['yes', 'revoked', 'no_response'])
			.describe('What the prospect said.'),
		updated_at: instant.optional().describe('When the prospect said so.'),
	}),
	'prospects.listTags': z.strictObject({}),
	'fields.listForBusiness': z.strictObject({ businessEntity: segment }),
	'fields.listRules': z.strictObject({
		type: z.enum(['prospects', 'loan']).describe('Which kind.'),
	}),
	'fields.createRule': z.strictObject({
		type: z.enum(['prospects', 'loan']).describe('Which kind.'),
		name: z.string(),
		is_required: z.boolean(),
		is_readonly: z.boolean(),
	}),
	'fields.deleteRule': z.strictObject({ modifier: segment }),
	'prospectNotes.list': z.strictObject({
		prospect: segment.describe('The prospect ID'),
	}),
	'prospectNotes.create': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		content: z.string(),
		is_pinned: z.boolean().optional().describe('Default: false.'),
		include_in_conversation: z
			.boolean()
			.optional()
			.describe(
				'Show the note in the conversation with the prospect in Bonzo. Default: false.',
			),
	}),
	'prospectNotes.createAndSend': z
		.strictObject({
			prospect: segment.describe('The prospect ID'),
			content: z.string(),
			is_pinned: z.boolean().optional().describe('Default: false.'),
			include_in_conversation: z
				.boolean()
				.optional()
				.describe(
					'Show the note in the conversation with the prospect in Bonzo. Default: false.',
				),
			send_to_listing_agent: z
				.boolean()
				.optional()
				.describe('Left out, Bonzo uses false.'),
			send_to_buyer_agent: z
				.boolean()
				.optional()
				.describe('Left out, Bonzo uses false.'),
		})
		.refine(
			(value) => value.send_to_listing_agent || value.send_to_buyer_agent,
			'Set send_to_listing_agent or send_to_buyer_agent to true',
		),
	'prospectNotes.update': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		note: segment.describe('The note ID'),
		content: z.string(),
		is_pinned: z.boolean().optional().describe('Left out, Bonzo uses false.'),
		include_in_conversation: z
			.boolean()
			.optional()
			.describe('Left out, Bonzo uses false.'),
	}),
	'prospectNotes.delete': z.strictObject({
		prospect: segment.describe('The prospect ID'),
		note: segment.describe('The note ID'),
	}),
	'prospectStatuses.list': z.strictObject({}),
	'prospectStatuses.create': z.strictObject({
		name: z.string(),
		business_tag: z.number().int().nullable().optional(),
		sub_statuses: z
			.array(z.strictObject({ name: z.string() }))
			.nullable()
			.optional(),
	}),
	'prospectStatuses.update': z.strictObject({
		status: segment.describe('The status ID'),
		name: z.string(),
		business_tag: z.number().int().nullable().optional(),
	}),
	'prospectStatuses.delete': z.strictObject({
		status: segment.describe('The status ID'),
	}),
	'prospectStatuses.createSubStatus': z.strictObject({
		status: segment.describe('The status ID'),
		name: z.string(),
	}),
	'prospectStatuses.updateSubStatus': z.strictObject({
		status: segment.describe('The status ID'),
		subStatus: segment.describe('The sub status ID'),
		name: z.string(),
	}),
	'prospectStatuses.deleteSubStatus': z.strictObject({
		status: segment.describe('The status ID'),
		subStatus: segment.describe('The sub status ID'),
	}),
	'account.getNotificationPreferences': z.strictObject({}),
	'account.setNotificationPreferences': z.strictObject({
		type: z.enum([
			'ads_prospect_created',
			'api_prospect_created',
			'app_prospect_created',
			'mmi_prospect_created',
			'leadpops_prospect_created',
			'leadpoint_prospect_created',
			'unbounce_prospect_created',
			'zapier_prospect_created',
			'zillow_prospect_created',
			'landing_prospect_created',
			'mortech_prospect_created',
			'retr_prospect_created',
			'webhook_prospect_created',
			'hubspot_prospect_created',
			'realtor_prospect_created',
			'bankrate_prospect_created',
			'absolute_prospect_created',
			'calendly_prospect_created',
			'loanSifter_prospect_created',
			'loanBright_prospect_created',
			'insellerate_prospect_created',
			'lendingTree_prospect_created',
			'incomingCall_prospect_created',
			'incomingText_prospect_created',
			'zipRecruiter_prospect_created',
			'careerBuilder_prospect_created',
			'freeRateUpdate_prospect_created',
			'video_prospect_created',
			'dnc_toggle',
			'csv_imported',
			'chat_mentioned',
			'note_mentioned',
			'task_assigned',
			'task_reminder',
			'task_completed',
			'video_comment',
			'prospect_sms_response',
			'prospect_call_response',
			'prospect_email_response',
			'missed-call',
			'prospect-reassigned',
			'prospect-shared',
			'first_video_view',
			'password_changed',
			'new_unknown_login',
			'conversation_unread',
			'pipeline_prospect_notification',
			'prospect_note_created',
			'twilio_daily_limit',
			'referral_completed',
			'report_finished',
			'shift_changed',
			'email_failed',
			'achievement_received',
			'data_export_ready',
			'member_data_export_ready',
			'token_limit',
			'add_on_purchased',
			'invoice_ready',
			'breakdown_ready',
			'token_threshold',
			'upgrade_request_approved',
			'upgrade_request_rejected',
			'compliance_request_created',
			'compliance_request_updated',
		]),
		channels: z.array(z.string()).nullable(),
	}),
	'phoneNumbers.listAvailable': z.strictObject({
		country: z.enum(['us', 'ca']).optional(),
		area_code: z.string().optional(),
		postal_code: z.string().optional(),
		locality: z.string().optional(),
		region: z.string().optional(),
	}),
	'phoneNumbers.transfer': z.strictObject({
		losingUser: segment.describe('The losing user ID'),
		gainingUser: segment.describe('The gaining user ID'),
		number: z.string(),
	}),
	'phoneNumbers.list': z.strictObject({
		type: z.literal([0, 1, 2, 3]).optional(),
	}),
	'phoneNumbers.buy': z.strictObject({ number: z.string() }),
	'team.deleteLogo': z.strictObject({
		company: segment.describe('The company ID'),
	}),
	'team.getSettings': z.strictObject({
		company: segment.describe('The company ID'),
	}),
	'team.updateSettings': z.strictObject({
		company: segment.describe('The company ID'),
		name: z.string().optional(),
		internal_name: z.string().optional(),
		email_disclaimer: z.string().max(2047).nullable().optional(),
		sms_disclaimer: z.string().max(100).nullable().optional(),
		locked_disclaimer: z.boolean().nullable().optional(),
		incoming_call_prospect_owner: z.string().nullable().optional(),
		disallow_shared_duplicates: z.string().nullable().optional(),
		hide_prospect_source: z.boolean().nullable().optional(),
		sequence_timezone: z.string(),
		default_sender: z.enum(['owner', 'me']),
		realtor_automation: z.number().int().nullable().optional(),
		sender_identification: z.string(),
		hide_bonzo_templates: z.boolean().nullable().optional(),
		disable_email_integration: z.boolean().nullable().optional(),
		disable_email_integration_for_automations: z
			.boolean()
			.nullable()
			.optional(),
		disable_call_recording: z.boolean().nullable().optional(),
		allow_inbound_email_attachments: z.boolean().nullable().optional(),
		global_email_disclaimer: z.boolean().nullable().optional(),
		external_url: z.string().nullable().optional(),
		nmls_id: id.nullable().optional(),
		enable_email_unsubscribe_header: z.boolean().nullable().optional(),
		manage_tokens: z.boolean().nullable().optional(),
		email_archive_address: email.nullable().optional(),
		enable_ai_features: z.boolean().nullable().optional(),
		ai_feature_spark: z.boolean().nullable().optional(),
		ai_feature_transcriptions: z.boolean().nullable().optional(),
		address: z
			.strictObject({
				country_code: z.string().nullable().optional(),
				street: z.string().nullable().optional(),
				city: z.string().nullable().optional(),
				postal: z.string().nullable().optional(),
				state: z.string().nullable().optional(),
			})
			.optional(),
		realtor_automation_stages_exclusion: z
			.array(z.number().int())
			.nullable()
			.optional(),
	}),
	'account.getSettings': z.strictObject({}),
	'account.updateSettings': z
		.strictObject({
			name: z.string().min(3).max(64).nullable().optional(),
			disabled_from_round_robin: z.boolean().nullable().optional(),
			daily_email: z.boolean().nullable().optional(),
			shared_prospect_notifications: z.boolean().optional(),
			send_merge_notifications: z.boolean().optional(),
			email_footer: z.string().nullable().optional(),
			phone_forward: z.string().max(20).nullable().optional(),
			email_forward: z.string().max(64).nullable().optional(),
			campaign_name: z.string().min(3).max(64).nullable().optional(),
			bam_logo_disabled: z.boolean().nullable().optional(),
			incoming_call_timeout: z.number().min(5).max(60).nullable().optional(),
			outgoing_call_timeout: z.number().min(5).max(60).nullable().optional(),
			notification_email: email.nullable().optional(),
			application_link: address.nullable().optional(),
			survey_review_link: z.string().nullable().optional(),
			nmls_id: id.nullable().optional(),
			enable_realtor_automation: z.boolean().optional(),
			timezone: z.string().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 0,
			'Give at least one value to change',
		),
	'account.setTimezone': z.strictObject({ sequence_timezone: z.string() }),
	'designs.list': z.strictObject({}),
	'designs.get': z.strictObject({ designId: segment }),
	'companies.list': z.strictObject({}),
	'companies.get': z.strictObject({
		business: segment.describe('The business ID'),
	}),
	'companies.update': z
		.strictObject({
			business: segment.describe('The business ID'),
			name: z.string().nullable().optional(),
			internal_name: z.string().nullable().optional(),
			region_ids: z.array(id).nullable().optional(),
			external_id: id.nullable().optional(),
			permissions: z.array(z.string()).nullable().optional(),
			addons: z.array(z.string()).nullable().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'companies.delete': z.strictObject({
		business: segment.describe('The business ID'),
	}),
	'companies.create': z.strictObject({
		team_name: z.string().min(3).max(255),
		name: z.string().max(255),
		email: email,
		phone: z.string().max(18).nullable().optional(),
		password: z.string().min(8),
		token_limit: z.number().int().min(-1).nullable().optional(),
		internal_name: z.string().min(3).max(255),
		user_external_id: id.nullable().optional(),
		team_external_id: id.nullable().optional(),
		is_lite: z.boolean().nullable().optional(),
		region_ids: z.array(id).nullable().optional(),
		addons: z
			.array(
				z.strictObject({
					quantity: z.number().int().min(0),
					type: z.enum([
						'team_members',
						'lite_members',
						'team_leaders',
						'mmi',
						'absolute',
						'legends',
						'ivr',
						'reputation',
						'pipelines',
						'superuser',
						'member_success',
						'local_presence',
						'mmi_seat',
						'monitor_base',
						'email_account_ip',
						'content_studio',
						'tokens_per_seat',
						'tokens_flat_monthly',
						'csp_campaign',
						'token_subscription_bundle',
						'token_subscription_5k',
						'token_subscription_10k',
						'token_subscription_100k',
						'token_subscription_1m',
					]),
				}),
			)
			.min(0)
			.optional(),
	}),
	'companies.createUser': z.strictObject({
		business: segment.describe('The business ID'),
		name: z.string().max(255),
		email: email,
		phone: z.string().max(18),
		password: z.string().min(8),
		permissions: z.array(z.string()).nullable().optional(),
		role: z.enum([
			'root',
			'admin',
			'moderator',
			'superuser',
			'team_lead',
			'team_member',
			'lite',
		]),
		external_id: id.nullable().optional(),
	}),
	'tasks.setCompleted': z.strictObject({
		task: segment.describe('The task ID'),
		completed: z.boolean(),
	}),
	'tasks.list': z.strictObject({
		prospect_id: id.optional(),
		user_ids: z.array(id).min(1).optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'tasks.create': z.strictObject({
		type: z.enum([
			'none',
			'call',
			'voicemail',
			'follow_up',
			'meeting',
			'birthday',
			'power_dial_group',
			'message',
		]),
		title: z.string().max(256),
		details: z.string().max(2000).nullable().optional(),
		assignee_id: id
			.nullable()
			.optional()
			.describe('Id of the person it is for. team.listMembers has the ids.'),
		prospect_id: id.nullable().optional(),
		priority: z.number().min(0).max(3).nullable().optional(),
		date: day.describe('Day of the task, such as 2027-06-01.'),
		time: z
			.string()
			.describe('Time of day in your Bonzo time zone, such as 14:30.'),
		frequency: z.enum([
			'none',
			'daily',
			'weekdays',
			'weekly',
			'monthly',
			'quarterly',
			'annually',
		]),
		remind_before: z.array(z.string()).nullable().optional(),
		notification_channels: z.array(z.string()).nullable().optional(),
		calendar_sync: z.boolean().nullable().optional(),
		length: z
			.literal([5, 15, 30, 45, 60, 90, 120])
			.describe('Length in minutes.'),
		completed_at: instant.optional(),
		completed: z.boolean().nullable().optional(),
		items: z
			.array(
				z.strictObject({
					title: z.string().max(180),
					completed_at: instant.nullable().optional(),
					completed: z.boolean().nullable().optional(),
				}),
			)
			.nullable()
			.optional(),
	}),
	'tasks.get': z.strictObject({ task: segment.describe('The task ID') }),
	'tasks.update': z.strictObject({
		task: segment.describe('The task ID'),
		type: z.enum([
			'none',
			'call',
			'voicemail',
			'follow_up',
			'meeting',
			'birthday',
			'power_dial_group',
			'message',
		]),
		title: z.string().max(256),
		details: z.string().max(2000).nullable().optional(),
		assignee_id: id.nullable().optional(),
		prospect_id: id.nullable().optional(),
		priority: z.number().min(0).max(3).nullable().optional(),
		date: day.describe('Day of the task, such as 2027-06-01.'),
		time: z
			.string()
			.describe('Time of day in your Bonzo time zone, such as 14:30.'),
		frequency: z.enum([
			'none',
			'daily',
			'weekdays',
			'weekly',
			'monthly',
			'quarterly',
			'annually',
		]),
		remind_before: z.array(z.string()).nullable().optional(),
		notification_channels: z.array(z.string()).nullable().optional(),
		calendar_sync: z.boolean().nullable().optional(),
		length: z
			.literal([5, 15, 30, 45, 60, 90, 120])
			.describe('Length in minutes.'),
		completed_at: instant.optional(),
		completed: z.boolean().nullable().optional(),
		items: z
			.array(
				z.strictObject({
					title: z.string().max(180),
					completed_at: instant.nullable().optional(),
					completed: z.boolean().nullable().optional(),
				}),
			)
			.nullable()
			.optional(),
	}),
	'tasks.delete': z.strictObject({ task: segment.describe('The task ID') }),
	'tasks.count': z.strictObject({
		prospect_id: id.optional(),
		user_ids: z.array(id).min(1).optional(),
	}),
	'tasks.addDisposition': z.strictObject({
		task: segment.describe('The task ID'),
		taskDisposition: segment.describe('The task disposition ID'),
	}),
	'tasks.removeDisposition': z.strictObject({
		task: segment.describe('The task ID'),
		taskDisposition: segment.describe('The task disposition ID'),
	}),
	'tasks.listDispositions': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'taskTemplates.list': z.strictObject({}),
	'taskTemplates.create': z.strictObject({
		type: z.enum([
			'none',
			'call',
			'voicemail',
			'follow_up',
			'meeting',
			'birthday',
			'power_dial_group',
			'message',
		]),
		priority: z.number().min(0).max(3).nullable().optional(),
		time: z
			.string()
			.describe('Time of day in your Bonzo time zone, such as 14:30.'),
		title: z.string().max(256),
		details: z.string().max(2000).nullable().optional(),
		remind_before: z.string().nullable().optional(),
		calendar_sync: z.boolean().nullable().optional(),
		length: z
			.literal([5, 15, 30, 45, 60, 90, 120])
			.describe('Length in minutes.'),
		items: z
			.array(z.strictObject({ title: z.string().max(180), order: z.number() }))
			.nullable()
			.optional(),
	}),
	'taskTemplates.update': z.strictObject({
		template: segment.describe('The template ID'),
		type: z.enum([
			'none',
			'call',
			'voicemail',
			'follow_up',
			'meeting',
			'birthday',
			'power_dial_group',
			'message',
		]),
		priority: z.number().min(0).max(3).nullable().optional(),
		time: z
			.string()
			.describe('Time of day in your Bonzo time zone, such as 14:30.'),
		title: z.string().max(256),
		details: z.string().max(2000).nullable().optional(),
		remind_before: z.string().nullable().optional(),
		calendar_sync: z.boolean().nullable().optional(),
		length: z
			.literal([5, 15, 30, 45, 60, 90, 120])
			.describe('Length in minutes.'),
		items: z
			.array(z.strictObject({ title: z.string().max(180), order: z.number() }))
			.nullable()
			.optional(),
	}),
	'taskTemplates.delete': z.strictObject({
		template: segment.describe('The template ID'),
	}),
	'companies.listNames': z.strictObject({
		only_active: z.boolean().optional().describe('Left out, Bonzo uses false.'),
	}),
	'team.listMembers': z.strictObject({
		search: z.string().optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'team.createMember': z.strictObject({
		name: z.string(),
		email: email,
		password: z.string().describe('First password of the new user.'),
		phone: z.string(),
		role: z.enum([
			'root',
			'admin',
			'moderator',
			'superuser',
			'team_lead',
			'team_member',
			'lite',
		]),
		business_id: id.nullable().optional(),
		external_id: id.nullable().optional(),
		send_password_email: z
			.boolean()
			.describe(
				'Email the new user how to sign in. Bonzo does this unless you say false.',
			),
		skip_onboarding: z
			.boolean()
			.optional()
			.describe('Left out, Bonzo uses false.'),
		purchase_number: z
			.boolean()
			.optional()
			.describe('Buy a phone number for them. Default: false.'),
	}),
	'templates.listFolders': z.strictObject({
		visibility: z
			.literal([0, 1, 2])
			.optional()
			.describe('Left out, Bonzo uses 0.'),
	}),
	'templates.createFolder': z.strictObject({
		name: z.string().max(255),
		user: z.string().nullable().optional(),
	}),
	'templates.renameFolder': z.strictObject({
		templateFolder: segment.describe('The template folder ID'),
		name: z.string().max(255),
		user: z.string().nullable().optional(),
	}),
	'templates.deleteFolder': z.strictObject({
		templateFolder: segment.describe('The template folder ID'),
	}),
	'templates.list': z.strictObject({
		folder_id: id.optional(),
		only_favorites: z.boolean().optional(),
		template_type: z
			.enum([
				'task',
				'sms',
				'email',
				'voicemail',
				'call-script',
				'video-script',
				'action',
			])
			.optional(),
		target_type: z.literal([0, 1, 2, 3, 4]).optional(),
		name: z.string().optional(),
		team_ids: id.optional(),
		user_ids: id.optional(),
		visibility: z.literal([0, 1, 2]).optional(),
	}),
	'templates.create': z.strictObject({
		type: z.enum([
			'task',
			'sms',
			'email',
			'voicemail',
			'call-script',
			'video-script',
			'action',
		]),
		name: z.string().max(256).nullable().optional(),
		notes: z.string().max(500).nullable().optional(),
		delay: z.number().max(60).nullable().optional(),
		assigned_to: z.number().nullable().optional(),
		target_type: z.literal([0, 1, 2, 3, 4]).optional(),
		folder_id: id.nullable().optional(),
	}),
	'templates.update': z.strictObject({
		templateEvent: segment.describe('The template event ID'),
		type: z.enum([
			'task',
			'sms',
			'email',
			'voicemail',
			'call-script',
			'video-script',
			'action',
		]),
		name: z.string().max(256).nullable().optional(),
		notes: z.string().max(500).nullable().optional(),
		delay: z.number().max(60).nullable().optional(),
		assigned_to: z.number().nullable().optional(),
		target_type: z.literal([0, 1, 2, 3, 4]).optional(),
		folder_id: id.nullable().optional(),
		is_public: z.boolean().nullable().optional(),
	}),
	'templates.delete': z.strictObject({
		templateEvent: segment.describe('The template event ID'),
	}),
	'templates.addSmsAttachment': z.strictObject({
		templateSms: segment.describe('The template sms ID'),
		attachment: FileInputSchema,
	}),
	'templates.removeSmsAttachment': z.strictObject({
		templateSms: segment.describe('The template sms ID'),
		file: segment.describe('The file ID'),
	}),
	'templates.listVoicemails': z.strictObject({}),
	'templates.copyVoicemail': z.strictObject({
		toVoicemail: segment.describe('The to voicemail ID'),
		fromVoicemail: segment.describe('The from voicemail ID'),
	}),
	'templates.removeVoicemailRecording': z.strictObject({
		templateVoicemail: segment.describe('The template voicemail ID'),
	}),
	'pipelines.listStageEvents': z.strictObject({
		pipelineStage: record.describe('The pipeline stage ID'),
	}),
	'pipelines.updateStageEvent': z.strictObject({
		templateEvent: segment.describe('The template event ID'),
		type: z.enum([
			'task',
			'sms',
			'email',
			'voicemail',
			'call-script',
			'video-script',
			'action',
		]),
		name: z.string().max(256).nullable().optional(),
		notes: z.string().max(500).nullable().optional(),
		delay: z.number().max(60).nullable().optional(),
		assigned_to: z.number().nullable().optional(),
		target_type: z.literal([0, 1, 2, 3, 4]).optional(),
		folder_id: id.nullable().optional(),
		is_public: z.boolean().nullable().optional(),
	}),
	'pipelines.deleteStageEvent': z.strictObject({
		templateEvent: segment.describe('The template event ID'),
	}),
	'pipelines.moveStageEvent': z.strictObject({
		templateEvent: segment.describe('The template event ID'),
		order: z.number().min(0),
	}),
	'account.get': z.strictObject({}),
	'team.updateMember': z.strictObject({
		user: segment.describe('The user ID'),
		name: z.string(),
		email: email,
		password: z.string().nullable().optional(),
		phone: z.string(),
		role: z.enum([
			'root',
			'admin',
			'moderator',
			'superuser',
			'team_lead',
			'team_member',
			'lite',
		]),
		external_id: id.nullable().optional(),
		permissions: z.array(z.string()).optional(),
		custom_role: z.number().nullable().optional(),
	}),
	'team.deleteMember': z.strictObject({
		user: segment.describe('The user ID'),
	}),
	'account.deleteAvatar': z.strictObject({}),
	'verification.listSubmissions': z.strictObject({
		business: segment.describe('The business ID'),
	}),
	'verification.submit': z.strictObject({
		business: segment.describe('The business ID'),
		company_name: z.string().max(255),
		dba_name: z.string().max(255).nullable().optional(),
		ein: z.string().max(255),
		company_type: z.enum([
			'Sole Proprietorship',
			'Partnership',
			'Corporation',
			'Co-operative',
			'Limited Liability Corporation',
			'Non-profit Corporation',
			'PRIVATE_PROFIT',
		]),
		first_name: z.string().max(255),
		last_name: z.string().max(255),
		phone: z.string().max(255),
		street: z.string().max(255),
		city: z.string().max(255),
		state: z.string().min(2).max(2),
		postal_code: z.string().max(10),
		country: z.enum(['us', 'ca']),
		email: email,
		vertical: z.enum([
			'PROFESSIONAL',
			'REAL_ESTATE',
			'RETAIL',
			'INSURANCE',
			'FINANCIAL',
			'LEGAL',
			'CONSTRUCTION',
			'TECHNOLOGY',
			'COMMUNICATION',
			'ENERGY',
		]),
		job_position: z.enum([
			'Director',
			'GM',
			'VP',
			'CEO',
			'CFO',
			'General Counsel',
		]),
		shaken_use_case: z.enum([
			'Identify & Verification',
			'Lead Generation',
			'Intelligent Routing',
			'Appointment Scheduling',
			'Customer Support',
			'Self-Service',
			'Service Alerts',
			'Mass Alerts',
			'Lead Management',
			'Lead Nurturing',
			'Telemarketing',
			'Marketing Events',
			'Lead Alerts',
			'Lead Distribution',
			'Outbound Dialer',
			'Click to Call',
			'Phone System',
			'Meetings/Collaboration',
			'Remote appointments',
		]),
		shaken_employee_count: z.number().int().min(0).max(10000),
		shaken_daily_calls: z.number().int().min(0).max(10000),
		shaken_notes: z.string().max(191),
		privacy_policy: address.nullable().optional(),
		terms_and_conditions: address.nullable().optional(),
		website: address.nullable().optional(),
	}),
	'verification.buyVetting': z.strictObject({
		business: segment.describe('The business ID'),
	}),
	'videos.update': z.strictObject({
		video: segment.describe('The video UUID'),
		title: z.string().min(3).max(100),
		personalized_title: z.string().min(3).max(512).nullable().optional(),
		description: z.string().max(512).nullable().optional(),
		calendly_link: z.string().max(128).nullable().optional(),
		comments_enabled: z.boolean().nullable().optional(),
		cta_link: z.string().max(128).nullable().optional(),
		cta_text: z.string().max(32).nullable().optional(),
		cta_color: z.string().min(7).max(7).nullable().optional(),
		offset_start: z.string().nullable().optional(),
		offset_stop: z.string().nullable().optional(),
		transcription_enabled: z.string().nullable().optional(),
		share_with_users: z.array(z.string()).nullable().optional(),
		share_with_teams: z.array(z.string()).nullable().optional(),
		is_public: z.boolean().nullable().optional(),
	}),
	'videos.delete': z.strictObject({
		video: segment.describe('The video UUID'),
		archive: z.boolean().optional().describe('Left out, Bonzo uses false.'),
	}),
	'videos.list': z.strictObject({}),
	'videos.listFolders': z.strictObject({ search: z.string().optional() }),
	'videos.createFolder': z.strictObject({ name: z.string().max(128) }),
	'videos.renameFolder': z.strictObject({
		folder: segment.describe('The folder ID'),
		name: z.string().max(128),
	}),
	'videos.deleteFolder': z.strictObject({
		folder: segment.describe('The folder ID'),
	}),
	'leadWebhooks.list': z.strictObject({}),
	'leadWebhooks.create': z.strictObject({
		name: z.string().max(32),
		sequence_id: id
			.nullable()
			.optional()
			.describe(
				'Id of the sequence (campaign) that new leads join. campaigns.list has the ids.',
			),
		pipeline_stage_id: id
			.nullable()
			.optional()
			.describe('Id of the pipeline stage that new leads join.'),
		business_id: id.describe(
			'Id of the company. account.get and companies.list have it.',
		),
		enabled: z.boolean().describe('true takes in leads, false does not.'),
		integration: z
			.enum([
				'bonzo',
				'mmi',
				'modex',
				'zillow',
				'hubspot',
				'mortech',
				'leadpops',
				'bankrate',
				'unbounce',
				'realtor.com',
				'leadpoint',
				'custom',
				'loansifter',
				'wikirealty',
				'loan_bright',
				'insellerate',
				'lending_tree',
				'zip_recruiter',
				'career_builder',
				'lending_tree_2',
				'free_rate_update',
				'lower_my_bills',
				'retr',
				'retr_agent',
				'refinder',
				'banking_bridge',
				'monitor_base',
			])
			.optional(),
		update_duplicates: z
			.boolean()
			.describe('true lets a lead change the prospect that exists already.'),
		reattach_duplicates: z
			.boolean()
			.describe(
				'true puts a prospect that exists already in the campaign again, so they get its messages from the start.',
			),
		callback_url: address
			.nullable()
			.optional()
			.describe('Address Bonzo calls back.'),
		run_scrubber: z
			.boolean()
			.default(false)
			.describe(
				'Check each lead against do-not-call lists. Costs a Bonzo token for each prospect. Off unless you say true.',
			),
		run_enrichment: z
			.boolean()
			.default(false)
			.describe(
				'Look up more details of each lead. Costs Bonzo tokens, 15 for each prospect. Off unless you say true.',
			),
		fields: z.array(z.string().max(32)).nullable().optional(),
	}),
	'leadWebhooks.get': z.strictObject({
		webhook: segment.describe('The webhook ID'),
	}),
	'leadWebhooks.update': z.strictObject({
		webhook: segment.describe('The webhook ID'),
		name: z.string().max(32),
		sequence_id: id
			.nullable()
			.optional()
			.describe(
				'Id of the sequence (campaign) that new leads join. campaigns.list has the ids.',
			),
		pipeline_stage_id: id
			.nullable()
			.optional()
			.describe('Id of the pipeline stage that new leads join.'),
		business_id: id.describe(
			'Id of the company. account.get and companies.list have it.',
		),
		enabled: z.boolean().describe('true takes in leads, false does not.'),
		integration: z
			.enum([
				'bonzo',
				'mmi',
				'modex',
				'zillow',
				'hubspot',
				'mortech',
				'leadpops',
				'bankrate',
				'unbounce',
				'realtor.com',
				'leadpoint',
				'custom',
				'loansifter',
				'wikirealty',
				'loan_bright',
				'insellerate',
				'lending_tree',
				'zip_recruiter',
				'career_builder',
				'lending_tree_2',
				'free_rate_update',
				'lower_my_bills',
				'retr',
				'retr_agent',
				'refinder',
				'banking_bridge',
				'monitor_base',
			])
			.optional(),
		update_duplicates: z
			.boolean()
			.describe('true lets a lead change the prospect that exists already.'),
		reattach_duplicates: z
			.boolean()
			.describe(
				'true puts a prospect that exists already in the campaign again, so they get its messages from the start.',
			),
		callback_url: address
			.nullable()
			.optional()
			.describe('Address Bonzo calls back.'),
		run_scrubber: z
			.boolean()
			.describe(
				'Check each lead against do-not-call lists. Costs a Bonzo token for each prospect. Send the value it has now, unless you want to change it: false lets leads in without the check.',
			),
		run_enrichment: z
			.boolean()
			.describe(
				'Look up more details of each lead. Costs Bonzo tokens, 15 for each prospect. Send the value it has now, unless you want to change it.',
			),
		fields: z.array(z.string().max(32)).nullable().optional(),
	}),
	'leadWebhooks.delete': z.strictObject({
		webhook: segment.describe('The webhook ID'),
	}),
	'leadWebhooks.getOrCreate': z.strictObject({
		name: z.string().max(32),
		sequence_id: id
			.nullable()
			.optional()
			.describe(
				'Id of the sequence (campaign) that new leads join. campaigns.list has the ids.',
			),
		pipeline_stage_id: id
			.nullable()
			.optional()
			.describe('Id of the pipeline stage that new leads join.'),
		business_id: id.describe(
			'Id of the company. account.get and companies.list have it.',
		),
		enabled: z.boolean().describe('true takes in leads, false does not.'),
		integration: z
			.enum([
				'bonzo',
				'mmi',
				'modex',
				'zillow',
				'hubspot',
				'mortech',
				'leadpops',
				'bankrate',
				'unbounce',
				'realtor.com',
				'leadpoint',
				'custom',
				'loansifter',
				'wikirealty',
				'loan_bright',
				'insellerate',
				'lending_tree',
				'zip_recruiter',
				'career_builder',
				'lending_tree_2',
				'free_rate_update',
				'lower_my_bills',
				'retr',
				'retr_agent',
				'refinder',
				'banking_bridge',
				'monitor_base',
			])
			.optional(),
		update_duplicates: z
			.boolean()
			.describe('true lets a lead change the prospect that exists already.'),
		reattach_duplicates: z
			.boolean()
			.describe(
				'true puts a prospect that exists already in the campaign again, so they get its messages from the start.',
			),
		callback_url: address
			.nullable()
			.optional()
			.describe('Address Bonzo calls back.'),
		run_scrubber: z
			.boolean()
			.default(false)
			.describe(
				'Check each lead against do-not-call lists. Costs a Bonzo token for each prospect. Off unless you say true.',
			),
		run_enrichment: z
			.boolean()
			.default(false)
			.describe(
				'Look up more details of each lead. Costs Bonzo tokens, 15 for each prospect. Off unless you say true.',
			),
		fields: z.array(z.string().max(32)).nullable().optional(),
	}),
};

export const bonzoEndpointOutputSchemas = {
	'compliance.list': z.looseObject({
		data: z.array(open),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'compliance.approve': z.null(),
	'compliance.reject': z.null(),
	'messages.get': z.looseObject({ data: apiMessageResourceReply }),
	'prospects.listMessages': z.looseObject({
		data: z.array(apiMessageResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'account.getUsageTypes': z.looseObject({ data: map }),
	'campaigns.list': z.looseObject({
		data: z.array(apiCampaignResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'campaigns.get': z.looseObject({
		campaign_phone_number: open.nullish(),
		campaign: campaignReply.nullish(),
		is_today_excluded: flag.nullish(),
		token_cost: count.nullish(),
		can_edit_times: open.nullish(),
		sequence: sequenceReply.nullish(),
	}),
	'campaigns.getNextEvent': z.looseObject({
		predict: z.array(open).nullable(),
	}),
	'campaigns.cancelNextEvent': z.looseObject({ message: messageReply }),
	'campaigns.listSequenceDays': z.looseObject({
		data: z.array(apiSequenceEventDayResourceReply),
	}),
	'chat.sendGif': z.looseObject({ data: apiChatMessageResourceReply }),
	'chat.listPhotos': z.looseObject({
		data: z.array(apiChatMessageResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'chat.listDocuments': z.looseObject({
		data: z.array(apiChatMessageResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'chat.listUsers': z.looseObject({
		data: z.array(apiChatMemberResourceReply),
	}),
	'chat.addMembers': z.looseObject({ data: apiChatRoomResourceReply }),
	'chat.removeMember': z.looseObject({ data: apiChatRoomResourceReply }),
	'chat.listMessages': z.looseObject({
		data: z.array(apiChatMessageResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'chat.send': z.looseObject({ data: apiChatMessageResourceReply }),
	'chat.updateRoom': z.looseObject({ data: apiChatRoomResourceReply }),
	'chat.search': z.looseObject({ data: z.array(apiChatMessageResourceReply) }),
	'chat.markRead': z.looseObject({ data: apiChatMessageResourceReply }),
	'chat.deleteMessage': z.looseObject({ message: open }),
	'chat.listRooms': z.looseObject({ data: z.array(apiChatRoomResourceReply) }),
	'chat.createRoom': z.union([
		z.looseObject({ data: apiChatRoomResourceReply.nullish() }),
		map,
	]),
	'chat.leaveRoom': z.looseObject({ data: apiChatRoomResourceReply }),
	'chat.deleteRoom': z.looseObject({ message: open }),
	'chat.openDirect': z.looseObject({ data: apiChatRoomResourceReply }),
	'conversations.list': z.looseObject({
		data: z.array(prospectConversationSidebarResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'conversations.markRead': map,
	'conversations.count': z.looseObject({ conversations: open }),
	'conversations.listGroups': z.looseObject({ data: z.array(open) }),
	'conversations.createGroup': z.looseObject({ data: open }),
	'conversations.renameGroup': z.looseObject({ data: open }),
	'conversations.getGroupHistory': z.looseObject({
		data: z.array(open),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'signatures.list': z.looseObject({
		data: z.array(emailSignatureResourceReply),
	}),
	'signatures.create': z.looseObject({ data: emailSignatureResourceReply }),
	'signatures.get': z.looseObject({ data: emailSignatureResourceReply }),
	'signatures.update': z.looseObject({ data: emailSignatureResourceReply }),
	'signatures.delete': z.null(),
	'lists.list': z.looseObject({ data: z.array(apiEntityListReply) }),
	'lists.delete': z.null(),
	'lists.setPinned': map,
	'favorites.add': map,
	'favorites.remove': map,
	'fields.listGroups': map,
	'fields.createGroup': z.looseObject({ data: open }),
	'fields.getGroup': z.looseObject({ data: open }),
	'fields.updateGroup': z.looseObject({ data: open }),
	'fields.deleteGroup': map,
	'fields.duplicateGroup': map,
	'fields.moveGroup': map,
	'fields.useGroupTemplate': z.looseObject({ data: open }),
	'prospects.listFields': z.looseObject({ data: z.array(open) }),
	'prospects.getFieldGroup': z.looseObject({ details: open }),
	'imports.list': z.looseObject({ imports: map }),
	'imports.listFields': z.looseObject({
		header: open.nullish(),
		records: open.nullish(),
		rowCount: open.nullish(),
		availableColumnTypes: open.nullish(),
		campaign: campaignReply.nullish(),
		business: open.nullish(),
	}),
	'imports.getProgress': z.looseObject({
		data: map,
		success_count: open.nullish(),
		failure_count: open.nullish(),
		csv: prospectImportReply.nullish(),
		is_expired: flag.nullish(),
	}),
	'imports.retry': z.looseObject({ data: open }),
	'templates.listMergeTags': open,
	'voicemails.updateBroadcast': z.looseObject({
		data: apiVoicemailResourceReply,
	}),
	'voicemails.deleteBroadcast': z.looseObject({ message: open }),
	'voicemails.list': z.looseObject({ data: z.array(voicemailResourceReply) }),
	'voicemails.update': z.looseObject({ data: voicemailResourceReply }),
	'voicemails.delete': map,
	'messages.sendEmail': z.looseObject({ data: apiMessageResourceReply }),
	'messages.sendSms': z.looseObject({ data: apiMessageResourceReply }),
	'messages.uploadSmsAttachment': z.looseObject({ path: open }),
	'conversations.sendToGroup': z.looseObject({
		message: open.nullish(),
		status: text.nullish(),
	}),
	'messages.sendVoicemail': z.looseObject({ data: apiMessageResourceReply }),
	'messages.log': z.looseObject({ data: apiMessageResourceReply }),
	'notifications.list': z.looseObject({
		data: z.array(apiNotificationResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'notifications.count': z.looseObject({ count: count }),
	'notifications.delete': map,
	'notifications.markRead': map,
	'notifications.markAllRead': map,
	'pipelines.list': z.looseObject({
		data: z.array(apiPipelineResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'pipelines.get': z.looseObject({ data: apiPipelineResourceReply }),
	'prospects.moveToPipelineStage': z.looseObject({ message: open }),
	'prospects.removeFromPipelineStage': z.looseObject({ message: open }),
	'pipelines.listStageProspects': z.looseObject({
		data: z.array(apiProspectResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'account.listTimezones': z.looseObject({ data: open }),
	'prospects.enrich': z.looseObject({ data: open }),
	'messages.call': z.looseObject({ data: apiProspectResourceReply }),
	'prospects.getCommunication': z.looseObject({
		data: z.array(apiCommunicationHistoryResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'fields.listDatasets': open,
	'fields.listAll': open,
	'consent.listOptOutPreferences': z.looseObject({ data: z.array(open) }),
	'prospects.list': z.looseObject({
		data: z.array(apiProspectResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'prospects.create': z.union([
		map,
		z.looseObject({ data: apiProspectResourceReply.nullish() }),
	]),
	'prospects.get': z.looseObject({
		data: apiProspectResourceReply,
		last_subject: open.nullish(),
	}),
	'prospects.update': z.looseObject({
		data: apiProspectResourceReply,
		last_subject: open.nullish(),
		custom_id: text.nullish(),
	}),
	'prospects.delete': z.looseObject({ message: open }),
	'prospects.setDoNotCall': z.looseObject({ data: apiProspectResourceReply }),
	'prospects.setStatus': z.looseObject({ data: apiProspectResourceReply }),
	'prospects.moveToCampaign': z.looseObject({
		data: apiProspectResourceReply,
		last_subject: open.nullish(),
	}),
	'prospects.createInCampaign': z.union([
		map,
		z.looseObject({ data: apiProspectResourceReply.nullish() }),
	]),
	'prospects.createInPipelineStage': z.looseObject({
		data: apiProspectResourceReply,
		last_subject: open.nullish(),
	}),
	'prospects.count': z.looseObject({ prospects_count: open }),
	'messages.createProspectAndSend': z.looseObject({
		data: apiMessageResourceReply,
	}),
	'prospects.linkIntegration': done.nullable(),
	'prospects.listSharedUsers': z.looseObject({
		data: z.array(apiUserSimpleResourceReply),
	}),
	'consent.listTcpa': z.looseObject({ data: z.array(prospectTcpaDataReply) }),
	'consent.setTcpa': z.looseObject({ data: prospectTcpaDataReply }),
	'prospects.listTags': z.looseObject({ data: z.array(apiTagResourceReply) }),
	'fields.listForBusiness': z.looseObject({ groups: open }),
	'fields.listRules': z.looseObject({ data: z.array(open) }),
	'fields.createRule': z.looseObject({ data: open }),
	'fields.deleteRule': z.null(),
	'prospectNotes.list': z.looseObject({ data: z.array(apiNoteResourceReply) }),
	'prospectNotes.create': z.looseObject({ data: apiNoteResourceReply }),
	'prospectNotes.createAndSend': z.looseObject({ data: apiNoteResourceReply }),
	'prospectNotes.update': z.looseObject({ data: apiNoteResourceReply }),
	'prospectNotes.delete': z.looseObject({ message: open }),
	'prospectStatuses.list': z.looseObject({
		data: z.array(apiProspectStatusResourceReply),
	}),
	'prospectStatuses.create': z.looseObject({
		data: apiProspectStatusResourceReply,
	}),
	'prospectStatuses.update': z.looseObject({
		data: apiProspectStatusResourceReply,
	}),
	'prospectStatuses.delete': z.null(),
	'prospectStatuses.createSubStatus': z.looseObject({
		data: apiProspectStatusResourceReply,
	}),
	'prospectStatuses.updateSubStatus': z.looseObject({
		data: apiProspectStatusResourceReply,
	}),
	'prospectStatuses.deleteSubStatus': z.null(),
	'account.getNotificationPreferences': z.looseObject({
		notification_preferences: open,
	}),
	'account.setNotificationPreferences': done.nullable(),
	'phoneNumbers.listAvailable': z.looseObject({
		data: z.array(availableNumberReply),
	}),
	'phoneNumbers.transfer': z.null(),
	'phoneNumbers.list': z.looseObject({ data: z.array(open) }),
	'phoneNumbers.buy': z.null(),
	'team.deleteLogo': z.looseObject({ message: open }),
	'team.getSettings': z.looseObject({ data: open }),
	'team.updateSettings': z.looseObject({ data: open }),
	'account.getSettings': z.looseObject({ data: generalSettingsResourceReply }),
	'account.updateSettings': z.looseObject({
		data: generalSettingsResourceReply,
	}),
	'account.setTimezone': z.null(),
	'designs.list': z.looseObject({ data: z.array(designPreviewDataReply) }),
	'designs.get': z.looseObject({ url: open }),
	'companies.list': z.looseObject({ data: z.array(open) }),
	'companies.get': z.looseObject({ data: open }),
	'companies.update': map,
	'companies.delete': z.null(),
	'companies.create': map,
	'companies.createUser': z.looseObject({ data: apiUserResourceReply }),
	'tasks.setCompleted': z.looseObject({ data: apiTaskResourceReply }),
	'tasks.list': z.looseObject({
		data: z.array(apiTaskResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'tasks.create': z.looseObject({ data: apiTaskResourceReply }),
	'tasks.get': z.looseObject({ data: apiTaskResourceReply }),
	'tasks.update': z.looseObject({ data: apiTaskResourceReply }),
	'tasks.delete': z.looseObject({ message: open }),
	'tasks.count': z.looseObject({ tasks_count: open }),
	'tasks.addDisposition': z.looseObject({ message: text }),
	'tasks.removeDisposition': z.looseObject({ message: text }),
	'tasks.listDispositions': z.looseObject({
		data: z.array(apiTaskDispositionResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'taskTemplates.list': z.looseObject({
		data: z.array(taskTemplateResourceReply),
	}),
	'taskTemplates.create': z.looseObject({ data: taskTemplateResourceReply }),
	'taskTemplates.update': z.looseObject({ data: taskTemplateResourceReply }),
	'taskTemplates.delete': z.looseObject({ message: open }),
	'companies.listNames': z.looseObject({
		businesses: open.nullish(),
		details: open.nullish(),
	}),
	'team.listMembers': z.looseObject({
		data: z.array(apiUserResourceReply),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				links: z
					.array(
						z.looseObject({
							url: text.nullish(),
							label: open.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
	}),
	'team.createMember': map,
	'templates.listFolders': z.looseObject({ data: z.array(open) }),
	'templates.createFolder': z.looseObject({ data: open }),
	'templates.renameFolder': z.looseObject({ data: open }),
	'templates.deleteFolder': map,
	'templates.list': z.looseObject({
		data: z.array(apiTemplateEventResourceReply),
	}),
	'templates.create': z.looseObject({ data: apiTemplateEventResourceReply }),
	'templates.update': z.looseObject({ data: apiTemplateEventResourceReply }),
	'templates.delete': z.null(),
	'templates.addSmsAttachment': z.looseObject({ template_sms: open }),
	'templates.removeSmsAttachment': z.looseObject({ message: open }),
	'templates.listVoicemails': z.looseObject({ templates: map }),
	'templates.copyVoicemail': z.union([
		z.looseObject({ message: open.nullish() }),
		z.looseObject({
			message: open.nullish(),
			template_voicemail: open.nullish(),
		}),
	]),
	'templates.removeVoicemailRecording': z.looseObject({
		message: open.nullish(),
		template_voicemail: open.nullish(),
	}),
	'pipelines.listStageEvents': z.looseObject({ data: z.array(open) }),
	'pipelines.updateStageEvent': z.looseObject({ data: open }),
	'pipelines.deleteStageEvent': z.looseObject({ message: open }),
	'pipelines.moveStageEvent': z.looseObject({ data: open }),
	'account.get': z.looseObject({ data: apiAuthUserResourceReply }),
	'team.updateMember': z.looseObject({ data: apiUserResourceReply }),
	'team.deleteMember': z.null(),
	'account.deleteAvatar': z.null(),
	'verification.listSubmissions': z.looseObject({
		data: singleBrandSubmissionResourceReply,
	}),
	'verification.submit': z.null(),
	'verification.buyVetting': z.null(),
	'videos.update': z.looseObject({ data: apiVideoResourceReply }),
	'videos.delete': z.looseObject({ message: open }),
	'videos.list': z.looseObject({ data: z.array(apiVideoResourceReply) }),
	'videos.listFolders': z.looseObject({ data: z.array(open) }),
	'videos.createFolder': z.looseObject({ data: open }),
	'videos.renameFolder': z.looseObject({ data: open }),
	'videos.deleteFolder': z.null(),
	'leadWebhooks.list': z.looseObject({ data: z.array(open) }),
	'leadWebhooks.create': z.looseObject({ data: open }),
	'leadWebhooks.get': z.looseObject({ data: open }),
	'leadWebhooks.update': z.looseObject({ data: open }),
	'leadWebhooks.delete': map,
	'leadWebhooks.getOrCreate': z.looseObject({ data: open }),
};
