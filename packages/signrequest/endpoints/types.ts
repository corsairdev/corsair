// Typed contracts for SignRequest. Create and send signature requests, track documents and audit events, and manage teams, templates and callbacks.
import { z } from 'zod';

const outputAuditEvent = z.object({
	domain: z.string().optional(),
	user_uuid: z.string().optional(),
	user_email: z.string().optional(),
	user_ip: z.string().optional(),
	event_type: z.string().optional(),
	status: z.string().optional(),
	timestamp: z.string().optional(),
});
const auditEventsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputAuditEvent),
});
const outputDocumentAttachment = z.object({
	url: z.string().optional(),
	uuid: z.string().optional(),
	name: z.string().nullable().optional(),
	file: z.string().nullable().optional(),
	file_from_content: z.string().nullable().optional(),
	file_from_content_name: z.string().nullable().optional(),
	file_from_url: z.string().nullable().optional(),
	document: z.string(),
});
const documentAttachmentsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputDocumentAttachment),
});
const inputDocumentAttachment = z.strictObject({
	name: z.string().max(255).nullable().optional(),
	file_from_content: z.string().nullable().optional(),
	file_from_content_name: z.string().nullable().optional(),
	file_from_url: z
		.string()
		.max(2100)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.nullable()
		.optional(),
	document: z.string(),
});
const outputExtraDocument = z.object({
	uuid: z.string().optional(),
	name: z.string().optional(),
	status: z.string().optional(),
	status_display: z.string().optional(),
});
const outputDocumentSearchDirect = z.object({
	from_email: z.string().optional(),
	name: z.string().optional(),
	uuid: z.string().optional(),
	who: z.string().optional(),
	status: z.string().optional(),
	created: z.string().optional(),
	autocomplete: z.string().optional(),
	nr_extra_docs: z.string().optional(),
	extra_docs: z.array(outputExtraDocument).optional(),
	signer_emails: z.array(z.string().nullable()).optional(),
	status_display: z.string().optional(),
	created_timestamp: z.int().optional(),
	finished_on_timestamp: z.int().optional(),
	parent_doc: z.string().optional(),
	finished_on: z.string().optional(),
	subdomain: z.string().optional(),
	processing: z.boolean().optional(),
});
const documentsSearchListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputDocumentSearchDirect),
});
const outputDocumentTeam = z.object({
	name: z.string().optional(),
	subdomain: z.string().optional(),
	url: z.string().optional(),
});
const outputUser = z.object({
	email: z.string(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	display_name: z.string().optional(),
});
const outputInlinePrefillTags = z.object({
	external_id: z.string().nullable().optional(),
	text: z.string().nullable().optional(),
	checkbox_value: z.boolean().nullable().optional(),
	date_value: z.string().nullable().optional(),
});
const outputInlineIntegrationData = z.object({
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	integration_data: z.record(z.string(), z.json()).optional(),
});
const outputFileFromSf = z.object({
	object_type: z.string(),
	object_id: z.string(),
	uid: z.string().optional(),
});
const outputRequiredAttachment = z.object({
	name: z.string(),
	uuid: z.string().optional(),
});
const outputSignerInputs = z.object({
	type: z.enum(['s', 'i', 'n', 'd', 't', 'c']).nullable().optional(),
	page_index: z.int(),
	text: z.string().optional(),
	checkbox_value: z.boolean().nullable().optional(),
	date_value: z.string().nullable().optional(),
	external_id: z.string().nullable().optional(),
	placeholder_uuid: z.string().nullable().optional(),
});
const outputSignerAttachment = z.object({
	uuid: z.string().optional(),
	name: z.string().optional(),
	file: z.string().nullable().optional(),
	for_attachment: outputRequiredAttachment.optional(),
});
const outputSigner = z.object({
	email: z.string(),
	display_name: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email_viewed: z.boolean().optional(),
	viewed: z.boolean().optional(),
	signed: z.boolean().optional(),
	downloaded: z.boolean().optional(),
	signed_on: z.string().nullable().optional(),
	needs_to_sign: z.boolean().optional(),
	approve_only: z.boolean().optional(),
	notify_only: z.boolean().optional(),
	in_person: z.boolean().optional(),
	order: z.int().optional(),
	language: z
		.enum([
			'en',
			'en-gb',
			'nl',
			'fr',
			'de',
			'he',
			'da',
			'fi',
			'hu',
			'it',
			'no',
			'pl',
			'pt',
			'es',
			'sv',
			'ru',
			'ja',
		])
		.nullable()
		.optional(),
	force_language: z.boolean().optional(),
	emailed: z.boolean().optional(),
	verify_phone_number: z.string().nullable().optional(),
	verify_bank_account: z.string().nullable().optional(),
	declined: z.boolean().optional(),
	declined_on: z.string().nullable().optional(),
	forwarded: z.boolean().optional(),
	forwarded_on: z.string().nullable().optional(),
	forwarded_to_email: z.string().nullable().optional(),
	forwarded_reason: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	embed_url_user_id: z.string().nullable().optional(),
	inputs: z.array(outputSignerInputs).optional(),
	use_stamp_for_approve_only: z.boolean().nullable().optional(),
	embed_url: z.string().optional(),
	attachments: z.array(outputSignerAttachment).optional(),
	redirect_url: z.string().nullable().optional(),
	redirect_url_declined: z.string().nullable().optional(),
	after_document: z.string().optional(),
	integrations: z.array(outputInlineIntegrationData).optional(),
});
const outputDocumentSignrequest = z.object({
	from_email: z.string().optional(),
	from_email_name: z.string().nullable().optional(),
	is_being_prepared: z.boolean().nullable().optional(),
	prepare_url: z.string().optional(),
	redirect_url: z.string().nullable().optional(),
	redirect_url_declined: z.string().nullable().optional(),
	required_attachments: z.array(outputRequiredAttachment).optional(),
	disable_attachments: z.boolean().optional(),
	disable_text_signatures: z.boolean().optional(),
	disable_text: z.boolean().optional(),
	disable_date: z.boolean().optional(),
	disable_emails: z.boolean().optional(),
	disable_upload_signatures: z.boolean().optional(),
	force_signature_color: z.string().nullable().optional(),
	disable_blockchain_proof: z.boolean().nullable().optional(),
	text_message_verification_locked: z.boolean().nullable().optional(),
	subject: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	who: z.enum(['m', 'mo', 'o']).optional(),
	send_reminders: z.boolean().optional(),
	signers: z.array(outputSigner).optional(),
	uuid: z.string().optional(),
});
const outputDocumentSigningLog = z.object({
	pdf: z.string().nullable().optional(),
});
const outputDocument = z.object({
	url: z.string().optional(),
	team: outputDocumentTeam.optional(),
	uuid: z.string().optional(),
	user: outputUser.nullish(),
	file_as_pdf: z.string().optional(),
	name: z.string().nullable().optional(),
	external_id: z.string().nullable().optional(),

	file: z.string().nullable().optional(),
	file_from_url: z.string().nullable().optional(),
	events_callback_url: z.string().nullable().optional(),
	file_from_content: z.string().nullable().optional(),
	file_from_content_name: z.string().nullable().optional(),
	template: z.string().nullable().optional(),
	prefill_tags: z.array(outputInlinePrefillTags).optional(),
	integrations: z.array(outputInlineIntegrationData).optional(),
	file_from_sf: outputFileFromSf.nullable().optional(),
	auto_delete_days: z.int().nullable().optional(),
	auto_expire_days: z.int().nullable().optional(),
	pdf: z.string().nullable().optional(),
	status: z
		.enum([
			'co',
			'ne',
			'se',
			'vi',
			'si',
			'do',
			'sd',
			'ca',
			'de',
			'ec',
			'es',
			'xp',
		])
		.optional(),
	signrequest: outputDocumentSignrequest.nullish(),
	api_used: z.boolean().optional(),
	signing_log: outputDocumentSigningLog.nullish(),
	attachments: z.array(outputDocumentAttachment).optional(),
	auto_delete_after: z.string().nullable().optional(),
	sandbox: z.boolean().nullable().optional(),
	auto_expire_after: z.string().nullable().optional(),
	processing: z.boolean().optional(),
	short_id: z.string().optional(),
});
const documentsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputDocument),
});
const inputInlinePrefillTags = z.strictObject({
	external_id: z.string().max(255).nullable().optional(),
	text: z.string().nullable().optional(),
	checkbox_value: z.boolean().nullable().optional(),
	date_value: z.string().nullable().optional(),
});
const inputInlineIntegrationData = z.strictObject({
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	integration_data: z.record(z.string(), z.json()).optional(),
});
const inputFileFromSf = z.strictObject({
	object_type: z.string().min(1),
	object_id: z.string().min(1),
	uid: z.string().min(1).optional(),
});
const inputDocument = z
	.strictObject({
		frontend_id: z.string().max(255).nullish(),
		name: z.string().max(255).nullable().optional(),
		external_id: z.string().max(255).nullable().optional(),
		file_from_url: z
			.string()
			.max(2100)
			.refine(
				(value) => z.url({ protocol: /^https$/ }).safeParse(value).success,
			)
			.nullable()
			.optional(),
		events_callback_url: z
			.string()
			.max(2100)
			.refine(
				(value) => z.url({ protocol: /^https$/ }).safeParse(value).success,
			)
			.nullable()
			.optional(),
		file_from_content: z.string().nullable().optional(),
		file_from_content_name: z.string().nullable().optional(),
		template: z.string().nullable().optional(),
		prefill_tags: z.array(inputInlinePrefillTags).optional(),
		integrations: z.array(inputInlineIntegrationData).optional(),
		file_from_sf: inputFileFromSf.nullable().optional(),
		auto_delete_days: z.int().min(1).max(730).nullable().optional(),
		auto_expire_days: z.int().min(1).max(730).nullable().optional(),
	})
	.refine((v) =>
		Boolean(
			v.file_from_url || v.template || v.file_from_content || v.file_from_sf,
		),
	);
const outputDocumentSchema25 = z
	.object({
		url: z.string().optional(),
		team: outputDocumentTeam.optional(),
		uuid: z.string().optional(),
		user: outputUser.nullish(),
		file_as_pdf: z.string().optional(),
		name: z.string().nullable().optional(),
		external_id: z.string().nullable().optional(),

		file: z.string().nullable().optional(),
		file_from_url: z.string().nullable().optional(),
		events_callback_url: z.string().nullable().optional(),
		file_from_content: z.string().nullable().optional(),
		file_from_content_name: z.string().nullable().optional(),
		template: z.string().nullable().optional(),
		prefill_tags: z.array(outputInlinePrefillTags).optional(),
		integrations: z.array(outputInlineIntegrationData).optional(),
		file_from_sf: outputFileFromSf.nullable().optional(),
		auto_delete_days: z.int().nullable().optional(),
		auto_expire_days: z.int().nullable().optional(),
		pdf: z.string().nullable().optional(),
		status: z
			.enum([
				'co',
				'ne',
				'se',
				'vi',
				'si',
				'do',
				'sd',
				'ca',
				'de',
				'ec',
				'es',
				'xp',
			])
			.optional(),
		signrequest: outputDocumentSignrequest.nullish(),
		api_used: z.boolean().optional(),
		signing_log: outputDocumentSigningLog.nullish(),
		attachments: z.array(outputDocumentAttachment).optional(),
		auto_delete_after: z.string().nullable().optional(),
		sandbox: z.boolean().nullable().optional(),
		auto_expire_after: z.string().nullable().optional(),
		processing: z.boolean().optional(),
		short_id: z.string().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const outputEventEventType = z.enum([
	'convert_error',
	'converted',
	'sending_error',
	'sent',
	'declined',
	'cancelled',
	'expired',
	'signed',
	'viewed',
	'downloaded',
	'signer_signed',
	'signer_email_bounced',
	'signer_viewed_email',
	'signer_viewed',
	'signer_forwarded',
	'signer_downloaded',
	'signrequest_received',
]);
const outputEvent = z.object({
	uuid: z.string().optional(),
	status: z.enum(['ok', 'error']).optional(),
	event_type: outputEventEventType.optional(),
	delivered: z.boolean().optional(),
	delivered_on: z.string().nullable().optional(),
	callback_status_code: z.int().nullable().optional(),
	timestamp: z.string().optional(),
	team: outputDocumentTeam.optional(),
	document: outputDocument.nullish(),
	signer: outputSigner.nullish(),
});
const eventsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputEvent),
});
const outputEventSchema29 = z
	.object({
		uuid: z.string().optional(),
		status: z.enum(['ok', 'error']).optional(),
		event_type: outputEventEventType.optional(),
		delivered: z.boolean().optional(),
		delivered_on: z.string().nullable().optional(),
		callback_status_code: z.int().nullable().optional(),
		timestamp: z.string().optional(),
		team: outputDocumentTeam.optional(),
		document: outputDocument.nullish(),
		signer: outputSigner.nullish(),
	})
	.refine((item) => Object.keys(item).length > 0);
const inputRequiredAttachment = z.strictObject({
	name: z.string().min(1).max(255),
});
const inputSigner = z.strictObject({
	email: z.string().min(1).max(255).email(),
	first_name: z.string().max(255).optional(),
	last_name: z.string().max(255).optional(),
	needs_to_sign: z.boolean().optional(),
	approve_only: z.boolean().optional(),
	notify_only: z.boolean().optional(),
	in_person: z.boolean().optional(),
	order: z.int().min(0).max(2147483647).optional(),
	language: z
		.enum([
			'en',
			'en-gb',
			'nl',
			'fr',
			'de',
			'he',
			'da',
			'fi',
			'hu',
			'it',
			'no',
			'pl',
			'pt',
			'es',
			'sv',
			'ru',
			'ja',
		])
		.nullable()
		.optional(),
	force_language: z.boolean().optional(),
	verify_phone_number: z.string().max(255).nullable().optional(),
	verify_bank_account: z.string().max(255).nullable().optional(),
	embed_url_user_id: z.string().max(255).nullable().optional(),
	use_stamp_for_approve_only: z.boolean().nullable().optional(),
	redirect_url: z.string().max(2100).nullable().optional(),
	redirect_url_declined: z.string().max(2100).nullable().optional(),
	after_document: z.string().optional(),
	integrations: z.array(inputInlineIntegrationData).optional(),
	password: z.string().min(1).optional(),
});
const inputSignRequestQuickCreate = z
	.strictObject({
		from_email: z.string().min(1).max(255).email().optional(),
		from_email_name: z.string().max(255).nullable().optional(),
		is_being_prepared: z.boolean().nullable().optional(),
		redirect_url: z.string().max(2100).nullable().optional(),
		redirect_url_declined: z.string().max(2100).nullable().optional(),
		required_attachments: z.array(inputRequiredAttachment).optional(),
		disable_attachments: z.boolean().optional(),
		disable_text_signatures: z.boolean().optional(),
		disable_text: z.boolean().optional(),
		disable_date: z.boolean().optional(),
		disable_emails: z.boolean().optional(),
		disable_upload_signatures: z.boolean().optional(),
		force_signature_color: z.string().max(100).nullable().optional(),
		disable_blockchain_proof: z.boolean().nullable().optional(),
		text_message_verification_locked: z.boolean().nullable().optional(),
		subject: z.string().max(512).nullable().optional(),
		message: z.string().nullable().optional(),
		who: z.enum(['m', 'mo', 'o']).nullable().optional(),
		send_reminders: z.boolean().optional(),
		signers: z.array(inputSigner),
		integration: z
			.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
			.nullable()
			.optional(),
		integration_data: z.record(z.string(), z.json()).nullable().optional(),
		name: z.string().max(255).nullable().optional(),
		external_id: z.string().max(255).nullable().optional(),
		frontend_id: z.string().max(255).nullable().optional(),
		file_from_url: z
			.string()
			.max(2100)
			.refine(
				(value) => z.url({ protocol: /^https$/ }).safeParse(value).success,
			)
			.nullable()
			.optional(),
		events_callback_url: z
			.string()
			.max(2100)
			.refine(
				(value) => z.url({ protocol: /^https$/ }).safeParse(value).success,
			)
			.nullable()
			.optional(),
		file_from_content: z.string().nullable().optional(),
		file_from_content_name: z.string().nullable().optional(),
		template: z.string().nullable().optional(),
		prefill_tags: z.array(inputInlinePrefillTags).optional(),
		integrations: z.array(inputInlineIntegrationData).optional(),
		file_from_sf: inputFileFromSf.nullable().optional(),
		auto_delete_days: z.int().min(1).max(730).nullable().optional(),
		auto_expire_days: z.int().min(1).max(730).nullable().optional(),
	})
	.refine((v) =>
		Boolean(
			v.file_from_url || v.template || v.file_from_content || v.file_from_sf,
		),
	);
const outputSignRequestQuickCreate = z.object({
	from_email: z.string().optional(),
	from_email_name: z.string().nullable().optional(),
	is_being_prepared: z.boolean().nullable().optional(),
	prepare_url: z.string().optional(),
	redirect_url: z.string().nullable().optional(),
	redirect_url_declined: z.string().nullable().optional(),
	required_attachments: z.array(outputRequiredAttachment).optional(),
	disable_attachments: z.boolean().optional(),
	disable_text_signatures: z.boolean().optional(),
	disable_text: z.boolean().optional(),
	disable_date: z.boolean().optional(),
	disable_emails: z.boolean().optional(),
	disable_upload_signatures: z.boolean().optional(),
	force_signature_color: z.string().nullable().optional(),
	disable_blockchain_proof: z.boolean().nullable().optional(),
	text_message_verification_locked: z.boolean().nullable().optional(),
	subject: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	who: z.enum(['m', 'mo', 'o']).nullable().optional(),
	send_reminders: z.boolean().optional(),
	signers: z.array(outputSigner),
	uuid: z.string().optional(),
	url: z.string().optional(),
	document: z.string().optional(),
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	integration_data: z.record(z.string(), z.json()).nullable().optional(),
	name: z.string().nullable().optional(),
	external_id: z.string().nullable().optional(),

	file: z.string().nullable().optional(),
	file_from_url: z.string().nullable().optional(),
	events_callback_url: z.string().nullable().optional(),
	file_from_content: z.string().nullable().optional(),
	file_from_content_name: z.string().nullable().optional(),
	template: z.string().nullable().optional(),
	prefill_tags: z.array(outputInlinePrefillTags).optional(),
	integrations: z.array(outputInlineIntegrationData).optional(),
	file_from_sf: outputFileFromSf.nullable().optional(),
	auto_delete_days: z.int().nullable().optional(),
	auto_expire_days: z.int().nullable().optional(),
});
const outputSignRequest = z.object({
	from_email: z.string().optional(),
	from_email_name: z.string().nullable().optional(),
	is_being_prepared: z.boolean().nullable().optional(),
	prepare_url: z.string().optional(),
	redirect_url: z.string().nullable().optional(),
	redirect_url_declined: z.string().nullable().optional(),
	required_attachments: z.array(outputRequiredAttachment).optional(),
	disable_attachments: z.boolean().optional(),
	disable_text_signatures: z.boolean().optional(),
	disable_text: z.boolean().optional(),
	disable_date: z.boolean().optional(),
	disable_emails: z.boolean().optional(),
	disable_upload_signatures: z.boolean().optional(),
	force_signature_color: z.string().nullable().optional(),
	disable_blockchain_proof: z.boolean().nullable().optional(),
	text_message_verification_locked: z.boolean().nullable().optional(),
	subject: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	who: z.enum(['m', 'mo', 'o']).nullable().optional(),
	send_reminders: z.boolean().optional(),
	signers: z.array(outputSigner),
	uuid: z.string().optional(),
	url: z.string().optional(),
	document: z.string(),
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	integration_data: z.record(z.string(), z.json()).nullable().optional(),
});
const signrequestsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputSignRequest),
});
const inputSignRequest = z.strictObject({
	from_email: z.string().min(1).max(255).email().optional(),
	from_email_name: z.string().max(255).nullable().optional(),
	is_being_prepared: z.boolean().nullable().optional(),
	redirect_url: z.string().max(2100).nullable().optional(),
	redirect_url_declined: z.string().max(2100).nullable().optional(),
	required_attachments: z.array(inputRequiredAttachment).optional(),
	disable_attachments: z.boolean().optional(),
	disable_text_signatures: z.boolean().optional(),
	disable_text: z.boolean().optional(),
	disable_date: z.boolean().optional(),
	disable_emails: z.boolean().optional(),
	disable_upload_signatures: z.boolean().optional(),
	force_signature_color: z.string().max(100).nullable().optional(),
	disable_blockchain_proof: z.boolean().nullable().optional(),
	text_message_verification_locked: z.boolean().nullable().optional(),
	subject: z.string().max(512).nullable().optional(),
	message: z.string().nullable().optional(),
	who: z.enum(['m', 'mo', 'o']).nullable().optional(),
	send_reminders: z.boolean().optional(),
	signers: z.array(inputSigner),
	document: z.string(),
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	integration_data: z.record(z.string(), z.json()).nullable().optional(),
});
const signrequestsCancelSignrequestResult = z.object({
	detail: z.enum(['OK']),
	cancelled: z.boolean(),
});
const inputForwardSigner = z.strictObject({
	signer_email_to_forward: z.string().min(1).email(),
	signer_email_to_forward_to: z.string().min(1).email(),
	forwarded_reason: z.string().min(1).max(1000).optional(),
});
const signrequestsResendSignrequestEmailResult = z.object({
	detail: z.enum(['OK']),
});
const outputTeamMember = z.object({
	uuid: z.string().optional(),
	url: z.string().optional(),
	user: outputUser.nullish(),
	team: outputDocumentTeam.optional(),
	is_admin: z.boolean().optional(),
	is_active: z.boolean().optional(),
	is_owner: z.boolean().optional(),
});
const teamMembersListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputTeamMember),
});
const outputTeamMemberSchema42 = z
	.object({
		uuid: z.string().optional(),
		url: z.string().optional(),
		user: outputUser.nullish(),
		team: outputDocumentTeam.optional(),
		is_admin: z.boolean().optional(),
		is_active: z.boolean().optional(),
		is_owner: z.boolean().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const outputInlineTeamMember = z.object({
	uuid: z.string().optional(),
	url: z.string().optional(),
	user: outputUser.nullish(),
	is_admin: z.boolean().optional(),
	is_active: z.boolean().optional(),
	is_owner: z.boolean().optional(),
});
const outputTeam = z.object({
	name: z.string(),
	subdomain: z.string(),
	url: z.string().optional(),
	logo: z.string().nullable().optional(),
	phone: z.string().optional(),
	primary_color: z.string().optional(),
	events_callback_url: z.string().nullable().optional(),
	documents_as_attachments: z.boolean().nullable().optional(),
	members: z.array(outputInlineTeamMember).optional(),
	delete_after: z.string().nullable().optional(),
	sandbox: z.boolean().optional(),
});
const teamsListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputTeam),
});
const inputTeam = z.strictObject({
	name: z.string().min(1).max(100),
	subdomain: z.string().min(1).max(100),
	phone: z.string().max(100).optional(),
	primary_color: z.string().max(100).optional(),
	events_callback_url: z
		.string()
		.max(2100)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.nullable()
		.optional(),
	documents_as_attachments: z.boolean().nullable().optional(),
});
const inputInviteMember = z.strictObject({
	email: z.string().min(1).email(),
	is_admin: z.boolean().optional(),
	is_owner: z.boolean().optional(),
});
const outputInviteMember = z.object({
	email: z.string(),
	is_admin: z.boolean().optional(),
	is_owner: z.boolean().optional(),
});
const outputPlaceholder = z.object({
	uuid: z.string().optional(),
	type: z.enum(['s', 'i', 'n', 'd', 't', 'c']).optional(),
	page_index: z.int(),
	prefill: z.boolean(),
	text: z.string().nullable().optional(),
	checkbox_value: z.boolean().nullable().optional(),
	date_value: z.string().nullable().optional(),
	external_id: z.string().nullable().optional(),
});
const outputDocumentSignerTemplateConf = z.object({
	signer_index: z.int().optional(),
	needs_to_sign: z.boolean().optional(),
	approve_only: z.boolean().optional(),
	notify_only: z.boolean().optional(),
	in_person: z.boolean().optional(),
	order: z.int().optional(),
	placeholders: z.array(outputPlaceholder).optional(),
});
const outputTemplate = z.object({
	url: z.string().optional(),
	name: z.string().optional(),
	uuid: z.string().optional(),
	user: outputUser.nullish(),
	team: outputDocumentTeam.optional(),
	who: z.enum(['m', 'mo', 'o']).optional(),
	signers: z.array(outputDocumentSignerTemplateConf).optional(),
});
const templatesListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputTemplate),
});
const outputTemplateSchema53 = z
	.object({
		url: z.string().optional(),
		name: z.string().optional(),
		uuid: z.string().optional(),
		user: outputUser.nullish(),
		team: outputDocumentTeam.optional(),
		who: z.enum(['m', 'mo', 'o']).optional(),
		signers: z.array(outputDocumentSignerTemplateConf).optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const outputWebhookSubscriptionEventType = z.enum([
	'convert_error',
	'converted',
	'sending_error',
	'sent',
	'declined',
	'cancelled',
	'expired',
	'signed',
	'viewed',
	'downloaded',
	'signer_signed',
	'signer_email_bounced',
	'signer_viewed_email',
	'signer_viewed',
	'signer_forwarded',
	'signer_downloaded',
	'signrequest_received',
	'login_failed',
	'login_successful',
	'password_reset_request_sent',
	'password_reset_request_error',
]);
const outputWebhookSubscription = z.object({
	url: z.string().optional(),
	uuid: z.string().optional(),
	name: z.string().nullable().optional(),
	event_type: outputWebhookSubscriptionEventType,
	callback_url: z.string(),
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
	team: outputDocumentTeam.optional(),
	created: z.string().optional(),
});
const webhooksListResult = z.object({
	count: z.int(),
	next: z.string().nullable().optional(),
	previous: z.string().nullable().optional(),
	results: z.array(outputWebhookSubscription),
});
const inputWebhookSubscription = z.strictObject({
	name: z.string().max(255).nullable().optional(),
	event_type: outputWebhookSubscriptionEventType,
	callback_url: z
		.string()
		.min(1)
		.max(2100)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success),
	integration: z
		.enum(['mfiles', 'salesforce', 'formdesk', 'zapier', 'microsoft-flow'])
		.nullable()
		.optional(),
});
export const signrequestEndpointInputSchemas = {
	'auditEvents.list': z.strictObject({
		page: z.int().optional(),
		limit: z.int().optional(),
		user_email: z.string().optional(),
		user_ip: z.string().optional(),
		event_type: z.string().optional(),
		status: z.string().optional(),
		timestamp__date__lt: z.string().optional(),
		timestamp__date__lte: z.string().optional(),
		timestamp__date__gt: z.string().optional(),
		timestamp__date__gte: z.string().optional(),
	}),
	'documentAttachments.list': z.strictObject({
		document__uuid: z.string().optional(),
		document__external_id: z.string().optional(),
		created: z.string().optional(),
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'documentAttachments.create': z.strictObject({
		body: inputDocumentAttachment,
	}),
	'documentAttachments.get': z.strictObject({ uuid: z.string() }),
	'documentsSearch.list': z.strictObject({
		page: z.int().optional(),
		limit: z.int().optional(),
		q: z.string().optional(),
		autocomplete: z.string().optional(),
		name: z.string().optional(),
		subdomain: z.string().optional(),
		signer_emails: z.string().optional(),
		status: z.string().optional(),
		who: z.string().optional(),
		format: z.literal('json').optional(),
		signer_data: z.number().optional(),
	}),
	'documents.list': z.strictObject({
		external_id: z.string().optional(),
		signrequest__who: z.string().optional(),
		signrequest__from_email: z.string().optional(),
		status: z.string().optional(),
		user__email: z.string().optional(),
		user__first_name: z.string().optional(),
		user__last_name: z.string().optional(),
		created: z.string().optional(),
		modified: z.string().optional(),
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'documents.create': z.strictObject({ body: inputDocument }),
	'documents.get': z.strictObject({ uuid: z.string() }),
	'documents.delete': z.strictObject({ uuid: z.string() }),
	'events.list': z.strictObject({
		document__uuid: z.string().optional(),
		document__external_id: z.string().optional(),
		document__signrequest__who: z.string().optional(),
		document__signrequest__from_email: z.string().optional(),
		document__status: z.string().optional(),
		document__user__email: z.string().optional(),
		document__user__first_name: z.string().optional(),
		document__user__last_name: z.string().optional(),
		delivered: z.string().optional(),
		delivered_on: z.string().optional(),
		timestamp: z.string().optional(),
		status: z.string().optional(),
		event_type: z.string().optional(),
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'events.get': z.strictObject({ uuid: z.string() }),
	'signrequestQuickCreate.create': z.strictObject({
		body: inputSignRequestQuickCreate,
	}),
	'signrequests.list': z.strictObject({
		who: z.string().optional(),
		from_email: z.string().optional(),
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'signrequests.create': z.strictObject({ body: inputSignRequest }),
	'signrequests.get': z.strictObject({ uuid: z.string() }),
	'signrequests.cancelSignrequest': z.strictObject({ uuid: z.string() }),
	'signrequests.forwardSigner': z.strictObject({
		uuid: z.string(),
		body: inputForwardSigner,
	}),
	'signrequests.resendSignrequestEmail': z.strictObject({ uuid: z.string() }),
	'teamMembers.list': z.strictObject({
		is_active: z.string().optional(),
		is_owner: z.string().optional(),
		is_admin: z.string().optional(),
		user__email: z.string().optional(),
		user__first_name: z.string().optional(),
		user__last_name: z.string().optional(),
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'teamMembers.get': z.strictObject({ uuid: z.string() }),
	'teams.list': z.strictObject({
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'teams.create': z.strictObject({ body: inputTeam }),
	'teams.get': z.strictObject({ subdomain: z.string() }),
	'teams.partialUpdate': z.strictObject({
		subdomain: z.string(),
		body: inputTeam
			.partial()
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'teams.delete': z.strictObject({ subdomain: z.string() }),
	'teams.inviteMember': z.strictObject({
		subdomain: z.string(),
		body: inputInviteMember,
	}),
	'templates.list': z.strictObject({
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'templates.get': z.strictObject({ uuid: z.string() }),
	'webhooks.list': z.strictObject({
		page: z.int().optional(),
		limit: z.int().optional(),
	}),
	'webhooks.create': z.strictObject({ body: inputWebhookSubscription }),
	'webhooks.get': z.strictObject({ uuid: z.string() }),
	'webhooks.update': z.strictObject({
		uuid: z.string(),
		body: inputWebhookSubscription,
	}),
	'webhooks.partialUpdate': z.strictObject({
		uuid: z.string(),
		body: inputWebhookSubscription
			.partial()
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'webhooks.delete': z.strictObject({ uuid: z.string() }),
};
export const signrequestEndpointOutputSchemas = {
	'auditEvents.list': auditEventsListResult,
	'documentAttachments.list': documentAttachmentsListResult,
	'documentAttachments.create': outputDocumentAttachment,
	'documentAttachments.get': outputDocumentAttachment,
	'documentsSearch.list': documentsSearchListResult,
	'documents.list': documentsListResult,
	'documents.create': outputDocumentSchema25,
	'documents.get': outputDocumentSchema25,
	'documents.delete': z.object({ status: z.literal(204) }),
	'events.list': eventsListResult,
	'events.get': outputEventSchema29,
	'signrequestQuickCreate.create': outputSignRequestQuickCreate,
	'signrequests.list': signrequestsListResult,
	'signrequests.create': outputSignRequest,
	'signrequests.get': outputSignRequest,
	'signrequests.cancelSignrequest': signrequestsCancelSignrequestResult,
	'signrequests.forwardSigner': outputSignRequest,
	'signrequests.resendSignrequestEmail':
		signrequestsResendSignrequestEmailResult,
	'teamMembers.list': teamMembersListResult,
	'teamMembers.get': outputTeamMemberSchema42,
	'teams.list': teamsListResult,
	'teams.create': outputTeam,
	'teams.get': outputTeam,
	'teams.partialUpdate': outputTeam,
	'teams.delete': z.object({ status: z.literal(204) }),
	'teams.inviteMember': outputInviteMember,
	'templates.list': templatesListResult,
	'templates.get': outputTemplateSchema53,
	'webhooks.list': webhooksListResult,
	'webhooks.create': outputWebhookSubscription,
	'webhooks.get': outputWebhookSubscription,
	'webhooks.update': outputWebhookSubscription,
	'webhooks.partialUpdate': outputWebhookSubscription,
	'webhooks.delete': z.object({ status: z.literal(204) }),
};
