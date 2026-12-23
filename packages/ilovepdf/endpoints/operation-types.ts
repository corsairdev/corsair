// Generated from iLovePDF's OpenAPI spec (https://www.iloveapi.com/openapi/iloveapi.json,
// fetched 2026-12-08); ilovepdf-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type IlovepdfJsonValue =
	| null
	| boolean
	| number
	| string
	| IlovepdfJsonValue[]
	| { [key: string]: IlovepdfJsonValue | undefined };

export const ILOVEPDF_OPERATION_IDS = [
	'files.delete',
	'files.upload',
	'signatures.create',
	'signatures.delete',
	'signatures.downloadAudit',
	'signatures.downloadOriginal',
	'signatures.downloadSigned',
	'signatures.extendExpiration',
	'signatures.fixReceiverEmail',
	'signatures.fixSignerPhone',
	'signatures.get',
	'signatures.getReceiver',
	'signatures.list',
	'signatures.sendReminders',
	'signatures.void',
	'tasks.connect',
	'tasks.delete',
	'tasks.download',
	'tasks.get',
	'tasks.getDownloadFilename',
	'tasks.list',
	'tasks.process',
	'tasks.start',
	'tasks.startInRegion',
	'webhooks.subscribe',
	'webhooks.unsubscribe',
] as const;

export type IlovepdfOperationId = (typeof ILOVEPDF_OPERATION_IDS)[number];

/** | Status | Meaning | |---|---| | **TaskWaiting** | Files for the task have been uploaded but processing order has not been received yet | | **TaskProcessing** | The task is currently processing files. | | **TaskSuccess** | The task has already been processed successfully. | |… */
export type IlovepdfTaskStatusInput =
	| 'TaskWaiting'
	| 'TaskProcessing'
	| 'TaskSuccess'
	| 'TaskSuccessWithWarnings'
	| 'TaskError'
	| 'TaskDeleted'
	| 'TaskNotFound';

/** A signature request (response attributes of [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
export type IlovepdfSignature = {
	/** Audit trail of the request, oldest first. Only returned by **Get Signature status** with `log=1`. */
	log?: Array<{
		/** Event, for example `request`, `email_signed`, `email_opened`, `email_error`, `viewed`, `sms_sent`, `sms_code_success`, `sms_code_fail`, `completed`, `fixed_email`, `change_phone`, `request_voided`, `certify`. */
		action?: string | null;
		/** Date and time of the event. */
		action_datetime?: string | null;
		/** Who triggered the event (`requester`, `signer`, `system`...). */
		who?: string | null;
		/** Receiver related to the event, if any. */
		signer_id?: number | null;
		/** IP address of the person who triggered the event, if available. */
		ip?: string | null;
		/** Browser (user agent) of the person who triggered the event, if available. */
		browser?: string | null;
	}> | null;
	/** The date when this signature request was successfully signed by all of the signers. The format is `YYYY-mm-dd MM-HH-SS`. By default, it is formatted in the timezone that it is in your user panel */
	completed_on?: string | null;
	/** The date when this signature request was created. The format is `YYYY-mm-dd MM-HH-SS`. By default, it is formatted in the timezone that it is in your user panel */
	created?: string | null;
	/** Email from which the signature request was sent. It should match your user's account. */
	email?: string | null;
	/** The date when this signature request is going to expire. The format is `YYYY-mm-dd MM-HH-SS`. By default, it is formatted in the timezone that it is in your user panel */
	expires?: string | null;
	/** The language from which the request was sent */
	language?: string | null;
	/** - `multiple`: Default and only available mode in the API. A signature request is created by a requester and sends it to one or more receivers. > **Note:** The request creator can be also a receiver - `single`: It is the type of signature where the creator is the only one signing. No other… */
	mode?: string | null;
	/** Signature request creator's name. It should match your user's account. */
	name?: string | null;
	/** It contains the reasons why a signature was declined by a receiver */
	notes?: string | null;
	/** The number of days between each email remainder. */
	signer_reminder_days_cycle?: number | null;
	/** Custom subject of the initial email sent to each receiver. */
	subject_signer?: string | null;
	/** Custom body message of the initial email sent to each receiver. */
	message_signer?: string | null;
	/** It is the internal identifier of the signature. You have to use it in subsequent requests to perform actions on an already created signature request. > **Note:** We encourage not to share this ID outside from your systems of your company */
	token_requester?: string | null;
	/** This is a public identifier of the signature. */
	uuid?: string | null;
	/** If true, the request is about to expire: less than 2 days left when the request lifetime (from creation to expiration) is under 16 days, or less than 4 days left when it is 16 days or more. */
	expiring?: boolean | null;
	/** If true, the request has already expired. */
	expired?: boolean | null;
	/** An array of the files used on that signature. */
	files?: Array<{
		filename?: string | null;
		pages?: number | null;
		filesize?: number | null;
	}> | null;
	/** An array of the receivers of the signature request. */
	signers?: Array<IlovepdfSignatureReceiver> | null;
	/** It can be one of the following: - `draft`: Signature request was created and is being built in order to send the emails to the receivers. - `sent`: All emails were sent to all of the receivers of the signature. - `completed`: Every receiver has finished the process and no further actions are… */
	status?: string | null;
	/** It is true if the request is a Digital Signature. > **Note:** All requests created through the API are Digital Signatures */
	certified?: boolean | null;
	/** - `false` = No QR code is added on the audit trail. - `true` = It adds a QR code on the audit trail from where you can visualize the documents and dowload them (both the original and signed). */
	verify_enabled?: boolean | null;
	/** - `false` = allows signers to sign in any order at any time. - `true` = if set to true, for a signer to be able to sign, it is necessary that the one that is before them sign first. Until then, it must wait. */
	lock_order?: boolean | null;
	/** - `false` = No email reminders will be sent to any receivers. - `true` = Email reminders are sent periodically to the receivers. */
	signer_reminders?: boolean | null;
	/** - `false` = UUID is not shown at the bottom of each signature element. - `true` = UUID is shown at the bottom of each signature element. */
	uuid_visible?: boolean | null;
	about_to_expire_reminder?: boolean | null;
	disable_notifications?: boolean | null;
	subject_cc?: string | null;
	timezone?: string | null;
};

/** A receiver of a signature request (response attributes of [Get Receiver info](#tag/signature-receivers/GET/v1/signature/receiver/info/{receiver_token_requester})). */
export type IlovepdfSignatureReceiver = {
	/** This is a public identifier of the signature. */
	uuid?: string | null;
	/** Name of the receiver. */
	name?: string | null;
	/** Email of the receiver. */
	email?: string | null;
	/** Phone of the receiver */
	phone?: string | null;
	/** - `signer`: The signer is a receiver type that can reject or sign a document. - `validator`: The validator is a receiver type that has ability to validate a document. This receiver type is commonly used to either validate the content of a document or the signing process once it is completed. The… */
	type?: string | null;
	/** It is the internal identifier of the receiver > **Note:** We encourage not to share this ID outside from your systems of your company */
	token_requester?: string | null;
	/** - `waiting`: The receiver is waiting to receive the initial email. - `sent`: The initial email has been successfully sent to the receiver's email provider. - `viewed`: The receiver has viewed the documents - `signed`: The signer has signed the documents. - `declined`: The signer declined the… */
	status?: string | null;
	/** `true` if the receiver must provide an access code in order to view the document(s). `false` otherwise. */
	access_code?: boolean | null;
	/** - `all` : The signer can choose the preferred signature adoption. - `text` : The signer must sign with a pre-defined font. - `sign` : The signer must sign drawning a signature. - `image` : The signer must sign by uploading a signature. */
	force_signature_type?: string | null;
	/** Reject reason if `signer` or `validator` rejected the request. */
	notes?: string | null;
	phone_access_code?: boolean | null;
};

/** Information about a task and the metadata related of its uploaded and result files. The legacy reference does not list the fields of this object. */
export type IlovepdfTaskInfo = {
	status?: IlovepdfTaskStatus | null;
};

/** | Status | Meaning | |---|---| | **TaskWaiting** | Files for the task have been uploaded but processing order has not been received yet | | **TaskProcessing** | The task is currently processing files. | | **TaskSuccess** | The task has already been processed successfully. | |… */
export type IlovepdfTaskStatus = string;

export type IlovepdfOperationInputs = {
	'files.delete': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID. */
		task: string;
		/** Upload resource will tell you the assigned server filename. */
		server_filename: string;
	};
	'files.upload': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID where the files must be uploaded. */
		task: string;
		/** The file to upload: its content (`{ base64, filename }` or a Blob). Send `file` or `cloud_file`, not both. */
		file?: FileInput;
		/** If it is a chunk upload this number indicates the number of chunks being uploaded. Always send the chunks in order. First chunk must be 0. */
		chunk?: number;
		/** If it is a chunk upload this number indicates the total number of chunks for this file. */
		chunks?: number;
		/** A public URL of the file; iLovePDF downloads it itself. Send `file` or `cloud_file`, not both. */
		cloud_file?: string;
	};
	'signatures.create': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Use the same task ID obtained when calling the tasks.start API call */
		task: string;
		/** Files to be signed. The order of the array is the same order as the receivers will see it. *Maximum number allowed is 5* Each file has the following attributes: `server_filename`, `filename`. > **Note:** For each element on this files attribute, one e-Signature credit will be > consumed, please… */
		files: Array<{
			/** Server file name. It must be one previously uploaded using the `upload` endpoint. */
			server_filename: string;
			/** Original filename of the file to process. */
			filename: string;
		}>;
		/** Name of your brand. Displayed in email notifications along with `brand_logo` > **Note:** It is an optional parameter that becomes mandatory when its counterpart > parameter [`brand_logo`](#tag/signatures/POST/v1/signature) is also present */
		brand_name?: string;
		/** Server filename of the uploaded logo file. See [`files`](#tag/signatures/POST/v1/signature). Displayed in email notifications along with `brand_name` > **Note:** It is an optional parameter that becomes mandatory when its counterpart > parameter [`brand_name`](#tag/signatures/POST/v1/signature)… */
		brand_logo?: string;
		/** Receivers that participate in the signature process. Each signer has the following attributes: `name`, `email`, `phone`, `files`, `type`, `access_code`, `force_signature_type`. > **Note:** Maximum allowed signers (regardless of it's role) is *50* */
		signers: Array<{
			/** Receiver full name. */
			name: string;
			/** Receiver email. */
			email: string;
			/** Signer phone. Leave it empty or do not specify this attribute on the request if you don't want to activate the SMS validation feature. It is only valid for type `signer` > **Note:** SMS validation doesn't consume any credits. */
			phone?: string;
			/** Files that a receiver of type `signer` needs to sign. */
			files: Array<{
				/** Server filename of an uploaded PDF file. See [`files`](#tag/signatures/POST/v1/signature) */
				server_filename: string;
				/** Definition of the elements in a PDF document. > **Note:** The total amount of elements **on the request** (total) is *1000* */
				elements: Array<{
					/** Element position in a page (X, Y). It does have two types of formats: **Gravity positioning** which allows you to set the xPositioning and the yPosition, the left value of the string is the "X" position, and the right is for the "Y". For instance `"right bottom"` or `"center middle"` (X first:… */
					position: string;
					/** This parameter only works if the parameter **position** uses the **Gravity positioning** When value is greater than 0, it pushes the element to the right of the PDF. > **Note:** When selecting `left` on "position", if the value is less than 0 it'll be > ignored since this means the element would… */
					horizontal_position_adjustment?: number;
					/** This parameter only works if the parameter **position** uses the **Gravity positioning** When value is greater than 0, it pushes the element to the top of the PDF, since the initial position of the PDF (0 0) is top left. > **Note:** When selecting `top` on "position", if the value is greater… */
					vertical_position_adjustment?: number;
					/** Page or pages where element will be placed Must have one of the following formats: 1. `1` 2. `3-12` 3. `3,5,9-12` 4. `-1,-2` **Note: negative numbers are allowed only on single pages, but it's not allowed on ranges. -1 is the last page, whereas -2 is the second last page and so on.** */
					pages: string;
					/** This property is **required** when the element type is either `date` or `text`. 1. When the type is `text`, it specifies the text that will appear on the text box. 2. When the type is `date`, it specifies the date format. Allowed formats: **d-m-Y**, **d/m/Y**, **d.m.Y**, **Y-m-d**, **Y/m/d**,… */
					content?: string;
					/** Element size It corresponds to the height of the element. Width will adapt automatically according to its content */
					size: number;
					/** This parameter only applies when the element type is `input`. It must be a JSON string where you can define the attributes of that element, an example is: **`{"label": "my input label text", "description": "input description"}`** */
					info?: string;
					/** - `initials` : Signer initials. - `signature` : Signer signature. - `name` : Signer full name. - `date` : Date when the signature is applied. - `text` : Text to stamp above the pdf content. - `input` : The signer must fill the input. */
					type?: 'initials' | 'signature' | 'name' | 'date' | 'text' | 'input';
				}>;
			}>;
			/** - `signer` : The signer is a receiver type that can reject or sign a document. - `validator` : The validator is a receiver type that has ability to validate a document. This receiver type is commonly used to either validate the content of a document or the signing process once it is completed.… */
			type?: 'signer' | 'validator' | 'viewer';
			/** If provided, all receivers will have to insert an access code. Otherwise the receiver will not be able to access the document */
			access_code?: string;
			/** Use this field if you want to force this a receiver of type `signer` to use a specific signature format. - `all` : The signer can choose the preferred signature adoption. - `text` : The signer must sign with a pre-defined font. - `sign` : The signer must sign drawing a signature. - `image` : The… */
			force_signature_type?: 'all' | 'text' | 'sign' | 'image';
		}>;
		/** Receivers will receive emails in the provided language. Accepted values: `en-US`, `es`, `fr`, `it`, `ca`, `zh-cn`, `zh-tw`, `ar`, `ru`, `de`, `ja`, `pt`, `bg`, `ko`, `nl`, `el`, `hi`, `id`, `ms`, `pl`, `sv`, `th`, `tr`, `uk`, `vi`, `zh-Hans`, `zh-Hant` */
		language?:
			| 'en-US'
			| 'es'
			| 'fr'
			| 'it'
			| 'ca'
			| 'zh-cn'
			| 'zh-tw'
			| 'ar'
			| 'ru'
			| 'de'
			| 'ja'
			| 'pt'
			| 'bg'
			| 'ko'
			| 'nl'
			| 'el'
			| 'hi'
			| 'id'
			| 'ms'
			| 'pl'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi'
			| 'zh-Hans'
			| 'zh-Hant';
		/** - `false` = allows receivers of `signer` type to sign in parallel. - `true` = receivers of `signer` type must sign sequentially in order. */
		lock_order?: boolean;
		/** Use this if you want to change the body of the initial email sent to the receivers. */
		message_signer?: string;
		/** Use this if you want to change the subject of the initial email sent to the receivers. */
		subject_signer?: string;
		/** **It is highly recommend to enable this, otherwise it lowers the signatures validity.** - `false` = uuid is **not** shown at the bottom of each signature. - `true` = uuid is shown at the bottom of each signature element. */
		uuid_visible?: boolean;
		/** Days until the signature request will expire. (Value must be between `1` and `130`) */
		expiration_days?: number;
		/** - `false` = No email reminders will be sent to any receivers. - `true` = Email reminders are sent periodically to receivers. See also [`signer_reminder_days_cycle`](#tag/signatures/POST/v1/signature). */
		signer_reminders?: boolean;
		/** It is the time period that will wait between each reminder. See also [`signer_reminders`](#tag/signatures/POST/v1/signature). */
		signer_reminder_days_cycle?: number;
		/** - `false` = No QR code is added on the **audit trail**. - `true` = It adds a QR code on the **audit trail** that leads you to the original documents and signed documents where you are free to download them */
		verify_enabled?: boolean;
	};
	'signatures.delete': {
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'signatures.downloadAudit': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'signatures.downloadOriginal': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'signatures.downloadSigned': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'signatures.extendExpiration': {
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
		/** The number of days to increase; a minimum of `1` and a maximum of `130`. The signature cannot have an expiration date bigger than 130 days from now. */
		days: number;
	};
	'signatures.fixReceiverEmail': {
		/** The `token_requester` of the receiver, i.e. the internal identifier of the receiver (see [Get Receiver info](#tag/signature-receivers/GET/v1/signature/receiver/info/{receiver_token_requester})). */
		receiver_token_requester: string;
		/** New valid email for the receiver */
		email: string;
	};
	'signatures.fixSignerPhone': {
		/** The `token_requester` of the receiver (of type `signer`), see [Get Receiver info](#tag/signature-receivers/GET/v1/signature/receiver/info/{receiver_token_requester}). */
		signer_token_requester: string;
		/** New valid mobile number for the signer. It must contain **only numbers**. Any other characters are not allowed. It is mandatory to specify the **international prefix** followed by the phone number. Several examples: - For +34 737 105 892 (Spain), the number sent to the API should be… */
		phone: string;
	};
	'signatures.get': {
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
		/** Send `log=1` to include the `log` attribute: the audit trail of the request (emails sent, opened and failed, documents viewed, SMS codes, signatures, voiding...). */
		log?: 1;
	};
	'signatures.getReceiver': {
		/** The `token_requester` of the receiver, i.e. the internal identifier of the receiver (see [Get Receiver info](#tag/signature-receivers/GET/v1/signature/receiver/info/{receiver_token_requester})). */
		receiver_token_requester: string;
	};
	'signatures.list': {
		/** Lookup page */
		page?: number;
		/** Paginator size Accepted values are in the range `[1, 100]` */
		'per-page'?: number;
		/** Search text. Matches file names, receiver names and receiver emails (partial match). */
		text?: string;
		/** Comma-separated list of statuses to filter by, e.g. `sent,expiring`. Accepted values: `draft`, `sent` (sent and not about to expire), `completed`, `void`, `declined`, `expired`, `deleted`, plus: - `expiring`: active requests about to expire (see `expiring` in the Signature request object). -… */
		status?: string;
		/** Field to sort by. */
		sort_field?: 'created' | 'filename';
		/** Sort direction. */
		sort_direction?: 'asc' | 'desc';
		/** Only requests created on or after this date (`YYYY-MM-DD`). Invalid dates are ignored. */
		created_more_than?: string;
		/** Only requests created on or before this date (`YYYY-MM-DD`). Invalid dates are ignored. */
		created_less_than?: string;
	};
	'signatures.sendReminders': {
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'signatures.void': {
		/** The `token_requester` of the signature request, i.e. the internal identifier of the signature returned when it was created (see [Get Signature status](#tag/signatures/GET/v1/signature/requesterview/{token_requester})). */
		token_requester: string;
	};
	'tasks.connect': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** The parent task id. */
		task: string;
		/** The tool for the next task. */
		tool: string;
	};
	'tasks.delete': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID. */
		task: string;
	};
	'tasks.download': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID. */
		task: string;
	};
	'tasks.get': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID. */
		task: string;
	};
	'tasks.getDownloadFilename': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID. */
		task: string;
	};
	'tasks.list': {
		/** Results are offered paginated in 50 results per page. */
		page?: number;
		/** Filter tasks by tool. */
		tool?: string;
		/** Filter tasks by task status type. Accepted values: `TaskProcessing`, `TaskSuccess`, `TaskSuccessWithWarnings`, `TaskError`, `TaskDeleted`. Tasks waiting to be processed (`TaskWaiting`) can't be used as a filter: the request fails with `400` "Invalid status name". On 2026-12-08 iLovePDF answered… */
		status?: IlovepdfTaskStatusInput;
		/** Filter tasks by [custom_int](#shared-objects/ProcessBase) (the `custom_int` Process parameter). */
		custom_int?: number;
	};
	'tasks.process': {
		/** The task server that tasks.start assigned (`server` in its answer), such as `api11.ilovepdf.com` or `api29.iloveimg.com`. Every call for the task goes to that server; only iLovePDF and iLoveIMG API hosts are accepted. */
		server: string;
		/** Task ID to be processed. */
		task: string;
		tool:
			| 'merge'
			| 'split'
			| 'splitsmart'
			| 'compress'
			| 'pdfocr'
			| 'pdfjpg'
			| 'imagepdf'
			| 'unlock'
			| 'pagenumber'
			| 'watermark'
			| 'officepdf'
			| 'repair'
			| 'rotate'
			| 'protect'
			| 'pdfa'
			| 'validatepdfa'
			| 'htmlpdf'
			| 'extract'
			| 'editpdf'
			| 'summarize'
			| 'pdfmarkdown'
			| 'formsdetect'
			| 'translate'
			| 'organize'
			| 'resizeimage'
			| 'cropimage'
			| 'compressimage'
			| 'upscaleimage'
			| 'removebackgroundimage'
			| 'convertimage'
			| 'watermarkimage'
			| 'repairimage'
			| 'rotateimage'
			| 'htmlimage'
			| 'blurfaceimage';
		/** Files to process. The order of the array will be the order that files will be processed. The files has the following attributes: `server_filename`, `filename`, `rotate`, `password`. */
		files: Array<{
			/** Server file name. */
			server_filename: string;
			/** Original filename of the file to process. */
			filename: string;
			/** Rotation to apply before process. Accepted values: `0`, `90`, `180`, `270`. */
			rotate?: 0 | 90 | 180 | 270;
			/** Password to open the file in case of having one. */
			password?: string;
		}>;
		/** Optional PDF metadata information which can be inserted or modified. Type: `object<{[key: string]: string}>`. Keys iLovePDF names: `Title` (The title of the document); `Author` (The name of the person who created the document); `Subject` (The subject of the document); `Keywords` (Keywords… */
		meta?: Record<string, string>;
		/** Force process although some of the files are damaged or throw an error. If damaged/error files are equal to total files to process, this value does not take effect. On successful response, all files with errors will be listed as warnings. Values: `true`, `false`. */
		ignore_errors?: boolean;
		/** Force process although some of the files require a password. If files that require a password are equal to total files to process, this value does not take effect. Values: `true`, `false`. */
		ignore_password?: boolean;
		/** `{date}`=current date, `{n}`=file number, `{filename}`=original filename, `{tool}`=the current processing action. **Example:** `file_{n}_{date}`. */
		output_filename?: string;
		/** If there are more than one output files, they will be compressed into a ZIP file. Specify the filename of the compressed file. `{date}`=current date, `{n}`=file number, `{filename}`=original filename, `{tool}`=the current processing action. **Example:** `file_{n}_{date}`. */
		packaged_filename?: string;
		/** When a PDF file fails to be processed, we try to repair it automatically. */
		try_pdf_repair?: boolean;
		/** Use this parameter to store integers as you wish. You can use it to filter your tasks in the GET **\/task** resource. */
		custom_int?: number;
		/** Use this parameter to store integers as you wish. You can use it to filter your tasks in the GET **\/task** resource. */
		custom_string?: string;
		/** Callback URL. If you don't want to maintain the connection open until the task processing is finished, send webhook equal and a valid URL. The API will close the connection immediately and will POST all the /task resource information to the URL provided. Optionally this parameter can be equal to… */
		webhook?: string;
		/** Accepted values: - `ranges`: define different ranges of pages, `{ranges}` parameter is required. - `fixed_range`: define a fixed range of pages to split the PDF., `{fixed_range}` parameter is required. - `remove_pages`: remove pages from a PDF, `{remove_pages}` parameter is required. -… */
		split_mode?: 'ranges' | 'fixed_range' | 'remove_pages' | 'filesize';
		/** Page ranges to split the files. Every range will be saved as a different PDF file. **Example format:** `1,5,10-14` Required if `split_mode` is `ranges`. Used by `split`. */
		ranges?: string;
		/** Page ranges to split the files. Every range will be saved as a different PDF file. Required if `split_mode` is `fixed_range`. Used by `split`. */
		fixed_range?: number;
		/** Pages to remove from a PDF. Accepted format: `1,4,8-12,16`. Required if `split_mode` is `remove_pages`. Used by `split`. */
		remove_pages?: string;
		merge_after?: boolean;
		/** Maximum size of every output file, in **kilobytes** (KB, 1 KB = 1024 bytes). Decimal values are rounded to the nearest integer. Required if `split_mode` is `filesize`. - The value must be at least half of the average page size of the input file (`original filesize / number of pages / 2`);… */
		filesize?: number;
		/** Only used when `split_mode` is `filesize`. If `true`, pages bigger than `filesize` are compressed before being grouped (up to the first 50 pages), and input files with more than 500 pages are compressed before being split, to help keep every part under the limit. If `false`, pages are never… */
		allow_compress?: boolean;
		/** Natural-language criteria describing how the document must be split. Used by `splitsmart`. */
		prompt?: string;
		/** Compression level. Accepted values: - `extreme` = Extreme compression - `recommended` = Recommended compression - `low` = Low compression Used by `compress`, `compressimage`. */
		compression_level?: 'extreme' | 'recommended' | 'low';
		/** OCR engine to use. - `standard`: every page is rendered as an image at `dpi`, optionally pre-processed (`auto_rotate`, `deskew`, `dewarp`, `color`) and recognized with the `ocr_languages`. 5 credits per page. - `advanced`: AI-based OCR engine. It uses `dpi`, `color`, `auto_rotate`, `deskew`,… */
		ocr_mode?: 'standard' | 'advanced';
		/** OCR languages to apply. A maximum of **3 languages** can be sent at the same time; more languages return a validation error. In `standard` mode, `eng` is always added to the selected languages. A single language can also be sent as a plain value (`ocr_languages=spa`). Used by `pdfocr`. */
		ocr_languages?:
			| 'eng'
			| 'afr'
			| 'amh'
			| 'ara'
			| 'asm'
			| 'aze'
			| 'aze_cyrl'
			| 'bel'
			| 'ben'
			| 'bod'
			| 'bos'
			| 'bre'
			| 'bul'
			| 'cat'
			| 'ceb'
			| 'ces'
			| 'chi_sim'
			| 'chi_tra'
			| 'chr'
			| 'cos'
			| 'cym'
			| 'dan'
			| 'deu'
			| 'deu_latf'
			| 'dzo'
			| 'ell'
			| 'enm'
			| 'epo'
			| 'equ'
			| 'est'
			| 'eus'
			| 'fao'
			| 'fas'
			| 'fil'
			| 'fin'
			| 'fra'
			| 'frm'
			| 'fry'
			| 'gla'
			| 'gle'
			| 'glg'
			| 'grc'
			| 'guj'
			| 'hat'
			| 'heb'
			| 'hin'
			| 'hrv'
			| 'hun'
			| 'hye'
			| 'iku'
			| 'ind'
			| 'isl'
			| 'ita'
			| 'ita_old'
			| 'jav'
			| 'jpn'
			| 'kan'
			| 'kat'
			| 'kat_old'
			| 'kaz'
			| 'khm'
			| 'kir'
			| 'kmr'
			| 'kor'
			| 'kor_vert'
			| 'lao'
			| 'lat'
			| 'lav'
			| 'lit'
			| 'ltz'
			| 'mal'
			| 'mar'
			| 'mkd'
			| 'mlt'
			| 'mon'
			| 'mri'
			| 'msa'
			| 'mya'
			| 'nep'
			| 'nld'
			| 'nor'
			| 'oci'
			| 'ori'
			| 'pan'
			| 'pol'
			| 'por'
			| 'pus'
			| 'que'
			| 'ron'
			| 'rus'
			| 'san'
			| 'sin'
			| 'slk'
			| 'slv'
			| 'snd'
			| 'spa'
			| 'spa_old'
			| 'sqi'
			| 'srp'
			| 'srp_latn'
			| 'sun'
			| 'swa'
			| 'swe'
			| 'syr'
			| 'tam'
			| 'tat'
			| 'tel'
			| 'tgk'
			| 'tgl'
			| 'tha'
			| 'tir'
			| 'ton'
			| 'tur'
			| 'uig'
			| 'ukr'
			| 'urd'
			| 'uzb'
			| 'uzb_cyrl'
			| 'vie'
			| 'yid'
			| 'yor'
			| Array<
					| 'eng'
					| 'afr'
					| 'amh'
					| 'ara'
					| 'asm'
					| 'aze'
					| 'aze_cyrl'
					| 'bel'
					| 'ben'
					| 'bod'
					| 'bos'
					| 'bre'
					| 'bul'
					| 'cat'
					| 'ceb'
					| 'ces'
					| 'chi_sim'
					| 'chi_tra'
					| 'chr'
					| 'cos'
					| 'cym'
					| 'dan'
					| 'deu'
					| 'deu_latf'
					| 'dzo'
					| 'ell'
					| 'enm'
					| 'epo'
					| 'equ'
					| 'est'
					| 'eus'
					| 'fao'
					| 'fas'
					| 'fil'
					| 'fin'
					| 'fra'
					| 'frm'
					| 'fry'
					| 'gla'
					| 'gle'
					| 'glg'
					| 'grc'
					| 'guj'
					| 'hat'
					| 'heb'
					| 'hin'
					| 'hrv'
					| 'hun'
					| 'hye'
					| 'iku'
					| 'ind'
					| 'isl'
					| 'ita'
					| 'ita_old'
					| 'jav'
					| 'jpn'
					| 'kan'
					| 'kat'
					| 'kat_old'
					| 'kaz'
					| 'khm'
					| 'kir'
					| 'kmr'
					| 'kor'
					| 'kor_vert'
					| 'lao'
					| 'lat'
					| 'lav'
					| 'lit'
					| 'ltz'
					| 'mal'
					| 'mar'
					| 'mkd'
					| 'mlt'
					| 'mon'
					| 'mri'
					| 'msa'
					| 'mya'
					| 'nep'
					| 'nld'
					| 'nor'
					| 'oci'
					| 'ori'
					| 'pan'
					| 'pol'
					| 'por'
					| 'pus'
					| 'que'
					| 'ron'
					| 'rus'
					| 'san'
					| 'sin'
					| 'slk'
					| 'slv'
					| 'snd'
					| 'spa'
					| 'spa_old'
					| 'sqi'
					| 'srp'
					| 'srp_latn'
					| 'sun'
					| 'swa'
					| 'swe'
					| 'syr'
					| 'tam'
					| 'tat'
					| 'tel'
					| 'tgk'
					| 'tgl'
					| 'tha'
					| 'tir'
					| 'ton'
					| 'tur'
					| 'uig'
					| 'ukr'
					| 'urd'
					| 'uzb'
					| 'uzb_cyrl'
					| 'vie'
					| 'yid'
					| 'yor'
			  >;
		dpi?: number;
		/** Color mode of the page images used for OCR. - `original`: keep the original colors. - `bn`: black and white. - `greyscale`: greyscale. In `standard` mode, any value other than `original` (as well as `deskew` or `dewarp`) enables a page image pre-processing step before recognition. Used by `pdfocr`. */
		color?: 'original' | 'bn' | 'greyscale';
		/** Straighten pages that were scanned slightly tilted before running OCR. Used by `pdfocr`. */
		deskew?: boolean;
		/** Correct curved or distorted pages (e.g. book scans or photos of pages) before running OCR. Used by `pdfocr`. */
		dewarp?: boolean;
		/** Detect the orientation of every page and rotate it (90, 180 or 270 degrees) before running OCR. Used by `pdfocr`. */
		auto_rotate?: boolean;
		/** Detect the orientation of individual text lines. Only used when `ocr_mode` is `advanced`. Used by `pdfocr`. */
		textline_orientation?: boolean;
		/** Accepted values: - `pages` = Convert every PDF page to a JPG image - `extract` = extract all PDF's embedded images to separate JPG images. If a PDF has no images to extract, its pages are converted instead and the file gets the `NoImagesPagesConverted` warning. Used by `pdfjpg`. */
		pdfjpg_mode?: 'pages' | 'extract';
		/** Accepted values: `portrait`, `landscape`. Used by `imagepdf`. */
		orientation?: 'portrait' | 'landscape';
		/** Define a margin in pixels for the image in the output PDF. Used by `imagepdf`. */
		margin?: number;
		/** Page size of the output PDF. - `fit`: PDF page is the same size of image. - `A4` - `letter` Used by `imagepdf`. */
		pagesize?: 'fit' | 'A4' | 'letter';
		/** - `text`: stamp one page number text defined by the top-level parameters. - `multi`: stamp several page number texts in a single pass, each one defined in `elements`. In this mode `pages`, `first_cover`, `facing_pages` and `starting_number` apply to all the elements, while position, `text` and… */
		mode?: 'text' | 'multi' | 'image' | 'inside' | 'outside';
		elements?:
			| Array<{
					/** Element type. Page numbers elements are always `text`. */
					type?: 'text';
					/** Text to stamp. Use `{n}` for the current page number and `{p}` for the total number of pages. */
					text?: string;
					/** Anchor position of the element on the page: `North*` = top, `Center*` = vertical center, `South*` = bottom; `*West` = left, `*East` = right, no suffix = horizontal center. */
					gravity?:
						| 'NorthWest'
						| 'North'
						| 'NorthEast'
						| 'CenterWest'
						| 'Center'
						| 'CenterEast'
						| 'SouthWest'
						| 'South'
						| 'SouthEast';
					/** Vertical offset from the `gravity` position. Positive and negative values are accepted. The sign is inverted before stamping when `gravity` is `NorthEast`, `North`, `NorthWest` or `Center`. */
					vertical_adjustment?: number;
					/** Horizontal offset from the `gravity` position. Positive and negative values are accepted. The sign is inverted before stamping when `gravity` is `NorthEast`, `SouthEast` or `CenterWest`. */
					horizontal_adjustment?: number;
					/** Font of the text. The slugs `arial`, `arial-unicode-ms`, `verdana`, `courier`, `comic`, `times-new-roman`, `wenquanyi-zen-hei`, `lohit-marathi` and `lohit-devanagari` are also accepted. `Impact` is not accepted inside elements. */
					font_family?:
						| 'Arial'
						| 'Arial Unicode MS'
						| 'Verdana'
						| 'Courier'
						| 'Comic Sans MS'
						| 'Times New Roman'
						| 'WenQuanYi Zen Hei'
						| 'Lohit Marathi'
						| 'Lohit Devanagari';
					/** Accepted values: `null`, `Regular`, `Bold`, `Italic`, `Bold Italic`. */
					font_style?: 'Regular' | 'Bold' | 'Italic' | 'Bold Italic' | null;
					/** If `true`, `font_style` is forced to `Bold`. */
					bold?: boolean;
					font_size?: number;
					/** Hexadecimal color (`#RRGGBB`). `white` and `black` are also accepted. */
					font_color?: string;
			  }>
			| Array<{
					/** Element type. Accepted values: `text`, `image`. */
					type?: 'text' | 'image';
					/** Text to stamp (`text` elements). */
					text?: string;
					/** **Required if `type` is `image`.** `server_filename` of the image to stamp (JPG or PNG), previously uploaded with the `/upload` resource. */
					image?: string;
					/** Anchor position of the element on the page: `North*` = top, `Center*` = vertical center, `South*` = bottom; `*West` = left, `*East` = right, no suffix = horizontal center. */
					gravity?:
						| 'NorthWest'
						| 'North'
						| 'NorthEast'
						| 'CenterWest'
						| 'Center'
						| 'CenterEast'
						| 'SouthWest'
						| 'South'
						| 'SouthEast';
					/** Vertical offset from the `gravity` position. Positive and negative values are accepted. The sign is inverted before stamping when `gravity` is `NorthEast`, `North`, `NorthWest` or `Center`. */
					vertical_adjustment?: number;
					/** Horizontal offset from the `gravity` position. Positive and negative values are accepted. The sign is inverted before stamping when `gravity` is `NorthEast`, `SouthEast` or `CenterWest`. */
					horizontal_adjustment?: number;
					/** Angle of rotation. Accepted integer range: 0-360. Note that in `multi` mode the element is rotated in the opposite direction to the top-level `rotation` parameter. */
					rotation?: number;
					/** Percentage of opacity of the element (`100` = fully opaque). */
					transparency?: number;
					/** Scale factor of the element (`1` = original size, `0.5` = half size, `2` = double size). Accepted range 0-50. */
					image_resize?: number;
					/** Font of the text. The slugs `arial`, `arial-unicode-ms`, `verdana`, `courier`, `comic`, `times-new-roman`, `wenquanyi-zen-hei`, `lohit-marathi` and `lohit-devanagari` are also accepted. `Impact` is not accepted inside elements. */
					font_family?:
						| 'Arial'
						| 'Arial Unicode MS'
						| 'Verdana'
						| 'Courier'
						| 'Comic Sans MS'
						| 'Times New Roman'
						| 'WenQuanYi Zen Hei'
						| 'Lohit Marathi'
						| 'Lohit Devanagari';
					/** Accepted values: `null`, `Regular`, `Bold`, `Italic`, `Bold Italic`. */
					font_style?: 'Regular' | 'Bold' | 'Italic' | 'Bold Italic' | null;
					/** If `true`, `font_style` is forced to `Bold`. */
					bold?: boolean;
					font_size?: number;
					/** Hexadecimal color (`#RRGGBB`). `white` and `black` are also accepted. */
					font_color?: string;
			  }>
			| Array<{
					/** Type of element to be added. Accepted values: `bottom`, `text`, `image`, `svg`. */
					type: 'bottom' | 'text' | 'image' | 'svg';
					/** The page where the element will be inserted. Only numbers format is allowed. */
					pages: string;
					/** Depth value to decide elements order in case of overlay. */
					zindex: number;
					/** Size of the element following the format `{ w: 120, h: 200 }`. */
					dimensions: {
						w: number;
						h: number;
					};
					/** Position of the element in X and Y coordinates following the format `{ x: 120, y: 200 }`. */
					coordinates: {
						x: number;
						y: number;
					};
					/** Angle of rotation. Accepted integer range: 0-360. */
					rotation?: number;
					/** Percentage of opacity for stamping element. Accepted integer range 1-100. */
					opacity?: number;
					/** **`text` elements only. Required if `type` is `text`.** Text to be written in the document. */
					text?: string;
					/** **`text` elements only.** Horizontal text alignment. Accepted values: `left`, `center`, `right`. */
					text_align?: 'left' | 'center' | 'right';
					/** **`text` elements only.** Font type of text. See [Fonts compatibility](#description/fonts-compatibility) for complete list. */
					font_family?: string;
					/** **`text` elements only.** Size of text font in pixels. */
					font_size?: number;
					/** **`text` elements only.** Text font styles. Accepted values: `Regular`, `Bold`, `Italic`, `Bold italic` */
					font_style?: 'Regular' | 'Bold' | 'Italic' | 'Bold italic';
					/** **`text` elements only.** Text font color. Can be set to `transparent`. Otherwise, the accepted value is hexadecimal. */
					font_color?: string;
					/** **`text` elements only.** Text letter spacing between characters. Accepted values from 0 to infinite. */
					letter_spacing?: number;
					/** **`text` elements only.** Text underline active or inactive. Values can be `true` or `false`. */
					underline_text?: boolean;
					/** **`image` and `svg` elements only. Required if `type` is `image` or `svg`.** Upload resource that identifies the image. - `image`: Accepted file formats: `png`, `jpg`, `jpeg`, `jfif` and `gif`. - `svg`: Accepted file formats: `svg`. */
					server_filename?: string;
			  }>
			| Array<{
					/** The type for the element. Accepted values: `image` or `text`. */
					type: 'image' | 'text';
					/** **Required if `type` is `text`.** The text to stamp. Elements with an empty text are skipped. The `@` character is removed. */
					text?: string;
					/** **Required if `type` is `image`.** The `server_filename` returned by the Upload resource for the stamp image, uploaded to the same task. It must be a JPG or PNG file (`.jpg` or `.png` extension). */
					server_filename?: string;
					/** **Required** (must be a number). Currently not used to place the element: the position comes from `gravity` and the adjustment parameters. */
					x_pos_percent: number;
					/** **Required** (must be a number). Currently not used to place the element: the position comes from `gravity` and the adjustment parameters. */
					y_pos_percent: number;
					/** **Required** (must be a number). Width of the stamped element as a percentage of the image width. The element keeps its aspect ratio. */
					width_percent: number;
					/** **Required** (must be a number). Currently not used to size the element: the height follows from `width_percent` and the element aspect ratio. */
					height_percent: number;
					/** Anchor position of the element. Accepted values: `North`, `NorthEast`, `NorthWest`, `Center`, `East`, `West`, `South`, `SouthEast`, `SouthWest`. Any other value (including the legacy `CenterEast` and `CenterWest`) is replaced by `NorthWest`. */
					gravity?:
						| 'North'
						| 'NorthEast'
						| 'NorthWest'
						| 'Center'
						| 'East'
						| 'West'
						| 'South'
						| 'SouthEast'
						| 'SouthWest';
					/** Horizontal offset from the position defined in `gravity`, as a percentage of the image width. The offset is applied towards the inside of the image from the anchored edge. */
					horizontal_adjustment_percent?: number;
					/** Vertical offset from the position defined in `gravity`, as a percentage of the image height. The offset is applied towards the inside of the image from the anchored edge. */
					vertical_adjustment_percent?: number;
					/** Angle of rotation in degrees, clockwise (e.g. `0`-`360`). */
					rotation?: number;
					/** Percentage of opacity for stamping the text or image (`100` = fully opaque). Values outside 0-100 are clamped. */
					opacity?: number;
					/** Only for `text` elements. Accepted values: `Arial`, `Arial Unicode MS`, `Verdana`, `Courier`, `Times New Roman`, `Comic Sans MS`, `WenQuanYi Zen Hei`, `Lohit Marathi`. */
					font_family?:
						| 'Arial'
						| 'Arial Unicode MS'
						| 'Verdana'
						| 'Courier'
						| 'Times New Roman'
						| 'Comic Sans MS'
						| 'WenQuanYi Zen Hei'
						| 'Lohit Marathi';
					/** Only for `text` elements. Accepted values: `Normal`, `Regular`, `Bold`, `Italic`, `Bold-Italic`, or `null` (the plain font family is used). Sending `bold: true` or `font_weight: bold` on the element turns the style into `Bold` (or `Bold-Italic`). */
					font_style?:
						| 'Normal'
						| 'Regular'
						| 'Bold'
						| 'Italic'
						| 'Bold-Italic'
						| null;
					/** Only for `text` elements. Font size in points used to render the text. Except for GIF images, the rendered text is then scaled to `width_percent`, so the final size depends on `width_percent`. */
					font_size?: number;
					/** Only for `text` elements. Hexadecimal color (e.g. `#000000`). */
					font_color?: string;
					/** Optional. Color of a shadow drawn around the element (e.g. `#ffffff`). No shadow by default. */
					color_shadow?: string;
					/** If `true`, this value overrides all position parameters and stamps the image or text 9 times per image, once at each `gravity` position, with no adjustment offsets. */
					mosaic?: boolean;
			  }>;
		/** Define it to `true` if the PDF is in facing page mode. Used by `pagenumber`. */
		facing_pages?: boolean;
		/** If the first page is a cover page, it will not be numbered. Used by `pagenumber`. */
		first_cover?: boolean;
		pages?: string;
		/** Start page numbering with this number. Used by `pagenumber`. */
		starting_number?: number;
		/** Define if page number will be at top or bottom. Accepted values: `bottom`, `top`, `center` (vertical center of the page). Used by `pagenumber`, `watermark`. */
		vertical_position?: 'bottom' | 'top' | 'center' | 'middle';
		/** Allows you to position the number on the left, in the center or on the right of the page. However, if the parameter `facing_pages` is set to true, facing pages will have their page numbers positioned symmetrically, on the left and the right. Accepted values: `left`, `center`, `right`. `middle`… */
		horizontal_position?: 'left' | 'center' | 'right' | 'middle';
		vertical_position_adjustment?: number;
		horizontal_position_adjustment?: number;
		/** Accepted values: `Arial`, `Arial Unicode MS`, `Verdana`, `Courier`, `Impact`, `Times New Roman`, `Comic Sans MS`, `WenQuanYi Zen Hei`, `Lohit Marathi`, `Lohit Devanagari`. Used by `pagenumber`, `watermark`. */
		font_family?:
			| 'Arial'
			| 'Arial Unicode MS'
			| 'Verdana'
			| 'Courier'
			| 'Impact'
			| 'Times New Roman'
			| 'Comic Sans MS'
			| 'WenQuanYi Zen Hei'
			| 'Lohit Marathi'
			| 'Lohit Devanagari';
		/** Accepted values: `null` (Regular/Normal), `Regular`, `Bold`, `Italic`. Used by `pagenumber`, `watermark`. */
		font_style?: 'Regular' | 'Bold' | 'Italic' | null;
		/** Used by `pagenumber`, `watermark`. */
		font_size?: number;
		/** Hexadecimal color. Used by `pagenumber`, `watermark`. */
		font_color?: string;
		text?: string;
		/** **Required if `mode` is `image`.** The image to stamp if mode is `image`. The stamped image must be uploaded in the `/upload` resource. This `image` parameter must refer to the `server_filename` (JPG or PNG) to stamp. Used by `watermark`. */
		image?: string;
		/** If `true`, this value overrides all position parameters and stamps the image or text 9 times per page. Used by `watermark`. */
		mosaic?: boolean;
		/** Angle of rotation. Accepted integer range: 0-360. Used by `watermark`. */
		rotation?: number;
		/** Shortcut for bold text. If `true`, `font_style` is forced to `Bold` (it overrides any `font_style` value). Used by `watermark`. */
		bold?: boolean;
		/** Scale factor for the stamped image (`mode` = `image`). `1` keeps the image at its original size, values greater than `1` enlarge it and values lower than `1` reduce it (e.g. `0.5` = half size, `2` = double size). Internally the stamping resolution is set to `1 / image_resize` pixels per point.… */
		image_resize?: number;
		/** Percentage of opacity for stamping text or image. Accepted integer range 1-100. Used by `watermark`. */
		transparency?: number;
		/** - `above` = Place stamp over content - `below` = Place stamp below content. Used by `watermark`. */
		layer?: 'above' | 'below';
		/** Password with which the PDF file will be encrypted (user password, required to open the file). **Required if `owner_password` is not set.** At least one of `password` or `owner_password` must be sent. Used by `protect`. */
		password?: string;
		/** Owner (permissions) password. It protects the permissions defined with the `allow_*` parameters. **Required if `password` is not set.** If only `owner_password` is sent, the file can be opened without a password but the permissions restrictions apply. Used by `protect`. */
		owner_password?: string;
		/** Allow printing the document. Used by `protect`. */
		allow_print?: boolean;
		/** Allow copying text and graphics from the document. Used by `protect`. */
		allow_copy?: boolean;
		/** Allow modifying the document contents. Used by `protect`. */
		allow_modify?: boolean;
		/** Allow adding or modifying annotations (comments). Used by `protect`. */
		allow_annotate?: boolean;
		/** Allow filling in form fields. Used by `protect`. */
		allow_fill?: boolean;
		/** Allow extracting content for accessibility purposes (e.g. screen readers). Used by `protect`. */
		allow_accessibility?: boolean;
		/** Allow assembling the document (inserting, rotating or deleting pages, bookmarks and thumbnails). Used by `protect`. */
		allow_assemble?: boolean;
		/** If `true`, all permissions are denied and every `allow_*` parameter above is ignored. Note on permission values: the `allow_*` parameters are evaluated as truthy/falsy values. Send JSON booleans (`true`/`false`) or `1`/`0`; any other non-empty string (including the string `"false"`) is treated… */
		allow_nothing?: boolean;
		/** Set the PDF/A conformance level. Accepted values: `pdfa-1b`, `pdfa-1a`, `pdfa-2b`, `pdfa-2u`, `pdfa-2a`, `pdfa-3b`, `pdfa-3u`, `pdfa-3a`. Used by `pdfa`, `validatepdfa`. */
		conformance?:
			| 'pdfa-1b'
			| 'pdfa-1a'
			| 'pdfa-2b'
			| 'pdfa-2u'
			| 'pdfa-2a'
			| 'pdfa-3b'
			| 'pdfa-3u'
			| 'pdfa-3a';
		/** Allows conformance downgrade in case of conversion error. Used by `pdfa`, `validatepdfa`. */
		allow_downgrade?: boolean;
		/** Output format. - `pdf`: PDF document. - `jpg`: full-page screenshot of the web page as a JPG image. `page_size`, `page_orientation`, `page_margin` and `single_page` do not apply. - `svg`: the page is rendered as a single-page PDF (`single_page` is forced to `true`) and then converted to SVG.… */
		to_format?: 'pdf' | 'jpg' | 'svg';
		single_page?: boolean;
		/** PDF output only, used when `single_page` is `false`. Page size of the output PDF. For `A3`, `A4`, `A5` and `Letter` the result is fitted to that paper size; for `A0`, `A1` and `A2` only the page proportions (A-series aspect ratio) are applied to the rendered width. Used by `htmlimage`, `htmlpdf`. */
		page_size?: 'A0' | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'Letter';
		/** PDF output only. Page orientation. Accepted values: `portrait`, `landscape`. Used by `htmlimage`, `htmlpdf`. */
		page_orientation?: 'portrait' | 'landscape';
		page_margin?: number;
		view_width?: number;
		view_height?: number;
		delay?: number;
		remove_popups?: boolean;
		block_ads?: boolean;
		/** Includes the following PDF properties separated by a comma: *PageNo, XPos, YPos, Width, FontName, FontSize, Length and Text* Used by `extract`. */
		detailed?: boolean;
		/** Accepted values: `en`, `es`, `fr`, `de`, `it`, `pt`, `ja`, `ru`, `ko`, `zh-cn`, `zh-tw`, `ar`, `bg`, `ca`, `nl`, `el`, `hi`, `id`, `ms`, `pl`, `sv`, `th`, `tr`, `uk`, `vi`. Used by `summarize`. */
		language?:
			| 'en'
			| 'es'
			| 'fr'
			| 'de'
			| 'it'
			| 'pt'
			| 'ja'
			| 'ru'
			| 'ko'
			| 'zh-cn'
			| 'zh-tw'
			| 'ar'
			| 'bg'
			| 'ca'
			| 'nl'
			| 'el'
			| 'hi'
			| 'id'
			| 'ms'
			| 'pl'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
		/** Accepted values: `pdf`, `md`. Used by `summarize`. */
		output_format?: 'pdf' | 'md';
		/** Length of the summary. Accepted values: `short`, `medium`, `long`. If not set, `medium` is used. Used by `summarize`. */
		summarize_length?: 'short' | 'medium' | 'long';
		/** Tone of the summary. Accepted values: `formal`, `informal`, `original`, `academic`, `sarcastic`, `professional` (professional/business tone). If not set, no specific tone is requested. Used by `summarize`. */
		summarize_tone?:
			| 'formal'
			| 'informal'
			| 'original'
			| 'academic'
			| 'sarcastic'
			| 'professional';
		/** AI model tier. Accepted values: `standard`, `advanced`. Note: requests made through iLoveAPI are currently always processed with the `advanced` tier, regardless of this value. Used by `summarize`, `translate`. */
		ai_tier?: 'standard' | 'advanced';
		/** Language of the input document. Used by `translate`. */
		language_input?:
			| 'eng'
			| 'afr'
			| 'amh'
			| 'ara'
			| 'asm'
			| 'aze'
			| 'aze_cyrl'
			| 'bel'
			| 'ben'
			| 'bod'
			| 'bos'
			| 'bre'
			| 'bul'
			| 'cat'
			| 'ceb'
			| 'ces'
			| 'chi_sim'
			| 'chi_tra'
			| 'chr'
			| 'cos'
			| 'cym'
			| 'dan'
			| 'dan_frak'
			| 'deu'
			| 'deu_frak'
			| 'deu_latf'
			| 'dzo'
			| 'ell'
			| 'enm'
			| 'epo'
			| 'equ'
			| 'est'
			| 'eus'
			| 'fao'
			| 'fas'
			| 'fil'
			| 'fin'
			| 'fra'
			| 'frk'
			| 'frm'
			| 'fry'
			| 'gla'
			| 'gle'
			| 'glg'
			| 'grc'
			| 'guj'
			| 'hat'
			| 'heb'
			| 'hin'
			| 'hrv'
			| 'hun'
			| 'hye'
			| 'iku'
			| 'ind'
			| 'isl'
			| 'ita'
			| 'ita_old'
			| 'jav'
			| 'jpn'
			| 'kan'
			| 'kat'
			| 'kat_old'
			| 'kaz'
			| 'khm'
			| 'kir'
			| 'kmr'
			| 'kor'
			| 'kor_vert'
			| 'kur'
			| 'lao'
			| 'lat'
			| 'lav'
			| 'lit'
			| 'ltz'
			| 'mal'
			| 'mar'
			| 'mkd'
			| 'mlt'
			| 'mon'
			| 'mri'
			| 'msa'
			| 'mya'
			| 'nep'
			| 'nld'
			| 'nor'
			| 'oci'
			| 'ori'
			| 'pan'
			| 'pol'
			| 'por'
			| 'pus'
			| 'que'
			| 'ron'
			| 'rus'
			| 'san'
			| 'sin'
			| 'slk'
			| 'slk_frak'
			| 'slv'
			| 'snd'
			| 'spa'
			| 'spa_old'
			| 'sqi'
			| 'srp'
			| 'srp_latn'
			| 'sun'
			| 'swa'
			| 'swe'
			| 'syr'
			| 'tam'
			| 'tat'
			| 'tel'
			| 'tgk'
			| 'tgl'
			| 'tha'
			| 'tir'
			| 'ton'
			| 'tur'
			| 'uig'
			| 'ukr'
			| 'urd'
			| 'uzb'
			| 'uzb_cyrl'
			| 'vie'
			| 'yid'
			| 'yor';
		/** **Required.** Language to translate the document into. Same accepted values as `language_input`. Used by `translate`. */
		language_output?:
			| 'eng'
			| 'afr'
			| 'amh'
			| 'ara'
			| 'asm'
			| 'aze'
			| 'aze_cyrl'
			| 'bel'
			| 'ben'
			| 'bod'
			| 'bos'
			| 'bre'
			| 'bul'
			| 'cat'
			| 'ceb'
			| 'ces'
			| 'chi_sim'
			| 'chi_tra'
			| 'chr'
			| 'cos'
			| 'cym'
			| 'dan'
			| 'dan_frak'
			| 'deu'
			| 'deu_frak'
			| 'deu_latf'
			| 'dzo'
			| 'ell'
			| 'enm'
			| 'epo'
			| 'equ'
			| 'est'
			| 'eus'
			| 'fao'
			| 'fas'
			| 'fil'
			| 'fin'
			| 'fra'
			| 'frk'
			| 'frm'
			| 'fry'
			| 'gla'
			| 'gle'
			| 'glg'
			| 'grc'
			| 'guj'
			| 'hat'
			| 'heb'
			| 'hin'
			| 'hrv'
			| 'hun'
			| 'hye'
			| 'iku'
			| 'ind'
			| 'isl'
			| 'ita'
			| 'ita_old'
			| 'jav'
			| 'jpn'
			| 'kan'
			| 'kat'
			| 'kat_old'
			| 'kaz'
			| 'khm'
			| 'kir'
			| 'kmr'
			| 'kor'
			| 'kor_vert'
			| 'kur'
			| 'lao'
			| 'lat'
			| 'lav'
			| 'lit'
			| 'ltz'
			| 'mal'
			| 'mar'
			| 'mkd'
			| 'mlt'
			| 'mon'
			| 'mri'
			| 'msa'
			| 'mya'
			| 'nep'
			| 'nld'
			| 'nor'
			| 'oci'
			| 'ori'
			| 'pan'
			| 'pol'
			| 'por'
			| 'pus'
			| 'que'
			| 'ron'
			| 'rus'
			| 'san'
			| 'sin'
			| 'slk'
			| 'slk_frak'
			| 'slv'
			| 'snd'
			| 'spa'
			| 'spa_old'
			| 'sqi'
			| 'srp'
			| 'srp_latn'
			| 'sun'
			| 'swa'
			| 'swe'
			| 'syr'
			| 'tam'
			| 'tat'
			| 'tel'
			| 'tgk'
			| 'tgl'
			| 'tha'
			| 'tir'
			| 'ton'
			| 'tur'
			| 'uig'
			| 'ukr'
			| 'urd'
			| 'uzb'
			| 'uzb_cyrl'
			| 'vie'
			| 'yid'
			| 'yor';
		/** - `layout`: the translated text is placed in the original document, keeping its layout. - `text`: only the translated text is returned, as a new plain PDF generated from the extracted text (images and links are not kept). Used by `translate`. */
		translate_mode?: 'layout' | 'text';
		/** Map of file identifiers to uploaded files: every key is an identifier of your choice (letters, digits, `_` and `-`; `blank` is reserved) and every value is the `server_filename` of a file of the task's `files`. A JSON-encoded string of the object is also accepted. Used by `organize`. */
		files_organize?: Record<string, string> | string;
		/** Ordered list of the pages of the output PDF. A comma-separated string (e.g. `A:1-3,B:2#90`) is also accepted. Every item has the format `<identifier>:<pages>[#<rotation>]`: - `<identifier>`: a key of `files_organize`, or `blank` to insert a blank page. - `<pages>`: a single page (`3`) or a range… */
		options?: Array<string> | string;
		/** Choose the resize mode. Accepted values: - `pixels`: the resize will be set using pixels. - `percentage`: the resize will be set as a percentage of the original image. Used by `resizeimage`. */
		resize_mode?: 'pixels' | 'percentage';
		/** **Required if `resize_mode` is `pixels`.** The width in pixels of the resized image. Used by `resizeimage`. */
		pixels_width?: number;
		/** **Required if `resize_mode` is `pixels`.** The height in pixels of the resized image. Used by `resizeimage`. */
		pixels_height?: number;
		/** **Required if `resize_mode` is `percentage`.** The percentage value to resize. Used by `resizeimage`. */
		percentage?: number;
		/** If set as true, resize will keep aspect ratio and images will not be distort. Used by `resizeimage`. */
		maintain_ratio?: boolean;
		/** Controls if the image can be gigger than the original on resize. Used by `resizeimage`. */
		no_enlarge_if_smaller?: boolean;
		/** The width in pixels of the area to crop. Used by `cropimage`. */
		width?: number;
		/** The height in pixels of the area to crop. Used by `cropimage`. */
		height?: number;
		/** The horizontal point (pixels from the left edge) where the crop starts. Used by `cropimage`. */
		x?: number;
		/** The vertical point (pixels from the top edge) where the crop starts. Used by `cropimage`. */
		y?: number;
		/** Upscale multiplier. Accepted values: `2`, `4`. Used by `upscaleimage`. */
		multiplier?: 2 | 4;
		/** The format to convert to. Accepted values: `jpg`, `png`, `gif` (static) and `gif_animation` (one animated GIF made of all the task images). Used by `convertimage`. */
		to?: 'jpg' | 'png' | 'gif' | 'gif_animation';
		/** Alias of `to`, with the same values. If both are sent, `to` is used. Used by `convertimage`. */
		convert_to?: 'jpg' | 'png' | 'gif' | 'gif_animation';
		/** Only for `gif_animation`: time each image is shown, in hundredths of a second (`50` = 0.5 seconds). Used by `convertimage`. */
		gif_time?: number;
		/** Only for `gif_animation`: `true` loops the animation forever, `false` plays it once and stops at the end. Used by `convertimage`. */
		gif_loop?: boolean;
		/** Only for RAW camera files converted to `jpg`. By default the JPG preview embedded in the RAW file is extracted (fast, but it may be smaller than the full sensor resolution). If `true`, the full RAW data is decoded instead. Used by `convertimage`. */
		high_res?: boolean;
		/** Only with `mode` `outside`. Height of the transparent band added **above** the image, as a percentage of the original image height (e.g. `20` adds 20%). Used by `watermarkimage`. */
		extra_north?: number;
		/** Only with `mode` `outside`. Height of the transparent band added **below** the image, as a percentage of the original image height. Used by `watermarkimage`. */
		extra_south?: number;
		/** Face detection sensitivity. Accepted values: `low`, `recommended`, `high` (more sensitive: detects more faces). The aliases `low detection`/`light`, `recommended detection` and `high detection`/`forced` are also accepted (case-insensitive). Used by `blurfaceimage`. */
		level?: 'low' | 'recommended' | 'high';
		/** Optional. Reference face image for face recognition, uploaded to the same task with the Upload resource. Send its `server_filename` as a string, or an object `{"server_filename": "...", "mode": "include|exclude"}` (`mode` defaults to `include`). If not set, every detected face is blurred. Used… */
		face?:
			| string
			| {
					/** The `server_filename` of the reference face image. */
					server_filename: string;
					/** `include` blurs only the faces that match the reference; `exclude` blurs all the faces except the matching ones. */
					mode?: 'include' | 'exclude';
			  };
	};
	'tasks.start': {
		/** The tool you want to access. PDF tools: `compress`, `extract`, `htmlpdf`, `imagepdf`, `merge`, `officepdf`, `organize`, `pagenumber`, `pdfa`, `pdfjpg`, `pdfocr`, `protect`, `repair`, `rotate`, `split`, `unlock`, `validatepdfa`, `editpdf`, `watermark`. AI PDF tools: `splitsmart`, `summarize`,… */
		tool:
			| 'compress'
			| 'extract'
			| 'htmlpdf'
			| 'imagepdf'
			| 'merge'
			| 'officepdf'
			| 'pagenumber'
			| 'pdfa'
			| 'pdfjpg'
			| 'pdfocr'
			| 'protect'
			| 'repair'
			| 'rotate'
			| 'split'
			| 'unlock'
			| 'validatepdfa'
			| 'watermark'
			| 'editpdf'
			| 'resizeimage'
			| 'cropimage'
			| 'compressimage'
			| 'upscaleimage'
			| 'removebackgroundimage'
			| 'convertimage'
			| 'watermarkimage'
			| 'repairimage'
			| 'rotateimage'
			| 'organize'
			| 'splitsmart'
			| 'summarize'
			| 'translate'
			| 'pdfmarkdown'
			| 'formsdetect'
			| 'blurfaceimage'
			| 'htmlimage'
			| 'sign';
	};
	'tasks.startInRegion': {
		/** The tool you want to access. PDF tools: `compress`, `extract`, `htmlpdf`, `imagepdf`, `merge`, `officepdf`, `organize`, `pagenumber`, `pdfa`, `pdfjpg`, `pdfocr`, `protect`, `repair`, `rotate`, `split`, `unlock`, `validatepdfa`, `editpdf`, `watermark`. AI PDF tools: `splitsmart`, `summarize`,… */
		tool:
			| 'compress'
			| 'extract'
			| 'htmlpdf'
			| 'imagepdf'
			| 'merge'
			| 'officepdf'
			| 'pagenumber'
			| 'pdfa'
			| 'pdfjpg'
			| 'pdfocr'
			| 'protect'
			| 'repair'
			| 'rotate'
			| 'split'
			| 'unlock'
			| 'validatepdfa'
			| 'watermark'
			| 'editpdf'
			| 'resizeimage'
			| 'cropimage'
			| 'compressimage'
			| 'upscaleimage'
			| 'removebackgroundimage'
			| 'convertimage'
			| 'watermarkimage'
			| 'repairimage'
			| 'rotateimage'
			| 'organize'
			| 'splitsmart'
			| 'summarize'
			| 'translate'
			| 'pdfmarkdown'
			| 'formsdetect'
			| 'blurfaceimage'
			| 'htmlimage'
			| 'sign';
		/** Optional (when omitted, use `/v1/start/{tool}`). Accepted values: `null` (default), `eu`, `us`, `ca`, `fr`, `de`, `pl`, `in`, `sg`. The region / jurisdiction where the files will be uploaded and processed. Accepted regions: `eu` (Europe), `us` (United States), `ca` (Canada), `fr` (France), `de`… */
		region: 'eu' | 'us' | 'ca' | 'fr' | 'de' | 'pl' | 'in' | 'sg';
	};
	'webhooks.subscribe': {
		/** Endpoint that will receive the events (HTTP POST, JSON body). */
		url: string;
		/** Event to subscribe to. */
		event_type:
			| 'task.completed'
			| 'task.fail'
			| 'signature.created'
			| 'signature.completed'
			| 'signature.declined'
			| 'signature.expired'
			| 'signature.void'
			| 'signature.deleted'
			| 'signature.about_expire'
			| 'signature.signer.completed'
			| 'signature.signer.need_email_fix'
			| 'signature.signer.need_sms_fix'
			| 'signature.validator.completed'
			| 'signature.validator.need_email_fix'
			| 'signature.validator.need_sms_fix';
		/** Name of the webhook, shown in your API dashboard. */
		event_name?: string;
	};
	'webhooks.unsubscribe': {
		/** Subscribed endpoint. */
		url: string;
		/** Event to unsubscribe from. */
		event_type:
			| 'task.completed'
			| 'task.fail'
			| 'signature.created'
			| 'signature.completed'
			| 'signature.declined'
			| 'signature.expired'
			| 'signature.void'
			| 'signature.deleted'
			| 'signature.about_expire'
			| 'signature.signer.completed'
			| 'signature.signer.need_email_fix'
			| 'signature.signer.need_sms_fix'
			| 'signature.validator.completed'
			| 'signature.validator.need_email_fix'
			| 'signature.validator.need_sms_fix';
	};
};

export type IlovepdfOperationOutputs = {
	'files.delete': {
		/** iLovePDF accepted the call; it answered with no body. */
		success: true;
	};
	'files.upload': {
		/** The assigned server filename. Use it in the `files` array of the Process resource. */
		server_filename?: string | null;
	};
	'signatures.create': IlovepdfSignature;
	'signatures.delete': string;
	'signatures.downloadAudit': FileOutput;
	'signatures.downloadOriginal': FileOutput;
	'signatures.downloadSigned': FileOutput;
	'signatures.extendExpiration': IlovepdfSignature;
	'signatures.fixReceiverEmail': IlovepdfSignatureReceiver;
	'signatures.fixSignerPhone': IlovepdfSignatureReceiver;
	'signatures.get': IlovepdfSignature;
	'signatures.getReceiver': IlovepdfSignatureReceiver;
	'signatures.list': Array<IlovepdfSignature>;
	'signatures.sendReminders': {
		/** Number of receivers that received a reminder email. */
		remindersSend?: number | null;
	};
	'signatures.void': IlovepdfSignature;
	'tasks.connect': {
		/** The new task ID. */
		task?: string | null;
		/** The files, where the key is the `server_filename` and `filename` is the value. You will need this information for the process step. */
		files?: Record<string, string> | null;
	};
	'tasks.delete': {
		status?: IlovepdfTaskStatus | null;
		/** Returned instead of the task when the previous status was `TaskWaiting`. */
		upload_status?: string | null;
	};
	'tasks.download': FileOutput;
	'tasks.get': IlovepdfTaskInfo;
	'tasks.getDownloadFilename': string;
	'tasks.list': Array<IlovepdfTaskInfo>;
	'tasks.process': {
		download_filename?: string | null;
		filesize?: number | null;
		output_filesize?: number | null;
		output_filenumber?: number | null;
		/** JSON-encoded array of the output file extensions. */
		output_extensions?: string | null;
		timer?: string | null;
		status?: IlovepdfTaskStatus | null;
	};
	'tasks.start': {
		/** Assigned server for the task, to be used as `{server}` in the following requests. */
		server?: string | null;
		/** Task ID. */
		task?: string | null;
		remaining_credits?: number | null;
	};
	'tasks.startInRegion': {
		/** Assigned server for the task, to be used as `{server}` in the following requests. */
		server?: string | null;
		/** Task ID. */
		task?: string | null;
		remaining_credits?: number | null;
	};
	'webhooks.subscribe': {
		/** iLovePDF accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.unsubscribe': {
		/** iLovePDF accepted the call; it answered with no body. */
		success: true;
	};
};
