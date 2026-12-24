import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const callback = z
	.url()
	.refine((v) => v.startsWith('https://'), 'Use an https address');
const outTestResponse = z.looseObject({
	user_id: reference.nullish(),
	entity_id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	entity_name: z.string().nullish(),
});
const outEntityCustomEmailDomainRuleResponse = z.looseObject({
	match: z.string().nullish(),
	send_domain: z.string().nullish(),
});
const outEntityReminderEntryResponse = z.looseObject({
	days: numeric.nullish(),
});
const outEntityDocumentTypeRemindersResponse = z.looseObject({
	expiry: z
		.looseObject({
			enabled: z.boolean().nullish(),
			reminders: z.array(outEntityReminderEntryResponse).nullish(),
		})
		.nullish(),
	renewal: z
		.looseObject({
			enabled: z.boolean().nullish(),
			reminders: z.array(outEntityReminderEntryResponse).nullish(),
		})
		.nullish(),
	document_type: z.string().nullish(),
});
const outEntityResponse = z.looseObject({
	entity: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			company_name: z.string().nullish(),
			country_code: z.string().nullish(),
			timezone: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			datacenter_id: reference.nullish(),
			datacenter_region: z.string().nullish(),
			app_mode: z.string().nullish(),
			theme_id: reference.nullish(),
			address: z.string().nullish(),
			zip: z.string().nullish(),
			state: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			phone: z.string().nullish(),
			fax: z.string().nullish(),
			website: z.string().nullish(),
			email: z.string().nullish(),
			registered_number: z.string().nullish(),
			logo_url: z.string().nullish(),
			sub_domain: z.string().nullish(),
			custom_domain: z.string().nullish(),
			default_expiration_days: numeric.nullish(),
			document_reject_reason: z.boolean().nullish(),
			document_download: z.boolean().nullish(),
			document_unique_id: reference.nullish(),
			is_selfsign: z.boolean().nullish(),
			is_signing_biometric: z.boolean().nullish(),
			is_signing_initials: z.boolean().nullish(),
			is_signing_forward: z.boolean().nullish(),
			is_signing_write: z.boolean().nullish(),
			is_signing_linkedin: z.boolean().nullish(),
			is_signing_eid: z.boolean().nullish(),
			is_esign_consent: z.boolean().nullish(),
			verify_sms_sign: z.boolean().nullish(),
			verify_sms_open: z.boolean().nullish(),
			custom_fingerprint: numeric.nullish(),
			sign_copy_email: z.string().nullish(),
			sign_redirect: z.string().nullish(),
			email_send_template_id: reference.nullish(),
			email_send_subject: z.string().nullish(),
			email_send_message: z.string().nullish(),
			email_notification_template_id: reference.nullish(),
			email_reminder_subject: z.string().nullish(),
			email_reminder_message: z.string().nullish(),
			email_signed_subject: z.string().nullish(),
			email_signed_message: z.string().nullish(),
			email_footer_text: z.string().nullish(),
			email_sender_name: z.string().nullish(),
			email_sender_address: z.string().nullish(),
			sms_reminder_text: z.string().nullish(),
			sms_sending_text: z.string().nullish(),
			sms_sender: z.string().nullish(),
			auto_comment_text: z.string().nullish(),
			auto_comment_email: z.string().nullish(),
			is_auto_comment_email: z.union([z.boolean(), z.string()]).nullish(),
			is_disable_comment: z.boolean().nullish(),
			is_auto_comment: z.union([z.boolean(), z.string()]).nullish(),
			is_sms_sending: z.union([z.boolean(), z.string()]).nullish(),
			is_sms_reminder: z.union([z.boolean(), z.string()]).nullish(),
			is_reminder_sending: z.boolean().nullish(),
			is_identify_recipient: z.boolean().nullish(),
			reminder_opened: z.boolean().nullish(),
			reminder_opened_days: numeric.nullish(),
			reminder_signed: z.boolean().nullish(),
			reminder_signed_days: numeric.nullish(),
			reminder_repeat: z.boolean().nullish(),
			reminder_repeat_days: numeric.nullish(),
			reminder_expiration: z.boolean().nullish(),
			reminder_expiration_days: numeric.nullish(),
			reminder_weekend: z.boolean().nullish(),
			notification_email: z.boolean().nullish(),
			notification_opened: z.boolean().nullish(),
			notification_viewed: z.boolean().nullish(),
			notification_reviewed: z.boolean().nullish(),
			notification_commented: z.boolean().nullish(),
			notification_signed: z.boolean().nullish(),
			notification_rejected: z.boolean().nullish(),
			notification_bounced: z.boolean().nullish(),
			notification_downloaded: z.boolean().nullish(),
			notification_printed: z.boolean().nullish(),
			notification_expired: z.boolean().nullish(),
			notification_attachment: z.boolean().nullish(),
			notification_forwarded: z.boolean().nullish(),
			security_encryption: z.boolean().nullish(),
			security_password: z.boolean().nullish(),
			security_restrict: z.boolean().nullish(),
			data_visibility_mode: z.string().nullish(),
			security_twofactor: numeric.nullish(),
			security_sso: z.boolean().nullish(),
			security_attachment: z.boolean().nullish(),
			security_certificate: z.boolean().nullish(),
			security_social: z.boolean().nullish(),
			security_sms: z.boolean().nullish(),
			security_signedattachment: z.boolean().nullish(),
			security_share: z.boolean().nullish(),
			security_obfuscate: z.boolean().nullish(),
			remove_inactive: z.boolean().nullish(),
			remove_inactive_months: numeric.nullish(),
			remove_signed: z.boolean().nullish(),
			remove_signed_months: numeric.nullish(),
			remove_notification_email: z.string().nullish(),
			remove_consent: z.boolean().nullish(),
			remove_consent_text: z.string().nullish(),
			tracking_consent: z.boolean().nullish(),
			tracking_consent_text: z.string().nullish(),
			plan: z.string().nullish(),
			billing_currency: z.string().nullish(),
			billing_frequency: z.string().nullish(),
			billing_company: z.string().nullish(),
			billing_address: z.string().nullish(),
			billing_zip: z.string().nullish(),
			billing_state: z.string().nullish(),
			billing_city: z.string().nullish(),
			billing_country: z.string().nullish(),
			billing_reference: z.string().nullish(),
			billing_email: z.string().nullish(),
			billing_vat: z.string().nullish(),
			marked_for_delete: z.boolean().nullish(),
			parent_entity_id: reference.nullish(),
			settings: z
				.looseObject({
					block_qualified_electronic_signature: z.boolean().nullish(),
					contextual_commenting: z.boolean().nullish(),
					redlining: z
						.looseObject({
							recipient_suggestions: z.boolean().nullish(),
							internal_suggestions: z.boolean().nullish(),
						})
						.nullish(),
					immutable_settings: z
						.looseObject({ verify_sms_open: z.boolean().nullish() })
						.nullish(),
					custom_email_domains: z.array(z.string()).nullish(),
					custom_email_domain_rules: z
						.array(outEntityCustomEmailDomainRuleResponse)
						.nullish(),
					bcc_email_addresses: z.array(z.string()).nullish(),
					organization_wide_saml: z.boolean().nullish(),
					api_saml_access: z.boolean().nullish(),
					qes_visual_stamp: z.boolean().nullish(),
					company_description: z.string().nullish(),
					signing_domain: z.string().nullish(),
					dealroom_domain: z.string().nullish(),
					lobby_branding_settings: z
						.looseObject({
							mode: z.string().nullish(),
							background_primary: z
								.looseObject({
									background_type: z.string().nullish(),
									background_gradient_color_one: z.string().nullish(),
									background_gradient_color_two: z.string().nullish(),
									background_gradient_lightness: numeric.nullish(),
									background_image: z.string().nullish(),
								})
								.nullish(),
							background_secondary: z
								.looseObject({
									background_type: z.string().nullish(),
									background_gradient_color_one: z.string().nullish(),
									background_gradient_color_two: z.string().nullish(),
									background_gradient_lightness: numeric.nullish(),
									background_image: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					document_render_settings: z
						.looseObject({
							obfuscate_ip_address: z.boolean().nullish(),
							obfuscate_email_address: z.boolean().nullish(),
							exclude_audit_log: z.boolean().nullish(),
							exclude_comments: z.boolean().nullish(),
							hide_personal_number: z.boolean().nullish(),
						})
						.nullish(),
					block_external_eid_signature: z.boolean().nullish(),
					block_signed_attachments_for_recipient: z.boolean().nullish(),
					block_recipient_invite: z.boolean().nullish(),
					default_signing_method: z.string().nullish(),
					bank_id_sign_message_preset: z.string().nullish(),
					default_price_book_id: reference.nullish(),
					data_removal: z
						.looseObject({
							inactive_documents: z
								.looseObject({
									enabled: z.boolean().nullish(),
									after_days: numeric.nullish(),
								})
								.nullish(),
							signed_documents: z
								.looseObject({
									enabled: z.boolean().nullish(),
									after_days: numeric.nullish(),
								})
								.nullish(),
							inactive_contacts: z
								.looseObject({
									enabled: z.boolean().nullish(),
									after_days: numeric.nullish(),
								})
								.nullish(),
							notification_email: z.string().nullish(),
						})
						.nullish(),
					remove_inactive_contacts: z.boolean().nullish(),
					remove_inactive_contacts_months: numeric.nullish(),
					document_creation_policy: z
						.looseObject({
							block_creation_without_template: z.boolean().nullish(),
							block_template_creation: z.boolean().nullish(),
						})
						.nullish(),
					deletion_restrictions: z
						.looseObject({ documents: z.boolean().nullish() })
						.nullish(),
					show_verified_identities_in_timeline: z.boolean().nullish(),
					contact_creation_policy: z
						.looseObject({ block_auto_creation: z.boolean().nullish() })
						.nullish(),
					internal_reminders: z
						.looseObject({
							default_rules: z
								.looseObject({
									expiry: z
										.looseObject({
											enabled: z.boolean().nullish(),
											reminders: z
												.array(outEntityReminderEntryResponse)
												.nullish(),
										})
										.nullish(),
									renewal: z
										.looseObject({
											enabled: z.boolean().nullish(),
											reminders: z
												.array(outEntityReminderEntryResponse)
												.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							by_type: z
								.array(outEntityDocumentTypeRemindersResponse)
								.nullish(),
						})
						.nullish(),
					deals_terminology: z.string().nullish(),
					sales_process_setup: z
						.looseObject({
							last_step: numeric.nullish(),
							completed_at: numeric.nullish(),
						})
						.nullish(),
					data_visibility_mode: z.string().nullish(),
					notifications: z
						.looseObject({
							allow_user_override: z.boolean().nullish(),
							notification_document_signed_email: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			default_email_send_subject: z.string().nullish(),
			default_email_send_message: z.string().nullish(),
		})
		.nullish(),
});
const outFeatureResponse = z.looseObject({
	name: z.string().nullish(),
	id: reference.nullish(),
	type: z.string().nullish(),
	active: z.boolean().nullish(),
	quantity_settings: z
		.looseObject({
			max_quantity: numeric.nullish(),
			unlimited: z.boolean().nullish(),
		})
		.nullish(),
});
const outDocumentListRecipientDto = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	thumb_url: z.string().nullish(),
	status: z.string().nullish(),
	role: z.string().nullish(),
	company_name: z.string().nullish(),
	note: z.string().nullish(),
	company_number: z.string().nullish(),
	recipient_status: z.string().nullish(),
});
const outDocumentListItemDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	external_id: reference.nullish(),
	envelope_id: reference.nullish(),
	is_private: z.boolean().nullish(),
	is_signing: z.boolean().nullish(),
	company_name: z.string().nullish(),
	user_id: reference.nullish(),
	sender_name: z.string().nullish(),
	sender_thumb: z.string().nullish(),
	status: z.string().nullish(),
	role: z.string().nullish(),
	value: numeric.nullish(),
	tags: z.string().nullish(),
	sign_date: z.string().nullish(),
	expiration_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	recipients: z.array(outDocumentListRecipientDto).nullish(),
	thumb_url: z.string().nullish(),
});
const outDocumentSigningGroupDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
	requiredSignatures: numeric.nullish(),
});
const outDocumentRecipient = z.looseObject({
	fullname: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	mobile: z.string().nullish(),
	thumb_url: z.string().nullish(),
	role: z.string().nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	order_num: z.string().nullish(),
	note: z.string().nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	settings: z
		.looseObject({
			show_ssn_permission: z.boolean().nullish(),
			exclude_verified_eid_signature: z.boolean().nullish(),
			redact_date_of_birth: z.boolean().nullish(),
			qes_allowed_methods: z.array(z.string()).nullish(),
			signing_group_id: reference.nullish(),
		})
		.nullish(),
});
const outDocumentPageDto = z.looseObject({
	page_id: reference.nullish(),
	block_hash: z.union([z.string(), numeric]).nullish(),
	video_hash: z.union([z.string(), numeric]).nullish(),
	page_type: numeric.nullish(),
	page_type_name: z.string().nullish(),
	page_width: numeric.nullish(),
	page_height: numeric.nullish(),
	page_num: numeric.nullish(),
	cropBoxW: numeric.nullish(),
	cropBoxH: numeric.nullish(),
	page_time: numeric.nullish(),
	order_num: numeric.nullish(),
	thumb_url: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	clicks: numeric.nullish(),
	view_duration_seconds: numeric.nullish(),
});
const outDocumentAttachmentDto = z.looseObject({
	document_attachment_id: reference.nullish(),
	attachment_id: reference.nullish(),
	attachment_type: z.string().nullish(),
	attachment_title: z.string().nullish(),
	attachment_description: z.string().nullish(),
	attachment_extension: z.string().nullish(),
	attachment_url: z.string().nullish(),
	attachment_filename: z.string().nullish(),
	restrict_access: z.boolean().nullish(),
	access_recipient_names: z.array(z.string()).nullish(),
	require_view: z.boolean().nullish(),
	preview_url: z.string().nullish(),
	download_url: z.string().nullish(),
	last_attachment_view: z.string().nullish(),
});
const outDocumentDetailsDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	value: numeric.nullish(),
	type: z.string().nullish(),
	tags: z.string().nullish(),
	thumb_url: z.string().nullish(),
	external_id: reference.nullish(),
	external_client_id: reference.nullish(),
	external_editor_type: z.string().nullish(),
	external_editor_id: reference.nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	company_id: reference.nullish(),
	company_logo_url: z.string().nullish(),
	unique_id: reference.nullish(),
	is_selfsign: z.boolean().nullish(),
	is_signing_biometric: z.boolean().nullish(),
	is_signing_initials: z.boolean().nullish(),
	is_signing_forward: z.boolean().nullish(),
	is_identify_recipient: z.boolean().nullish(),
	is_private: z.boolean().nullish(),
	status: z.string().nullish(),
	send_date: z.string().nullish(),
	sign_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	download_url: z.string().nullish(),
	app_url: z.string().nullish(),
	user_id: reference.nullish(),
	sender_name: z.string().nullish(),
	sender_thumb_url: z.string().nullish(),
	sender_email: z.string().nullish(),
	parent_id: reference.nullish(),
	email_send_template_id: reference.nullish(),
	email_send_subject: z.string().nullish(),
	email_send_message: z.string().nullish(),
	is_signing: z.boolean().nullish(),
	is_signing_order: z.boolean().nullish(),
	is_signed: z.boolean().nullish(),
	expiration_date: z.string().nullish(),
	is_scheduled_sending: z.boolean().nullish(),
	scheduled_sending_time: z.string().nullish(),
	is_reminder_sending: z.boolean().nullish(),
	is_video: z.boolean().nullish(),
	video_id: reference.nullish(),
	is_auto_comment: z.boolean().nullish(),
	auto_comment_text: z.string().nullish(),
	is_auto_comment_email: z.boolean().nullish(),
	auto_comment_email: z.string().nullish(),
	entity_auto_comment_text: z.string().nullish(),
	entity_auto_comment_email: z.string().nullish(),
	field_count: numeric.nullish(),
	contract_start_date: z.string().nullish(),
	contract_end_date: z.string().nullish(),
	settings: z
		.looseObject({
			qualifiedElectronicSignature: z.boolean().nullish(),
			omitIpFromCertificate: z.boolean().nullish(),
			verifyRecipientSsn: z.boolean().nullish(),
			externalEidSignature: z.boolean().nullish(),
			externalSignatureSettings: z
				.looseObject({
					identificationStages: z.array(z.string()).nullish(),
					signAttachments: z.boolean().nullish(),
					fieldCapture: z.string().nullish(),
				})
				.nullish(),
			nameTemplate: z.string().nullish(),
			expirationDays: numeric.nullish(),
			blockRecipientInvite: z.boolean().nullish(),
			signCopyEmails: z.array(z.string()).nullish(),
			contextualCommenting: z.boolean().nullish(),
			redlining: z
				.looseObject({
					recipientSuggestions: z.boolean().nullish(),
					internalSuggestions: z.boolean().nullish(),
				})
				.nullish(),
			comment: z
				.looseObject({
					disabled: z.boolean().nullish(),
					disableAfterSign: z.boolean().nullish(),
				})
				.nullish(),
			signingGroups: z.array(outDocumentSigningGroupDto).nullish(),
			signRedirect: z.string().nullish(),
			contractDatesFromSignDate: z
				.looseObject({
					length: z
						.looseObject({
							years: numeric.nullish(),
							months: numeric.nullish(),
							days: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	preview_url: z.string().nullish(),
	name_template: z.string().nullish(),
	recipients: z.array(outDocumentRecipient).nullish(),
	pages: z.array(outDocumentPageDto).nullish(),
	page_count: numeric.nullish(),
	stats: z
		.looseObject({
			document_page_count: numeric.nullish(),
			document_recipient_count: numeric.nullish(),
			document_visit_count: numeric.nullish(),
			document_visit_time: numeric.nullish(),
			document_page_completion: numeric.nullish(),
			document_viewer_count: numeric.nullish(),
		})
		.nullish(),
	attachments: z.array(outDocumentAttachmentDto).nullish(),
	rejection_reason: z.string().nullish(),
});
const outLatestDocumentInObjectDto = z.looseObject({
	document: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			value: numeric.nullish(),
			type: z.string().nullish(),
			tags: z.string().nullish(),
			thumb_url: z.string().nullish(),
			external_id: reference.nullish(),
			external_client_id: reference.nullish(),
			external_editor_type: z.string().nullish(),
			external_editor_id: reference.nullish(),
			company_name: z.string().nullish(),
			company_number: z.string().nullish(),
			company_id: reference.nullish(),
			company_logo_url: z.string().nullish(),
			unique_id: reference.nullish(),
			is_selfsign: z.boolean().nullish(),
			is_signing_biometric: z.boolean().nullish(),
			is_signing_initials: z.boolean().nullish(),
			is_signing_forward: z.boolean().nullish(),
			is_identify_recipient: z.boolean().nullish(),
			is_private: z.boolean().nullish(),
			status: z.string().nullish(),
			send_date: z.string().nullish(),
			sign_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			download_url: z.string().nullish(),
			app_url: z.string().nullish(),
			user_id: reference.nullish(),
			sender_name: z.string().nullish(),
			sender_thumb_url: z.string().nullish(),
			sender_email: z.string().nullish(),
			parent_id: reference.nullish(),
			email_send_template_id: reference.nullish(),
			email_send_subject: z.string().nullish(),
			email_send_message: z.string().nullish(),
			is_signing: z.boolean().nullish(),
			is_signing_order: z.boolean().nullish(),
			is_signed: z.boolean().nullish(),
			expiration_date: z.string().nullish(),
			is_scheduled_sending: z.boolean().nullish(),
			scheduled_sending_time: z.string().nullish(),
			is_reminder_sending: z.boolean().nullish(),
			is_video: z.boolean().nullish(),
			video_id: reference.nullish(),
			is_auto_comment: z.boolean().nullish(),
			auto_comment_text: z.string().nullish(),
			is_auto_comment_email: z.boolean().nullish(),
			auto_comment_email: z.string().nullish(),
			entity_auto_comment_text: z.string().nullish(),
			entity_auto_comment_email: z.string().nullish(),
			field_count: numeric.nullish(),
			contract_start_date: z.string().nullish(),
			contract_end_date: z.string().nullish(),
			settings: z
				.looseObject({
					qualifiedElectronicSignature: z.boolean().nullish(),
					omitIpFromCertificate: z.boolean().nullish(),
					verifyRecipientSsn: z.boolean().nullish(),
					externalEidSignature: z.boolean().nullish(),
					externalSignatureSettings: z
						.looseObject({
							identificationStages: z.array(z.string()).nullish(),
							signAttachments: z.boolean().nullish(),
							fieldCapture: z.string().nullish(),
						})
						.nullish(),
					nameTemplate: z.string().nullish(),
					expirationDays: numeric.nullish(),
					blockRecipientInvite: z.boolean().nullish(),
					signCopyEmails: z.array(z.string()).nullish(),
					contextualCommenting: z.boolean().nullish(),
					redlining: z
						.looseObject({
							recipientSuggestions: z.boolean().nullish(),
							internalSuggestions: z.boolean().nullish(),
						})
						.nullish(),
					comment: z
						.looseObject({
							disabled: z.boolean().nullish(),
							disableAfterSign: z.boolean().nullish(),
						})
						.nullish(),
					signingGroups: z.array(outDocumentSigningGroupDto).nullish(),
					signRedirect: z.string().nullish(),
					contractDatesFromSignDate: z
						.looseObject({
							length: z
								.looseObject({
									years: numeric.nullish(),
									months: numeric.nullish(),
									days: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			preview_url: z.string().nullish(),
			name_template: z.string().nullish(),
			recipients: z.array(outDocumentRecipient).nullish(),
			pages: z.array(outDocumentPageDto).nullish(),
			page_count: numeric.nullish(),
			stats: z
				.looseObject({
					document_page_count: numeric.nullish(),
					document_recipient_count: numeric.nullish(),
					document_visit_count: numeric.nullish(),
					document_visit_time: numeric.nullish(),
					document_page_completion: numeric.nullish(),
					document_viewer_count: numeric.nullish(),
				})
				.nullish(),
			attachments: z.array(outDocumentAttachmentDto).nullish(),
			rejection_reason: z.string().nullish(),
		})
		.nullish(),
	entity: z
		.looseObject({
			email_send_subject: z.string().nullish(),
			email_send_message: z.string().nullish(),
			sub_domain: z.string().nullish(),
			custom_domain: z.string().nullish(),
		})
		.nullish(),
	recipient: z
		.looseObject({
			fullname: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			mobile: z.string().nullish(),
			thumb_url: z.string().nullish(),
			role: z.string().nullish(),
			company_name: z.string().nullish(),
			company_number: z.string().nullish(),
			order_num: z.string().nullish(),
			note: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			settings: z
				.looseObject({
					show_ssn_permission: z.boolean().nullish(),
					exclude_verified_eid_signature: z.boolean().nullish(),
					redact_date_of_birth: z.boolean().nullish(),
					qes_allowed_methods: z.array(z.string()).nullish(),
					signing_group_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	custom_fields: z.record(z.string(), z.string()).nullish(),
});
const outDocumentStatusDto = z.looseObject({
	status: z.string().nullish(),
	rejection_reason: z.string().nullish(),
});
const inUpdateDocumentBody = z.strictObject({
	external_id: identifier.optional(),
	external_client_id: identifier.optional(),
	value: z.number().optional(),
	tags: z.string().optional(),
	is_private: z.boolean().nullable().optional(),
	comment_settings: z
		.strictObject({
			disabled: z.boolean().optional(),
			disable_after_sign: z.boolean().optional(),
		})
		.optional(),
	sign_redirect: z.string().optional(),
	block_recipient_invite: z.boolean().optional(),
	sign_copy_emails: z.array(z.string()).nullable().optional(),
	contract_dates_from_sign_date: z
		.strictObject({
			length: z
				.strictObject({
					years: z.number().int().optional(),
					months: z.number().int().optional(),
					days: z.number().int().optional(),
				})
				.nullable()
				.optional(),
		})
		.nullable()
		.optional(),
	contract_start_date: z
		.union([z.number().int(), z.string()])
		.nullable()
		.optional(),
	contract_end_date: z
		.union([z.number().int(), z.string()])
		.nullable()
		.optional(),
});
const inSealDocumentBody = z.strictObject({
	sender_id: identifier.optional(),
	sender_email: z.string().optional(),
});
const outSigningMethodDto = z.looseObject({
	type: z.string().nullish(),
	verified_name: z.string().nullish(),
	verified_birthdate: z.string().nullish(),
	verified_company_name: z.string().nullish(),
	verified_company_number: z.string().nullish(),
	verified_phone: z.string().nullish(),
	signed_at: z.string().nullish(),
});
const outRecipientDto = z.looseObject({
	id: reference.nullish(),
	fullname: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	role: z.string().nullish(),
	role_name: z.string().nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	note: z.string().nullish(),
	mobile: z.string().nullish(),
	phone: z.string().nullish(),
	thumb_url: z.string().nullish(),
	order_num: z.string().nullish(),
	document_url: z.string().nullish(),
	contact_id: reference.nullish(),
	verify_company_number: z.string().nullish(),
	signing_methods: z.array(outSigningMethodDto).nullish(),
	settings: z
		.looseObject({
			show_ssn_permission: z.boolean().nullish(),
			exclude_verified_eid_signature: z.boolean().nullish(),
			redact_date_of_birth: z.boolean().nullish(),
			qes_allowed_methods: z.array(z.string()).nullish(),
			signing_group_id: reference.nullish(),
		})
		.nullish(),
});
const outSealDocumentResponse = z.looseObject({
	recipients: z.array(outRecipientDto).nullish(),
});
const inSendDocumentBody = z.strictObject({
	sender_id: identifier.optional(),
	sender_email: z.string().optional(),
});
const outSendDocumentResponse = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	value: numeric.nullish(),
	type: z.string().nullish(),
	tags: z.string().nullish(),
	thumb_url: z.string().nullish(),
	external_id: reference.nullish(),
	external_client_id: reference.nullish(),
	external_editor_type: z.string().nullish(),
	external_editor_id: reference.nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	company_id: reference.nullish(),
	company_logo_url: z.string().nullish(),
	unique_id: reference.nullish(),
	is_selfsign: z.boolean().nullish(),
	is_signing_biometric: z.boolean().nullish(),
	is_signing_initials: z.boolean().nullish(),
	is_signing_forward: z.boolean().nullish(),
	is_identify_recipient: z.boolean().nullish(),
	is_private: z.boolean().nullish(),
	status: z.string().nullish(),
	send_date: z.string().nullish(),
	sign_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	download_url: z.string().nullish(),
	app_url: z.string().nullish(),
	user_id: reference.nullish(),
	sender_name: z.string().nullish(),
	sender_thumb_url: z.string().nullish(),
	sender_email: z.string().nullish(),
	parent_id: reference.nullish(),
	email_send_template_id: reference.nullish(),
	email_send_subject: z.string().nullish(),
	email_send_message: z.string().nullish(),
	is_signing: z.boolean().nullish(),
	is_signing_order: z.boolean().nullish(),
	is_signed: z.boolean().nullish(),
	expiration_date: z.string().nullish(),
	is_scheduled_sending: z.boolean().nullish(),
	scheduled_sending_time: z.string().nullish(),
	is_reminder_sending: z.boolean().nullish(),
	is_video: z.boolean().nullish(),
	video_id: reference.nullish(),
	is_auto_comment: z.boolean().nullish(),
	auto_comment_text: z.string().nullish(),
	is_auto_comment_email: z.boolean().nullish(),
	auto_comment_email: z.string().nullish(),
	entity_auto_comment_text: z.string().nullish(),
	entity_auto_comment_email: z.string().nullish(),
	field_count: numeric.nullish(),
	contract_start_date: z.string().nullish(),
	contract_end_date: z.string().nullish(),
	settings: z
		.looseObject({
			qualifiedElectronicSignature: z.boolean().nullish(),
			omitIpFromCertificate: z.boolean().nullish(),
			verifyRecipientSsn: z.boolean().nullish(),
			externalEidSignature: z.boolean().nullish(),
			externalSignatureSettings: z
				.looseObject({
					identificationStages: z.array(z.string()).nullish(),
					signAttachments: z.boolean().nullish(),
					fieldCapture: z.string().nullish(),
				})
				.nullish(),
			nameTemplate: z.string().nullish(),
			expirationDays: numeric.nullish(),
			blockRecipientInvite: z.boolean().nullish(),
			signCopyEmails: z.array(z.string()).nullish(),
			contextualCommenting: z.boolean().nullish(),
			redlining: z
				.looseObject({
					recipientSuggestions: z.boolean().nullish(),
					internalSuggestions: z.boolean().nullish(),
				})
				.nullish(),
			comment: z
				.looseObject({
					disabled: z.boolean().nullish(),
					disableAfterSign: z.boolean().nullish(),
				})
				.nullish(),
			signingGroups: z.array(outDocumentSigningGroupDto).nullish(),
			signRedirect: z.string().nullish(),
			contractDatesFromSignDate: z
				.looseObject({
					length: z
						.looseObject({
							years: numeric.nullish(),
							months: numeric.nullish(),
							days: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	preview_url: z.string().nullish(),
	name_template: z.string().nullish(),
	recipients: z.array(outDocumentRecipient).nullish(),
	pages: z.array(outDocumentPageDto).nullish(),
	page_count: numeric.nullish(),
	stats: z
		.looseObject({
			document_page_count: numeric.nullish(),
			document_recipient_count: numeric.nullish(),
			document_visit_count: numeric.nullish(),
			document_visit_time: numeric.nullish(),
			document_page_completion: numeric.nullish(),
			document_viewer_count: numeric.nullish(),
		})
		.nullish(),
	attachments: z.array(outDocumentAttachmentDto).nullish(),
	rejection_reason: z.string().nullish(),
});
const inSendDocumentToRecipientsBody = z.strictObject({
	recipient_ids: z.array(identifier),
});
const inForwardDocumentBody = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email: z.string().optional(),
	mobile: z.string().optional(),
	transfer: z.boolean().optional(),
	recipient_id: identifier.optional(),
	title: z.string().optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
});
const inUpdateDocumentExpirationBody = z.strictObject({
	expiration_date: z.union([z.string(), z.number()]),
	send_notification: z.boolean().optional(),
});
const outUpdateDocumentExpirationResponse = z.looseObject({
	status: numeric.nullish(),
});
const inManuallySignDocumentBody = z.strictObject({
	file_id: identifier.optional(),
});
const inCreateDocumentRevisionBody = z.strictObject({
	message: z.string().optional(),
	send_document: z.boolean().optional(),
});
const inCreateNewDocumentVersionBody = z.strictObject({
	keep_content: z.boolean().optional(),
	keep_recipients: z.boolean().optional(),
	keep_email_content: z.boolean().optional(),
	recall_original: z.boolean().optional(),
});
const outCreateNewDocumentVersionResponseDto = z.looseObject({
	id: reference.nullish(),
	parent_id: reference.nullish(),
});
const inDocumentPreviewRecipientBody = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email: z.string().optional(),
	mobile: z.string().optional(),
	role: z.string().optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
});
const inCustomFieldDto = z.strictObject({
	id: identifier.optional(),
	name: z.string().optional(),
	value: z.union([z.string(), z.number(), z.boolean()]),
});
const inDocumentPreviewBody = z.strictObject({
	name: z.string().optional(),
	type: z.string().optional(),
	value: z.union([z.string(), z.number()]).optional(),
	external_id: identifier.optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
	recipients: z.array(inDocumentPreviewRecipientBody).optional(),
	custom_fields: z.array(inCustomFieldDto).optional(),
});
const outDocumentPreviewResponse = z.looseObject({
	preview_url: z.string().nullish(),
});
const outDocumentEventDto = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	thumb_url: z.string().nullish(),
	company_name: z.string().nullish(),
	event_name: z.string().nullish(),
	document_name: z.string().nullish(),
	document_status: z.string().nullish(),
	event_meta_data: z.string().nullish(),
	created_at: z.string().nullish(),
	document_id: reference.nullish(),
});
const outDocumentLogDto = z.looseObject({
	document_id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	event_name: z.string().nullish(),
	event_meta_data: z.string().nullish(),
	geo_ip: z.string().nullish(),
	geo_city: z.string().nullish(),
	geo_country_name: z.string().nullish(),
	created_at: z.string().nullish(),
});
const outDocumentPageRecipientTrackingDto = z.looseObject({
	recipient_id: reference.nullish(),
	page_time: numeric.nullish(),
});
const outDocumentPageTrackingDto = z.looseObject({
	page_id: reference.nullish(),
	page_num: numeric.nullish(),
	page_time: numeric.nullish(),
	recipients: z.array(outDocumentPageRecipientTrackingDto).nullish(),
});
const outReminderRecipient = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	fullname: z.string().nullish(),
	mobile: z.string().nullish(),
});
const inCreateDocumentReminderBody = z.strictObject({
	type: z.enum(['sms', 'email', 'video']),
	text: z.string().nullable().optional(),
	subject: z.string().nullable().optional(),
	recipient_ids: z.array(identifier).nullable().optional(),
	not_signed: z.boolean().optional(),
	not_opened: z.boolean().optional(),
	video_id: identifier.nullable().optional(),
});
const outCreateDocumentReminderResponse = z.looseObject({
	status: numeric.nullish(),
});
const outTemplateFieldOptionDto = z.looseObject({
	value: z.string().nullish(),
});
const outTemplateFieldsFieldDto = z.looseObject({
	field_id: reference.nullish(),
	page_id: reference.nullish(),
	field_type: z.string().nullish(),
	field_label: z.string().nullish(),
	field_value: z.union([z.string(), numeric]).nullish(),
	field_options: z.array(outTemplateFieldOptionDto).nullish(),
	is_collectable: z.boolean().nullish(),
	is_editable: z.boolean().nullish(),
	is_required: z.boolean().nullish(),
	recipient_id: reference.nullish(),
	recipient_name: z.string().nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	role_name: z.string().nullish(),
	field_top: numeric.nullish(),
	field_left: numeric.nullish(),
	field_width: numeric.nullish(),
	field_height: numeric.nullish(),
	validation_regex: z.string().nullish(),
	validation_warning: z.string().nullish(),
});
const outTemplateEditorInputSettingsDto = z.looseObject({
	type: z.string().nullish(),
	required: z.boolean().nullish(),
	label: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	min_value: z.string().nullish(),
	max_value: z.string().nullish(),
	help_text: z.string().nullish(),
});
const outMarkdownFieldInputSettingsDto = z.looseObject({
	type: z.string().nullish(),
	required: z.boolean().nullish(),
	label: z.string().nullish(),
	richTextLabel: z.string().nullish(),
	defaultValue: z.string().nullish(),
	placeholder: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	helpText: z.string().nullish(),
	connectedId: reference.nullish(),
	width: numeric.nullish(),
	minValue: z.string().nullish(),
	maxValue: z.string().nullish(),
	hide: z.boolean().nullish(),
	minChars: numeric.nullish(),
	maxChars: numeric.nullish(),
	regex: z
		.looseObject({
			enabled: z.boolean().nullish(),
			pattern: z.string().nullish(),
			description: z.string().nullish(),
		})
		.nullish(),
	settings: z
		.looseObject({
			startDate: z
				.looseObject({
					type: z.string().nullish(),
					days: numeric.nullish(),
					option: z.string().nullish(),
				})
				.nullish(),
			endDate: z
				.looseObject({
					type: z.string().nullish(),
					days: numeric.nullish(),
					option: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outDocumentEditorFieldDto = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	category: z.string().nullish(),
	merge_key: z.string().nullish(),
	recipient_id: reference.nullish(),
	user_id: reference.nullish(),
	custom_name: z.string().nullish(),
	value: z.string().nullish(),
	input_settings: z
		.union([
			outTemplateEditorInputSettingsDto,
			outMarkdownFieldInputSettingsDto,
		])
		.nullish(),
	markdown_formatting_options: z.array(z.string()).nullish(),
	hidden_by_answer: z.boolean().nullish(),
});
const inCreateDocumentField = z.strictObject({
	page_id: identifier.nullable().optional(),
	page_num: z.number().nullable().optional(),
	field_type: z.enum([
		'check',
		'dropdown',
		'formatted',
		'initials',
		'link',
		'merge',
		'signature',
		'signature_intials',
		'text',
	]),
	field_label: z.string().nullable().optional(),
	field_value: z.string().nullable().optional(),
	field_options: z.array(z.string()).nullable().optional(),
	is_collectable: z.boolean().nullable().optional(),
	is_editable: z.boolean().nullable().optional(),
	is_required: z.boolean().nullable().optional(),
	recipient_id: identifier.nullable().optional(),
	field_top: z.number().nullable().optional(),
	field_left: z.number().nullable().optional(),
	field_width: z.number().nullable().optional(),
	field_height: z.number().nullable().optional(),
	validation_regex: z.string().nullable().optional(),
	validation_warning: z.string().nullable().optional(),
});
const outCreateDocumentFieldResponse = z.looseObject({
	field_id: reference.nullish(),
});
const inPopulateCustomField = z.strictObject({
	id: identifier.optional(),
	value: z.string(),
	name: z.string().optional(),
});
const inPopulateFields = z.strictObject({
	editor_fields: z.array(inPopulateCustomField),
});
const outDocumentPricingTableExtendedSummaryDto = z.looseObject({
	column_id: reference.nullish(),
	display_name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	name: z.string().nullish(),
	unit: z.string().nullish(),
	value: z.string().nullish(),
});
const outDocumentPricingTableColumnDto = z.looseObject({
	column_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	type: z.string().nullish(),
	unit: z.string().nullish(),
});
const outDocumentPricingTableRowImageDto = z.looseObject({
	image_id: reference.nullish(),
	src_url: z.string().nullish(),
});
const outDocumentPricingTableRowValueDto = z.looseObject({
	column_id: reference.nullish(),
	value: z.string().nullish(),
	images: z.array(outDocumentPricingTableRowImageDto).nullish(),
});
const outDocumentPricingTableRowDto = z.looseObject({
	row_id: reference.nullish(),
	external_id: reference.nullish(),
	optional_product_field_id: reference.nullish(),
	variable_quantity_field_id: reference.nullish(),
	discount_flat_fee: z.boolean().nullish(),
	discount_calculated_from: z.string().nullish(),
	tax_flat_fee: z.boolean().nullish(),
	values: z.array(outDocumentPricingTableRowValueDto).nullish(),
});
const outDocumentPricingTableSectionDto = z.looseObject({
	section_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	show_discount_in_price_column: z.boolean().nullish(),
	display_mode: z
		.looseObject({ image_display_mode: z.string().nullish() })
		.nullish(),
	section_summary_settings: z
		.looseObject({ summary_enabled: z.boolean().nullish() })
		.nullish(),
	section_summary: z
		.looseObject({
			price: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			subtotal_before_discount: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			extended_summaries: z
				.array(outDocumentPricingTableExtendedSummaryDto)
				.nullish(),
		})
		.nullish(),
	columns: z.array(outDocumentPricingTableColumnDto).nullish(),
	rows: z.array(outDocumentPricingTableRowDto).nullish(),
});
const outDocumentPricingTableSummaryValueDto = z.looseObject({
	value: z.string().nullish(),
	enabled: z.boolean().nullish(),
	display_name: z.string().nullish(),
});
const outDocumentPricingTableDto = z.looseObject({
	table_id: reference.nullish(),
	external_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	summary_settings: z
		.looseObject({ summary_enabled: z.boolean().nullish() })
		.nullish(),
	pre_calculated: z.boolean().nullish(),
	currency_settings: z
		.looseObject({
			currency: z.string().nullish(),
			locale: z.string().nullish(),
			price_unit_fraction_digits: numeric.nullish(),
		})
		.nullish(),
	sections: z.array(outDocumentPricingTableSectionDto).nullish(),
	parent_id: reference.nullish(),
	summary: z
		.looseObject({
			price: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			base_subtotal: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			tax_breakdown: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outDocumentPricingTableSummaryValueDto).nullish(),
				})
				.nullish(),
			combined_subtotal: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					flat_fee: z.boolean().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					flat_fee: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	hidden_by_answer: z.boolean().nullish(),
});
const inUpdateDocumentPricingTableSummaryValueBody = z.strictObject({
	value: z.string().nullable().optional(),
	flat_fee: z.boolean().nullable().optional(),
	enabled: z.boolean().nullable().optional(),
	display_name: z.string().nullable().optional(),
	rates: z.array(z.json()).optional(),
});
const inUpdateDocumentPricingTableExtendedSummaryBody = z.strictObject({
	column_id: identifier.nullable().optional(),
	display_name: z.string().nullable().optional(),
	enabled: z.boolean().optional(),
	name: z.string().nullable().optional(),
	unit: z.enum(['currency', 'percentage', 'unknown']).nullable().optional(),
	value: z.string().nullable().optional(),
});
const inUpdateDocumentPricingTableColumnBody = z.strictObject({
	column_id: identifier.nullable().optional(),
	display_name: z.string().nullable().optional(),
});
const inUpdateDocumentPricingTableRowValueBody = z.strictObject({
	column_id: identifier,
	value: z.string().nullable(),
	is_image: z.boolean().optional(),
	is_markdown: z.boolean().optional(),
});
const inUpdateDocumentPricingTableRowBody = z.strictObject({
	values: z.array(inUpdateDocumentPricingTableRowValueBody),
	discount_flat_fee: z.boolean().nullable().optional(),
	discount_calculated_from: z
		.enum(['price', 'totalPrice'])
		.nullable()
		.optional(),
	tax_flat_fee: z.boolean().nullable().optional(),
	external_id: identifier.nullable().optional(),
	optional_product: z.boolean().nullable().optional(),
	variable_quantity: z.boolean().nullable().optional(),
});
const inUpdateDocumentPricingTableSectionBody = z.strictObject({
	id: identifier,
	display_name: z.string().nullable().optional(),
	columns: z
		.array(inUpdateDocumentPricingTableColumnBody)
		.nullable()
		.optional(),
	show_discount_in_price_column: z.boolean().optional(),
	section_summary: z
		.strictObject({
			display_name: z.string().nullable().optional(),
			price: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			discount: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			tax: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			base_subtotal: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			tax_breakdown: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			combined_subtotal: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			subtotal_before_discount: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			extended_summaries: z
				.array(inUpdateDocumentPricingTableExtendedSummaryBody)
				.optional(),
		})
		.optional(),
	rows: z.array(inUpdateDocumentPricingTableRowBody),
});
const inUpdateDocumentPricingTableBody = z.strictObject({
	id: identifier,
	display_name: z.string().nullable().optional(),
	pre_calculated: z.boolean().nullable().optional(),
	summary_values: z
		.strictObject({
			display_name: z.string().nullable().optional(),
			price: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			discount: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			tax: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			base_subtotal: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			tax_breakdown: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			combined_subtotal: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			subtotal_before_discount: z
				.strictObject({
					value: z.string().nullable().optional(),
					flat_fee: z.boolean().nullable().optional(),
					enabled: z.boolean().nullable().optional(),
					display_name: z.string().nullable().optional(),
					rates: z
						.array(inUpdateDocumentPricingTableSummaryValueBody)
						.optional(),
				})
				.optional(),
			extended_summaries: z
				.array(inUpdateDocumentPricingTableExtendedSummaryBody)
				.optional(),
		})
		.optional(),
	currency_settings: z
		.strictObject({
			currency: z.string().optional(),
			locale: z.string().optional(),
		})
		.nullable()
		.optional(),
	external_id: identifier.nullable().optional(),
	locked: z.boolean().nullable().optional(),
	sections: z.array(inUpdateDocumentPricingTableSectionBody),
});
const inUpdateDocumentPricingTablesBody = z.strictObject({
	pricing_tables: z.array(inUpdateDocumentPricingTableBody),
});
const outAttachmentDto = z.looseObject({
	attachment_id: reference.nullish(),
	attachment_description: z.string().nullish(),
	attachment_type: z.string().nullish(),
	attachment_title: z.string().nullish(),
	attachment_url: z.string().nullish(),
	attachment_extension: z.string().nullish(),
	attachment_size: numeric.nullish(),
	published: z.boolean().nullish(),
	library: z.boolean().nullish(),
	access_recipient_list: z.string().nullish(),
	editable: z.boolean().nullish(),
	restrict_access: z.boolean().nullish(),
	require_view: z.boolean().nullish(),
});
const outDocumentCommentDto = z.looseObject({
	id: reference.nullish(),
	depth: numeric.nullish(),
	self: numeric.nullish(),
	full_name: z.string().nullish(),
	email: z.string().nullish(),
	thumb_url: z.string().nullish(),
	text: z.string().nullish(),
	position: z.string().nullish(),
	created_at: z.string().nullish(),
});
const inCreateDocumentCommentBody = z.strictObject({
	text: z.string(),
	sender_id: identifier.optional(),
});
const outDocumentCommentCreatedDto = z.looseObject({
	comment_id: reference.nullish(),
});
const outLatestCommentDto = z.looseObject({
	id: reference.nullish(),
	document_id: reference.nullish(),
	document_name: z.string().nullish(),
	depth: numeric.nullish(),
	self: numeric.nullish(),
	full_name: z.string().nullish(),
	email: z.string().nullish(),
	thumb_url: z.string().nullish(),
	text: z.string().nullish(),
	position: z.string().nullish(),
	created_at: z.string().nullish(),
});
const outTranslationDto = z.looseObject({
	language: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const outCustomDataPropertyStringResponse = z.looseObject({
	key: z.string().nullish(),
	label: z.string().nullish(),
	value: z.string().nullish(),
	value_type: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
});
const outCustomDataPropertyNumberResponse = z.looseObject({
	key: z.string().nullish(),
	label: z.string().nullish(),
	value: numeric.nullish(),
	value_type: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
});
const outCustomDataPropertyBooleanResponse = z.looseObject({
	key: z.string().nullish(),
	label: z.string().nullish(),
	value: z.boolean().nullish(),
	value_type: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
});
const outCustomDataPropertySetValuesResponse = z.looseObject({
	key: z.string().nullish(),
	label: z.string().nullish(),
	value: z.string().nullish(),
	value_type: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
});
const outDocumentCustomDataPropertyDto = z.looseObject({
	id: reference.nullish(),
	document_id: reference.nullish(),
	property: z
		.union([
			outCustomDataPropertyStringResponse,
			outCustomDataPropertyNumberResponse,
			outCustomDataPropertyBooleanResponse,
			outCustomDataPropertySetValuesResponse,
		])
		.nullish(),
});
const inCustomDataPropertyString = z.strictObject({
	key: z.string(),
	label: z.string().optional(),
	value: z.string(),
	value_type: z.enum(['string']),
});
const inCustomDataPropertyNumber = z.strictObject({
	key: z.string(),
	label: z.string().optional(),
	value: z.number(),
	value_type: z.enum(['number']),
});
const inCustomDataPropertyBoolean = z.strictObject({
	key: z.string(),
	label: z.string().optional(),
	value: z.boolean(),
	value_type: z.enum(['boolean']),
});
const inCustomDataPropertySetValues = z.strictObject({
	key: z.string(),
	label: z.string().optional(),
	value: z.string(),
	value_type: z.enum(['setValues']),
});
const inCreateDocumentCustomDataBody = z.strictObject({
	property: z.union([
		inCustomDataPropertyString,
		inCustomDataPropertyNumber,
		inCustomDataPropertyBoolean,
		inCustomDataPropertySetValues,
	]),
});
const inUpdateCustomDataPropertyString = z.strictObject({
	label: z.string().optional(),
	value: z.string(),
	value_type: z.enum(['string']),
});
const inUpdateCustomDataPropertyNumber = z.strictObject({
	label: z.string().optional(),
	value: z.number(),
	value_type: z.enum(['number']),
});
const inUpdateCustomDataPropertyBoolean = z.strictObject({
	label: z.string().optional(),
	value: z.boolean(),
	value_type: z.enum(['boolean']),
});
const inUpdateCustomDataPropertySetValues = z.strictObject({
	label: z.string().optional(),
	value: z.string(),
	value_type: z.enum(['setValues']),
});
const inUpdateDocumentCustomDataBody = z.strictObject({
	property: z.union([
		inUpdateCustomDataPropertyString,
		inUpdateCustomDataPropertyNumber,
		inUpdateCustomDataPropertyBoolean,
		inUpdateCustomDataPropertySetValues,
	]),
});
const outCustomDataPropertyOption = z.looseObject({
	key: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
	status: z.string().nullish(),
});
const outAllowedCustomDataProperty = z.looseObject({
	key: z.string().nullish(),
	value_type: z.string().nullish(),
	property_type: z.string().nullish(),
	label: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
	status: z.string().nullish(),
	options: z.array(outCustomDataPropertyOption).nullish(),
});
const inCreateTranslationBody = z.strictObject({
	language: z.enum([
		'sv',
		'da',
		'no',
		'fr',
		'en',
		'es',
		'de',
		'nl',
		'pt',
		'fi',
		'pl',
	]),
	name: z.string(),
	description: z.string().optional(),
});
const inCreateCustomDataPropertyOptionBody = z.strictObject({
	key: z.string(),
	translations: z.array(inCreateTranslationBody),
	status: z.enum(['active', 'inactive']),
});
const inAddCustomDataPropertyBody = z.strictObject({
	key: z.string(),
	value_type: z.enum(['string', 'number', 'boolean', 'setValues']),
	label: z.string().optional(),
	translations: z.array(inCreateTranslationBody).optional(),
	options: z.array(inCreateCustomDataPropertyOptionBody).optional(),
});
const outEntityCustomDataSettingsDto = z.looseObject({
	entity_id: reference.nullish(),
	allowed_properties: z.array(outAllowedCustomDataProperty).nullish(),
});
const inUpdateEntityCustomDataPropertyBody = z.strictObject({
	label: z.string().optional(),
	translations: z.array(inCreateTranslationBody).optional(),
	status: z.enum(['active', 'inactive']).optional(),
	options: z.array(inCreateCustomDataPropertyOptionBody).optional(),
});
const outTagDto = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
});
const outDocumentTypeDto = z.looseObject({
	type: z.string().nullish(),
	status: z.string().nullish(),
	translations: z.array(outTranslationDto).nullish(),
});
const outEnvelopeListDocumentDto = z.looseObject({
	id: reference.nullish(),
	template_id: reference.nullish(),
	requirement: z.string().nullish(),
	status: z.string().nullish(),
	sign_date: z.string().nullish(),
});
const outEnvelopeStateRecipientDto = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
	signing_group_id: reference.nullish(),
	role: z.string().nullish(),
	status: z.string().nullish(),
	sign_date: z.string().nullish(),
});
const outEnvelopeListItemDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	external_id: reference.nullish(),
	welcome_message: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	status: z.string().nullish(),
	documents: z.array(outEnvelopeListDocumentDto).nullish(),
	recipients: z.array(outEnvelopeStateRecipientDto).nullish(),
});
const outEnvelopeDocumentDto = z.looseObject({
	id: reference.nullish(),
	template_id: reference.nullish(),
	requirement: z.string().nullish(),
	status: z.string().nullish(),
	sign_date: z.string().nullish(),
});
const outEnvelopeSigningGroupDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	required_signatures: numeric.nullish(),
});
const inUpdateEnvelopeBody = z.strictObject({
	name: z.string().optional(),
	external_id: identifier.optional(),
	welcome_message: z.string().optional(),
});
const outEnvelopeMetadataDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	external_id: reference.nullish(),
	welcome_message: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outSealEnvelopeRecipientDto = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
	signing_group_id: reference.nullish(),
	role: z.string().nullish(),
	personal_link: z.string().nullish(),
});
const outSealEnvelopeResponseDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	external_id: reference.nullish(),
	status: z.string().nullish(),
	document_ids: z.array(reference).nullish(),
	signing_groups: z.array(outEnvelopeSigningGroupDto).nullish(),
	welcome_message: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	recipients: z.array(outSealEnvelopeRecipientDto).nullish(),
});
const outTemplateListItemDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	external_editor_type: z.string().nullish(),
	is_private: z.boolean().nullish(),
	is_editable: z.boolean().nullish(),
	page_count: numeric.nullish(),
	field_count: numeric.nullish(),
	role_count: numeric.nullish(),
	thumb_url: z.string().nullish(),
	sender_name: z.string().nullish(),
	sender_thumb_url: z.string().nullish(),
	tags: z.string().nullish(),
	video_id: reference.nullish(),
	video_thumb_url: z.string().nullish(),
	user_id: reference.nullish(),
	created_at: z.string().nullish(),
	communication_template_id: reference.nullish(),
	name_template: z.string().nullish(),
});
const outTemplateDetailsDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	value: numeric.nullish(),
	type: z.string().nullish(),
	tags: z.string().nullish(),
	thumb_url: z.string().nullish(),
	external_id: reference.nullish(),
	external_client_id: reference.nullish(),
	external_editor_type: z.string().nullish(),
	external_editor_id: reference.nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	company_id: reference.nullish(),
	company_logo_url: z.string().nullish(),
	unique_id: reference.nullish(),
	is_selfsign: z.boolean().nullish(),
	is_signing_biometric: z.boolean().nullish(),
	is_signing_initials: z.boolean().nullish(),
	is_signing_forward: z.boolean().nullish(),
	is_identify_recipient: z.boolean().nullish(),
	is_private: z.boolean().nullish(),
	status: z.string().nullish(),
	send_date: z.string().nullish(),
	sign_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	download_url: z.string().nullish(),
	app_url: z.string().nullish(),
	user_id: reference.nullish(),
	sender_name: z.string().nullish(),
	sender_thumb_url: z.string().nullish(),
	sender_email: z.string().nullish(),
	parent_id: reference.nullish(),
	email_send_template_id: reference.nullish(),
	email_send_subject: z.string().nullish(),
	email_send_message: z.string().nullish(),
	is_signing: z.boolean().nullish(),
	is_signing_order: z.boolean().nullish(),
	is_signed: z.boolean().nullish(),
	expiration_date: z.string().nullish(),
	is_scheduled_sending: z.boolean().nullish(),
	scheduled_sending_time: z.string().nullish(),
	is_reminder_sending: z.boolean().nullish(),
	is_video: z.boolean().nullish(),
	video_id: reference.nullish(),
	is_auto_comment: z.boolean().nullish(),
	auto_comment_text: z.string().nullish(),
	is_auto_comment_email: z.boolean().nullish(),
	auto_comment_email: z.string().nullish(),
	entity_auto_comment_text: z.string().nullish(),
	entity_auto_comment_email: z.string().nullish(),
	field_count: numeric.nullish(),
	contract_start_date: z.string().nullish(),
	contract_end_date: z.string().nullish(),
	settings: z
		.looseObject({
			qualifiedElectronicSignature: z.boolean().nullish(),
			omitIpFromCertificate: z.boolean().nullish(),
			verifyRecipientSsn: z.boolean().nullish(),
			externalEidSignature: z.boolean().nullish(),
			externalSignatureSettings: z
				.looseObject({
					identificationStages: z.array(z.string()).nullish(),
					signAttachments: z.boolean().nullish(),
					fieldCapture: z.string().nullish(),
				})
				.nullish(),
			nameTemplate: z.string().nullish(),
			expirationDays: numeric.nullish(),
			blockRecipientInvite: z.boolean().nullish(),
			signCopyEmails: z.array(z.string()).nullish(),
			contextualCommenting: z.boolean().nullish(),
			redlining: z
				.looseObject({
					recipientSuggestions: z.boolean().nullish(),
					internalSuggestions: z.boolean().nullish(),
				})
				.nullish(),
			comment: z
				.looseObject({
					disabled: z.boolean().nullish(),
					disableAfterSign: z.boolean().nullish(),
				})
				.nullish(),
			signingGroups: z.array(outDocumentSigningGroupDto).nullish(),
			signRedirect: z.string().nullish(),
			contractDatesFromSignDate: z
				.looseObject({
					length: z
						.looseObject({
							years: numeric.nullish(),
							months: numeric.nullish(),
							days: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	preview_url: z.string().nullish(),
	name_template: z.string().nullish(),
});
const outTemplateRoleDto = z.looseObject({
	role_id: reference.nullish(),
	role: z.string().nullish(),
	role_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	mobile: z.string().nullish(),
	verify_eid: z.boolean().nullish(),
	verify_sms_sign: z.boolean().nullish(),
	verify_sms_open: z.boolean().nullish(),
	order_num: numeric.nullish(),
});
const outTemplateEditorFieldDto = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	category: z.string().nullish(),
	merge_key: z.string().nullish(),
	recipient_id: reference.nullish(),
	user_id: reference.nullish(),
	custom_name: z.string().nullish(),
	value: z.string().nullish(),
	input_settings: z
		.union([
			outTemplateEditorInputSettingsDto,
			outMarkdownFieldInputSettingsDto,
		])
		.nullish(),
	markdown_formatting_options: z.array(z.string()).nullish(),
});
const outTemplateFieldDto = z.looseObject({
	field_id: reference.nullish(),
	page_id: reference.nullish(),
	field_type: z.string().nullish(),
	field_label: z.string().nullish(),
	field_value: z.union([z.string(), numeric]).nullish(),
	field_options: z.array(outTemplateFieldOptionDto).nullish(),
	is_collectable: z.boolean().nullish(),
	is_editable: z.boolean().nullish(),
	is_required: z.boolean().nullish(),
	recipient_id: reference.nullish(),
	recipient_name: z.string().nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	role_name: z.string().nullish(),
	field_top: numeric.nullish(),
	field_left: numeric.nullish(),
	field_width: numeric.nullish(),
	field_height: numeric.nullish(),
	validation_regex: z.string().nullish(),
	validation_warning: z.string().nullish(),
});
const outTemplatePricingTableSummaryValueDto = z.looseObject({
	value: z.string().nullish(),
	enabled: z.boolean().nullish(),
	display_name: z.string().nullish(),
	rates: z.array(z.json()).nullish(),
});
const outTemplatePricingTableExtendedSummaryDto = z.looseObject({
	column_id: reference.nullish(),
	display_name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	name: z.string().nullish(),
	unit: z.string().nullish(),
	value: z.string().nullish(),
});
const outTemplatePricingTableColumnDto = z.looseObject({
	column_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	type: z.string().nullish(),
	unit: z.string().nullish(),
});
const outTemplatePricingTableRowImageDto = z.looseObject({
	image_id: reference.nullish(),
});
const outTemplatePricingTableRowValueDto = z.looseObject({
	column_id: reference.nullish(),
	value: z.string().nullish(),
	images: z.array(outTemplatePricingTableRowImageDto).nullish(),
});
const outTemplatePricingTableRowDto = z.looseObject({
	row_id: reference.nullish(),
	external_id: reference.nullish(),
	optional_product_field_id: reference.nullish(),
	variable_quantity_field_id: reference.nullish(),
	discount_flat_fee: z.boolean().nullish(),
	discount_calculated_from: z.string().nullish(),
	tax_flat_fee: z.boolean().nullish(),
	values: z.array(outTemplatePricingTableRowValueDto).nullish(),
});
const outTemplatePricingTableSectionDto = z.looseObject({
	section_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	show_discount_in_price_column: z.boolean().nullish(),
	display_mode: z
		.looseObject({ image_display_mode: z.string().nullish() })
		.nullish(),
	section_summary_settings: z
		.looseObject({ summary_enabled: z.boolean().nullish() })
		.nullish(),
	section_summary: z
		.looseObject({
			subtotal_before_discount: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
				})
				.nullish(),
			extended_summaries: z
				.array(outTemplatePricingTableExtendedSummaryDto)
				.nullish(),
		})
		.nullish(),
	columns: z.array(outTemplatePricingTableColumnDto).nullish(),
	rows: z.array(outTemplatePricingTableRowDto).nullish(),
});
const outTemplatePricingTableDto = z.looseObject({
	table_id: reference.nullish(),
	external_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	summary_settings: z
		.looseObject({ summary_enabled: z.boolean().nullish() })
		.nullish(),
	pre_calculated: z.boolean().nullish(),
	currency_settings: z
		.looseObject({
			currency: z.string().nullish(),
			locale: z.string().nullish(),
			price_unit_fraction_digits: numeric.nullish(),
		})
		.nullish(),
	sections: z.array(outTemplatePricingTableSectionDto).nullish(),
	parent_id: reference.nullish(),
	summary: z
		.looseObject({
			base_subtotal: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
				})
				.nullish(),
			tax_breakdown: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
				})
				.nullish(),
			combined_subtotal: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
					flat_fee: z.boolean().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					value: z.string().nullish(),
					enabled: z.boolean().nullish(),
					display_name: z.string().nullish(),
					rates: z.array(outTemplatePricingTableSummaryValueDto).nullish(),
					flat_fee: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outCustomImage = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const inGetTemplateEditorBody = z.strictObject({
	external_editor: z.string(),
	external_editor_id: identifier.optional(),
});
const outGetTemplateEditorResponse = z.looseObject({
	external_editor_type: z.string().nullish(),
	external_editor_id: reference.nullish(),
	editor_url: z.string().nullish(),
});
const outSubscriptionResponse = z.looseObject({
	id: reference.nullish(),
	subscription_id: reference.nullish(),
	status: numeric.nullish(),
	event: z.string().nullish(),
	host: z.string().nullish(),
	target_url: z.string().nullish(),
	payload: z.string().nullish(),
	global: z.boolean().nullish(),
	notification_email: z.string().nullish(),
	created_at: z.string().nullish(),
});
const outSubscriptionEventResponse = z.looseObject({
	value: z.string().nullish(),
	name: z.string().nullish(),
});
const outSubscriptionErrorResponse = z.looseObject({
	event: z.string().nullish(),
	status: z.string().nullish(),
	target_url: z.string().nullish(),
	result: z.string().nullish(),
	retry: z.string().nullish(),
	payload: z.string().nullish(),
	created_at: z.string().nullish(),
});
const inTestSubscriptionBody = z.strictObject({
	event: z.enum([
		'document.created',
		'document.sent',
		'document.viewed',
		'document.reviewed',
		'document.opened',
		'document.signed',
		'document.approved',
		'document.expired',
		'document.rejected',
		'document.partially_rejected',
		'document.downloaded',
		'document.printed',
		'document.forwarded',
		'document.partially_signed',
		'document.recalled',
		'document.new_version_published',
		'document.lost',
		'document.page_tracked',
		'document.commented',
		'document.hardbounced',
		'envelope.signed',
		'comment.created',
		'comment.resolved',
		'comment.reply_created',
	]),
	document_id: identifier,
	recipient_id: identifier.optional(),
});
const outContactResponse = z.looseObject({
	contact_id: reference.nullish(),
	fullname: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	title: z.string().nullish(),
	mobile: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	thumb_url: z.string().nullish(),
	note: z.string().nullish(),
	document_count: numeric.nullish(),
	company_id: reference.nullish(),
	company_name: z.string().nullish(),
	company_logo_url: z.string().nullish(),
	created_at: z.string().nullish(),
});
const outListContactsResponse = z.looseObject({
	contacts: z.array(outContactResponse).nullish(),
});
const inCreateContactBody = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	fullname: z.string().optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
	title: z.string().optional(),
	phone: z.string().optional(),
	mobile: z.string().optional(),
	email: z.string().optional(),
	thumb_url: z.string().optional(),
	note: z.string().optional(),
});
const outCreateContactResponse = z.looseObject({
	contact_id: reference.nullish(),
});
const outProductPropertyFieldDto = z.looseObject({
	product_property_id: reference.nullish(),
	value: z.string().nullish(),
});
const outImageDto = z.looseObject({
	id: reference.nullish(),
	transforms: z
		.looseObject({
			scale: numeric.nullish(),
			translate_x: numeric.nullish(),
			translate_y: numeric.nullish(),
		})
		.nullish(),
});
const outProductDto = z.looseObject({
	id: reference.nullish(),
	entity_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	sku: z.string().nullish(),
	price: z.string().nullish(),
	meta_data: z
		.looseObject({
			locale: z.string().nullish(),
			currency: z.string().nullish(),
			optional_product: z.boolean().nullish(),
			quantity: z
				.looseObject({
					variable: z.boolean().nullish(),
					default_min_value: z.string().nullish(),
					default_max_value: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by: z.string().nullish(),
	updated_by: z.string().nullish(),
	tax: z.string().nullish(),
	product_property_fields: z.array(outProductPropertyFieldDto).nullish(),
	images: z.array(outImageDto).nullish(),
});
const outProductPropertyUsageDto = z.looseObject({
	resource_id: reference.nullish(),
	type: z.string().nullish(),
	number_of_times: numeric.nullish(),
	updated_at: z.string().nullish(),
});
const outProductPropertyDto = z.looseObject({
	id: reference.nullish(),
	entity_id: reference.nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	type: z.string().nullish(),
	unit: z.string().nullish(),
	created_at: z.string().nullish(),
	created_by: z.string().nullish(),
	updated_at: z.string().nullish(),
	updated_by: z.string().nullish(),
	usages: z.array(outProductPropertyUsageDto).nullish(),
});
const inUpdateProductPropertyFieldDto = z.strictObject({
	product_property_id: identifier,
	value: z.string(),
});
const inCreateProductDto = z.strictObject({
	name: z.string(),
	description: z.string(),
	sku: z.string(),
	price: z.string(),
	tax: z.string().optional(),
	meta_data: z.strictObject({
		locale: z.string(),
		currency: z.string(),
		optional_product: z.boolean().optional(),
		quantity: z
			.strictObject({
				variable: z.boolean().optional(),
				default_min_value: z.string().optional(),
				default_max_value: z.string().optional(),
			})
			.optional(),
	}),
	product_property_fields: z.array(inUpdateProductPropertyFieldDto).optional(),
});
const inUpdateImageDto = z.strictObject({
	id: identifier,
	transforms: z
		.strictObject({
			scale: z.number().optional(),
			translate_x: z.number().optional(),
			translate_y: z.number().optional(),
		})
		.optional(),
});
const inUpdateProductDto = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	sku: z.string().optional(),
	price: z.string().optional(),
	tax: z.string().optional(),
	meta_data: z
		.strictObject({
			locale: z.string(),
			currency: z.string(),
			optional_product: z.boolean().optional(),
			quantity: z
				.strictObject({
					variable: z.boolean().optional(),
					default_min_value: z.string().optional(),
					default_max_value: z.string().optional(),
				})
				.optional(),
		})
		.optional(),
	product_property_fields: z.array(inUpdateProductPropertyFieldDto).optional(),
	images: z.array(inUpdateImageDto).optional(),
});
const outListEmailTemplateDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const outGetEmailTemplateResponse = z.looseObject({
	email_template: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
});
const inCreateEmailTemplateBody = z.strictObject({
	name: z.string(),
	code: z.string(),
});
const outCreatedEmailTemplateDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	code: z.string().nullish(),
	entity_id: reference.nullish(),
});
const inUpdateEmailTemplateBody = z.strictObject({
	name: z.string().optional(),
	code: z.string().optional(),
});
const outCommunicationTemplateDto = z.looseObject({
	id: reference.nullish(),
	entity_id: reference.nullish(),
	name: z.string().nullish(),
	language: z.string().nullish(),
	email_sendout_template: z
		.looseObject({
			email_subject: z.string().nullish(),
			message: z.string().nullish(),
			button_text: z.string().nullish(),
			footer: z.string().nullish(),
			sms_message: z.string().nullish(),
			automatic_message: z.boolean().nullish(),
			role_texts: z
				.looseObject({
					signer: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					approver: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					cc: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	email_sendout_reminder_template: z
		.looseObject({
			email_subject: z.string().nullish(),
			message: z.string().nullish(),
			button_text: z.string().nullish(),
			footer: z.string().nullish(),
			sms_message: z.string().nullish(),
			automatic_message: z.boolean().nullish(),
			role_texts: z
				.looseObject({
					signer: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					approver: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					cc: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	signed_sendout_template: z
		.looseObject({
			email_subject: z.string().nullish(),
			message: z.string().nullish(),
			button_text: z.string().nullish(),
			footer: z.string().nullish(),
			role_texts: z
				.looseObject({
					signer: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					approver: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
					cc: z
						.looseObject({
							enabled: z.boolean().nullish(),
							email_subject: z.string().nullish(),
							message: z.string().nullish(),
							sms_message: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	conversation_sendout_template: z
		.looseObject({
			conversation_starter: z.string().nullish(),
			automatic_message: z.boolean().nullish(),
			reminder_message: z.string().nullish(),
			automatic_reminder_message: z.boolean().nullish(),
		})
		.nullish(),
	created_by: z.string().nullish(),
	updated_by: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	status: z.string().nullish(),
	deleted_at: numeric.nullish(),
	deleted_by: z.string().nullish(),
	type: z.string().nullish(),
});
const inCreateCommunicationTemplateBody = z.strictObject({
	name: z.string(),
	language: z.enum([
		'sv',
		'da',
		'no',
		'fr',
		'en',
		'es',
		'de',
		'nl',
		'pt',
		'fi',
		'pl',
	]),
	email_sendout_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			sms_message: z.string().optional(),
			automatic_message: z.boolean().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	email_sendout_reminder_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			sms_message: z.string().optional(),
			automatic_message: z.boolean().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	signed_sendout_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	conversation_sendout_template: z
		.strictObject({
			conversation_starter: z.string().optional(),
			automatic_message: z.boolean().optional(),
			reminder_message: z.string().optional(),
			automatic_reminder_message: z.boolean().optional(),
		})
		.optional(),
	tags: z.array(z.string()).optional(),
	status: z.enum(['draft', 'published', 'deleted']),
	type: z.enum(['default', 'none']).optional(),
});
const inUpdateCommunicationTemplateBody = z.strictObject({
	name: z.string().optional(),
	language: z
		.enum(['sv', 'da', 'no', 'fr', 'en', 'es', 'de', 'nl', 'pt', 'fi', 'pl'])
		.optional(),
	email_sendout_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			sms_message: z.string().optional(),
			automatic_message: z.boolean().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	email_sendout_reminder_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			sms_message: z.string().optional(),
			automatic_message: z.boolean().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	signed_sendout_template: z
		.strictObject({
			email_subject: z.string().optional(),
			message: z.string().optional(),
			button_text: z.string().optional(),
			footer: z.string().optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					approver: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
					cc: z
						.strictObject({
							enabled: z.boolean(),
							email_subject: z.string().optional(),
							message: z.string().optional(),
							sms_message: z.string().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
		})
		.optional(),
	conversation_sendout_template: z
		.strictObject({
			conversation_starter: z.string().optional(),
			automatic_message: z.boolean().optional(),
			reminder_message: z.string().optional(),
			automatic_reminder_message: z.boolean().optional(),
		})
		.optional(),
	tags: z.array(z.string()).optional(),
	status: z.enum(['draft', 'published', 'deleted']).optional(),
});
const outFolderPathItem = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outFolderListItem = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
});
const outGetFolderResponse = z.looseObject({
	current: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			path: z.array(outFolderPathItem).nullish(),
		})
		.nullish(),
	folders: z.array(outFolderListItem).nullish(),
});
const outGetVideoResponse = z.looseObject({
	video_id: reference.nullish(),
	video_type: z.string().nullish(),
	video_title: z.string().nullish(),
	video_url: z.string().nullish(),
	thumb_url: z.string().nullish(),
	saved: z.boolean().nullish(),
	published: z.boolean().nullish(),
	editable: z.boolean().nullish(),
	created_at: z.string().nullish(),
});
const outGetVideoJobResponse = z.looseObject({
	Status: z.string().nullish(),
	video_url: z.string().nullish(),
	thumb_url: z.string().nullish(),
});
const outUserBasicDto = z.looseObject({
	user_id: reference.nullish(),
	name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	status: z.string().nullish(),
	role: z.string().nullish(),
	team_name: z.string().nullish(),
	team_ids: z.array(reference).nullish(),
	team_names: z.array(z.string()).nullish(),
	last_login: z.string().nullish(),
});
const outUserEntity = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	plan: z.string().nullish(),
	plan_title: z.string().nullish(),
	role: z.string().nullish(),
	auth: z.string().nullish(),
});
const outGetUserResponse = z.looseObject({
	user: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			mobile: z.string().nullish(),
			title: z.string().nullish(),
			note: z.string().nullish(),
			thumb_url: z.string().nullish(),
			entity_id: reference.nullish(),
			entity_name: z.string().nullish(),
			language: z.string().nullish(),
			timezone: z.string().nullish(),
			app_mode: z.string().nullish(),
			role: z.string().nullish(),
			disallow_create: z.boolean().nullish(),
			status: z.string().nullish(),
			team_id: reference.nullish(),
			team_ids: z.array(reference).nullish(),
			access: z
				.looseObject({
					contractroom_access: z.boolean().nullish(),
					dealroom_access: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outPerfomer = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	thumb_url: z.string().nullish(),
	count: numeric.nullish(),
	value: numeric.nullish(),
	total: numeric.nullish(),
});
const outUserStatisticsDto = z.looseObject({
	statistics: z
		.looseObject({
			vod: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			expired: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			hot: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			sent: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			active: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			signed: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			won: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			won_last: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			hit_total: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			estimated: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			hit: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			hit_last: z
				.looseObject({ value: numeric.nullish(), count: numeric.nullish() })
				.nullish(),
			dealtime: z
				.looseObject({
					count_days: numeric.nullish(),
					count_hours: numeric.nullish(),
				})
				.nullish(),
			dealtime_last: z
				.looseObject({
					count_days: numeric.nullish(),
					count_hours: numeric.nullish(),
				})
				.nullish(),
			performers: z.array(outPerfomer).nullish(),
		})
		.nullish(),
	daterange: z
		.looseObject({
			current: z
				.looseObject({ start: z.string().nullish(), end: z.string().nullish() })
				.nullish(),
			previous: z
				.looseObject({ start: z.string().nullish(), end: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
});
const outUserSessionDto = z.looseObject({
	session: z
		.looseObject({
			entity_hash: z.string().nullish(),
			entity_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			full_name: z.string().nullish(),
			thumb_url: z.string().nullish(),
			email: z.string().nullish(),
			mobile: z.string().nullish(),
			user_hash: z.string().nullish(),
			user_role: z.string().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			timezone: z.string().nullish(),
			app_mode: z.string().nullish(),
			user_created_at: z.string().nullish(),
			registration_source: z.string().nullish(),
			registration_campaign: z.string().nullish(),
			registration_device: z.string().nullish(),
			achievements_level: z.string().nullish(),
			entity_created_at: z.string().nullish(),
			plan: z.string().nullish(),
			is_sub_entity: z.boolean().nullish(),
			entity_count: numeric.nullish(),
			team_count: numeric.nullish(),
			login_count: numeric.nullish(),
			device_count: numeric.nullish(),
			instant_phone: z.boolean().nullish(),
			salesnavigator: z.boolean().nullish(),
			externaleditor: z.boolean().nullish(),
			show_team: z.boolean().nullish(),
			show_all: z.boolean().nullish(),
			security_attachment: z.boolean().nullish(),
			security_restrict: z.boolean().nullish(),
			data_visibility_mode: z.string().nullish(),
			security_social: z.boolean().nullish(),
			security_sms: z.boolean().nullish(),
			security_share: z.boolean().nullish(),
			security_obfuscate: z.boolean().nullish(),
			team_id: reference.nullish(),
			team_ids: z.array(reference).nullish(),
			team_names: z.array(z.string()).nullish(),
			disallow_create: z.boolean().nullish(),
			iio_hash: z.string().nullish(),
			iio_hash_ios: z.string().nullish(),
			iio_hash_android: z.string().nullish(),
		})
		.nullish(),
});
const inUpdateUserBody = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	title: z.string().optional(),
	phone: z.string().optional(),
	mobile: z.string().optional(),
	note: z.string().optional(),
	thumb_url: z.string().optional(),
	language: z.string().optional(),
	timezone: z.string().optional(),
	signature: z.string().optional(),
});
const inCreateUserBody = z.strictObject({
	email: z.string(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	title: z.string().optional(),
	phone: z.string().optional(),
	mobile: z.string().optional(),
	note: z.string().optional(),
	role: z.enum(['admin', 'user', 'manager', 'contentManager']).optional(),
	language: z.string().optional(),
	team_id: identifier.optional(),
	team_ids: z.array(identifier).optional(),
	skip_invitation: z.boolean().optional(),
});
const outCreateUserResponse = z.looseObject({
	user: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			mobile: z.string().nullish(),
			title: z.string().nullish(),
			note: z.string().nullish(),
			thumb_url: z.string().nullish(),
			entity_id: reference.nullish(),
			entity_name: z.string().nullish(),
			language: z.string().nullish(),
			timezone: z.string().nullish(),
			app_mode: z.string().nullish(),
			role: z.string().nullish(),
			disallow_create: z.boolean().nullish(),
			status: z.string().nullish(),
			team_id: reference.nullish(),
			team_ids: z.array(reference).nullish(),
			access: z
				.looseObject({
					contractroom_access: z.boolean().nullish(),
					dealroom_access: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outTeamsDto = z.looseObject({
	team_id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	team_user_count: numeric.nullish(),
});
const inCreateTeamBody = z.strictObject({
	name: z.string(),
	status: z.enum(['active', 'inactive']),
	settings: z
		.strictObject({ notification_email: z.string().nullable().optional() })
		.optional(),
});
const outCreateTeamResponse = z.looseObject({
	team: z
		.looseObject({
			team_id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			team_user_count: numeric.nullish(),
		})
		.nullish(),
});
const inUpdateTeamBody = z.strictObject({
	name: z.string().optional(),
	status: z.enum(['active', 'inactive']).optional(),
	settings: z
		.strictObject({ notification_email: z.string().nullable().optional() })
		.optional(),
});
const outTeamUserDto = z.looseObject({
	team_id: reference.nullish(),
	entity_id: reference.nullish(),
	user_id: reference.nullish(),
});
const inAddUserToTeamBody = z.strictObject({ user_id: identifier });
const outSalesforceWebhooksConnectionResponse = z.looseObject({
	id: reference.nullish(),
	api_base_url: z.string().nullish(),
	created_at: z.string().nullish(),
	read_app_policy: z.string().nullish(),
});
const inCreateSalesforceWebhooksConnectionBody = z.strictObject({
	api_base_url: z.string(),
	read_app_policy: z
		.enum(['AdminApprovedPreAuthorized', 'AllSelfAuthorized', 'unknown'])
		.optional(),
});
const inTestSalesforceWebhooksConnectionBody = z.strictObject({
	api_base_url: z.string(),
});
const outTestSalesforceWebhooksConnectionResponse = z.looseObject({
	ok: z.boolean().nullish(),
	latency_ms: numeric.nullish(),
	status_code: numeric.nullish(),
	code: z.string().nullish(),
	error: z.string().nullish(),
	error_description: z.string().nullish(),
});
const outNotificationDto = z.looseObject({
	document_id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	thumb_url: z.string().nullish(),
	company_name: z.string().nullish(),
	event_name: z.string().nullish(),
	document_name: z.string().nullish(),
	document_status: z.string().nullish(),
	external_id: reference.nullish(),
	event_meta_data: z.string().nullish(),
	created_at: z.string().nullish(),
});
const outGetNotificationsResponse = z.looseObject({
	notifications: z.array(outNotificationDto).nullish(),
});
const inCreateSigningGroupDto = z.strictObject({
	key: z.string(),
	name: z.string(),
	required_signatures: z.number(),
});
const inCreateDocumentRecipientDto = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	fullname: z.string().optional(),
	email: z.string().optional(),
	mobile: z.string().optional(),
	phone: z.string().optional(),
	title: z.string().optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
	company_id: identifier.optional(),
	thumb_url: z.string().optional(),
	note: z.string().optional(),
	role_id: identifier.optional(),
	role_name: z.string().optional(),
	verify_eid: z.boolean().optional(),
	verify_eid_type: z.string().optional(),
	verify_eid_number: z.string().optional(),
	verify_company_number: z.string().nullable().optional(),
	verify_eid_open: z.boolean().optional(),
	verify_sms: z.boolean().optional(),
	verify_sms_open: z.boolean().optional(),
	verify_sms_sign: z.boolean().optional(),
	verify_qna: z.boolean().optional(),
	verify_qna_open: z.boolean().optional(),
	verify_qna_sign: z.boolean().optional(),
	verify_qna_question: z.string().optional(),
	verify_qna_answer: z.string().optional(),
	role: z.string().optional(),
	order_num: z.number().optional(),
	signature: z.string().optional(),
	settings: z
		.strictObject({
			show_ssn_permission: z.boolean().optional(),
			exclude_verified_eid_signature: z.boolean().optional(),
			redact_date_of_birth: z.boolean().optional(),
			qes_allowed_methods: z.array(z.string()).optional(),
			signing_group_key: z.string().optional(),
		})
		.optional(),
});
const inCustomImageDto = z.strictObject({
	file_id: identifier,
	name: z.string().optional(),
	id: identifier.optional(),
});
const inCreateDocumentAttachmentDto = z.strictObject({
	id: identifier.nullable().optional(),
	title: z.string().optional(),
	description: z.string().optional(),
	type: z.enum(['external', 'file', 'upload']).optional(),
	url: z.string().optional(),
	filename: z.string().optional(),
	size: z.number().optional(),
	published: z.boolean().optional(),
	library: z.boolean().optional(),
	restrict_access: z.boolean().optional(),
	require_view: z.boolean().optional(),
});
const inCustomDataPropertyDto = z.strictObject({
	key: z.string(),
	value: z.union([z.string(), z.number(), z.boolean()]),
	value_type: z.enum(['string', 'number', 'boolean', 'setValues']).optional(),
	label: z.string().optional(),
});
const outCreateDocumentResponseDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	value: numeric.nullish(),
	type: z.string().nullish(),
	tags: z.string().nullish(),
	thumb_url: z.string().nullish(),
	external_id: reference.nullish(),
	external_client_id: reference.nullish(),
	external_editor_type: z.string().nullish(),
	external_editor_id: reference.nullish(),
	company_name: z.string().nullish(),
	company_number: z.string().nullish(),
	company_id: reference.nullish(),
	company_logo_url: z.string().nullish(),
	unique_id: reference.nullish(),
	is_selfsign: z.boolean().nullish(),
	is_signing_biometric: z.boolean().nullish(),
	is_signing_initials: z.boolean().nullish(),
	is_signing_forward: z.boolean().nullish(),
	is_identify_recipient: z.boolean().nullish(),
	is_private: z.boolean().nullish(),
	status: z.string().nullish(),
	send_date: z.string().nullish(),
	sign_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	download_url: z.string().nullish(),
	app_url: z.string().nullish(),
	user_id: reference.nullish(),
	sender_name: z.string().nullish(),
	sender_thumb_url: z.string().nullish(),
	sender_email: z.string().nullish(),
	parent_id: reference.nullish(),
	email_send_template_id: reference.nullish(),
	email_send_subject: z.string().nullish(),
	email_send_message: z.string().nullish(),
	is_signing: z.boolean().nullish(),
	is_signing_order: z.boolean().nullish(),
	is_signed: z.boolean().nullish(),
	expiration_date: z.string().nullish(),
	is_scheduled_sending: z.boolean().nullish(),
	scheduled_sending_time: z.string().nullish(),
	is_reminder_sending: z.boolean().nullish(),
	is_video: z.boolean().nullish(),
	video_id: reference.nullish(),
	is_auto_comment: z.boolean().nullish(),
	auto_comment_text: z.string().nullish(),
	is_auto_comment_email: z.boolean().nullish(),
	auto_comment_email: z.string().nullish(),
	entity_auto_comment_text: z.string().nullish(),
	entity_auto_comment_email: z.string().nullish(),
	field_count: numeric.nullish(),
	contract_start_date: z.string().nullish(),
	contract_end_date: z.string().nullish(),
	settings: z
		.looseObject({
			qualifiedElectronicSignature: z.boolean().nullish(),
			omitIpFromCertificate: z.boolean().nullish(),
			verifyRecipientSsn: z.boolean().nullish(),
			externalEidSignature: z.boolean().nullish(),
			externalSignatureSettings: z
				.looseObject({
					identificationStages: z.array(z.string()).nullish(),
					signAttachments: z.boolean().nullish(),
					fieldCapture: z.string().nullish(),
				})
				.nullish(),
			nameTemplate: z.string().nullish(),
			expirationDays: numeric.nullish(),
			blockRecipientInvite: z.boolean().nullish(),
			signCopyEmails: z.array(z.string()).nullish(),
			contextualCommenting: z.boolean().nullish(),
			redlining: z
				.looseObject({
					recipientSuggestions: z.boolean().nullish(),
					internalSuggestions: z.boolean().nullish(),
				})
				.nullish(),
			comment: z
				.looseObject({
					disabled: z.boolean().nullish(),
					disableAfterSign: z.boolean().nullish(),
				})
				.nullish(),
			signingGroups: z.array(outDocumentSigningGroupDto).nullish(),
			signRedirect: z.string().nullish(),
			contractDatesFromSignDate: z
				.looseObject({
					length: z
						.looseObject({
							years: numeric.nullish(),
							months: numeric.nullish(),
							days: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	preview_url: z.string().nullish(),
	name_template: z.string().nullish(),
	pages: z.array(outDocumentPageDto).nullish(),
	page_count: numeric.nullish(),
	stats: z
		.looseObject({
			document_page_count: numeric.nullish(),
			document_recipient_count: numeric.nullish(),
			document_visit_count: numeric.nullish(),
			document_visit_time: numeric.nullish(),
			document_page_completion: numeric.nullish(),
			document_viewer_count: numeric.nullish(),
		})
		.nullish(),
	attachments: z.array(outDocumentAttachmentDto).nullish(),
	rejection_reason: z.string().nullish(),
	recipients: z.array(outRecipientDto).nullish(),
});
const outCreateDocumentAsyncResponseDto = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
});
const inCreateEnvelopeRecipientBody = z.strictObject({
	email: z.string(),
	role_name: z.string().optional(),
	fullname: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	mobile: z.string().optional(),
	title: z.string().optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
	signing_group_id: z.record(z.string(), z.json()).nullable().optional(),
});
const inEnvelopeSigningGroupBody = z.strictObject({
	id: identifier,
	name: z.string(),
	required_signatures: z.number().optional(),
});
const inEnvelopeCustomDataPropertyDto = z.strictObject({
	key: z.string(),
	value: z.union([z.string(), z.number(), z.boolean()]),
	value_type: z.enum(['string', 'number', 'boolean', 'setValues']).optional(),
	label: z.string().optional(),
});
const inCreateEnvelopeDocumentBody = z.strictObject({
	type: z.string().optional(),
	value: z.number().optional(),
	external_id: identifier.optional(),
	custom_fields: z.array(inCustomFieldDto).optional(),
	custom_images: z.array(inCustomImageDto).optional(),
	attachments: z.array(inCreateDocumentAttachmentDto).optional(),
	custom_pricing_tables: z
		.array(inUpdateDocumentPricingTableBody)
		.nullable()
		.optional(),
	video_id: identifier.optional(),
	tags: z.string().optional(),
	custom_data: z
		.strictObject({ properties: z.array(inEnvelopeCustomDataPropertyDto) })
		.optional(),
	company_name: z.string().optional(),
	company_number: z.string().optional(),
	name: z.string(),
	template_id: identifier.optional(),
	file_id: identifier.optional(),
	requirement: z.enum(['required', 'optional']),
	order_num: z.number().optional(),
});
const outCreatedEnvelopeDocumentDto = z.looseObject({
	id: reference.nullish(),
	template_id: reference.nullish(),
	requirement: z.string().nullish(),
	status: z.string().nullish(),
});
const outCreateEnvelopeRecipientDto = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
	signing_group_id: reference.nullish(),
	role: z.string().nullish(),
	personal_link: z.string().nullish(),
});
const outCreateEnvelopeResponseDto = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	external_id: reference.nullish(),
	documents: z.array(outCreatedEnvelopeDocumentDto).nullish(),
	recipients: z.array(outCreateEnvelopeRecipientDto).nullish(),
	signing_groups: z.array(outEnvelopeSigningGroupDto).nullish(),
	welcome_message: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

export const getacceptEndpointInputSchemas = {
	'account.test': z.strictObject({}),
	'account.getSettings': z.strictObject({}),
	'account.listFeatures': z.strictObject({}),
	'documents.list': z.strictObject({
		sort_by: z.string().optional(),
		sort_order: z.string().optional(),
		showteam: z.string().optional(),
		showall: z.string().optional(),
		external_id: identifier.optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		external_client_id: identifier.optional(),
		envelope_id: identifier.optional(),
		roles: z.string().optional(),
		filter: z.string().optional(),
	}),
	'documents.get': z.strictObject({
		id: segment,
		with_pages: z.string().optional(),
		with_small_pages: z.string().optional(),
		with_stats: z.string().optional(),
		with_attachments: z.string().optional(),
		in_object: z.string().optional(),
	}),
	'documents.getLatest': z.strictObject({
		filter: z.string().optional(),
		in_object: z.string().optional(),
		with_pages: z.string().optional(),
		with_small_pages: z.string().optional(),
		with_stats: z.string().optional(),
		with_attachments: z.string().optional(),
	}),
	'documents.getByExternalId': z.strictObject({ externalId: segment }),
	'documents.getStatus': z.strictObject({ id: segment }),
	'documents.update': z.strictObject({
		id: segment,
		body: inUpdateDocumentBody,
	}),
	'documents.recallOrDelete': z.strictObject({ id: segment }),
	'documents.seal': z.strictObject({
		id: segment,
		body: inSealDocumentBody.optional(),
	}),
	'documents.send': z.strictObject({
		id: segment,
		body: inSendDocumentBody.optional(),
	}),
	'documents.sendToRecipients': z.strictObject({
		id: segment,
		body: inSendDocumentToRecipientsBody,
	}),
	'documents.forward': z.strictObject({
		id: segment,
		body: inForwardDocumentBody,
	}),
	'documents.setExpiration': z.strictObject({
		id: segment,
		body: inUpdateDocumentExpirationBody,
	}),
	'documents.markSigned': z.strictObject({
		id: segment,
		body: inManuallySignDocumentBody,
	}),
	'documents.markLost': z.strictObject({ id: segment }),
	'documents.publishRevision': z.strictObject({
		id: segment,
		body: inCreateDocumentRevisionBody,
	}),
	'documents.createVersion': z.strictObject({
		id: segment,
		body: inCreateNewDocumentVersionBody.optional(),
	}),
	'documents.preview': z.strictObject({
		id: segment,
		body: inDocumentPreviewBody,
	}),
	'documents.listEvents': z.strictObject({ documentId: segment }),
	'documents.listLog': z.strictObject({ documentId: segment }),
	'documents.listPages': z.strictObject({ documentId: segment }),
	'documents.listPageTimes': z.strictObject({
		documentId: segment,
		recipient_id: identifier.optional(),
	}),
	'recipients.list': z.strictObject({ id: segment }),
	'recipients.removeSigner': z.strictObject({
		id: segment,
		recipientId: segment,
	}),
	'reminders.getOptions': z.strictObject({ documentId: segment }),
	'reminders.send': z.strictObject({
		documentId: segment,
		body: inCreateDocumentReminderBody,
	}),
	'fields.list': z.strictObject({
		documentId: segment,
		resolveEditorFields: z.boolean().optional(),
	}),
	'fields.create': z.strictObject({ id: segment, body: inCreateDocumentField }),
	'fields.fill': z.strictObject({ id: segment, body: inPopulateFields }),
	'fields.getValues': z.strictObject({ documentId: segment }),
	'pricing.get': z.strictObject({
		id: segment,
		exclude_media: z.string().optional(),
		experimental_calculations: z.boolean().optional(),
	}),
	'pricing.update': z.strictObject({
		id: segment,
		body: inUpdateDocumentPricingTablesBody,
	}),
	'attachments.listForDocument': z.strictObject({ id: segment }),
	'attachments.list': z.strictObject({}),
	'comments.list': z.strictObject({ documentId: segment }),
	'comments.create': z.strictObject({
		id: segment,
		body: inCreateDocumentCommentBody,
	}),
	'comments.listLatest': z.strictObject({
		showall: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'documentData.list': z.strictObject({
		documentId: segment,
		limit: z.number().optional(),
		offset: z.number().optional(),
	}),
	'documentData.get': z.strictObject({
		documentId: segment,
		customDataId: segment,
	}),
	'documentData.create': z.strictObject({
		documentId: segment,
		body: inCreateDocumentCustomDataBody,
	}),
	'documentData.update': z.strictObject({
		documentId: segment,
		customDataId: segment,
		body: inUpdateDocumentCustomDataBody,
	}),
	'documentData.delete': z.strictObject({
		documentId: segment,
		customDataId: segment,
	}),
	'dataProperties.list': z.strictObject({}),
	'dataProperties.create': z.strictObject({
		body: inAddCustomDataPropertyBody,
	}),
	'dataProperties.update': z.strictObject({
		key: segment,
		body: inUpdateEntityCustomDataPropertyBody,
	}),
	'dataProperties.delete': z.strictObject({ key: segment }),
	'tags.list': z.strictObject({}),
	'documentTypes.list': z.strictObject({}),
	'envelopes.list': z.strictObject({
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'envelopes.get': z.strictObject({ envelopeId: segment }),
	'envelopes.update': z.strictObject({
		envelopeId: segment,
		body: inUpdateEnvelopeBody,
	}),
	'envelopes.delete': z.strictObject({ envelopeId: segment }),
	'envelopes.seal': z.strictObject({ envelopeId: segment }),
	'templates.list': z.strictObject({
		folder_id: identifier.optional(),
		showall: z.string().optional(),
		with_communication_template: z.string().optional(),
		status: z.enum(['published', 'draft']).optional(),
	}),
	'templates.get': z.strictObject({ templateId: segment }),
	'templates.listRoles': z.strictObject({ templateId: segment }),
	'templates.listFields': z.strictObject({ templateId: segment }),
	'templates.listFieldRoles': z.strictObject({ templateId: segment }),
	'templates.getPricing': z.strictObject({ templateId: segment }),
	'templates.updatePricing': z.strictObject({
		templateId: segment,
		body: inUpdateDocumentPricingTablesBody,
	}),
	'templates.listImages': z.strictObject({ templateId: segment }),
	'templates.getEditorLink': z.strictObject({
		templateId: segment,
		body: inGetTemplateEditorBody,
	}),
	'subscriptions.list': z.strictObject({
		id: identifier.optional(),
		event: z
			.enum([
				'document.created',
				'document.sent',
				'document.viewed',
				'document.reviewed',
				'document.opened',
				'document.signed',
				'document.approved',
				'document.expired',
				'document.rejected',
				'document.partially_rejected',
				'document.downloaded',
				'document.printed',
				'document.forwarded',
				'document.partially_signed',
				'document.recalled',
				'document.new_version_published',
				'document.lost',
				'document.page_tracked',
				'document.commented',
				'document.hardbounced',
				'envelope.signed',
				'comment.created',
				'comment.resolved',
				'comment.reply_created',
			])
			.optional(),
		host: z.string().optional(),
	}),
	'subscriptions.get': z.strictObject({ id: segment }),
	'subscriptions.listEvents': z.strictObject({}),
	'subscriptions.listErrors': z.strictObject({
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'subscriptions.delete': z.strictObject({ id: segment }),
	'subscriptions.sendTest': z.strictObject({ body: inTestSubscriptionBody }),
	'contacts.list': z.strictObject({
		filter: z.enum(['active', 'inactive', 'signed']).optional(),
		sort_by: z
			.enum(['name', 'email', 'company_name', 'document_count', 'created'])
			.optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		showteam: z.string().optional(),
		showall: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		search: z.string().optional(),
	}),
	'contacts.create': z.strictObject({ body: inCreateContactBody }),
	'contacts.delete': z.strictObject({ id: segment }),
	'products.list': z.strictObject({
		search_terms: z.string().optional(),
		limit: z.number().optional(),
		offset: z.number().optional(),
		sort_by: z.string().optional(),
		sort: z.string().optional(),
	}),
	'products.listProperties': z.strictObject({
		limit: z.number().optional(),
		offset: z.number().optional(),
	}),
	'products.create': z.strictObject({ body: inCreateProductDto }),
	'products.update': z.strictObject({
		productId: segment,
		body: inUpdateProductDto,
	}),
	'products.delete': z.strictObject({ productId: segment }),
	'emailTemplates.list': z.strictObject({}),
	'emailTemplates.get': z.strictObject({ emailTemplateId: segment }),
	'emailTemplates.create': z.strictObject({ body: inCreateEmailTemplateBody }),
	'emailTemplates.update': z.strictObject({
		emailTemplateId: segment,
		body: inUpdateEmailTemplateBody,
	}),
	'messageTemplates.list': z.strictObject({
		limit: z.number().optional(),
		offset: z.number().optional(),
		statuses: z.string().optional(),
	}),
	'messageTemplates.get': z.strictObject({ communicationTemplateId: segment }),
	'messageTemplates.create': z.strictObject({
		body: inCreateCommunicationTemplateBody,
	}),
	'messageTemplates.update': z.strictObject({
		communicationTemplateId: segment,
		body: inUpdateCommunicationTemplateBody,
	}),
	'folders.list': z.strictObject({
		type: z.enum(['archive', 'template']).optional(),
	}),
	'folders.get': z.strictObject({ id: segment }),
	'videos.list': z.strictObject({
		offset: z.string().optional(),
		limit: z.string().optional(),
		include_video_url: z.string().optional(),
		include_thumb_url: z.string().optional(),
	}),
	'videos.get': z.strictObject({ id: segment }),
	'videos.getJob': z.strictObject({ id: segment }),
	'users.list': z.strictObject({}),
	'users.getMe': z.strictObject({}),
	'users.get': z.strictObject({ id: segment }),
	'users.getStatistics': z.strictObject({
		id: segment,
		showall: z.boolean().optional(),
	}),
	'users.getSession': z.strictObject({ id: segment }),
	'users.updateMe': z.strictObject({ body: inUpdateUserBody }),
	'users.create': z.strictObject({ body: inCreateUserBody }),
	'users.delete': z.strictObject({ id: segment }),
	'users.deactivate': z.strictObject({ id: segment }),
	'teams.list': z.strictObject({}),
	'teams.create': z.strictObject({ body: inCreateTeamBody }),
	'teams.update': z.strictObject({ teamId: segment, body: inUpdateTeamBody }),
	'teams.delete': z.strictObject({ teamId: segment }),
	'teams.listUsers': z.strictObject({ teamId: segment }),
	'teams.addUser': z.strictObject({
		teamId: segment,
		body: inAddUserToTeamBody,
	}),
	'teams.removeUser': z.strictObject({ teamId: segment, userId: segment }),
	'salesforce.list': z.strictObject({}),
	'salesforce.connect': z.strictObject({
		body: inCreateSalesforceWebhooksConnectionBody,
	}),
	'salesforce.test': z.strictObject({
		body: inTestSalesforceWebhooksConnectionBody,
	}),
	'salesforce.disconnect': z.strictObject({ api_base_url: z.string() }),
	'account.listNotifications': z.strictObject({
		showall: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		since: z.number().optional(),
	}),
	'users.getMyStatistics': z.strictObject({ showall: z.boolean().optional() }),
	'documents.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			type: z.string().optional(),
			value: z.number().optional(),
			tags: z.string().optional(),
			external_id: identifier.optional(),
			external_client_id: identifier.optional(),
			company_name: z.string().optional(),
			company_number: z.string().optional(),
			expiration_date: z.union([z.number().int(), z.string()]).optional(),
			template_id: identifier.optional(),
			external_editor_type: z.string().optional(),
			external_editor_id: identifier.optional(),
			replace_pages: z.boolean().optional(),
			keep_fields: z.boolean().optional(),
			page_order: z.array(z.string()).optional(),
			file_name: z.string().optional(),
			file_ids: identifier.optional(),
			is_signing: z.boolean().optional(),
			is_selfsign: z.boolean().optional(),
			is_signing_biometric: z.boolean().optional(),
			is_signing_initials: z.boolean().optional(),
			is_signing_forward: z.boolean().optional(),
			is_signing_order: z.boolean().optional(),
			qualified_electronic_signature: z.boolean().optional(),
			external_eid_signature: z.boolean().optional(),
			external_signature_settings: z
				.strictObject({ identification_stages: z.array(z.string()).optional() })
				.optional(),
			comment_settings: z
				.strictObject({
					disabled: z.boolean().optional(),
					disable_after_sign: z.boolean().optional(),
				})
				.optional(),
			sign_redirect: z.string().nullable().optional(),
			block_recipient_invite: z.boolean().optional(),
			sign_copy_emails: z.array(z.string()).nullable().optional(),
			signing_groups: z.array(inCreateSigningGroupDto).nullable().optional(),
			contract_dates_from_sign_date: z
				.strictObject({
					length: z
						.strictObject({
							years: z.number().int().optional(),
							months: z.number().int().optional(),
							days: z.number().int().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
			omit_ip_from_certificate: z.boolean().optional(),
			verify_recipient_ssn: z.boolean().optional(),
			is_identify_recipient: z.boolean().optional(),
			sender_id: identifier.nullable().optional(),
			sender_email: z.string().nullable().optional(),
			email_send_subject: z.string().optional(),
			email_send_message: z.string().optional(),
			email_send_template_id: identifier.optional(),
			communication_template_id: identifier.optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
					approver: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
					cc: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			is_reminder_sending: z.number().optional(),
			is_sms_sending: z.number().optional(),
			is_sms_reminder: z.number().optional(),
			reminder_opened: z.number().optional(),
			reminder_opened_days: z.number().optional(),
			reminder_signed: z.number().optional(),
			reminder_signed_days: z.number().optional(),
			reminder_repeat: z.number().optional(),
			reminder_repeat_days: z.number().optional(),
			reminder_expiration: z.number().optional(),
			reminder_expiration_days: z.number().optional(),
			reminder_weekend: z.number().optional(),
			is_auto_comment: z.number().optional(),
			auto_comment_text: z.string().optional(),
			is_private: z.boolean().optional(),
			recipients: z.array(inCreateDocumentRecipientDto).optional(),
			custom_fields: z.array(inCustomFieldDto).optional(),
			custom_images: z.array(inCustomImageDto).optional(),
			attachments: z.array(inCreateDocumentAttachmentDto).optional(),
			custom_data: z
				.strictObject({ properties: z.array(inCustomDataPropertyDto) })
				.optional(),
			custom_pricing_tables: z
				.array(inUpdateDocumentPricingTableBody)
				.nullable()
				.optional(),
			video_id: identifier.optional(),
		}),
	}),
	'documents.createAndSend': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			type: z.string().optional(),
			value: z.number().optional(),
			tags: z.string().optional(),
			external_id: identifier.optional(),
			external_client_id: identifier.optional(),
			company_name: z.string().optional(),
			company_number: z.string().optional(),
			expiration_date: z.union([z.number().int(), z.string()]).optional(),
			template_id: identifier.optional(),
			external_editor_type: z.string().optional(),
			external_editor_id: identifier.optional(),
			replace_pages: z.boolean().optional(),
			keep_fields: z.boolean().optional(),
			page_order: z.array(z.string()).optional(),
			file_name: z.string().optional(),
			file_ids: identifier.optional(),
			is_signing: z.boolean().optional(),
			is_selfsign: z.boolean().optional(),
			is_signing_biometric: z.boolean().optional(),
			is_signing_initials: z.boolean().optional(),
			is_signing_forward: z.boolean().optional(),
			is_signing_order: z.boolean().optional(),
			qualified_electronic_signature: z.boolean().optional(),
			external_eid_signature: z.boolean().optional(),
			external_signature_settings: z
				.strictObject({ identification_stages: z.array(z.string()).optional() })
				.optional(),
			comment_settings: z
				.strictObject({
					disabled: z.boolean().optional(),
					disable_after_sign: z.boolean().optional(),
				})
				.optional(),
			sign_redirect: z.string().nullable().optional(),
			block_recipient_invite: z.boolean().optional(),
			sign_copy_emails: z.array(z.string()).nullable().optional(),
			signing_groups: z.array(inCreateSigningGroupDto).nullable().optional(),
			contract_dates_from_sign_date: z
				.strictObject({
					length: z
						.strictObject({
							years: z.number().int().optional(),
							months: z.number().int().optional(),
							days: z.number().int().optional(),
						})
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
			omit_ip_from_certificate: z.boolean().optional(),
			verify_recipient_ssn: z.boolean().optional(),
			is_identify_recipient: z.boolean().optional(),
			is_scheduled_sending: z.boolean().optional(),
			scheduled_sending_time: z.string().optional(),
			sender_id: identifier.nullable().optional(),
			sender_email: z.string().nullable().optional(),
			email_send_subject: z.string().optional(),
			email_send_message: z.string().optional(),
			email_send_template_id: identifier.optional(),
			communication_template_id: identifier.optional(),
			role_texts: z
				.strictObject({
					signer: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
					approver: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
					cc: z
						.strictObject({
							email_subject: z.string().optional(),
							message: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			is_reminder_sending: z.number().optional(),
			is_sms_sending: z.number().optional(),
			is_sms_reminder: z.number().optional(),
			reminder_opened: z.number().optional(),
			reminder_opened_days: z.number().optional(),
			reminder_signed: z.number().optional(),
			reminder_signed_days: z.number().optional(),
			reminder_repeat: z.number().optional(),
			reminder_repeat_days: z.number().optional(),
			reminder_expiration: z.number().optional(),
			reminder_expiration_days: z.number().optional(),
			reminder_weekend: z.number().optional(),
			is_auto_comment: z.number().optional(),
			auto_comment_text: z.string().optional(),
			is_private: z.boolean().optional(),
			recipients: z.array(inCreateDocumentRecipientDto).optional(),
			custom_fields: z.array(inCustomFieldDto).optional(),
			custom_images: z.array(inCustomImageDto).optional(),
			attachments: z.array(inCreateDocumentAttachmentDto).optional(),
			custom_data: z
				.strictObject({ properties: z.array(inCustomDataPropertyDto) })
				.optional(),
			custom_pricing_tables: z
				.array(inUpdateDocumentPricingTableBody)
				.nullable()
				.optional(),
			video_id: identifier.optional(),
		}),
	}),
	'envelopes.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			external_id: identifier.optional(),
			welcome_message: z.string().optional(),
			recipients: z.array(inCreateEnvelopeRecipientBody),
			signing_groups: z.array(inEnvelopeSigningGroupBody).optional(),
			documents: z.array(inCreateEnvelopeDocumentBody),
			settings: z
				.strictObject({
					expiration_date: z.number().optional(),
					sign_copy_emails: z.array(z.string()).nullable().optional(),
					is_private: z.boolean().optional(),
				})
				.optional(),
			auth: z
				.strictObject({
					verification: z
						.strictObject({
							sms: z.boolean().optional(),
							qna: z
								.strictObject({ question: z.string(), answer: z.string() })
								.optional(),
						})
						.optional(),
					signing: z.strictObject({ sms: z.boolean().optional() }).optional(),
				})
				.optional(),
		}),
	}),
	'envelopes.createAndSend': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			external_id: identifier.optional(),
			welcome_message: z.string().optional(),
			recipients: z.array(inCreateEnvelopeRecipientBody),
			signing_groups: z.array(inEnvelopeSigningGroupBody).optional(),
			documents: z.array(inCreateEnvelopeDocumentBody),
			settings: z
				.strictObject({
					expiration_date: z.number().optional(),
					sign_copy_emails: z.array(z.string()).nullable().optional(),
					is_private: z.boolean().optional(),
				})
				.optional(),
			auth: z
				.strictObject({
					verification: z
						.strictObject({
							sms: z.boolean().optional(),
							qna: z
								.strictObject({ question: z.string(), answer: z.string() })
								.optional(),
						})
						.optional(),
					signing: z.strictObject({ sms: z.boolean().optional() }).optional(),
				})
				.optional(),
		}),
	}),
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			event: z.enum([
				'document.created',
				'document.sent',
				'document.viewed',
				'document.reviewed',
				'document.opened',
				'document.signed',
				'document.approved',
				'document.expired',
				'document.rejected',
				'document.partially_rejected',
				'document.downloaded',
				'document.printed',
				'document.forwarded',
				'document.partially_signed',
				'document.recalled',
				'document.new_version_published',
				'document.lost',
				'document.page_tracked',
				'document.commented',
				'document.hardbounced',
				'envelope.signed',
				'comment.created',
				'comment.resolved',
				'comment.reply_created',
			]),
			target_url: callback,
			global: z.boolean().optional(),
			host: z.string().optional(),
			payload: z
				.string()
				.refine((v) => v !== '***', 'Enter the real value')
				.optional(),
			notification_email: z.string().optional(),
		}),
	}),
	'subscriptions.replace': z.strictObject({
		id: segment,
		body: z.strictObject({
			event: z.enum([
				'document.created',
				'document.sent',
				'document.viewed',
				'document.reviewed',
				'document.opened',
				'document.signed',
				'document.approved',
				'document.expired',
				'document.rejected',
				'document.partially_rejected',
				'document.downloaded',
				'document.printed',
				'document.forwarded',
				'document.partially_signed',
				'document.recalled',
				'document.new_version_published',
				'document.lost',
				'document.page_tracked',
				'document.commented',
				'document.hardbounced',
				'envelope.signed',
				'comment.created',
				'comment.resolved',
				'comment.reply_created',
			]),
			target_url: callback,
			global: z.boolean().optional(),
			host: z.string().optional(),
			payload: z
				.string()
				.refine((v) => v !== '***', 'Enter the real value')
				.optional(),
			notification_email: z.string().optional(),
		}),
	}),
};
export const getacceptEndpointOutputSchemas = {
	'account.test': outTestResponse,
	'account.getSettings': outEntityResponse,
	'account.listFeatures': z.looseObject({
		features: z.array(outFeatureResponse),
	}),
	'documents.list': z.array(outDocumentListItemDto),
	'documents.get': z.union([
		outDocumentDetailsDto,
		z.array(outLatestDocumentInObjectDto),
	]),
	'documents.getLatest': z.union([
		outDocumentDetailsDto,
		z.array(outLatestDocumentInObjectDto),
	]),
	'documents.getByExternalId': z.union([
		outDocumentDetailsDto,
		z.array(z.json()),
	]),
	'documents.getStatus': outDocumentStatusDto,
	'documents.update': z.null(),
	'documents.recallOrDelete': z.null(),
	'documents.seal': outSealDocumentResponse,
	'documents.send': outSendDocumentResponse,
	'documents.sendToRecipients': z.null(),
	'documents.forward': z.null(),
	'documents.setExpiration': outUpdateDocumentExpirationResponse,
	'documents.markSigned': z.union([z.null(), z.looseObject({})]),
	'documents.markLost': z.null(),
	'documents.publishRevision': z.record(z.string(), z.json()).nullable(),
	'documents.createVersion': outCreateNewDocumentVersionResponseDto,
	'documents.preview': outDocumentPreviewResponse.nullable(),
	'documents.listEvents': z.array(outDocumentEventDto).nullable(),
	'documents.listLog': z.array(outDocumentLogDto),
	'documents.listPages': z.looseObject({
		pages: z.array(outDocumentPageDto),
		page_count: numeric.nullish(),
	}),
	'documents.listPageTimes': z.looseObject({
		pages: z.array(outDocumentPageTrackingDto),
		page_count: numeric.nullish(),
	}),
	'recipients.list': z.looseObject({ recipients: z.array(outRecipientDto) }),
	'recipients.removeSigner': z.null(),
	'reminders.getOptions': z.looseObject({
		entity: z
			.looseObject({ sms_reminder_text: z.string().nullish() })
			.nullish(),
		recipients: z.array(outReminderRecipient),
	}),
	'reminders.send': z.union([
		outCreateDocumentReminderResponse,
		z.array(z.json()),
	]),
	'fields.list': z.looseObject({
		fields: z.array(outTemplateFieldsFieldDto),
		editor_fields: z.array(outDocumentEditorFieldDto),
	}),
	'fields.create': outCreateDocumentFieldResponse,
	'fields.fill': z.null(),
	'fields.getValues': z
		.array(z.record(z.string(), z.union([z.string(), numeric])))
		.nullable(),
	'pricing.get': z.looseObject({
		pricing_tables: z.array(outDocumentPricingTableDto),
	}),
	'pricing.update': z.null(),
	'attachments.listForDocument': z.looseObject({
		attachments: z.array(outDocumentAttachmentDto),
	}),
	'attachments.list': z.looseObject({ attachments: z.array(outAttachmentDto) }),
	'comments.list': z.array(outDocumentCommentDto),
	'comments.create': outDocumentCommentCreatedDto,
	'comments.listLatest': z.array(outLatestCommentDto),
	'documentData.list': z.looseObject({
		custom_data: z.array(outDocumentCustomDataPropertyDto),
		total_count: numeric.nullish(),
	}),
	'documentData.get': outDocumentCustomDataPropertyDto,
	'documentData.create': outDocumentCustomDataPropertyDto,
	'documentData.update': z.null(),
	'documentData.delete': z.null(),
	'dataProperties.list': z.looseObject({
		entity_id: reference.nullish(),
		allowed_properties: z.array(outAllowedCustomDataProperty),
	}),
	'dataProperties.create': outEntityCustomDataSettingsDto,
	'dataProperties.update': z.null(),
	'dataProperties.delete': z.null(),
	'tags.list': z.looseObject({ tags: z.array(outTagDto) }).nullable(),
	'documentTypes.list': z
		.looseObject({ document_types: z.array(outDocumentTypeDto) })
		.nullable(),
	'envelopes.list': z.looseObject({
		envelopes: z.array(outEnvelopeListItemDto),
		total_count: numeric.nullish(),
	}),
	'envelopes.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		external_id: reference.nullish(),
		status: z.string().nullish(),
		document_ids: z.array(reference),
		documents: z.array(outEnvelopeDocumentDto),
		recipients: z.array(outEnvelopeStateRecipientDto),
		signing_groups: z.array(outEnvelopeSigningGroupDto),
		welcome_message: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'envelopes.update': outEnvelopeMetadataDto,
	'envelopes.delete': z.null(),
	'envelopes.seal': outSealEnvelopeResponseDto,
	'templates.list': z.looseObject({
		templates: z.array(outTemplateListItemDto),
	}),
	'templates.get': outTemplateDetailsDto,
	'templates.listRoles': z.looseObject({ roles: z.array(outTemplateRoleDto) }),
	'templates.listFields': z.looseObject({
		fields: z.array(outTemplateFieldsFieldDto),
		editor_fields: z.array(outTemplateEditorFieldDto),
	}),
	'templates.listFieldRoles': z.looseObject({
		roles: z.array(outTemplateRoleDto),
		fields: z.array(outTemplateFieldDto),
	}),
	'templates.getPricing': z.looseObject({
		pricing_tables: z.array(outTemplatePricingTableDto),
	}),
	'templates.updatePricing': z.null(),
	'templates.listImages': z.looseObject({
		custom_images: z.array(outCustomImage),
	}),
	'templates.getEditorLink': outGetTemplateEditorResponse.nullable(),
	'subscriptions.list': z.array(outSubscriptionResponse),
	'subscriptions.get': z.array(outSubscriptionResponse),
	'subscriptions.listEvents': z.array(outSubscriptionEventResponse),
	'subscriptions.listErrors': z.array(outSubscriptionErrorResponse),
	'subscriptions.delete': z.null(),
	'subscriptions.sendTest': z.union([z.null(), z.looseObject({})]),
	'contacts.list': z.union([outListContactsResponse, z.array(z.json())]),
	'contacts.create': outCreateContactResponse,
	'contacts.delete': z.null(),
	'products.list': z.looseObject({
		products: z.array(outProductDto),
		total_count: numeric.nullish(),
	}),
	'products.listProperties': z.looseObject({
		product_properties: z.array(outProductPropertyDto),
		total_count: numeric.nullish(),
	}),
	'products.create': outProductDto,
	'products.update': z.null(),
	'products.delete': z.null(),
	'emailTemplates.list': z.looseObject({
		'Default templates': z.array(outListEmailTemplateDto),
	}),
	'emailTemplates.get': outGetEmailTemplateResponse,
	'emailTemplates.create': outCreatedEmailTemplateDto,
	'emailTemplates.update': z.null(),
	'messageTemplates.list': z.looseObject({
		communication_templates: z.array(outCommunicationTemplateDto),
	}),
	'messageTemplates.get': z.looseObject({
		id: reference.nullish(),
		entity_id: reference.nullish(),
		name: z.string().nullish(),
		language: z.string().nullish(),
		email_sendout_template: z
			.looseObject({
				email_subject: z.string().nullish(),
				message: z.string().nullish(),
				button_text: z.string().nullish(),
				footer: z.string().nullish(),
				sms_message: z.string().nullish(),
				automatic_message: z.boolean().nullish(),
				role_texts: z
					.looseObject({
						signer: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						approver: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						cc: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		email_sendout_reminder_template: z
			.looseObject({
				email_subject: z.string().nullish(),
				message: z.string().nullish(),
				button_text: z.string().nullish(),
				footer: z.string().nullish(),
				sms_message: z.string().nullish(),
				automatic_message: z.boolean().nullish(),
				role_texts: z
					.looseObject({
						signer: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						approver: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						cc: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		signed_sendout_template: z
			.looseObject({
				email_subject: z.string().nullish(),
				message: z.string().nullish(),
				button_text: z.string().nullish(),
				footer: z.string().nullish(),
				role_texts: z
					.looseObject({
						signer: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						approver: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
						cc: z
							.looseObject({
								enabled: z.boolean().nullish(),
								email_subject: z.string().nullish(),
								message: z.string().nullish(),
								sms_message: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		conversation_sendout_template: z
			.looseObject({
				conversation_starter: z.string().nullish(),
				automatic_message: z.boolean().nullish(),
				reminder_message: z.string().nullish(),
				automatic_reminder_message: z.boolean().nullish(),
			})
			.nullish(),
		created_by: z.string().nullish(),
		updated_by: z.string().nullish(),
		tags: z.array(z.string()),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		deleted_at: numeric.nullish(),
		deleted_by: z.string().nullish(),
		type: z.string().nullish(),
	}),
	'messageTemplates.create': outCommunicationTemplateDto,
	'messageTemplates.update': z.null(),
	'folders.list': z
		.looseObject({
			current: z
				.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
					path: z.array(outFolderPathItem).nullish(),
				})
				.nullish(),
			folders: z.array(outFolderListItem),
		})
		.nullable(),
	'folders.get': outGetFolderResponse,
	'videos.list': z.looseObject({ videos: z.array(outGetVideoResponse) }),
	'videos.get': outGetVideoResponse,
	'videos.getJob': outGetVideoJobResponse,
	'users.list': z.looseObject({ users: z.array(outUserBasicDto) }),
	'users.getMe': z.looseObject({
		user: z
			.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				mobile: z.string().nullish(),
				title: z.string().nullish(),
				note: z.string().nullish(),
				thumb_url: z.string().nullish(),
				entity_id: reference.nullish(),
				entity_name: z.string().nullish(),
				language: z.string().nullish(),
				timezone: z.string().nullish(),
				app_mode: z.string().nullish(),
				role: z.string().nullish(),
				disallow_create: z.boolean().nullish(),
				status: z.string().nullish(),
				team_id: reference.nullish(),
				team_ids: z.array(reference).nullish(),
				access: z
					.looseObject({
						contractroom_access: z.boolean().nullish(),
						dealroom_access: z.boolean().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		entities: z.array(outUserEntity),
	}),
	'users.get': outGetUserResponse,
	'users.getStatistics': outUserStatisticsDto,
	'users.getSession': outUserSessionDto,
	'users.updateMe': z.null(),
	'users.create': outCreateUserResponse,
	'users.delete': z.null(),
	'users.deactivate': z.null(),
	'teams.list': z.looseObject({ teams: z.array(outTeamsDto) }).nullable(),
	'teams.create': outCreateTeamResponse,
	'teams.update': z.null(),
	'teams.delete': z.null(),
	'teams.listUsers': z.looseObject({ users: z.array(outTeamUserDto) }),
	'teams.addUser': outTeamUserDto,
	'teams.removeUser': z.null(),
	'salesforce.list': z.looseObject({
		connections: z.array(outSalesforceWebhooksConnectionResponse),
	}),
	'salesforce.connect': outSalesforceWebhooksConnectionResponse,
	'salesforce.test': outTestSalesforceWebhooksConnectionResponse,
	'salesforce.disconnect': z.null(),
	'account.listNotifications': z.union([
		outGetNotificationsResponse,
		z.array(z.json()),
	]),
	'users.getMyStatistics': outUserStatisticsDto,
	'documents.create': z.union([
		outCreateDocumentResponseDto,
		outCreateDocumentAsyncResponseDto,
	]),
	'documents.createAndSend': z.union([
		outCreateDocumentResponseDto,
		outCreateDocumentAsyncResponseDto,
	]),
	'envelopes.create': outCreateEnvelopeResponseDto,
	'envelopes.createAndSend': outCreateEnvelopeResponseDto,
	'subscriptions.create': z.array(outSubscriptionResponse),
	'subscriptions.replace': z.array(outSubscriptionResponse),
};
