// Generated from DocsAutomator's OpenAPI spec (https://docsautomator.co/docs/openapi.json,
// fetched 2026-12-12); docsautomator-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DocsAutomatorJsonValue =
	| null
	| boolean
	| number
	| string
	| DocsAutomatorJsonValue[]
	| { [key: string]: DocsAutomatorJsonValue | undefined };

export const DOCSAUTOMATOR_OPERATION_IDS = [
	'automations.create',
	'automations.delete',
	'automations.duplicate',
	'automations.get',
	'automations.list',
	'automations.update',
	'documents.create',
	'documents.getJob',
	'documents.getQueueStats',
	'email.sendTest',
	'signing.cancel',
	'signing.get',
	'signing.getAudit',
	'signing.list',
	'signing.resend',
	'templates.duplicate',
	'templates.listPlaceholders',
] as const;

export type DocsAutomatorOperationId =
	(typeof DOCSAUTOMATOR_OPERATION_IDS)[number];

export type DocsAutomatorAuditEvent = {
	id?: string | null;
	/** Type of audit event. */
	eventType?: string | null;
	actorType?: string | null;
	actorEmail?: string | null;
	actorSignerIndex?: number | null;
	fieldId?: string | null;
	fieldType?: string | null;
	metadata?: Record<string, DocsAutomatorJsonValue> | null;
	ipAddress?: string | null;
	userAgent?: string | null;
	timestamp?: string | null;
};

export type DocsAutomatorAutomation = {
	/** Automation ID. */
	_id?: string | null;
	title?: string | null;
	dataSource?: {
		name?: string | null;
	} | null;
	dataSourceName?: string | null;
	/** Google Doc template URL. */
	docTemplateLink?: string | null;
	newDocumentNameField?: string | null;
	isActive?: boolean | null;
	/** Test mode. New automations and copies start with `true`. */
	isPreview?: boolean | null;
	saveGoogleDoc?: boolean | null;
	locale?: string | null;
	formatNumbersWithLocale?: boolean | null;
	pdfExpiration?: string | null;
	dateCreated?: string | null;
	lastPreviewPdf?: string | null;
	/** Settings for single placeholders. `GET /automation` returns the full object, including the rules for showing, hiding and styling placeholders that are set in the app. `GET /automations` returns only `lineDeletions`. Change these settings with `PUT /updateAutomation`. */
	options?: {
		/** Placeholders that delete their paragraph or table row when the value is empty. An empty list means no placeholder deletes its line. */
		lineDeletions?: Array<string> | null;
		/** Placeholders whose value is rendered as Markdown. */
		markdownPlaceholders?: Array<string> | null;
		/** Placeholders that stay empty in every document, whatever the data holds. Send `[]` to show them all again. */
		hiddenPlaceholders?: Array<string> | null;
		/** Airtable only. Placeholders that read values from linked records and list each value once, without repeats. For a line item column, use the column name without the `line_items_N_` prefix. */
		uniqueValuePlaceholders?: Array<string> | null;
		/** What belongs in each placeholder, keyed by placeholder name. API clients and AI tools read these descriptions from `GET /listPlaceholdersV2`. Each description has at most 2,000 characters. */
		placeholderDescriptions?: Record<string, string> | null;
		/** How a placeholder's value is formatted, keyed by placeholder name. `type` is `number`, `date` or `boolean`. For a number or a date, `config` takes the options of the JavaScript `Intl.NumberFormat` or `Intl.DateTimeFormat` formatter. For a true-or-false value, `config` takes `trueLabel` and… */
		placeholderFormats?: Record<
			string,
			{
				type?: string | null;
				config?: Record<string, DocsAutomatorJsonValue> | null;
			}
		> | null;
		/** Settings for single image placeholders, keyed by placeholder name, for example a fixed width in pixels. This is not the top-level `imageOptions`, which applies to every image. */
		imageOptions?: Record<
			string,
			{
				/** Width in pixels. */
				width?: number | null;
			}
		> | null;
	} | null;
	/** The automation's signing or acceptance step. */
	esignature?: {
		enabled?: boolean | null;
		closeType?: string | null;
		recipientCount?: number | null;
		/** Each signer as saved. `signer` is the number that `recipients[].signer` uses in a document request. */
		signers?: Array<{
			signer?: number | null;
			role?: string | null;
			/** static: a fixed address. placeholder: read from a field or placeholder. request: given with each request in `recipients`. */
			emailSource?: string | null;
			/** The fixed address, or the field or placeholder it reads. Null for request. */
			email?: string | null;
			name?: string | null;
		}> | null;
	} | null;
	/** What the automation is for and what data it needs, at most 2,000 characters. API clients and AI tools read it to pick the right automation. */
	description?: string | null;
	/** The field in your data source that receives the PDF. */
	attachmentField?: string | null;
	/** `true` replaces the file already in the attachment field. `false` adds the new PDF next to it. */
	overwriteAttachment?: boolean | null;
	/** ClickUp only. Attach the PDF to the task. */
	attachPdfToClickUpTask?: boolean | null;
	/** ClickUp only. The id of a Files custom field that receives the PDF. Send an empty text (`""`) to attach the PDF to the task itself. */
	clickUpAttachmentFieldId?: string | null;
	/** How dates are written. */
	dateFormat?: {
		day?: string | null;
		month?: string | null;
		year?: string | null;
		/** As text, in quotes: `"true"` for a 12-hour clock, `"false"` for a 24-hour clock, `""` for the locale's clock. */
		hour12?: string | null;
	} | null;
	/** The mapping of placeholders to data source fields, as JSON text (a string, not an object), for example `"{\"client_name\":\"fldXXXX\"}"` with an Airtable field id. Returned by `GET /automation` only. */
	fields?: string | null;
	/** Quality and largest width of every image in the document. Lower quality and a smaller width make smaller files. */
	imageOptions?: {
		/** Image quality. The default is `good`. */
		quality?: string | null;
		/** Largest image width in pixels. The default is 600. */
		maxWidth?: number | null;
	} | null;
	/** Google Drive folder URL for saved documents. */
	googleDocDestinationFolderUrl?: string | null;
	/** The field in your data source that receives the link to the Google Doc copy. */
	googleDocUrlField?: string | null;
	/** The field in your data source that receives the link to the PDF. */
	pdfUrlField?: string | null;
	/** Also save a Word (.docx) file. */
	saveWordDoc?: boolean | null;
	/** The id of the Google Drive folder for the Word file. */
	saveWordInDriveFolderId?: string | null;
	/** A subfolder for the Word file inside that folder. It can contain placeholders. */
	saveWordSubfolderName?: string | null;
	/** The field in your data source that receives the Word file. */
	wordAttachmentField?: string | null;
	/** `true` replaces the Word file already in the field. `false` adds the new one next to it. */
	overwriteWordAttachment?: boolean | null;
	/** Approval before a document goes out. An automation without approval shows `enabled: false`. */
	approval?: {
		enabled?: boolean | null;
		/** User ids of team members who approve. */
		approvers?: Array<string> | null;
		/** `all`: every approver must approve. `any`: one approval is enough. */
		rule?: string | null;
		/** Only documents that match this condition need approval. `null`: every document needs approval. Shape: `{"matchMode": "all" or "any", "rules": [...]}`, the same rules as conditional sections. */
		condition?: Record<string, DocsAutomatorJsonValue> | null;
		/** `true`: approvers must sign in to DocsAutomator to decide. `false`: approvers outside the team decide from their email link. */
		requireAccount?: boolean | null;
		/** Approvers read from data source fields. Read only. They are set in the app. */
		approverFields?: Array<Record<string, DocsAutomatorJsonValue>> | null;
	} | null;
};

export type DocsAutomatorDocumentCreationResponse = {
	message?: string | null;
	/** URL of the generated PDF. */
	pdfUrl?: string | null;
	/** Name of the generated document. */
	documentName?: string | null;
	/** URL of the saved Google Doc (if `saveGoogleDoc` is enabled). */
	googleDocUrl?: string | null;
	/** Google Drive URL of the saved PDF (if Drive saving is configured). */
	savePdfGoogleDriveUrl?: string | null;
	/** Google Drive file ID of the saved PDF. */
	savePdfGoogleDriveFileId?: string | null;
	/** E-signature session ID (if e-signing is enabled on the automation). */
	signingSessionId?: string | null;
	/** Status of the signing session creation. `awaiting_approval` means the automation needs internal approval: nothing went to the signers yet, and no signing links are returned. */
	signingStatus?: string | null;
	/** Present when the document waits for approval (see Approvals). For a document run, `message` and `status` are then `awaiting_approval` and `pdfUrl` is null; for a signing run, `signingStatus` is `awaiting_approval`. */
	approval?: {
		status?: string | null;
		rule?: string | null;
		/** The result of the approval condition, or null when every document needs approval. */
		condition?: Record<string, DocsAutomatorJsonValue> | null;
		approvers?: Array<{
			name?: string | null;
			email?: string | null;
		}> | null;
	} | null;
	status?: string | null;
};

export type DocsAutomatorJobStatus = {
	jobId?: string | null;
	/** Current job status. */
	status?: string | null;
	/** Progress percentage (10 → 20 → 30 → 40 → 100). */
	progress?: number | null;
	createdAt?: string | null;
	/** When processing started. */
	processedOn?: string | null;
	/** When processing finished. */
	finishedOn?: string | null;
	/** The document creation result (only present when status is `completed`). */
	result?: DocsAutomatorDocumentCreationResponse | null;
	/** Number of processing attempts. */
	attempts?: number | null;
};

export type DocsAutomatorPagination = {
	page?: number | null;
	limit?: number | null;
	total?: number | null;
	pages?: number | null;
};

export type DocsAutomatorQueueStats = {
	/** Your jobs waiting to be processed. */
	waiting?: number | null;
	/** Your jobs being processed now. */
	active?: number | null;
	/** Your jobs completed in the last few hours. */
	completed?: number | null;
	/** Your jobs that failed in the last 7 days. */
	failed?: number | null;
	/** Always 0. Kept so existing integrations keep their field; a delayed job counts as waiting. */
	delayed?: number | null;
};

export type DocsAutomatorSigningSession = {
	id?: string | null;
	documentName?: string | null;
	status?: string | null;
	/** How the session closes. `signature` is the e-sign ceremony with template fields. `acceptance` is a review plus one click on Accept, without fields. */
	closeType?: string | null;
	signingOrder?: string | null;
	deliveryMethod?: string | null;
	currentSignerIndex?: number | null;
	originalPdfUrl?: string | null;
	signedPdfUrl?: string | null;
	originalDocumentHash?: string | null;
	signedDocumentHash?: string | null;
	esignFields?: Array<{
		fieldId?: string | null;
		type?: string | null;
		label?: string | null;
		required?: boolean | null;
		value?: string | null;
		signedAt?: string | null;
		signerIndex?: number | null;
	}> | null;
	signers?: Array<{
		index?: number | null;
		email?: string | null;
		name?: string | null;
		role?: string | null;
		status?: string | null;
		invitedAt?: string | null;
		openedAt?: string | null;
		signedAt?: string | null;
		consentGivenAt?: string | null;
		signingDurationSeconds?: number | null;
	}> | null;
	reminderEnabled?: boolean | null;
	reminderDays?: number | null;
	/** Custom parameters passed in the original document creation request (`webhookParams`), returned verbatim. The trigger record identifier is folded in automatically — `recId` (Airtable, SmartSuite, Notion), `taskId` (ClickUp) or `rowNumber` (Google Sheets; positional at trigger time) — useful for… */
	webhookParams?: Record<string, DocsAutomatorJsonValue> | null;
	expiresAt?: string | null;
	completedAt?: string | null;
	createdAt?: string | null;
};

export type DocsAutomatorSigningSessionSummary = {
	id?: string | null;
	documentName?: string | null;
	status?: string | null;
	/** How the session closes. `signature` is the e-sign ceremony with template fields. `acceptance` is a review plus one click on Accept, without fields. */
	closeType?: string | null;
	signingOrder?: string | null;
	signers?: Array<{
		index?: number | null;
		email?: string | null;
		name?: string | null;
		status?: string | null;
	}> | null;
	/** Custom parameters passed in the original document creation request (`webhookParams`), returned verbatim. The trigger record identifier is folded in automatically — `recId` (Airtable, SmartSuite, Notion), `taskId` (ClickUp) or `rowNumber` (Google Sheets; positional at trigger time) — useful for… */
	webhookParams?: Record<string, DocsAutomatorJsonValue> | null;
	expiresAt?: string | null;
	completedAt?: string | null;
	createdAt?: string | null;
};

export type DocsAutomatorOperationInputs = {
	'automations.create': {
		/** Name for the automation. */
		title: string;
		/** The data source type. */
		dataSourceName:
			| 'Airtable'
			| 'API'
			| 'ClickUp'
			| 'Glide'
			| 'Google Sheets'
			| 'Make'
			| 'n8n'
			| 'Noloco'
			| 'SmartSuite'
			| 'Zapier';
		/** Google Doc template URL. */
		docTemplateLink?: string;
	};
	'automations.delete': {
		/** The automation ID to delete. */
		docId: string;
	};
	'automations.duplicate': {
		/** The automation ID to duplicate. */
		automationId: string;
	};
	'automations.get': {
		/** The automation ID. Either `automationId` or `docId` is required. */
		automationId?: string;
		/** Alternative to `automationId`. */
		docId?: string;
	};
	'automations.list': Record<string, never>;
	'automations.update': {
		/** The automation ID to update. */
		docId: string;
		/** Automation name. It cannot be empty. */
		title?: string;
		/** What the automation is for and what data it needs, at most 2,000 characters. API clients and AI tools read it to pick the right automation. */
		description?: string;
		/** Google Doc template URL. */
		docTemplateLink?: string;
		/** The field in your data source whose value becomes the file name of new documents. */
		newDocumentNameField?: string;
		/** The field in your data source that receives the PDF. */
		attachmentField?: string;
		/** `true` replaces the file already in the attachment field. `false` adds the new PDF next to it. */
		overwriteAttachment?: boolean;
		/** ClickUp only. Attach the PDF to the task. */
		attachPdfToClickUpTask?: boolean;
		/** ClickUp only. The id of a Files custom field that receives the PDF. Send an empty text (`""`) to attach the PDF to the task itself. */
		clickUpAttachmentFieldId?: string;
		/** Locale for date and number formatting (for example `en-us`, `de-de`). */
		locale?: string;
		/** How dates are written. Merges with the stored object. */
		dateFormat?: {
			day?: 'numeric' | '2-digit';
			month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
			year?: 'numeric' | '2-digit';
			/** As text, in quotes: `"true"` for a 12-hour clock, `"false"` for a 24-hour clock, `""` for the locale's clock. */
			hour12?: 'true' | 'false' | '';
		};
		/** Format numbers in the automation's locale. */
		formatNumbersWithLocale?: boolean;
		/** The mapping of placeholders to data source fields, as JSON text (a string, not an object), for example `"{\"client_name\":\"fldXXXX\"}"` with an Airtable field id. The mapping is replaced whole. Send every placeholder mapping you want to keep. */
		fields?: string;
		/** Whether the automation is active. */
		isActive?: boolean;
		/** Test mode. `true` makes watermarked test documents, `false` makes live documents. New automations and copies start with `true`. Going live needs a confirmed account email. */
		isPreview?: boolean;
		/** PDF expiration period. `never` (the default) keeps PDFs until you delete them, `immediate` deletes them about 5 minutes after generation, and other values set the expiration window. */
		pdfExpiration?:
			| 'never'
			| 'immediate'
			| 'oneday'
			| 'threedays'
			| 'oneweek'
			| 'twoweeks'
			| 'onemonth'
			| 'threemonths'
			| 'sixmonths'
			| 'oneyear'
			| null;
		/** Quality and largest width of every image in the document. Lower quality and a smaller width make smaller files. Merges with the stored object. */
		imageOptions?: {
			/** Image quality. The default is `good`. */
			quality?: 'low' | 'eco' | 'good' | 'best';
			/** Largest image width in pixels. The default is 600. */
			maxWidth?: number;
		};
		/** Save a Google Doc copy next to the PDF. */
		saveGoogleDoc?: boolean;
		/** Google Drive folder URL for saved documents. */
		googleDocDestinationFolderUrl?: string;
		/** The field in your data source that receives the link to the Google Doc copy. */
		googleDocUrlField?: string;
		/** The field in your data source that receives the link to the PDF. */
		pdfUrlField?: string;
		/** Also save a Word (.docx) file. */
		saveWordDoc?: boolean;
		/** The id of the Google Drive folder for the Word file. */
		saveWordInDriveFolderId?: string;
		/** A subfolder for the Word file inside that folder. It can contain placeholders. */
		saveWordSubfolderName?: string;
		/** The field in your data source that receives the Word file. */
		wordAttachmentField?: string;
		/** `true` replaces the Word file already in the field. `false` adds the new one next to it. */
		overwriteWordAttachment?: boolean;
		/** Settings for single placeholders. Send only the settings you want to change. Each list or map you send replaces the stored one whole. `GET /automation` returns the current values. */
		options?: {
			/** Placeholders that delete their paragraph or table row when the value is empty. Use the placeholder name without curly braces. For a line item column, use the full name, for example `line_items_1_discount`. Send `[]` to switch it off for every placeholder. */
			lineDeletions?: Array<string>;
			/** Placeholders whose value is rendered as Markdown (for example bold text, lists and links). Use the placeholder name without curly braces. Send `[]` to switch it off for every placeholder. */
			markdownPlaceholders?: Array<string>;
			/** Placeholders that stay empty in every document, whatever the data holds. Send `[]` to show them all again. */
			hiddenPlaceholders?: Array<string>;
			/** Airtable only. Placeholders that read values from linked records and list each value once, without repeats. For a line item column, use the column name without the `line_items_N_` prefix. */
			uniqueValuePlaceholders?: Array<string>;
			/** What belongs in each placeholder, keyed by placeholder name. API clients and AI tools read these descriptions from `GET /listPlaceholdersV2`. Each description has at most 2,000 characters. The map is replaced whole: send every description you want to keep. */
			placeholderDescriptions?: Record<string, string>;
			/** How a placeholder's value is formatted, keyed by placeholder name. `type` is `number`, `date` or `boolean`. For a number or a date, `config` takes the options of the JavaScript `Intl.NumberFormat` or `Intl.DateTimeFormat` formatter. For a true-or-false value, `config` takes `trueLabel` and… */
			placeholderFormats?: Record<
				string,
				{
					type: 'number' | 'date' | 'boolean';
					config?: Record<string, DocsAutomatorJsonValue>;
				}
			>;
			/** Settings for single image placeholders, keyed by placeholder name, for example a fixed width in pixels. This is not the top-level `imageOptions`, which applies to every image. The map is replaced whole: send every entry you want to keep. */
			imageOptions?: Record<
				string,
				{
					/** Width in pixels. */
					width?: number;
				}
			>;
		};
		/** The signing or acceptance step, in the shape `GET /automation` returns it. Setting up signers for the first time switches signing on, unless you also send `enabled`. Merges with the stored object. `signers` and `notificationRecipients` are replaced as whole lists. Each email template in… */
		esignature?: Record<string, DocsAutomatorJsonValue>;
		/** Approval before a document goes out. Business plan and up; on other plans the only change allowed is `{"enabled": false}`. Approvers from data source fields are set in the app only. Merges with the stored object. */
		approval?: {
			enabled?: boolean;
			/** User ids of team members who approve. */
			approvers?: Array<string>;
			/** `all`: every approver must approve. `any`: one approval is enough. */
			rule?: 'all' | 'any';
			/** Only documents that match this condition need approval. `null`: every document needs approval. Shape: `{"matchMode": "all" or "any", "rules": [...]}`, the same rules as conditional sections. */
			condition?: Record<string, DocsAutomatorJsonValue> | null;
			/** `true`: approvers must sign in to DocsAutomator to decide. `false`: approvers outside the team decide from their email link. */
			requireAccount?: boolean;
		};
	};
	'documents.create': {
		/** The automation ID to execute. */
		automationId?: string;
		/** Also accepted instead of `automationId`, so existing integrations keep working. Send only one of the two: different values in `automationId` and `docId` fail with HTTP 400. */
		docId?: string;
		/** Key-value pairs for template placeholders. Keys must match placeholder names in your template (Google Doc syntax or PDF placeholder names). Line items are also included inside this object as `line_items_1`, `line_items_2`, etc. — each is an array of objects whose keys match line item placeholder… */
		data?: Record<string, DocsAutomatorJsonValue>;
		/** Custom name for the generated document. Overrides the automation's document name setting. */
		documentName?: string;
		/** When `true`, returns immediately with a `jobId` (HTTP 202). Poll `GET /job/{jobId}` for the result. When `false` (default), the request blocks until the document is ready (up to 5 minutes). */
		async?: boolean;
		/** Custom parameters passed through to webhook notifications and stored on signing sessions. Returned in webhook payloads as `webhookParams` (an identical `additionalParams` key also exists, kept only for legacy integrations). The trigger record identifier (`recId`, Notion `pageId`, ClickUp… */
		webhookParams?: Record<string, DocsAutomatorJsonValue>;
		/** PDF URLs to merge or prepend to the generated document. */
		existingPdfs?: Array<string>;
		/** Override the automation's Google Doc template URL for this request only. */
		docTemplateLink?: string;
		/** Word templates only. An https link to a .docx file (up to 25 MB) to use instead of the automation's Word template for this request only. The data, mapping, signing and output settings still come from the automation in docId. */
		wordTemplateLink?: string;
		/** Word templates only. The .docx file itself, base64 encoded (up to 25 MB before encoding), to use instead of the automation's Word template for this request only. Send either wordTemplateLink or wordTemplateBase64, not both. */
		wordTemplateBase64?: string;
		/** PDF templates only. An https link to a PDF (up to 25 MB) to use as the background for this request only. The automation's saved fields are placed on it at their saved positions; the PDF must have every page that holds a saved field. On a page with a different size, fields keep their distance… */
		pdfTemplateLink?: string;
		/** PDF templates only. The PDF itself, base64 encoded (up to 25 MB before encoding), to use as the background for this request only. Send either pdfTemplateLink or pdfTemplateBase64, not both. */
		pdfTemplateBase64?: string;
		/** Who signs or accepts this document. Each entry names one of the automation's signers by number and gives the person's email and, optionally, name. A listed signer's email and name replace the saved ones for this document only; signers you leave out keep their saved setup. The automation decides… */
		recipients?: Array<{
			/** The signer's number in the automation. For signing it matches the number in the template tags, for example 1 in {{esign.signature_1}}. For acceptance it is the position in the Recipients list. */
			signer?: number;
			email: string;
			/** Optional. Without it the name set in the automation is used. */
			name?: string;
		}>;
	};
	'documents.getJob': {
		/** The job ID returned from async document creation. */
		jobId: string;
	};
	'documents.getQueueStats': Record<string, never>;
	'email.sendTest': {
		/** The automation ID. */
		automationId: string;
		/** Email address to send the test to. */
		recipient: string;
	};
	'signing.cancel': {
		/** The signing session ID. */
		sessionId: string;
		/** Optional cancellation reason. */
		reason?: string;
	};
	'signing.get': {
		/** The signing session ID. */
		sessionId: string;
	};
	'signing.getAudit': {
		/** The signing session ID. */
		sessionId: string;
	};
	'signing.list': {
		/** Filter by session status. */
		status?: 'pending' | 'in_progress' | 'completed' | 'declined' | 'cancelled';
		/** Filter by signer email (partial match, case-insensitive). */
		email?: string;
		/** Page number. */
		page?: number;
		/** Results per page (max 250). */
		limit?: number;
	};
	'signing.resend': {
		/** The signing session ID. */
		sessionId: string;
		/** The signer index (1-based). */
		signerIndex: number;
	};
	'templates.duplicate': {
		/** The automation ID. */
		automationId: string;
		/** Custom name for the duplicated template. Defaults to the automation title. */
		newTemplateName?: string;
	};
	'templates.listPlaceholders': {
		/** The automation ID. The automation must have a template configured. Either `automationId` or `docId` is required. */
		automationId?: string;
		/** Alternative to `automationId`. */
		docId?: string;
	};
};

type DocumentedOutputs = {
	'automations.create': {
		message?: string | null;
		newAutomation?: DocsAutomatorAutomation | null;
	};
	'automations.delete': {
		message?: string | null;
	};
	'automations.duplicate': {
		/** The ID of the newly created automation. */
		newAutomationId?: string | null;
	};
	'automations.get': {
		automation?: DocsAutomatorAutomation | null;
	};
	'automations.list': {
		automations?: Array<DocsAutomatorAutomation> | null;
	};
	'automations.update': {
		message?: string | null;
		updatedAutomation?: DocsAutomatorAutomation | null;
	};
	'documents.create':
		| DocsAutomatorDocumentCreationResponse
		| {
				message?: string | null;
				/** Job ID for polling via `GET /job/{jobId}`. */
				jobId?: string | null;
				/** Request log ID for tracking. */
				logId?: string | null;
		  };
	'documents.getJob': DocsAutomatorJobStatus;
	'documents.getQueueStats': DocsAutomatorQueueStats;
	'email.sendTest': {
		success?: boolean | null;
		message?: string | null;
		rateLimit?: {
			/** Remaining test emails this hour. */
			remaining?: number | null;
			/** When the rate limit resets. */
			resetAt?: string | null;
		} | null;
	};
	'signing.cancel': {
		success?: boolean | null;
		message?: string | null;
	};
	'signing.get': DocsAutomatorSigningSession;
	'signing.getAudit': {
		sessionId?: string | null;
		events?: Array<DocsAutomatorAuditEvent> | null;
	};
	'signing.list': {
		sessions?: Array<DocsAutomatorSigningSessionSummary> | null;
		pagination?: DocsAutomatorPagination | null;
	};
	'signing.resend': {
		success?: boolean | null;
		message?: string | null;
	};
	'templates.duplicate': {
		message?: string | null;
		/** Google Doc ID of the new template. */
		newTemplateId?: string | null;
		/** URL to edit the new template. */
		url?: string | null;
	};
	'templates.listPlaceholders': {
		placeholders?: {
			/** Top-level placeholder names. */
			main?: Array<string> | null;
			/** Placeholders for the first line item group. */
			line_items_1?: Array<string> | null;
			/** Placeholders for the second line item group. */
			line_items_2?: Array<string> | null;
		} | null;
	};
};

/** Successful requests may return an HTTP receipt when the vendor sends an empty response. */
export type DocsAutomatorOperationOutputs = {
	[Id in keyof DocumentedOutputs]:
		| DocumentedOutputs[Id]
		| { ok: true; status: number; response?: unknown };
};
