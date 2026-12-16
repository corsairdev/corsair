// Generated from Docupilot's OpenAPI spec (https://api-us1.docupilot.app/dashboard/api/v2/schema/,
// fetched 2026-12-09); docupilot-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type DocupilotJsonValue =
	| null
	| boolean
	| number
	| string
	| DocupilotJsonValue[]
	| { [key: string]: DocupilotJsonValue | undefined };

export const DOCUPILOT_OPERATION_IDS = [
	'batches.updateDraft',
	'batches.trigger',
	'batches.upload',
	'wordAddIn.editTemplate',
	'wordAddIn.listPromptSuggestions',
	'batches.cancel',
	'batches.get',
	'batches.getDraft',
	'batches.getMapping',
	'batches.list',
	'contentBlocks.copy',
	'contentBlocks.create',
	'contentBlocks.delete',
	'contentBlocks.download',
	'contentBlocks.get',
	'contentBlocks.getByKey',
	'contentBlocks.getSchema',
	'contentBlocks.getTestData',
	'contentBlocks.list',
	'contentBlocks.listTemplates',
	'contentBlocks.preview',
	'contentBlocks.setEditorVersion',
	'contentBlocks.test',
	'contentBlocks.update',
	'contentBlocks.updateContent',
	'deliveries.addAttachments',
	'deliveries.create',
	'deliveries.delete',
	'deliveries.deleteAttachment',
	'deliveries.downloadAttachment',
	'deliveries.get',
	'deliveries.list',
	'deliveries.update',
	'deliveries.upgradeDocusign',
	'documents.generate',
	'documents.getTestData',
	'documents.suggestTestData',
	'documents.test',
	'domains.get',
	'domains.verify',
	'envelopeDocuments.add',
	'envelopeDocuments.delete',
	'envelopeDocuments.download',
	'envelopeDocuments.downloadAttachment',
	'envelopeDocuments.preview',
	'envelopeDocuments.update',
	'envelopeRecipients.create',
	'envelopeRecipients.delete',
	'envelopeRecipients.downloadAttachments',
	'envelopeRecipients.list',
	'envelopeRecipients.update',
	'envelopes.cancel',
	'envelopes.countByStatus',
	'envelopes.create',
	'envelopes.delete',
	'envelopes.export',
	'envelopes.get',
	'envelopes.getHistory',
	'envelopes.getResponses',
	'envelopes.getSigningLink',
	'envelopes.list',
	'envelopes.listTrash',
	'envelopes.restore',
	'envelopes.send',
	'envelopes.sendCopy',
	'envelopes.sendReminder',
	'envelopes.trash',
	'envelopes.update',
	'extensions.get',
	'extensions.run',
	'files.append',
	'files.convert',
	'files.transformPdf',
	'folders.create',
	'folders.delete',
	'folders.list',
	'folders.update',
	'history.export',
	'history.list',
	'history.listExports',
	'history.listMerges',
	'history.retryDelivery',
	'mergeLinks.create',
	'mergeLinks.delete',
	'mergeLinks.list',
	'organization.get',
	'team.list',
	'templateVersions.copy',
	'templateVersions.download',
	'templateVersions.get',
	'templateVersions.list',
	'templateVersions.listMinor',
	'templateVersions.publish',
	'templateVersions.rename',
	'templateVersions.restore',
	'templateVersions.toggleStarred',
	'templates.copy',
	'templates.create',
	'templates.delete',
	'templates.download',
	'templates.get',
	'templates.getSchema',
	'templates.list',
	'templates.listAll',
	'templates.listTrash',
	'templates.migrateNativeSyntax',
	'templates.moveMany',
	'templates.preview',
	'templates.publish',
	'templates.restore',
	'templates.setEditorVersion',
	'templates.trash',
	'templates.update',
	'templates.updateContent',
	'users.getMe',
	'workflows.run',
	'workspaces.list',
] as const;

export type DocupilotOperationId = (typeof DOCUPILOT_OPERATION_IDS)[number];

export type DocupilotConvertFileUrlInput = {
	url: string;
	type: string;
};

export type DocupilotDynamicImageInput = {
	token: string;
	page?: number;
	left: number;
	top: number;
	width: number;
	height: number;
};

export type DocupilotFolderInput = {
	name: string;
};

export type DocupilotPDFTransformInputInput = {
	id: string;
	file_url: string;
};

export type DocupilotTemplateSettingsInput = {
	margin?: {
		top?: number;
		left?: number;
		right?: number;
		bottom?: number;
	} | null;
	timezone?: string;
	dynamic_images?: Array<DocupilotDynamicImageInput> | null;
	output_file_name?: string;
	output_type?: 'html' | 'pdf' | 'jpeg' | 'png' | 'docx' | 'pptx' | 'xlsx';
	password?: string | null;
	format?: 'A3' | 'A4' | 'A5' | 'Legal' | 'Letter' | 'Tabloid' | 'Custom';
	orientation?: 'portrait' | 'landscape';
	header?: string | null;
	footer?: string | null;
	width?: number | null;
	height?: number | null;
	auto_number?: number | null;
	flatten_pdf?: boolean;
	emulate_mode?: 'print' | 'screen' | null;
};

export type DocupilotAzureBlobStorageDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	path?: string | null;
	/** Azure blob container name. */
	container_name?: string | null;
};

export type DocupilotBoxDriveDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	folder?: string | null;
	folder_id?: string | null;
};

export type DocupilotBulkGen = {
	id?: number | null;
	errors?: Array<DocupilotBulkGenTask> | null;
	file_name?: string | null;
	status?: number | null;
	start_time?: string | null;
	end_time?: string | null;
	total?: number | null;
	success?: number | null;
	updated_time?: string | null;
	delimiter?: string | null;
	created_by?: number | null;
	updated_by?: number | null;
};

export type DocupilotBulkGenData = {
	id?: number | null;
	created_by?: number | null;
	updated_by?: number | null;
	data?: Record<string, Array<string | null>> | null;
	row_count?: number | null;
	suggested_mapping?: DocupilotBulkGenSuggestedMapping | null;
	delimiter?: string | null;
};

export type DocupilotBulkGenMappingValue =
	| (
			| string
			| {
					mapping?: Record<string, DocupilotBulkGenMappingValue> | null;
			  }
	  )
	| null;

export type DocupilotBulkGenSuggestedMapping = {
	header_mapping?: Record<string, DocupilotBulkGenMappingValue> | null;
	group_by?: string | null;
};

export type DocupilotBulkGenTask = {
	status_message?: string | null;
};

export type DocupilotChildDocumentMergeHistory = {
	id?: number | null;
	delivery_type?: string | null;
	status?: string | null;
	message?: Record<string, DocupilotJsonValue> | null;
	delivery?: number | null;
};

export type DocupilotChildTemplate = {
	id?: number | null;
	title?: string | null;
	description?: string | null;
	type?: string | null;
	created_time?: string | null;
	updated_time?: string | null;
	document_status?: string | null;
	deleted_time?: string | null;
	use_v2_editor?: boolean | null;
	created_by?: number | null;
	updated_by?: number | null;
	folder?: number | null;
};

export type DocupilotContentBlock = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	key?: string | null;
	type?: string | null;
	created_by?: number | null;
	updated_by?: number | null;
	created_time?: string | null;
	updated_time?: string | null;
	use_v2_editor?: boolean | null;
};

export type DocupilotContentBlockDetailByKeyResponse = {
	name?: string | null;
	type?: string | null;
	schema?: Array<DocupilotTemplateSchema> | null;
};

export type DocupilotContentBlockEditorVersion = {
	use_v2_editor?: boolean | null;
};

export type DocupilotDocuSignDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	custom_tags?: Record<
		string,
		Record<string, Array<Record<string, DocupilotJsonValue>>>
	> | null;
	signers?: Array<{
		order?: string | null;
		recipient_type?: string | null;
		name?: string | null;
		is_email_delivery?: boolean | null;
		is_sms_delivery?: boolean | null;
		email_address?: string | null;
		country_code?: string | null;
		phone_number?: string | null;
	}> | null;
	reminder_settings?: {
		reminder_delay?: number | null;
		reminder_frequency?: number | null;
	} | null;
	overwrite_account_defaults?: boolean | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	subject?: string | null;
	message?: string | null;
	fullname_anchor_tags?: boolean | null;
	sequenced_signing?: boolean | null;
	expire_after?: number | null;
	enable_optional_signers?: boolean | null;
	api_version?: string | null;
	folder_id?: string | null;
	folder_name?: string | null;
	allow_reassign?: boolean | null;
};

export type DocupilotDocumentMergeHistory = {
	id?: number | null;
	data?: Record<string, DocupilotJsonValue> | null;
	template?: DocupilotChildTemplate | null;
	executed_deliveries?: Array<DocupilotChildDocumentMergeHistory> | null;
	is_data_expired?: boolean | null;
	action?: string | null;
	is_document_expired?: boolean | null;
	created_file_name?: string | null;
	created_time?: string | null;
};

export type DocupilotDocumentMergeLink = {
	id?: number | null;
	path?: string | null;
};

export type DocupilotDomain = {
	id?: number | null;
	domain_name?: string | null;
	txt_record?: string | null;
	is_txt_verified?: boolean | null;
	is_spf_verified?: boolean | null;
	spf_record?: string | null;
};

export type DocupilotDomainFailure = {
	spf_record?: string | null;
	txt_record?: string | null;
};

export type DocupilotDomainVerify = {
	success?: Array<string> | null;
	failures?: DocupilotDomainFailure | null;
};

export type DocupilotDropboxDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	folder?: string | null;
	mode?: string | null;
};

export type DocupilotDynamicImage = {
	token?: string | null;
	page?: number | null;
	left?: number | null;
	top?: number | null;
	width?: number | null;
	height?: number | null;
};

export type DocupilotEditorVersion = {
	use_v2_editor?: boolean | null;
};

export type DocupilotEmailDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	attachments?: Array<DocupilotFile> | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	from_email?: string | null;
	to_email?: Array<string> | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
	headers?: Record<string, DocupilotJsonValue> | null;
	subject?: string | null;
	body?: string | null;
	enable_optional_recipients?: boolean | null;
};

export type DocupilotEnvelope = {
	id?: number | null;
	pending_signers_count?: number | null;
	is_waiting_for_me?: boolean | null;
	source?: string | null;
	envelope_id?: string | null;
	name?: string | null;
	status?: string | null;
	cc?: Array<string> | null;
	sequenced_signing?: boolean | null;
	expiry?: string | null;
	/** ex: P3D to send first reminders after 3 days of sending invite */
	first_reminder?: string | null;
	/** ex: P3D to send follow up reminders every 3 days */
	reminder_frequency?: string | null;
	warn_before?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	completed_at?: string | null;
	deleted_at?: string | null;
	archived_at?: string | null;
	declined_at?: string | null;
	voided_at?: string | null;
	/** ex: Reason for Declining or Voiding provided by signer or sender respectively */
	reason?: string | null;
	sender?: number | null;
	voided_by?: number | null;
	updated_by?: number | null;
	folder?: number | null;
};

export type DocupilotEnvelopeDetails = {
	id?: number | null;
	documents?: Array<DocupilotEnvelopeDocuments> | null;
	recipients?: Array<DocupilotEnvelopeRecipient> | null;
	envelope_id?: string | null;
	sn_envelope_id?: string | null;
	sn_invite_id?: string | null;
	name?: string | null;
	status?: string | null;
	cc?: Array<string> | null;
	sequenced_signing?: boolean | null;
	expiry?: string | null;
	/** ex: P3D to send first reminders after 3 days of sending invite */
	first_reminder?: string | null;
	/** ex: P3D to send follow up reminders every 3 days */
	reminder_frequency?: string | null;
	warn_before?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	completed_at?: string | null;
	deleted_at?: string | null;
	archived_at?: string | null;
	declined_at?: string | null;
	voided_at?: string | null;
	/** ex: Reason for Declining or Voiding provided by signer or sender respectively */
	reason?: string | null;
	source?: number | null;
	workspace?: number | null;
	sender?: number | null;
	voided_by?: number | null;
	updated_by?: number | null;
	folder?: number | null;
};

export type DocupilotEnvelopeDocumentDownloadResponse = {
	file_url?: string | null;
	file_name?: string | null;
};

export type DocupilotEnvelopeDocuments = {
	id?: number | null;
	document_name?: string | null;
	fields_meta?: Record<string, DocupilotJsonValue> | null;
	order?: number | null;
};

export type DocupilotEnvelopeFieldResponse = {
	signer_id?: string | null;
	document_id?: string | null;
	name?: string | null;
	type?: string | null;
	value?: string | null;
	file_name?: string | null;
};

export type DocupilotEnvelopeHistory = {
	envelope_id?: string | null;
	name?: string | null;
	status?: string | null;
	cc?: Array<string> | null;
	created_at?: string | null;
	signers?: Array<string> | null;
	history?: Array<DocupilotHistoryRecord> | null;
	sender_email?: string | null;
};

export type DocupilotEnvelopeRecipient = {
	id?: number | null;
	recipient_id?: string | null;
	email_address?: string | null;
	subject?: string | null;
	email_body?: string | null;
	name?: string | null;
	order?: number | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	invited_at?: string | null;
	last_reminded_at?: string | null;
	completed_at?: string | null;
	workspace?: number | null;
	envelope?: number | null;
};

export type DocupilotEnvelopeResponses = {
	data?: Array<DocupilotEnvelopeFieldResponse> | null;
};

export type DocupilotEnvelopeStatusCountResponse = {
	created?: number | null;
	pending?: number | null;
	voided?: number | null;
	declined?: number | null;
	completed?: number | null;
};

export type DocupilotEversignDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	signers?: Array<{
		pin?: string | null;
		name?: string | null;
		email?: string | null;
		order?: string | null;
	}> | null;
	recipients?: Array<{
		name?: string | null;
		email?: string | null;
	}> | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	title?: string | null;
	message?: string | null;
	use_signer_order?: boolean | null;
	reminders?: boolean | null;
	require_all_signers?: boolean | null;
	expires_in?: number | null;
	enable_optional_signers?: boolean | null;
};

export type DocupilotExportMergeHistory = {
	id?: number | null;
	name?: string | null;
	from_date?: string | null;
	to_date?: string | null;
	status?: string | null;
};

export type DocupilotExtensionConfig = {
	config?: Record<string, DocupilotJsonValue> | null;
};

export type DocupilotExtensionRunError = {
	template_id?: number | null;
	error?: string | null;
};

export type DocupilotExtensionRunResponse = {
	results?: Array<DocupilotExtensionRunResult> | null;
	errors?: Array<DocupilotExtensionRunError> | null;
};

export type DocupilotExtensionRunResult = {
	template_id?: number | null;
	file_name?: string | null;
	file_url?: string | null;
};

export type DocupilotFile = {
	id?: number | null;
	path?: string | null;
	name?: string | null;
	tag?: string | null;
	size?: number | null;
};

export type DocupilotFillablePdfSettings = {
	width?: number | null;
	height?: number | null;
	no_of_pages?: number | null;
	dynamic_images?: Record<string, DocupilotJsonValue> | null;
};

export type DocupilotFolder = {
	id?: number | null;
	name?: string | null;
	created_time?: string | null;
	updated_time?: string | null;
	created_by?: number | null;
	updated_by?: number | null;
};

export type DocupilotGoogleDriveDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	/** Base folder name */
	folder?: string | null;
	/** Base folder id */
	folder_id?: string | null;
	/** Dynamic folder path */
	path?: string | null;
};

export type DocupilotHelloSignDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	signers?: Array<{
		name?: string | null;
		email_address?: string | null;
	}> | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	title?: string | null;
	subject?: string | null;
	message?: string | null;
	cc?: Array<string> | null;
	use_text_tags?: boolean | null;
	hide_text_tags?: boolean | null;
	sequenced_signing?: boolean | null;
	enable_optional_signers?: boolean | null;
};

export type DocupilotHistoryRecord = {
	id?: number | null;
	event_name?: string | null;
	event_meta?: Record<string, DocupilotJsonValue> | null;
	server_time?: string | null;
	client_time?: string | null;
	ip_address?: string | null;
	/** Timestamp when this history log was created */
	created_at?: string | null;
	actor?: string | null;
};

export type DocupilotMergeHistory = {
	id?: number | null;
	template?: DocupilotChildTemplate | null;
	data?: Record<string, DocupilotJsonValue> | null;
	data_expired?: boolean | null;
	document_expired?: boolean | null;
	mode?: string | null;
	created_file_name?: string | null;
	delivery_type?: string | null;
	status?: string | null;
	created_time?: string | null;
	message?: Record<string, DocupilotJsonValue> | null;
	callback_status?: string | null;
	callback_failure_message?: string | null;
	delivery?: number | null;
};

export type DocupilotMoveTemplateResponse = {
	/** List of successfully moved template IDs */
	success?: Array<number> | null;
	/** Mapping of failed template IDs to error messages */
	failures?: Record<string, DocupilotTemplateMoveFailureDetail> | null;
};

export type DocupilotOneDriveDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	folder?: string | null;
};

export type DocupilotOrganization = {
	name?: string | null;
	subdomain?: string | null;
	logo?: string | null;
};

export type DocupilotPaginatedBulkGenList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotBulkGen> | null;
};

export type DocupilotPaginatedContentBlockList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotContentBlock> | null;
};

export type DocupilotPaginatedDocumentMergeHistoryList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotDocumentMergeHistory> | null;
};

export type DocupilotPaginatedEnvelopeList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotEnvelope> | null;
};

export type DocupilotPaginatedEnvelopeRecipientList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotEnvelopeRecipient> | null;
};

export type DocupilotPaginatedMergeHistoryList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotMergeHistory> | null;
};

export type DocupilotPaginatedTemplateInfoList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotTemplateInfo> | null;
};

export type DocupilotPaginatedTemplateList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotTemplate> | null;
	has_docusign_templates?: boolean | null;
};

export type DocupilotPaginatedTemplateVersionList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<DocupilotTemplateVersion> | null;
};

export type DocupilotPolymorphicDelivery =
	| DocupilotEmailDelivery
	| DocupilotWebhookDelivery
	| DocupilotSignatureDelivery
	| DocupilotDropboxDelivery
	| DocupilotOneDriveDelivery
	| DocupilotSharepointDelivery
	| DocupilotSignNowDelivery
	| DocupilotGoogleDriveDelivery
	| DocupilotS3Delivery
	| DocupilotHelloSignDelivery
	| DocupilotDocuSignDelivery
	| DocupilotEversignDelivery
	| DocupilotSignableDelivery
	| DocupilotYouSignDelivery
	| DocupilotSftpDelivery
	| DocupilotAzureBlobStorageDelivery
	| DocupilotBoxDriveDelivery;

type PrivateDeliveryField =
	| 'headers'
	| 'url'
	| 'payload'
	| 'success_callback_url'
	| 'success_callback_headers'
	| 'success_callback_payload';

type PublicDelivery<T> = T extends DocupilotPolymorphicDelivery
	? Omit<T, PrivateDeliveryField>
	: never;

type DocupilotPublicDelivery = PublicDelivery<DocupilotPolymorphicDelivery>;

export type DocupilotRestoreTemplateResponse = {
	status?: string | null;
};

export type DocupilotS3Delivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	bucket?: string | null;
	key_prefix?: string | null;
	region?: string | null;
	object_metadata?: Record<string, DocupilotJsonValue> | null;
};

export type DocupilotSftpDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	path?: string | null;
};

export type DocupilotSharepointDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	/** Base folder id */
	folder_id?: string | null;
	/** Drive id */
	drive_id?: string | null;
	/** Base folder path */
	base_folder_path?: string | null;
	/** Dynamic folder path */
	path?: string | null;
};

export type DocupilotSignNowDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	signers?: Array<{
		order?: string | null;
		role?: string | null;
		email?: string | null;
	}> | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	subject?: string | null;
	message?: string | null;
	cc?: Array<string> | null;
	sequenced_signing?: boolean | null;
	enable_optional_signers?: boolean | null;
};

export type DocupilotSignableDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	parties?: Array<{
		party_name?: string | null;
		party_email?: string | null;
		party_role?: string | null;
	}> | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	title?: string | null;
	expire_after?: number | null;
	remind_after?: number | null;
};

export type DocupilotSignatureDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	signers?: Array<{
		id?: number | null;
		order?: number | null;
		name?: string | null;
		email?: string | null;
		role_name?: string | null;
	}> | null;
	meta?: Record<string, Record<string, DocupilotJsonValue>> | null;
	use_default_reminders?: boolean | null;
	expiry?: number | null;
	first_reminder?: number | null;
	reminder_frequency?: number | null;
	warn_before?: number | null;
	sender?: number | null;
	sender_mode?: string | null;
	folder_name?: string | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	subject?: string | null;
	message?: string | null;
	cc?: Array<string> | null;
	sequenced_signing?: boolean | null;
	enable_optional_signers?: boolean | null;
	folder?: number | null;
};

export type DocupilotSigningLinkResponse = {
	signing_link?: string | null;
};

export type DocupilotTeamMember = {
	id?: number | null;
	user?: DocupilotUser | null;
	role?: string | null;
	deactivated_at?: string | null;
};

export type DocupilotTemplate = {
	id?: number | null;
	preferences?: DocupilotTemplateSettings | null;
	folder?: DocupilotFolder | null;
	has_docusign_delivery?: boolean | null;
	published?: boolean | null;
	title?: string | null;
	description?: string | null;
	type?: string | null;
	created_time?: string | null;
	updated_time?: string | null;
	document_status?: string | null;
	deleted_time?: string | null;
	use_v2_editor?: boolean | null;
	created_by?: number | null;
	updated_by?: number | null;
};

export type DocupilotTemplateDelivery = {
	id?: number | null;
	name?: string | null;
	type?: string | null;
};

export type DocupilotTemplateGenerateResponse = {
	file_url?: string | null;
	file_name?: string | null;
};

export type DocupilotTemplateInfo = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	type?: string | null;
};

export type DocupilotTemplateMoveFailureDetail = {
	detail?: string | null;
};

export type DocupilotTemplateSchema = {
	name?: string | null;
	type?: string | null;
	rType?: string | null;
	internal?: boolean | null;
	overrides?: Array<Record<string, DocupilotJsonValue>> | null;
	generics?: string | null;
	fields?: Array<DocupilotTemplateSchema> | null;
};

export type DocupilotTemplateSettings = {
	margin?: {
		top?: number | null;
		left?: number | null;
		right?: number | null;
		bottom?: number | null;
	} | null;
	timezone?: string | null;
	info?: DocupilotFillablePdfSettings | null;
	dynamic_images?: Array<DocupilotDynamicImage> | null;
	output_file_name?: string | null;
	output_type?: string | null;
	password?: string | null;
	format?: string | null;
	orientation?: string | null;
	header?: string | null;
	footer?: string | null;
	width?: number | null;
	height?: number | null;
	auto_number?: number | null;
	flatten_pdf?: boolean | null;
	emulate_mode?: string | null;
};

export type DocupilotTemplateTestResponse = {
	file_url?: string | null;
	file_name?: string | null;
};

export type DocupilotTemplateVersion = {
	id?: number | null;
	name?: string | null;
	version_type?: string | null;
	starred?: boolean | null;
	live?: boolean | null;
	created_time?: string | null;
	created_by_user_name?: string | null;
};

export type DocupilotTestContentBlock = {
	file_url?: string | null;
	file_name?: string | null;
};

export type DocupilotUser = {
	id?: number | null;
	/** globally unique identifier for user */
	guid?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	timezone?: string | null;
	locale?: string | null;
	theme?: string | null;
	g2_verified?: boolean | null;
	role?: string | null;
	is_mfa_enabled?: boolean | null;
};

export type DocupilotWebhookDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	url?: string | null;
	headers?: Record<string, DocupilotJsonValue> | null;
	payload?: Record<string, DocupilotJsonValue> | null;
};

export type DocupilotWorkflowExecuteResponse = {
	run_id?: string | null;
	status?: string | null;
};

export type DocupilotWorkspace = {
	id?: number | null;
	org_name?: string | null;
	unique_key?: string | null;
	role?: string | null;
	timezone?: string | null;
	plan_id?: string | null;
	plan_status?: string | null;
	active?: boolean | null;
	mfa_enforced?: boolean | null;
	created_time?: string | null;
};

export type DocupilotYouSignDelivery = {
	id?: number | null;
	failure_email_recipients?: string | null;
	account?: number | null;
	signers?: Array<{
		first_name?: string | null;
		last_name?: string | null;
		email?: string | null;
		phone_number?: string | null;
		locale?: string | null;
		success_url?: string | null;
		error_url?: string | null;
		signature_authentication_mode?: string | null;
		signature_level?: string | null;
		order?: number | null;
	}> | null;
	approvers?: Array<{
		locale?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		email?: string | null;
		phone_number?: string | null;
	}> | null;
	followers?: Array<{
		locale?: string | null;
		email?: string | null;
	}> | null;
	reminder_settings?: {
		interval_in_days?: number | null;
		max_occurrences?: number | null;
	} | null;
	name?: string | null;
	type?: string | null;
	success_callback_url?: string | null;
	success_callback_payload?: Record<string, DocupilotJsonValue> | null;
	success_callback_headers?: Record<string, DocupilotJsonValue> | null;
	last_used_on?: string | null;
	title?: string | null;
	email_custom_note?: string | null;
	delivery_mode?: string | null;
	ordered_signers?: boolean | null;
	timezone?: string | null;
	expiration_date?: string | null;
	custom_experience_id?: string | null;
	yousign_workspace_id?: string | null;
	audit_trail_locale?: string | null;
	enable_optional_signers?: boolean | null;
};

export type DocupilotOperationInputs = {
	'batches.updateDraft': {
		workspaceId?: string;
		template_id: number;
		id: number;
		delimiter: string;
		mapping: Record<string, DocupilotJsonValue>;
	};
	'batches.trigger': {
		workspaceId?: string;
		template_id: number;
		id: number;
		delimiter: string;
		mapping: Record<string, DocupilotJsonValue>;
		maxRows?: number;
	};
	'batches.upload': {
		workspaceId?: string;
		template_id: number;
		file: FileInput;
		delimiter?: string;
	};
	'wordAddIn.editTemplate': {
		workspaceId?: string;
		content_type: 'text' | 'group' | 'table';
		selected_content: string;
		user_input: string;
	};
	'wordAddIn.listPromptSuggestions': {
		workspaceId?: string;
		title: string;
		first_page_content?: string | null;
		main_headings?: string | null;
	};
	'batches.cancel': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Task id */
		id: number;
		/** Template id */
		template_id: number;
		status?: 0 | 1 | 2 | 3 | 4 | 5;
		start_time?: string | null;
		end_time?: string | null;
		total?: number | null;
		success?: number | null;
		delimiter?: string | null;
	};
	'batches.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Task id */
		id: number;
		/** Template id */
		template_id: number;
	};
	'batches.getDraft': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Task id */
		id: number;
		/** Template id */
		template_id: number;
	};
	'batches.getMapping': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** A single character used to delimit columns in the batch process file. */
		delimiter?: string;
		/** Task id */
		id: number;
		/** Template id */
		template_id: number;
	};
	'batches.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Template id */
		template_id: number;
	};
	'contentBlocks.copy': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		name: string;
		description?: string | null;
		key: string;
	};
	'contentBlocks.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		name: string;
		key: string;
		file: FileInput;
		description?: string | null;
	};
	'contentBlocks.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'contentBlocks.download': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'contentBlocks.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'contentBlocks.getByKey': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** API name (key) of the content block */
		key: string;
	};
	'contentBlocks.getSchema': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A search term. */
		search?: string;
	};
	'contentBlocks.getTestData': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'contentBlocks.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** A search term. */
		search?: string;
	};
	'contentBlocks.listTemplates': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** A search term. */
		search?: string;
	};
	'contentBlocks.preview': {
		/** Workspace unique_key */
		workspaceId?: string;
		format?: 'json' | 'octet-stream';
		id: string;
	};
	'contentBlocks.setEditorVersion': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		use_v2_editor?: boolean;
	};
	'contentBlocks.test': {
		data?: Record<string, DocupilotJsonValue>;
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Use the current user's saved content block test data instead of the request body. */
		use_data?: boolean;
	};
	'contentBlocks.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		name: string;
		description?: string | null;
	};
	'contentBlocks.updateContent': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		name?: string;
		file?: FileInput;
	};
	'deliveries.addAttachments': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
		attachments: Array<FileInput>;
	};
	'deliveries.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Template id */
		template_id: number;
		failure_email_recipients?: string | null;
		account?: number | null | number;
		name: string;
		type:
			| 'azure_blob_storage'
			| 'box_drive'
			| 'signature'
			| 'docu_sign'
			| 'sign_now'
			| 'dropbox'
			| 'google_drive'
			| 'one_drive'
			| 'sharepoint'
			| 'eversign'
			| 'webhook'
			| 'hellosign'
			| 'aws_s3'
			| 'signable'
			| 'yousign'
			| 'email'
			| 'sftp';
		success_callback_url?: string | null;
		success_callback_payload?: Record<string, DocupilotJsonValue> | null;
		success_callback_headers?: Record<string, DocupilotJsonValue> | null;
		last_used_on?: string | null;
		from_email?: string | null;
		to_email?: Array<string>;
		cc?: Array<string>;
		bcc?: Array<string>;
		headers?: Record<string, DocupilotJsonValue> | null;
		subject?: string | string | null;
		body?: string;
		enable_optional_recipients?: boolean;
		url?: string | null;
		payload?: Record<string, DocupilotJsonValue> | null;
		signers?:
			| Array<{
					id?: number;
					order?: number;
					name: string;
					email: string;
					role_name?: string;
			  }>
			| Array<{
					order?: string;
					role: string;
					email: string;
			  }>
			| Array<{
					name: string;
					email_address: string;
			  }>
			| Array<{
					order?: string;
					recipient_type: 'signer' | 'agent' | 'cc' | 'editor';
					name: string;
					is_email_delivery: boolean;
					is_sms_delivery: boolean;
					email_address?: string;
					country_code?: string;
					phone_number?: string;
			  }>
			| Array<{
					pin?: string;
					name: string;
					email: string;
					order?: string;
			  }>
			| Array<{
					first_name: string;
					last_name: string;
					email: string;
					phone_number?: string;
					locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
					success_url?: string;
					error_url?: string;
					signature_authentication_mode: 'otp_email' | 'otp_sms' | 'no_otp';
					signature_level:
						| 'electronic_signature'
						| 'advanced_electronic_signature'
						| 'electronic_signature_with_qualified_certificate'
						| 'qualified_electronic_signature_mode_1';
					order?: number;
			  }>;
		meta?: Record<string, Record<string, DocupilotJsonValue>>;
		use_default_reminders?: boolean;
		expiry?: number | null;
		first_reminder?: number | null;
		reminder_frequency?: number | null;
		warn_before?: number | null;
		sender?: number | null;
		sender_mode?: 'fixed' | 'smart';
		folder_name?: string | null;
		message?: string | null;
		sequenced_signing?: boolean;
		enable_optional_signers?: boolean;
		folder?: number | null | string;
		mode?: 'add_as_new' | 'conflict' | 'overwrite';
		folder_id?: string | string | null;
		/** Drive id */
		drive_id?: string;
		/** Base folder path */
		base_folder_path?: string;
		path?: string | null;
		bucket?: string;
		key_prefix?: string | null;
		region?: string | null;
		object_metadata?: Record<string, DocupilotJsonValue> | null;
		title?: string | null | string;
		use_text_tags?: boolean;
		hide_text_tags?: boolean;
		custom_tags?: Record<
			string,
			Record<string, Array<Record<string, DocupilotJsonValue>>>
		> | null;
		reminder_settings?:
			| {
					reminder_delay: number;
					reminder_frequency: number;
			  }
			| null
			| {
					interval_in_days: 1 | 2 | 7 | 14;
					max_occurrences: number;
			  }
			| null;
		overwrite_account_defaults?: boolean;
		fullname_anchor_tags?: boolean;
		expire_after?: number | null;
		allow_reassign?: boolean;
		recipients?: Array<{
			name: string;
			email: string;
		}> | null;
		use_signer_order?: boolean;
		reminders?: boolean;
		require_all_signers?: boolean;
		expires_in?: number | null;
		parties?: Array<{
			party_name: string;
			party_email: string;
			party_role: 'signer' | 'copy';
		}>;
		remind_after?: number | null;
		approvers?: Array<{
			locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
			first_name: string;
			last_name: string;
			email: string;
			phone_number?: string;
		}> | null;
		followers?: Array<{
			locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
			email: string;
		}> | null;
		email_custom_note?: string | null;
		delivery_mode?: 'email';
		ordered_signers?: boolean;
		timezone?: string | null;
		expiration_date?: string | null;
		custom_experience_id?: string | null;
		yousign_workspace_id?: string | null;
		audit_trail_locale?: string | null;
		/** Azure blob container name. */
		container_name?: string;
	};
	'deliveries.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'deliveries.deleteAttachment': {
		/** Workspace unique_key */
		workspaceId?: string;
		attachment_id: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'deliveries.downloadAttachment': {
		/** Workspace unique_key */
		workspaceId?: string;
		attachment_id: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'deliveries.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'deliveries.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** Template id */
		template_id: number;
	};
	'deliveries.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
		failure_email_recipients?: string | null;
		account?: number | null | number;
		name: string;
		type:
			| 'azure_blob_storage'
			| 'box_drive'
			| 'signature'
			| 'docu_sign'
			| 'sign_now'
			| 'dropbox'
			| 'google_drive'
			| 'one_drive'
			| 'sharepoint'
			| 'eversign'
			| 'webhook'
			| 'hellosign'
			| 'aws_s3'
			| 'signable'
			| 'yousign'
			| 'email'
			| 'sftp';
		success_callback_url?: string | null;
		success_callback_payload?: Record<string, DocupilotJsonValue> | null;
		success_callback_headers?: Record<string, DocupilotJsonValue> | null;
		last_used_on?: string | null;
		from_email?: string | null;
		to_email?: Array<string>;
		cc?: Array<string>;
		bcc?: Array<string>;
		headers?: Record<string, DocupilotJsonValue> | null;
		subject?: string | string | null;
		body?: string;
		enable_optional_recipients?: boolean;
		url?: string | null;
		payload?: Record<string, DocupilotJsonValue> | null;
		signers?:
			| Array<{
					id?: number;
					order?: number;
					name: string;
					email: string;
					role_name?: string;
			  }>
			| Array<{
					order?: string;
					role: string;
					email: string;
			  }>
			| Array<{
					name: string;
					email_address: string;
			  }>
			| Array<{
					order?: string;
					recipient_type: 'signer' | 'agent' | 'cc' | 'editor';
					name: string;
					is_email_delivery: boolean;
					is_sms_delivery: boolean;
					email_address?: string;
					country_code?: string;
					phone_number?: string;
			  }>
			| Array<{
					pin?: string;
					name: string;
					email: string;
					order?: string;
			  }>
			| Array<{
					first_name: string;
					last_name: string;
					email: string;
					phone_number?: string;
					locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
					success_url?: string;
					error_url?: string;
					signature_authentication_mode: 'otp_email' | 'otp_sms' | 'no_otp';
					signature_level:
						| 'electronic_signature'
						| 'advanced_electronic_signature'
						| 'electronic_signature_with_qualified_certificate'
						| 'qualified_electronic_signature_mode_1';
					order?: number;
			  }>;
		meta?: Record<string, Record<string, DocupilotJsonValue>>;
		use_default_reminders?: boolean;
		expiry?: number | null;
		first_reminder?: number | null;
		reminder_frequency?: number | null;
		warn_before?: number | null;
		sender?: number | null;
		sender_mode?: 'fixed' | 'smart';
		folder_name?: string | null;
		message?: string | null;
		sequenced_signing?: boolean;
		enable_optional_signers?: boolean;
		folder?: number | null | string;
		mode?: 'add_as_new' | 'conflict' | 'overwrite';
		folder_id?: string | string | null;
		/** Drive id */
		drive_id?: string;
		/** Base folder path */
		base_folder_path?: string;
		path?: string | null;
		bucket?: string;
		key_prefix?: string | null;
		region?: string | null;
		object_metadata?: Record<string, DocupilotJsonValue> | null;
		title?: string | null | string;
		use_text_tags?: boolean;
		hide_text_tags?: boolean;
		custom_tags?: Record<
			string,
			Record<string, Array<Record<string, DocupilotJsonValue>>>
		> | null;
		reminder_settings?:
			| {
					reminder_delay: number;
					reminder_frequency: number;
			  }
			| null
			| {
					interval_in_days: 1 | 2 | 7 | 14;
					max_occurrences: number;
			  }
			| null;
		overwrite_account_defaults?: boolean;
		fullname_anchor_tags?: boolean;
		expire_after?: number | null;
		allow_reassign?: boolean;
		recipients?: Array<{
			name: string;
			email: string;
		}> | null;
		use_signer_order?: boolean;
		reminders?: boolean;
		require_all_signers?: boolean;
		expires_in?: number | null;
		parties?: Array<{
			party_name: string;
			party_email: string;
			party_role: 'signer' | 'copy';
		}>;
		remind_after?: number | null;
		approvers?: Array<{
			locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
			first_name: string;
			last_name: string;
			email: string;
			phone_number?: string;
		}> | null;
		followers?: Array<{
			locale: 'en' | 'fr' | 'de' | 'it' | 'nl' | 'es' | 'pl';
			email: string;
		}> | null;
		email_custom_note?: string | null;
		delivery_mode?: 'email';
		ordered_signers?: boolean;
		timezone?: string | null;
		expiration_date?: string | null;
		custom_experience_id?: string | null;
		yousign_workspace_id?: string | null;
		audit_trail_locale?: string | null;
		/** Azure blob container name. */
		container_name?: string;
	};
	'deliveries.upgradeDocusign': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'documents.generate': {
		data: Record<string, DocupilotJsonValue>;
		/** Workspace unique_key */
		workspaceId?: string;
		download?: 'false' | 'file' | 'true';
		id: string;
		includeUrl?: boolean;
		output_type?: 'docx' | 'html' | 'pdf' | 'png' | 'pptx' | 'xlsx';
		/** Template version selector. Supports a numeric version id, `latest`, or `live`. */
		version?: string;
	};
	'documents.getTestData': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'documents.suggestTestData': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'documents.test': {
		data?: Record<string, DocupilotJsonValue>;
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		output_type?: 'docx' | 'html' | 'pdf' | 'png' | 'pptx' | 'xlsx';
		/** Use the current user's saved template test data instead of the request body. */
		use_data?: boolean;
		/** Template version selector. Supports a numeric version id, `latest`, or `live`. */
		version_id?: string;
	};
	'domains.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'domains.verify': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		domain_name?: string;
		txt_record?: string;
		is_txt_verified?: boolean;
		is_spf_verified?: boolean;
	};
	'envelopeDocuments.add': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		attachments: Array<FileInput>;
	};
	'envelopeDocuments.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		id: string;
	};
	'envelopeDocuments.download': {
		/** Workspace unique_key */
		workspaceId?: string;
		document_id: string;
		id: string;
		/** If stream, returns the document as a downloadable file. If url, returns JSON with file_url and file_name. */
		response_type?: 'stream' | 'url';
	};
	'envelopeDocuments.downloadAttachment': {
		/** Workspace unique_key */
		workspaceId?: string;
		attachment_id: string;
		format?: 'json' | 'octet-stream';
		id: string;
	};
	'envelopeDocuments.preview': {
		/** Workspace unique_key */
		workspaceId?: string;
		document_id: string;
		format?: 'json' | 'pdf';
		id: string;
	};
	'envelopeDocuments.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		id: string;
		fields_meta?: Record<string, DocupilotJsonValue> | null;
		order?: number;
	};
	'envelopeRecipients.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		email_address: string;
		order: number;
	};
	'envelopeRecipients.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		id: string;
	};
	'envelopeRecipients.downloadAttachments': {
		/** Workspace unique_key */
		workspaceId?: string;
		format?: 'json' | 'zip';
		id: string;
		recipient_id: string;
	};
	'envelopeRecipients.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** A search term. */
		search?: string;
	};
	'envelopeRecipients.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		envelope_id: string;
		id: string;
		email_address?: string;
		subject?: string;
		email_body?: string;
		name?: string;
		order?: number;
	};
	'envelopes.cancel': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		reason: string;
	};
	'envelopes.countByStatus': {
		/** Workspace unique_key */
		workspaceId?: string;
	};
	'envelopes.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		name: string;
		attachments: Array<FileInput>;
		folder?: number | null;
	};
	'envelopes.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.export': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Defaults to the workspace e-sign audit log setting. */
		audit_trail_mode?:
			| 'send_separately'
			| 'do_not_send'
			| 'append_to_combined_pdf';
		/** Defaults to the workspace e-sign document delivery setting. */
		document_mode?: 'send_separately' | 'combine_into_one_pdf';
		id: string;
	};
	'envelopes.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.getHistory': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.getResponses': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Filter responses by recipient id */
		recipient_id?: string;
	};
	'envelopes.getSigningLink': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Filter by folder id */
		folder?: number;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** A search term. */
		search?: string;
		/** Filter by status */
		status?: Array<
			| 'completed'
			| 'created'
			| 'declined'
			| 'pending'
			| 'voided'
			| 'waiting_for_me'
		>;
	};
	'envelopes.listTrash': {
		/** Workspace unique_key */
		workspaceId?: string;
		page?: number;
	};
	'envelopes.restore': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.send': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Expiry date and time for the envelope */
		expiry?: string;
		/** Days after sending invite to send first reminder */
		first_reminder?: number | null;
		/** Frequency in days for follow-up reminders */
		reminder_frequency?: number | null;
		/** Days before expiry to send warning */
		warn_before?: string;
		sequenced_signing?: boolean;
		use_default_reminders?: boolean;
		cc?: Array<string> | null;
	};
	'envelopes.sendCopy': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		emails: Array<string> | null;
	};
	'envelopes.sendReminder': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.trash': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'envelopes.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Expiry date and time for the envelope */
		expiry?: string;
		/** Days after sending invite to send first reminder */
		first_reminder?: number | null;
		/** Frequency in days for follow-up reminders */
		reminder_frequency?: number | null;
		/** Days before expiry to send warning */
		warn_before?: string;
		sequenced_signing?: boolean;
		use_default_reminders?: boolean;
		cc?: Array<string> | null;
	};
	'extensions.get': {
		extension_unique: string;
		workspace_unique: string;
	};
	'extensions.run': {
		data: Record<string, DocupilotJsonValue>;
		extension_unique: string;
		workspace_unique: string;
	};
	'files.append': {
		/** Workspace unique_key */
		workspaceId?: string;
		files: Array<FileInput>;
		output_file_name?: string;
	};
	'files.convert': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** If stream, returns the converted file as a downloadable binary (PDF / PNG / ZIP). If url, returns JSON with file_url and file_name. */
		response_type?: 'stream' | 'url';
		/** If true, the document will be generated in test mode (with watermark and without deducting merge credits). */
		test?: boolean;
		output_file_name: string;
		output_type: 'pdf' | 'png' | 'png.zip';
		file: DocupilotConvertFileUrlInput;
	};
	'files.transformPdf': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** If stream, returns the transformed file as a downloadable PDF. If url, returns JSON with file_url and file_name. */
		response_type?: 'stream' | 'url';
		/** If true, the document will be generated in test mode (with watermark and without deducting merge credits). */
		test?: boolean;
		inputs: Array<DocupilotPDFTransformInputInput>;
		operations: Array<Record<string, DocupilotJsonValue>>;
		output_file_name: string;
	};
	'folders.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		name: string;
	};
	'folders.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'folders.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		permission?: 'manage' | 'read' | 'write';
	};
	'folders.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		name: string;
	};
	'history.export': {
		/** Workspace unique_key */
		workspaceId?: string;
		from_date: string;
		to_date: string;
		status?: 'pending' | 'success' | 'error';
	};
	'history.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
	};
	'history.listExports': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
	};
	'history.listMerges': {
		/** Workspace unique_key */
		workspaceId?: string;
		end_date?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** Search across created_file_name field */
		search?: string;
		start_date?: string;
		status?: 'error' | 'pending' | 'success';
		template?: number;
	};
	'history.retryDelivery': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		data: Record<string, DocupilotJsonValue>;
		data_expired: boolean;
		document_expired: boolean;
		mode: string;
		created_file_name: string;
		delivery_type: string;
		status: 'pending' | 'success' | 'error';
		message?: Record<string, DocupilotJsonValue> | null;
		callback_status?: 'success' | 'fail' | null;
		callback_failure_message?: string | null;
		delivery?: number | null;
	};
	'mergeLinks.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Template id */
		template_id: number;
	};
	'mergeLinks.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'mergeLinks.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Template id */
		template_id: number;
	};
	'organization.get': Record<string, never>;
	'team.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		role?: 'admin' | 'billing_manager' | 'manager' | 'member' | 'owner';
	};
	'templateVersions.copy': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
		folder?: number | null;
		title: string;
	};
	'templateVersions.download': {
		/** Workspace unique_key */
		workspaceId?: string;
		format?: 'json' | 'octet-stream';
		id: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A page number within the paginated result set. */
		page?: number;
		/** A search term. */
		search?: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.listMinor': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A search term. */
		search?: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.publish': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.rename': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
		name?: string;
	};
	'templateVersions.restore': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'templateVersions.toggleStarred': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template id */
		template_id: number;
	};
	'templates.copy': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		title: string;
		folder: number | null;
	};
	'templates.create': {
		/** Workspace unique_key */
		workspaceId?: string;
		file: FileInput;
		folder?: number | null;
		title: string;
		output_type: 'html' | 'pdf' | 'jpeg' | 'png' | 'docx' | 'pptx' | 'xlsx';
		description?: string | null;
		legacy?: boolean;
	};
	'templates.delete': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'templates.download': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template version selector. Supports a numeric version id, `latest`, or `live`. */
		version_id?: string;
	};
	'templates.get': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'templates.getSchema': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		/** Template version selector. Supports a numeric version id, `latest`, or `live`. */
		version_id?: string;
	};
	'templates.list': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** Filter templates by configured delivery type (supports multiple values) */
		delivery_type?: Array<
			| 'aws_s3'
			| 'azure_blob_storage'
			| 'box_drive'
			| 'docu_sign'
			| 'dropbox'
			| 'email'
			| 'eversign'
			| 'google_drive'
			| 'hellosign'
			| 'one_drive'
			| 'podio'
			| 'sftp'
			| 'sharepoint'
			| 'sign_now'
			| 'signable'
			| 'signature'
			| 'webhook'
			| 'yousign'
			| 'zoho_crm'
		>;
		folder?: number;
		/** Which field to use when ordering the results. */
		ordering?: string;
		output_type?: 'docx' | 'html' | 'jpeg' | 'pdf' | 'png' | 'pptx' | 'xlsx';
		/** A page number within the paginated result set. */
		page?: number;
		/** Search templates by title */
		search?: string;
		/** Filter templates by status. Active maps to published templates and test maps to unpublished templates. */
		status?: 'active' | 'test';
		type?:
			| 'docx'
			| 'dpt_html'
			| 'dpt_pdf'
			| 'fillable_pdf'
			| 'g_document'
			| 'g_presentation'
			| 'g_spreadsheet'
			| 'html'
			| 'pptx'
			| 'xlsx';
	};
	'templates.listAll': {
		/** Workspace unique_key */
		workspaceId?: string;
		type?: string;
	};
	'templates.listTrash': {
		/** Workspace unique_key */
		workspaceId?: string;
		/** A page number within the paginated result set. */
		page?: number;
	};
	'templates.migrateNativeSyntax': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		provider?: 'docusign';
		title: string;
	};
	'templates.moveMany': {
		/** Workspace unique_key */
		workspaceId?: string;
		template_ids: Array<number>;
		new_folder_id: number | null;
	};
	'templates.preview': {
		/** Workspace unique_key */
		workspaceId?: string;
		format?: 'json' | 'octet-stream';
		id: string;
		/** Template version selector. Supports a numeric version id, `latest`, or `live`. */
		version_id?: string;
	};
	'templates.publish': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'templates.restore': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'templates.setEditorVersion': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		use_v2_editor?: boolean;
	};
	'templates.trash': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
	};
	'templates.update': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		preferences?: DocupilotTemplateSettingsInput;
		folder?: DocupilotFolderInput | null;
		title: string;
		description?: string | null;
		document_status?: 'active' | 'test';
	};
	'templates.updateContent': {
		/** Workspace unique_key */
		workspaceId?: string;
		id: string;
		file?: FileInput;
		title?: string;
	};
	'users.getMe': Record<string, never>;
	'workflows.run': {
		data: Record<string, DocupilotJsonValue>;
		version?: string;
		workflow_unique: string;
		workspace_unique: string;
	};
	'workspaces.list': {
		active?: boolean;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** A search term. */
		search?: string;
	};
};

export type DocupilotOperationOutputs = {
	'batches.updateDraft': { success: true };
	'batches.trigger': DocupilotBulkGen;
	'batches.upload': DocupilotBulkGenData;
	'wordAddIn.editTemplate': { ai_response?: string | null };
	'wordAddIn.listPromptSuggestions': { prompts?: string[] | null };
	'batches.cancel': DocupilotBulkGen;
	'batches.get': DocupilotBulkGen;
	'batches.getDraft': DocupilotBulkGenData;
	'batches.getMapping': DocupilotBulkGenData;
	'batches.list': DocupilotPaginatedBulkGenList;
	'contentBlocks.copy': DocupilotContentBlock;
	'contentBlocks.create': DocupilotContentBlock;
	'contentBlocks.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'contentBlocks.download': {
		/** The response body as text. */
		text: string;
		/** The content type Docupilot answered with. */
		contentType: string | null;
	};
	'contentBlocks.get': DocupilotContentBlock;
	'contentBlocks.getByKey': DocupilotContentBlockDetailByKeyResponse;
	'contentBlocks.getSchema': Array<DocupilotTemplateSchema>;
	'contentBlocks.getTestData': DocupilotContentBlock;
	'contentBlocks.list': DocupilotPaginatedContentBlockList;
	'contentBlocks.listTemplates': DocupilotPaginatedTemplateInfoList;
	'contentBlocks.preview': FileOutput;
	'contentBlocks.setEditorVersion': DocupilotContentBlockEditorVersion;
	'contentBlocks.test': DocupilotTestContentBlock;
	'contentBlocks.update': DocupilotContentBlock;
	'contentBlocks.updateContent': DocupilotContentBlock;
	'deliveries.addAttachments': DocupilotPublicDelivery;
	'deliveries.create': DocupilotPublicDelivery;
	'deliveries.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'deliveries.deleteAttachment': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'deliveries.downloadAttachment': FileOutput;
	'deliveries.get': DocupilotPublicDelivery;
	'deliveries.list': Array<DocupilotTemplateDelivery>;
	'deliveries.update': DocupilotPublicDelivery;
	'deliveries.upgradeDocusign': DocupilotPublicDelivery;
	'documents.generate': DocupilotTemplateGenerateResponse | FileOutput;
	'documents.getTestData': Record<string, DocupilotJsonValue>;
	'documents.suggestTestData': Record<string, string>;
	'documents.test': DocupilotTemplateTestResponse;
	'domains.get': DocupilotDomain;
	'domains.verify': DocupilotDomainVerify;
	'envelopeDocuments.add': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopeDocuments.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopeDocuments.download':
		| DocupilotEnvelopeDocumentDownloadResponse
		| FileOutput;
	'envelopeDocuments.downloadAttachment': FileOutput;
	'envelopeDocuments.preview': FileOutput;
	'envelopeDocuments.update': DocupilotEnvelopeDocuments;
	'envelopeRecipients.create': DocupilotEnvelopeRecipient;
	'envelopeRecipients.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopeRecipients.downloadAttachments': FileOutput;
	'envelopeRecipients.list': DocupilotPaginatedEnvelopeRecipientList;
	'envelopeRecipients.update': DocupilotEnvelopeRecipient;
	'envelopes.cancel': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.countByStatus': DocupilotEnvelopeStatusCountResponse;
	'envelopes.create': DocupilotEnvelope;
	'envelopes.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.export': FileOutput;
	'envelopes.get': DocupilotEnvelopeDetails;
	'envelopes.getHistory': DocupilotEnvelopeHistory;
	'envelopes.getResponses': DocupilotEnvelopeResponses;
	'envelopes.getSigningLink': DocupilotSigningLinkResponse;
	'envelopes.list': DocupilotPaginatedEnvelopeList;
	'envelopes.listTrash': DocupilotPaginatedEnvelopeList;
	'envelopes.restore': DocupilotEnvelope;
	'envelopes.send': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.sendCopy': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.sendReminder': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.trash': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.update': DocupilotEnvelope;
	'extensions.get': DocupilotExtensionConfig;
	'extensions.run': DocupilotExtensionRunResponse;
	'files.append':
		| {
				file_url?: string | null;
				file_name?: string | null;
		  }
		| FileOutput;
	'files.convert':
		| {
				file_url: string;
				file_name: string;
		  }
		| FileOutput;
	'files.transformPdf':
		| {
				file_url?: string | null;
				file_name?: string | null;
		  }
		| FileOutput;
	'folders.create': DocupilotFolder;
	'folders.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'folders.list': Array<DocupilotFolder>;
	'folders.update': DocupilotFolder;
	'history.export': DocupilotExportMergeHistory;
	'history.list': DocupilotPaginatedMergeHistoryList;
	'history.listExports': Array<DocupilotExportMergeHistory>;
	'history.listMerges': DocupilotPaginatedDocumentMergeHistoryList;
	'history.retryDelivery': DocupilotMergeHistory;
	'mergeLinks.create': DocupilotDocumentMergeLink;
	'mergeLinks.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'mergeLinks.list': Array<DocupilotDocumentMergeLink>;
	'organization.get': DocupilotOrganization;
	'team.list': Array<DocupilotTeamMember>;
	'templateVersions.copy': DocupilotTemplate;
	'templateVersions.download': FileOutput;
	'templateVersions.get': DocupilotTemplateVersion;
	'templateVersions.list': DocupilotPaginatedTemplateVersionList;
	'templateVersions.listMinor': Array<DocupilotTemplateVersion>;
	'templateVersions.publish': DocupilotTemplateVersion;
	'templateVersions.rename': DocupilotTemplateVersion;
	'templateVersions.restore': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'templateVersions.toggleStarred': DocupilotTemplateVersion;
	'templates.copy': DocupilotTemplate;
	'templates.create': DocupilotTemplate;
	'templates.delete': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'templates.download': FileOutput;
	'templates.get': DocupilotTemplate;
	'templates.getSchema': Array<DocupilotTemplateSchema>;
	'templates.list': DocupilotPaginatedTemplateList;
	'templates.listAll': Array<DocupilotTemplate>;
	'templates.listTrash': DocupilotPaginatedTemplateList;
	'templates.migrateNativeSyntax': DocupilotTemplate;
	'templates.moveMany': DocupilotMoveTemplateResponse;
	'templates.preview': FileOutput;
	'templates.publish': DocupilotTemplateVersion;
	'templates.restore': DocupilotRestoreTemplateResponse;
	'templates.setEditorVersion': DocupilotEditorVersion;
	'templates.trash': {
		/** Docupilot accepted the call; it answered with no body. */
		success: true;
	};
	'templates.update': DocupilotTemplate;
	'templates.updateContent': DocupilotTemplate;
	'users.getMe': DocupilotUser;
	'workflows.run': DocupilotWorkflowExecuteResponse;
	'workspaces.list': Array<DocupilotWorkspace>;
};
