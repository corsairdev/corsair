// Generated from Signeasy's OpenAPI spec (https://docs.signeasy.com/llms.txt,
// fetched 2026-12-11); signeasy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SigneasyJsonValue =
	| null
	| boolean
	| number
	| string
	| SigneasyJsonValue[]
	| { [key: string]: SigneasyJsonValue | undefined };

export const SIGNEASY_OPERATION_IDS = [
	'embeddedRequests.cancel',
	'embeddedRequests.download',
	'embeddedRequests.get',
	'embeddedRequests.list',
	'embeddedRequests.remind',
	'envelopes.cancel',
	'envelopes.create',
	'envelopes.downloadMerged',
	'envelopes.downloadSplit',
	'envelopes.get',
	'envelopes.getFields',
	'envelopes.list',
	'envelopes.reactivate',
	'envelopes.remind',
	'envelopes.updateSigners',
	'originals.delete',
	'originals.download',
	'originals.get',
	'originals.list',
	'originals.upload',
	'selfSignedDocuments.delete',
	'selfSignedDocuments.download',
	'selfSignedDocuments.downloadCertificate',
	'selfSignedDocuments.get',
	'selfSignedDocuments.list',
	'signatureRequests.cancel',
	'signatureRequests.create',
	'signatureRequests.download',
	'signatureRequests.get',
	'signatureRequests.list',
	'signatureRequests.remind',
	'signedDocuments.delete',
	'signedDocuments.download',
	'signedDocuments.downloadBundle',
	'signedDocuments.downloadCertificate',
	'signedDocuments.get',
	'signedDocuments.list',
	'signedEmbeddedRequests.delete',
	'signedEmbeddedRequests.download',
	'signedEmbeddedRequests.downloadCertificate',
	'signedEmbeddedRequests.get',
	'signedEmbeddedRequests.list',
	'signedEnvelopes.delete',
	'signedEnvelopes.downloadCertificate',
	'signedEnvelopes.downloadRecipientAttachments',
	'signedEnvelopes.downloadSource',
	'signedEnvelopes.get',
	'signedEnvelopes.getByPendingId',
	'signedEnvelopes.getFields',
	'signedEnvelopes.list',
	'signedTemplateRequests.delete',
	'signedTemplateRequests.download',
	'signedTemplateRequests.downloadCertificate',
	'signedTemplateRequests.get',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'templates.upload',
	'users.me',
] as const;

export type SigneasyOperationId = (typeof SIGNEASY_OPERATION_IDS)[number];

export type SigneasyEnvelopeFields = {
	/** The envelope's `pending_file_id`. */
	id?: number | null;
	/** The envelope's status, such as `incomplete`, `complete`, `canceled`, `declined`, or `expired`. The values are final once it's `complete`. */
	status?: string | null;
	/** When the last recipient finished, as a Unix timestamp. `null` until then. */
	completed_at?: number | null;
	/** The documents in the envelope. */
	sources?: Array<{
		/** The document's ID. It's the ID that Download a signed file within an envelope takes. */
		source_id?: number | null;
		source_type?: string | null;
		name?: string | null;
	}> | null;
	/** Everyone who signs. Each member of a recipient group has their own entry with the group's `group_id`. */
	recipients?: Array<{
		recipient_id?: number | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		order_id?: number | null;
		/** The recipient group's ID, or `null`. */
		group_id?: number | null;
		/** Such as `not_viewed`, `viewed`, or `finalized`. */
		status?: string | null;
		/** When this recipient finished, as a Unix timestamp. `null` until then. */
		completed_at?: number | null;
	}> | null;
	/** The recipient groups. An empty array when there are none. */
	recipient_groups?: Array<{
		group_id?: number | null;
		name?: string | null;
		/** Such as `pending` or `finalized`. */
		state?: string | null;
	}> | null;
	/** Every field, in document order. */
	fields?: Array<{
		/** Identifies the field within this envelope. It stays the same through signer edits and completion. Most are UUIDs, a radio group is `group_1`, `group_2`, and so on, and a field from a template keeps the same ID on every envelope sent from it. Store values by envelope `id` and `field_id` together. */
		field_id?: string | null;
		/** The field's `label`, exactly as set on create or in the template. `null` when it has none, except `name` and `email` fields, which come back as `Name` and `Email`. */
		label?: string | null;
		type?: string | null;
		state?: string | null;
		/** The value as a string, or `null` when the field is `pending` or `skipped`. */
		value?: string | null;
		/** Every value the field held before its recipient finished, oldest first. Empty when nothing was pre-filled. */
		prefill?: Array<{
			/** The pre-filled value, in the same format as the field's `value`. */
			value?: string | null;
			prefilled_by?: {
				/** `sender` for `prefill_value` on create, or `recipient` for an earlier signer. */
				type?: string | null;
				/** The earlier signer, when `type` is `recipient`. */
				recipient_id?: number | null;
			} | null;
		}> | null;
		/** The recipient who owns the field. Points at an entry in `recipients`. */
		recipient_id?: number | null;
		/** The document the field is on. Points at an entry in `sources`. */
		source_id?: number | null;
		/** The page the field is on. A field placed on several pages comes back once per page. */
		page_number?: number | null;
		required?: boolean | null;
		/** The choices of a `combobox`, in the order the signer saw them. `null` for every other type. */
		options?: Array<string> | null;
		/** For a `date`, holds `format`, such as `MM/DD/YY`. `null` for every other type. */
		additional_info?: {
			format?: string | null;
		} | null;
		/** Where the field sits on its page, in the same shape and units as `position` on create, measured from the bottom left of the page. A field placed with `referenceText` comes back with `mode` set to `fixed` and the coordinates it landed at. Numbers are rounded to two decimal places. */
		position?: {
			mode?: string | null;
			x?: number | null;
			y?: number | null;
			width?: number | null;
			height?: number | null;
		} | null;
		/** For a `radio` field, one entry per button, in place of `position`. The picked button has `selected` set to `true`. The order can differ from the order you sent on create. */
		radio_positions?: Array<{
			mode?: string | null;
			x?: number | null;
			y?: number | null;
			width?: number | null;
			height?: number | null;
			/** `true` for the button the signer picked. */
			selected?: boolean | null;
		}> | null;
	}> | null;
};

export type SigneasyOperationInputs = {
	'embeddedRequests.cancel': {
		pending_file_id: number;
		/** A cancellation message. The message will be associated with the cancelled envelope. */
		message?: string;
	};
	'embeddedRequests.download': {
		pending_file_id: number;
	};
	'embeddedRequests.get': {
		pending_file_id: number;
	};
	'embeddedRequests.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'embeddedRequests.remind': {
		pending_file_id: number;
	};
	'envelopes.cancel': {
		pending_file_id: number;
		/** A cancellation message. The message will be associated with the cancelled envelope. */
		message?: string;
	};
	'envelopes.create': {
		/** Setting this to `true` will **create** an envelope that you can embed into your product. Setting this to `false` will **create** an envelope and **send** a signature request via email to the specified recipients. */
		embedded_signing: boolean;
		/** When set to `true` the recipients will sign the documents in the specified order. The order is the order of the `recipients` list. Must be `true` when a field's `fillable_by.recipients` lets an earlier signer pre-fill it. */
		is_ordered: boolean;
		/** The message you provide here will be displayed in the signing interface to the signers along with the document. */
		message?: string;
		/** A collection of document objects with arbitrary metadata to be used to create the envelope. */
		sources: Array<{
			/** Unique identifier of the document to be used in the signature request. */
			id: number;
			/** Type of the document. It can either be `original` or a `template`. */
			type: string;
			/** An arbitrary identifier set by you to refer to this source in further declarations. */
			source_id: number;
			/** The value specified here will be used to rename the document for the signature request. If not provided, the documents' actual names would be taken. The name of first source (provided by user or system picked) would be the name of envelope. */
			name?: string;
		}>;
		/** A collection of recipient objects to be used to create the envelope. Recipient emails on reserved test domains such as `example.com` are rejected with `422 signer_email_rejected_as_spam`, so use a real inbox you control when testing. */
		recipients: Array<{
			email: string;
			/** Characters `[^,|#@!$%]+` are not allowed. */
			first_name: string;
			/** Characters `[^,|#@!$%]+` are not allowed. */
			last_name?: string;
			/** An identifier used to add fields to the recipient in the fields payload. */
			recipient_id: number;
			/** Specify the value as `group` to create a recipient group. Recipient group has multiple members but act as a single recipient slot. Used for cases where the envelope needs to be signed by any one member who is a part of a group (department or team). When using with `embedded_signing` set as… */
			recipient_type?: string;
			/** Group recipients details. Requires `recipient_type` to be set to `group`. */
			group?: {
				/** Specify the name of the recipient group. This will be logged and captured in the audit trail. */
				name: string;
				/** Recipients in the group. */
				members: Array<{
					email: string;
					/** Characters `[^,|#@!$%]+` are not allowed. */
					first_name: string;
					/** Characters `[^,|#@!$%]+` are not allowed. */
					last_name?: string;
				}>;
				/** Currently supports `any`, where anyone from the members object can sign the document. */
				signing_rule: string;
			};
			/** Makes the recipient enter a one-time passcode, sent to their phone by SMS, before they can open the document. Available only on the **API Advanced Plan**. Fetch an envelope shows it as `2fa_enable` and `otp_type` on the recipient, with the phone number blanked out. */
			authentication?: {
				/** Always `phone`. */
				type: 'phone';
				/** Always `sms`. Any other value is accepted, but it turns the passcode off. */
				method: 'sms';
				/** The country calling code, with the plus sign. */
				country_code: string;
				/** The phone number, without the country code. Send digits only. */
				number: string;
			};
		}>;
		/** A collection of email objects to be copied (CC) about the signature request. */
		cc?: Array<{
			/** Email address of the recipient to who the signature request needs to be copied to (CC). */
			email: string;
		}>;
		/** A collection of objects with the template source, role, and the recipient email mapped. */
		recipient_role_mapping?: Array<{
			/** The source_id (only for templates) defined in `sources` to which the following field has to be assigned. */
			source_id: number;
			/** The role_id defined in above mentioned sources template. */
			role_id: number;
			/** The recipient_id mentioned in `recipients` to whom the following role has to be assigned. */
			recipient_id: number;
		}>;
		/** Programmatically place fields on the documents based on x-y coordinates or a reference text. */
		fields_payload?: Array<{
			/** The `recipient_id` defined in recipients to whom the field has to be assigned. */
			recipient_id: number;
			/** The `source_id` defined in sources in which the field has to be assigned. */
			source_id: number;
			/** The field type. `combobox` is a dropdown, and the signer picks one of the choices you list in `additional_info.options`. There's no `dropdown` type, and sending it returns 400. Only `text`, `checkbox`, and `combobox` fields can be pre-filled. */
			type:
				| 'signature'
				| 'initials'
				| 'stamp'
				| 'date'
				| 'name'
				| 'text'
				| 'email'
				| 'radio'
				| 'checkbox'
				| 'combobox';
			/** If set to `true`, the field will be mandatory. Set `false` to make it optional. */
			required: boolean;
			/** The page to place the field on. Send a page number, or a string to place the field on more than one page.<br />`1` or `"1"` places it on page 1. `"-1"` places it on the last page.<br />`"all"` places it on every page.<br />`"2:4"` places it on pages 2 to 4.<br />`"1,3"` places it on pages 1 and… */
			page_number: string | number;
			/** Extra settings for some field types. Use `format` for `date` fields and `options` for `combobox` fields. */
			additional_info?: {
				/** Date format, if the field is of type `date`. */
				format?: string;
				/** The choices for a `combobox` (dropdown) field, in the order the signer sees them. Required for a combobox, with at least one option. Numbers are shown as text. A pre-filled value must match one option exactly, including case and spaces. The field's `label` shows as the placeholder, and without… */
				options?: Array<string>;
			};
			/** Defines where to place the field. For `radio` type field you can ignore this property and use `radio_positions` instead. */
			position?: {
				/** The value can either be `fixed` or `referenceText`. If you specify the value as `fixed`, then **x** and **y** are mandatory. Else if the value is `referenceText`, **text** is mandatory. */
				mode: string;
				/** The x coordinate from the bottom left of the page. The **mode** must be `fixed` to use this. */
				x?: number;
				/** The y coordinate from the bottom left. The **mode** must be `fixed` to use this. */
				y?: number;
				/** The height of the field in pixels. */
				height: number;
				/** The width of the field in pixels. */
				width: number;
				/** The `string` you specify here will be used to parse the document to place the field. The **mode** must be set to `referenceText` to use this. */
				text?: string;
				/** The value by which original x coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				xOffset?: number;
				/** The value by which original y coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				yOffset?: number;
			};
			/** Defines where to place the `radio` field group. For other type of fields you can ignore this property and use `position` instead. */
			radio_positions?: Array<{
				/** The value can either be `fixed` or `referenceText`. If you specify the value as `fixed`, then **x** and **y** are mandatory. Else if the value is `referenceText`, **text** is mandatory. */
				mode: string;
				/** The x coordinate from the bottom left of the page. The **mode** must be `fixed` to use this. */
				x?: number;
				/** The y coordinate from the bottom left. The **mode** must be `fixed` to use this. */
				y?: number;
				/** The height of the field in pixels. */
				height: number;
				/** The width of the field in pixels. */
				width: number;
				/** The `string` you specify here will be used to parse the document to place the field. The **mode** must be set to `referenceText` to use this. */
				text?: string;
				/** The value by which original x coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				xOffset?: number;
				/** The value by which original y coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				yOffset?: number;
				/** You can either pass `true` or `1` to pre-select the default option. */
				selected?: boolean | 1;
			}>;
			/** Applies only for `date`, `name`, and `email` fields. For `radio` fields please use the the `selected` property inside the `radio_positions` object. */
			editable?: boolean;
			/** A name for the field. Error messages name the field by it. Example: **Business Legal Name**. */
			label?: string;
			/** Turns this field into a pre-fill field and sets who can fill it before the assigned recipient (`recipient_id`), the sender, earlier signers, or both. Works only on `text`, `checkbox`, and `combobox` fields. The assigned recipient sees every pre-filled value and can always change it. Pre-fill by… */
			fillable_by?: {
				/** Set to `true` for pre-fill by sender, with `prefill_value` or in the embedded sending view. */
				sender?: boolean;
				/** For pre-fill by earlier signers. The `recipient_id`s, as defined in `recipients`, of signers who can fill this field. They must sign before the assigned recipient, so set `is_ordered` to `true` and list them earlier in `recipients`. It can't include the field's own `recipient_id`, and a signer… */
				recipients?: Array<number>;
			};
			/** The value for pre-fill by sender. Needs `fillable_by.sender` set to `true`. Available only on the **API Advanced Plan**. For a checkbox, `Yes` ticks it (`true`, `1`, and `on` also work), and `""` or `false` leaves it unticked. For a combobox, the value must match one of `additional_info.options`… */
			prefill_value?: string;
		}>;
		/** Values for a template's merge fields. Each value fills the template field with the same `label`, and the signer can't change it. Available on the **API Intermediate Plan** and the **API Advanced Plan**, and in any sandbox app. */
		merge_fields?: Array<{
			/** The exact label that is specified in the template. */
			label: string;
			/** The data to be filled in for the specified label. */
			value: string;
			/** The source_id of the template defined in `sources` where the field has been created. */
			source_id: number;
			/** If provided, this value will change the font size of value. */
			font_size?: number;
		}>;
		/** Can be a combination of `"draw"`, `"upload"`, `"type"`. Based on what is specified, the signature panel will be displayed to the signers at the time of signing. In some countries eSignature laws only allow users to sign documents with a pen or stylus, and they don't accept other forms like typed… */
		signature_panel_types?: Array<string>;
		/** Can be a combination of `"draw"`, `"upload"`, `"type"`. Based on what is specified, the initial panel will be displayed to the signers at the time of signing. */
		initial_panel_types?: Array<string>;
		/** Define custom metadata specific to you, which will be returned as-is in the webhook payload. Add any key value pairs (max up to 50). */
		request_info?: {
			'Example Key'?: string;
			'...'?: string;
		};
		/** Actions to hide from the more actions menu (⋯) your signers see on the signing page. Accepts `download` and `reassign`. Send a list, even for one action. Values it doesn't know are ignored. */
		disabled_signer_actions?: Array<'download' | 'reassign'>;
		/** Request attachments from the signers. */
		attachments?: Array<{
			recipient_id: number;
			/** A message to the recipient describing the attachment(s) being requested. */
			message?: string;
			/** The list of files being requested from the recipient. */
			files: Array<{
				/** The name of the file being requested. */
				label: string;
				/** Whether this file is required to be uploaded by the recipient. */
				required: boolean;
			}>;
		}>;
		/** The date the envelope expires, in `YYYY-MM-DD`. Its `expiry_time` is set to 23:59:59 UTC on that day, so the earliest date you can send is tomorrow in UTC. The envelope can stay open for up to 11 hours after its `expiry_time`. Leave it out and the envelope expires 365 days after you create it. */
		expires_at?: string;
	};
	'envelopes.downloadMerged': {
		pending_file_id: number;
	};
	'envelopes.downloadSplit': {
		pending_file_id: number;
	};
	'envelopes.get': {
		/** The id returned back from the API request when an envelope is sent out for signature. */
		pending_file_id: number;
	};
	'envelopes.getFields': {
		/** The envelope's `id`, as returned when you created it. */
		pending_file_id: number;
		/** Return only this recipient's fields. Use a `recipient_id` from `recipients`. For a recipient group, use a member's `recipient_id`, since a group's ID returns 400. Send one ID. If you repeat the parameter, only the first one is used. */
		recipient_id?: number;
		/** Return only these field types, as a comma-separated list such as `text,checkbox,combobox`. Use lowercase type names: `signature`, `initials`, `stamp`, `date`, `name`, `email`, `title`, `text`, `checkbox`, `combobox`, and `radio`. Any other value returns 400. */
		types?: string;
	};
	'envelopes.list': {
		/** Set to `true` to add expired envelopes to the list. */
		include_expired?: boolean;
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'envelopes.reactivate': {
		pending_file_id: number;
		/** The new expiry date, in `YYYY-MM-DD`. The envelope's `expiry_time` becomes 23:59:59 UTC on that day. It has to be after today in UTC. */
		expires_at: string;
	};
	'envelopes.remind': {
		pending_file_id: number;
	};
	'envelopes.updateSigners': {
		pending_file_id: number;
		signers: Array<{
			/** The signer's current email. */
			old_email: string;
			/** The email to change it to. Send the same address to change only the name. Use an address that isn't already on the envelope. */
			new_email: string;
			/** The signer's current full name. */
			old_name: string;
			/** The full name to change it to. Send the same name to change only the email. The part before the first space becomes the first name. */
			new_name: string;
		}>;
	};
	'originals.delete': {
		original_file_id: number;
	};
	'originals.download': {
		original_file_id: number;
	};
	'originals.get': {
		original_file_id: number;
	};
	'originals.list': Record<string, never>;
	'originals.upload': {
		/** The file object of the source document. The maximum file size per document is 25 MB. Please use multipart form upload. Base64 upload is not supported. */
		file: FileInput;
		/** The name with the **correct extension** of the source document. As a security measure the `/, :, *, \, <, >, |` characters are not allowed in the `name` property in the API request. */
		name: string;
		/** If this is set to `true` and a request is made, if a document with the same name exists already, the current file in the request will be renamed. */
		rename_if_exists: boolean;
	};
	'selfSignedDocuments.delete': {
		signed_file_id: number;
	};
	'selfSignedDocuments.download': {
		signed_file_id: number;
	};
	'selfSignedDocuments.downloadCertificate': {
		signed_file_id: number;
	};
	'selfSignedDocuments.get': {
		signed_file_id: number;
	};
	'selfSignedDocuments.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'signatureRequests.cancel': {
		pending_file_id: number;
		/** A cancellation message. The message will be associated with the cancelled envelope. */
		message?: string;
	};
	'signatureRequests.create': {
		original_file_id: number;
		/** A collection of recipient objects. Recipient emails on reserved test domains such as `example.com` are rejected with `422 signer_email_rejected_as_spam`, so use a real inbox you control when testing. */
		recipients: Array<{
			/** Email of the user */
			email: string;
			first_name: string;
			last_name: string;
		}>;
		cc?: Array<{
			/** Email address of the recipient to who the signature request needs to be copied to (CC). */
			email: string;
		}>;
		message?: string;
		name: string;
		embedded_signing: boolean;
		is_ordered: boolean;
		/** The date the envelope expires, in `YYYY-MM-DD`. Its `expiry_time` is set to 23:59:59 UTC on that day, so the earliest date you can send is tomorrow in UTC. The envelope can stay open for up to 11 hours after its `expiry_time`. Leave it out and the envelope expires 365 days after you create it. */
		expires_at?: string;
	};
	'signatureRequests.download': {
		pending_file_id: number;
	};
	'signatureRequests.get': {
		pending_file_id: number;
	};
	'signatureRequests.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'signatureRequests.remind': {
		pending_file_id: number;
	};
	'signedDocuments.delete': {
		signed_file_id: number;
	};
	'signedDocuments.download': {
		signed_file_id: number;
	};
	'signedDocuments.downloadBundle': {
		/** The ID of the completed envelope. It's `signed_file_id` in the `rs.completed` webhook payload. */
		signed_file_id: number;
		/** `merged` returns one PDF with the documents (and the audit trail when `include_certificate` is true). `split` returns a ZIP with separate files. */
		type: 'merged' | 'split';
		/** Set `true` to include the audit trail certificate. */
		include_certificate: boolean;
		/** If the envelope has an attachment requested from the recipients, include `true` or `false` to download it. */
		include_attachments?: boolean;
	};
	'signedDocuments.downloadCertificate': {
		signed_file_id: number;
	};
	'signedDocuments.get': {
		signed_file_id: number;
	};
	'signedDocuments.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'signedEmbeddedRequests.delete': {
		signed_file_id: number;
	};
	'signedEmbeddedRequests.download': {
		signed_file_id: number;
	};
	'signedEmbeddedRequests.downloadCertificate': {
		signed_file_id: number;
	};
	'signedEmbeddedRequests.get': {
		signed_file_id: number;
	};
	'signedEmbeddedRequests.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'signedEnvelopes.delete': {
		signed_file_id: number;
	};
	'signedEnvelopes.downloadCertificate': {
		signed_file_id: number;
	};
	'signedEnvelopes.downloadRecipientAttachments': {
		signed_file_id: string;
		recipient_id: string;
	};
	'signedEnvelopes.downloadSource': {
		/** The ID of the completed envelope. Usually this is returned in the webhook as the `id` for the `rs.completed` callback event. */
		signed_file_id: number;
		/** The ID of the document you want, as `id` in the envelope's `sources` list from [Fetch a signed envelope](/reference/list-envelope-signed-documents-1). It's the original or template ID. The `source_id` you set when creating the envelope won't work here. */
		source_file_id: number;
	};
	'signedEnvelopes.get': {
		signed_file_id: number;
	};
	'signedEnvelopes.getByPendingId': {
		/** Please note, the pending file ID is provided as a response to a successful creation of an envelope. */
		pending_file_id: number;
	};
	'signedEnvelopes.getFields': {
		/** The signed envelope's `signed_file_id`. The envelope's `pending_file_id` works too. */
		signed_file_id: number;
		/** Return only this recipient's fields. Use a `recipient_id` from `recipients`. For a recipient group, use a member's `recipient_id`, since a group's ID returns 400. Send one ID. If you repeat the parameter, only the first one is used. */
		recipient_id?: number;
		/** Return only these field types, as a comma-separated list such as `text,checkbox,combobox`. Use lowercase type names: `signature`, `initials`, `stamp`, `date`, `name`, `email`, `title`, `text`, `checkbox`, `combobox`, and `radio`. Any other value returns 400. */
		types?: string;
	};
	'signedEnvelopes.list': {
		/** How many results to skip. Add the `count` of the page you just got to fetch the next one. */
		offset?: number;
		/** How many results to return, up to 100. Anything above 100 is treated as 100. */
		size?: number;
		/** `desc` for newest first or `asc` for oldest first. */
		order?: 'desc' | 'asc';
	};
	'signedTemplateRequests.delete': {
		signed_file_id: number;
	};
	'signedTemplateRequests.download': {
		signed_file_id: number;
	};
	'signedTemplateRequests.downloadCertificate': {
		signed_file_id: number;
	};
	'signedTemplateRequests.get': {
		signed_file_id: number;
	};
	'templates.delete': {
		template_id: number;
	};
	'templates.get': {
		template_id: number;
	};
	'templates.list': Record<string, never>;
	'templates.update': {
		template_id: number;
		/** The name of the source document. As a security measure the /, :, *, \, <, >, | characters are not allowed in the name property in the API request. */
		name?: string;
		/** When set to `true` the recipients will sign the documents in the specified order. Must be `true` when a field's `fillable_by.roles` lets an earlier role pre-fill it. */
		is_ordered: boolean;
		/** A collection of role objects to specify the role related metadata for the signer(s). */
		roles: Array<{
			/** A unique identifier for the role. You can use this to refer to this role in further declarations. */
			role_id?: number;
			/** A helpful name or title or designation of the signer's role. */
			name?: string;
		}>;
		/** Programmatically place fields on the documents based on x-y coordinates or a reference text. */
		fields_payload?: Array<{
			/** The role identifier defined in the `roles` object to whom this field should be assigned to. */
			role_id: number;
			/** The type can be one of `signature`, `initials`, `stamp`, `date`, `name`, `text`, `email`, `checkbox`, or `combobox` (dropdown). Only `text`, `checkbox`, and `combobox` fields can be pre-filled. */
			type: string;
			/** The page number to place the field on, as an integer. Example: **4**. */
			page_number: number;
			/** Defines where to place the field based on a fixed co-ordinates or a reference text mode. */
			position?: {
				/** The value can either be `fixed` or `referenceText`. If you specify the value as `fixed`, then **x** and **y** are mandatory. Else if the value is `referenceText`, **text** is mandatory. */
				mode: string;
				/** The x coordinate from the bottom left of the page. The **mode** must be `fixed` to use this. */
				x?: number;
				/** The y coordinate from the bottom left. The **mode** must be `fixed` to use this. */
				y?: number;
				/** The height of the field in pixels. */
				height: number;
				/** The width of the field in pixels. */
				width: number;
				/** The `string` you specify here will be used to parse the document to place the field. The **mode** must be set to `referenceText` to use this. */
				text?: string;
				/** The value by which original x coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				xOffset?: number;
				/** The value by which original y coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				yOffset?: number;
			};
			/** If set to `true`, the field will be mandatory. Set `false` to make it optional. */
			required: boolean;
			/** Extra settings for some field types. Use `format` for `date` fields and `options` for `combobox` fields. */
			additional_info?: {
				/** Date format, if the field is of type `date`. */
				format: string;
				/** The choices for a `combobox` (dropdown) field. Required for a combobox, with at least one option. Example: **["Sole Proprietorship", "LLC", "Corporation"]**. */
				options?: Array<string>;
			};
			/** The field's pre-fill key. Required for any field with `fillable_by`. When you send from the template, `merge_fields` matches the field by this label, and error messages name the field by it. Example: **Business Legal Name**. */
			label?: string;
			/** Turns this field into a pre-fill field and sets who can fill it before the role it's assigned to (`role_id`), the sender, earlier roles, or both. Works only on `text`, `checkbox`, and `combobox` fields, and the field needs a `label`. The recipient in the owner role sees every pre-filled value… */
			fillable_by?: {
				/** Set to `true` for pre-fill by sender. When you send from the template, pass the value in `merge_fields` using the field's `label`, or fill it in the embedded sending view. */
				sender?: boolean;
				/** For pre-fill by earlier signers. The `role_id`s, as defined in `roles`, of roles that can fill this field. They must sign before the field's owner role, so set `is_ordered` to `true` and list them earlier in `roles`. Don't include the field's own `role_id`. Available only on the **API Advanced… */
				roles?: Array<number>;
			};
		}>;
		/** Merge fields for templates. Place `text` fields that only the sender fills when sending from the template. They don't belong to any role. Available on the **API Intermediate Plan** and the **API Advanced Plan**, and in any sandbox app. For a field that a role owns and can still edit, use… */
		merge_fields?: Array<{
			/** The page number to place the merge field on, as an integer. Example: **4**. */
			page_number: number;
			/** Defines where to place the field based on a fixed co-ordinates or a reference text mode. */
			position?: {
				/** The value can either be `fixed` or `referenceText`. If you specify the value as `fixed`, then **x** and **y** are mandatory. Else if the value is `referenceText`, **text** is mandatory. */
				mode: string;
				/** The x coordinate from the bottom left of the page. The **mode** must be `fixed` to use this. */
				x?: number;
				/** The y coordinate from the bottom left. The **mode** must be `fixed` to use this. */
				y?: number;
				/** The height of the field in pixels. */
				height: number;
				/** The width of the field in pixels. */
				width: number;
				/** The `string` you specify here will be used to parse the document to place the field. The **mode** must be set to `referenceText` to use this. */
				text?: string;
				/** The value by which original x coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				xOffset?: number;
				/** The value by which original y coordinates have to be shifted. Only available when **mode** is set to `referenceText`. */
				yOffset?: number;
			};
			/** A label for the merge field. Use this label to assign value to this merge field when pre-filling the document before sending a signature request. */
			label: string;
			/** If set to `true`, the field will be mandatory. Set `false` to make it optional. */
			required: boolean;
		}>;
		/** The message you provide here will be displayed in the signing interface to the signers along with the document. */
		message?: string;
	};
	'templates.upload': {
		/** The file object of the source document. The maximum file size per document is 25 MB. For larger documents, the file can be gzip compressed to make the upload faster. In such cases `Content-Encoding` header value must be `gzip` for the server to recognise the compression. Any request without the… */
		file: FileInput;
		/** The name with the **correct extension** of the source document. As a security measure the `/, :, *, \, <, >, |` characters are not allowed in the `name` property in the API request. */
		name: string;
		/** If this is set to `true` and a request is made, if a document with the same name exists already, the current file in the request will be renamed. */
		rename_if_exists: boolean;
	};
	'users.me': Record<string, never>;
};

type SigneasyDocumentedOutputs = {
	'embeddedRequests.cancel': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'embeddedRequests.download': FileOutput;
	'embeddedRequests.get': {
		aadhaar_enabled?: number | null;
		created_time?: number | null;
		envelope_size?: number | null;
		has_markers?: number | null;
		id?: number | null;
		is_envelope?: number | null;
		is_in_person?: number | null;
		is_ordered?: number | null;
		last_modified_time?: number | null;
		logo?: SigneasyJsonValue | null;
		message?: string | null;
		name?: string | null;
		next?: SigneasyJsonValue | null;
		owner_company?: string | null;
		owner_email?: string | null;
		owner_first_name?: string | null;
		owner_last_name?: string | null;
		owner_user_id?: number | null;
		recipients?: Array<{
			created_time?: number | null;
			email?: string | null;
			first_name?: string | null;
			last_modified_time?: number | null;
			last_name?: string | null;
			order_id?: number | null;
			recipient_id?: number | null;
			recipient_user_id?: number | null;
			status?: string | null;
		}> | null;
		status?: string | null;
	};
	'embeddedRequests.list': SigneasyJsonValue;
	'embeddedRequests.remind': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.cancel': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.create': {
		id?: number | null;
		recipients?: Array<{
			recipient_id?: string | number | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
		}> | null;
	};
	'envelopes.downloadMerged': FileOutput;
	'envelopes.downloadSplit': FileOutput;
	'envelopes.get': {
		id?: number | null;
		owner_user_id?: number | null;
		/** The envelope's status, such as `incomplete` while signers are pending or `expired` once it has expired. */
		status?: string | null;
		created_time?: number | null;
		last_modified_time?: number | null;
		owner_email?: string | null;
		owner_first_name?: string | null;
		owner_last_name?: string | null;
		owner_company?: SigneasyJsonValue | null;
		next?: number | null;
		is_ordered?: number | null;
		is_envelope?: number | null;
		has_markers?: number | null;
		aadhaar_enabled?: number | null;
		/** When the envelope expires, as a Unix timestamp. That's 365 days after it was created unless you set `expires_at`. For up to 11 hours after this time, the envelope can still show as `incomplete` and still be signed. Once it expires, `status` is `expired`, the envelope drops out of Fetch all… */
		expiry_time?: number | null;
		signer_verification?: SigneasyJsonValue | null;
		recipients?: Array<{
			recipient_id?: number | null;
			recipient_user_id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			email?: string | null;
			status?: string | null;
			order_id?: number | null;
			last_modified_time?: number | null;
			phone_number?: string | null;
			country_code?: string | null;
			'2fa_enable'?: boolean | null;
			otp_type?: SigneasyJsonValue | null;
			verification_time?: SigneasyJsonValue | null;
			verification_status?: number | null;
			created_time?: number | null;
			/** The reason provided by the recipient if they declined to sign. */
			decline_message?: string | null;
			/** The ID of the recipient group this recipient belongs to, if group-based signing is used. */
			group_id?: number | null;
		}> | null;
		message?: string | null;
		subject?: string | null;
		is_readonly?: number | null;
		is_in_person?: number | null;
		public_link?: string | null;
		is_embedded_signing?: number | null;
		envelope_size?: number | null;
		has_radio_buttons?: number | null;
		cc?: Array<{
			/** Email address of the CC recipient. */
			email?: string | null;
		}> | null;
		is_need_your_action?: number | null;
		is_waiting_for_others?: number | null;
		sources?: Array<{
			id?: number | null;
			name?: string | null;
			type?: string | null;
		}> | null;
		/** Custom metadata specific to you, returned as-is from the request. */
		request_info?: Record<string, SigneasyJsonValue> | null;
		/** Indicates whether the envelope has requested attachments from recipients. */
		has_attachments?: boolean | null;
		/** The list of file attachments requested from recipients. */
		attachments?: Array<{
			/** The ID of the recipient this attachment request is associated with. */
			recipient_id?: number | null;
			/** The message shown to the recipient describing the attachment(s) being requested. */
			message?: string | null;
			/** The list of individual files requested as part of this attachment. */
			files?: Array<{
				/** The unique ID of the file request. */
				request_id?: number | null;
				/** The name of the requested file. */
				label?: string | null;
				/** Whether this file is required to be uploaded by the recipient, returned as the string "true" or "false". */
				required?: string | null;
				/** The name of the uploaded file, or null if no file has been uploaded yet. */
				filename?: string | null;
				/** The unique ID of this file. */
				id?: number | null;
				/** The upload status of this file, e.g. "not_uploaded" or "uploaded". */
				status?: string | null;
				/** The size of the uploaded file, in bytes. */
				size_in_bytes?: number | null;
			}> | null;
		}> | null;
		/** The list of recipient groups used for group-based signing. */
		recipient_groups?: Array<{
			/** The display name of the recipient group. */
			name?: string | null;
			/** The unique ID of the recipient group. */
			group_id?: number | null;
			/** The current signing state of the recipient group, e.g. "pending". */
			state?: string | null;
		}> | null;
	};
	'envelopes.getFields': SigneasyEnvelopeFields;
	'envelopes.list': {
		/** The number of results on this page, not the total. */
		count?: number | null;
		files?: Array<{
			aadhaar_enabled?: number | null;
			created_time?: number | null;
			envelope_size?: number | null;
			has_markers?: number | null;
			id?: number | null;
			is_envelope?: number | null;
			is_in_person?: number | null;
			is_ordered?: number | null;
			last_modified_time?: number | null;
			logo?: SigneasyJsonValue | null;
			name?: string | null;
			next?: number | null;
			owner_company?: string | null;
			owner_email?: string | null;
			owner_first_name?: string | null;
			owner_last_name?: string | null;
			owner_user_id?: number | null;
			recipients?: Array<{
				created_time?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_modified_time?: number | null;
				last_name?: string | null;
				order_id?: number | null;
				recipient_id?: number | null;
				recipient_user_id?: number | null;
				status?: string | null;
			}> | null;
			status?: string | null;
		}> | null;
		/** Whether another page is available. */
		has_more?: boolean | null;
	};
	'envelopes.reactivate': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.remind': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'envelopes.updateSigners': SigneasyJsonValue;
	'originals.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'originals.download': FileOutput;
	'originals.get': {
		created_time?: number | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
	};
	'originals.list': {
		count?: number | null;
		files?: Array<{
			created_time?: number | null;
			id?: number | null;
			last_modified_time?: number | null;
			name?: string | null;
		}> | null;
	};
	'originals.upload': {
		created_time?: number | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
	};
	'selfSignedDocuments.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'selfSignedDocuments.download': FileOutput;
	'selfSignedDocuments.downloadCertificate': FileOutput;
	'selfSignedDocuments.get': {
		aadhaar_enabled?: SigneasyJsonValue | null;
		checksum?: string | null;
		created_time?: number | null;
		fa_aadhaar_enabled?: SigneasyJsonValue | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
		pending_file?: SigneasyJsonValue | null;
		public_identifier?: string | null;
	};
	'selfSignedDocuments.list': SigneasyJsonValue;
	'signatureRequests.cancel': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'signatureRequests.create': {
		pending_file_id?: number | null;
	};
	'signatureRequests.download': FileOutput;
	'signatureRequests.get': {
		aadhaar_enabled?: SigneasyJsonValue | null;
		created_time?: number | null;
		has_markers?: number | null;
		id?: number | null;
		is_in_person?: number | null;
		is_ordered?: number | null;
		last_modified_time?: number | null;
		logo?: SigneasyJsonValue | null;
		name?: string | null;
		next?: number | null;
		owner_company?: string | null;
		owner_email?: string | null;
		owner_first_name?: string | null;
		owner_last_name?: string | null;
		owner_user_id?: number | null;
		recipients?: Array<{
			created_time?: number | null;
			email?: string | null;
			first_name?: string | null;
			last_modified_time?: number | null;
			last_name?: string | null;
			order_id?: number | null;
			recipient_id?: number | null;
			recipient_user_id?: number | null;
			status?: string | null;
		}> | null;
		status?: string | null;
	};
	'signatureRequests.list': SigneasyJsonValue;
	'signatureRequests.remind': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'signedDocuments.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'signedDocuments.download': FileOutput;
	'signedDocuments.downloadBundle': FileOutput;
	'signedDocuments.downloadCertificate': FileOutput;
	'signedDocuments.get': {
		aadhaar_enabled?: SigneasyJsonValue | null;
		checksum?: string | null;
		created_time?: number | null;
		fa_aadhaar_enabled?: SigneasyJsonValue | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
		pending_file?: {
			created_time?: number | null;
			has_markers?: number | null;
			id?: number | null;
			is_in_person?: number | null;
			is_ordered?: number | null;
			last_modified_time?: number | null;
			name?: string | null;
			next?: number | null;
			owner_company?: SigneasyJsonValue | null;
			owner_email?: string | null;
			owner_first_name?: string | null;
			owner_last_name?: string | null;
			recipients?: Array<{
				created_time?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_modified_time?: number | null;
				last_name?: string | null;
				order_id?: number | null;
				recipient_id?: number | null;
				recipient_user_id?: number | null;
				status?: string | null;
			}> | null;
			status?: string | null;
		} | null;
		public_identifier?: string | null;
	};
	'signedDocuments.list': SigneasyJsonValue;
	'signedEmbeddedRequests.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'signedEmbeddedRequests.download': FileOutput;
	'signedEmbeddedRequests.downloadCertificate': FileOutput;
	'signedEmbeddedRequests.get': {
		aadhaar_enabled?: SigneasyJsonValue | null;
		checksum?: string | null;
		created_time?: number | null;
		fa_aadhaar_enabled?: SigneasyJsonValue | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
		pending_file?: {
			created_time?: number | null;
			has_markers?: number | null;
			id?: number | null;
			is_in_person?: number | null;
			is_ordered?: number | null;
			last_modified_time?: number | null;
			name?: string | null;
			next?: number | null;
			owner_company?: SigneasyJsonValue | null;
			owner_email?: string | null;
			owner_first_name?: string | null;
			owner_last_name?: string | null;
			recipients?: Array<{
				created_time?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_modified_time?: number | null;
				last_name?: string | null;
				order_id?: number | null;
				recipient_id?: number | null;
				recipient_user_id?: number | null;
				status?: string | null;
			}> | null;
			status?: string | null;
		} | null;
		public_identifier?: string | null;
	};
	'signedEmbeddedRequests.list': SigneasyJsonValue;
	'signedEnvelopes.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'signedEnvelopes.downloadCertificate': FileOutput;
	'signedEnvelopes.downloadRecipientAttachments': FileOutput;
	'signedEnvelopes.downloadSource': FileOutput;
	'signedEnvelopes.get': {
		aadhaar_enabled?: number | null;
		checksum?: string | null;
		created_time?: number | null;
		fa_aadhaar_enabled?: SigneasyJsonValue | null;
		id?: number | null;
		last_modified_time?: number | null;
		name?: string | null;
		pending_file?: {
			created_time?: number | null;
			envelope_size?: number | null;
			has_markers?: number | null;
			id?: number | null;
			is_envelope?: number | null;
			is_in_person?: number | null;
			is_ordered?: number | null;
			last_modified_time?: number | null;
			name?: string | null;
			next?: number | null;
			owner_company?: string | null;
			owner_email?: string | null;
			owner_first_name?: string | null;
			owner_last_name?: string | null;
			recipients?: Array<{
				created_time?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_modified_time?: number | null;
				last_name?: string | null;
				order_id?: number | null;
				recipient_id?: number | null;
				recipient_user_id?: number | null;
				status?: string | null;
			}> | null;
			sources?: Array<{
				id?: number | null;
				name?: string | null;
				type?: string | null;
			}> | null;
			status?: string | null;
		} | null;
		public_identifier?: string | null;
	};
	'signedEnvelopes.getByPendingId': {
		pending_file?: {
			cc?: Array<{
				/** Email address of the CC recipient. */
				email?: string | null;
			}> | null;
			owner_email?: string | null;
			created_time?: number | null;
			envelope_info?: Array<{
				count?: number | null;
				page_no_end?: number | null;
				document_reference_id?: string | null;
				name?: string | null;
				file_type?: string | null;
				order?: number | null;
				pageNos?: Array<number> | null;
				original_id?: number | null;
				page_no_start?: number | null;
			}> | null;
			last_modified_time?: number | null;
			message?: string | null;
			public_link?: string | null;
			subject?: string | null;
			owner_first_name?: string | null;
			is_embedded_signing?: number | null;
			id?: number | null;
			is_envelope?: number | null;
			owner_last_name?: string | null;
			next?: number | null;
			envelope_size?: number | null;
			is_in_person?: number | null;
			aadhaar_enabled?: number | null;
			status?: string | null;
			recipients?: Array<{
				status?: string | null;
				phone_number?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				verification_status?: number | null;
				order_id?: number | null;
				verification_time?: SigneasyJsonValue | null;
				created_time?: number | null;
				recipient_user_id?: number | null;
				recipient_id?: number | null;
				country_code?: string | null;
				last_modified_time?: number | null;
				'2fa_enable'?: boolean | null;
				email?: string | null;
			}> | null;
			is_ordered?: number | null;
			has_markers?: number | null;
			owner_user_id?: number | null;
			name?: string | null;
			is_readonly?: number | null;
			has_radio_buttons?: number | null;
			owner_company?: string | null;
		} | null;
		name?: string | null;
		fa_aadhaar_enabled?: SigneasyJsonValue | null;
		checksum?: string | null;
		last_modified_time?: number | null;
		public_identifier?: string | null;
		created_time?: number | null;
		id?: number | null;
		cc?: Array<{
			/** Email address of the CC recipient. */
			email?: string | null;
		}> | null;
	};
	'signedEnvelopes.getFields': SigneasyEnvelopeFields;
	'signedEnvelopes.list': {
		/** The number of results on this page, not the total. */
		count?: number | null;
		files?: Array<{
			aadhaar_enabled?: number | null;
			checksum?: string | null;
			created_time?: number | null;
			fa_aadhaar_enabled?: SigneasyJsonValue | null;
			id?: number | null;
			last_modified_time?: number | null;
			name?: string | null;
			pending_file?: {
				created_time?: number | null;
				envelope_size?: number | null;
				has_markers?: number | null;
				id?: number | null;
				is_envelope?: number | null;
				is_in_person?: number | null;
				is_ordered?: number | null;
				last_modified_time?: number | null;
				name?: string | null;
				next?: number | null;
				owner_company?: string | null;
				owner_email?: string | null;
				owner_first_name?: string | null;
				owner_last_name?: string | null;
				recipients?: Array<{
					created_time?: number | null;
					email?: string | null;
					first_name?: string | null;
					last_modified_time?: number | null;
					last_name?: string | null;
					order_id?: number | null;
					recipient_id?: number | null;
					recipient_user_id?: number | null;
					status?: string | null;
				}> | null;
				status?: string | null;
			} | null;
			public_identifier?: string | null;
		}> | null;
		/** Whether another page is available. */
		has_more?: boolean | null;
	};
	'signedTemplateRequests.delete': SigneasyJsonValue;
	'signedTemplateRequests.download': FileOutput;
	'signedTemplateRequests.downloadCertificate': FileOutput;
	'signedTemplateRequests.get': SigneasyJsonValue;
	'templates.delete': {
		/** Signeasy accepted the call; it answered with no body. */
		success: true;
	};
	'templates.get': {
		created_time?: number | null;
		dirty?: boolean | null;
		hash?: SigneasyJsonValue | null;
		id?: number | null;
		is_ordered?: boolean | null;
		is_owned?: boolean | null;
		is_public?: boolean | null;
		is_shared?: boolean | null;
		link?: string | null;
		message?: string | null;
		metadata?: {
			fields?: Array<{
				additional_info?: string | null;
				id?: number | null;
				required?: boolean | null;
				role_id?: number | null;
				sub_type?: string | null;
				type?: string | null;
			}> | null;
			roles?: Array<{
				color?: string | null;
				fields?: Array<number> | null;
				id?: number | null;
				name?: string | null;
			}> | null;
		} | null;
		modified_time?: number | null;
		name?: string | null;
	};
	'templates.list': Array<{
		created_time?: number | null;
		dirty?: boolean | null;
		hash?: SigneasyJsonValue | null;
		id?: number | null;
		is_ordered?: boolean | null;
		is_owned?: boolean | null;
		is_public?: boolean | null;
		is_shared?: boolean | null;
		link?: string | null;
		message?: string | null;
		metadata?: {
			fields?: Array<{
				additional_info?: string | null;
				id?: number | null;
				required?: boolean | null;
				role_id?: number | null;
				sub_type?: string | null;
				type?: string | null;
			}> | null;
			roles?: Array<{
				color?: string | null;
				fields?: Array<number> | null;
				id?: number | null;
				name?: string | null;
			}> | null;
		} | null;
		modified_time?: number | null;
		name?: string | null;
	}>;
	'templates.update': {
		group_info?: SigneasyJsonValue | null;
		id?: number | null;
		owner_user_id?: number | null;
		name?: string | null;
		metadata?: {
			roles?: Array<{
				id?: number | null;
				name?: string | null;
				color?: string | null;
			}> | null;
			fields?: Array<{
				id?: number | null;
				type?: string | null;
				sub_type?: SigneasyJsonValue | null;
				additional_info?: SigneasyJsonValue | null;
				required?: boolean | null;
				editable?: SigneasyJsonValue | null;
				role_id?: number | null;
				group_id?: SigneasyJsonValue | null;
				page_number?: number | null;
				position?: {
					x?: number | null;
					y?: number | null;
					width?: number | null;
					height?: number | null;
					mode?: SigneasyJsonValue | null;
				} | null;
			}> | null;
			merge_fields?: Array<{
				id?: number | null;
				type?: string | null;
				sub_type?: SigneasyJsonValue | null;
				additional_info?: {
					label?: string | null;
					merge_field?: boolean | null;
				} | null;
				required?: boolean | null;
				editable?: SigneasyJsonValue | null;
				group_id?: SigneasyJsonValue | null;
				page_number?: number | null;
				position?: {
					x?: number | null;
					y?: number | null;
					width?: number | null;
					height?: number | null;
					mode?: string | null;
				} | null;
			}> | null;
		} | null;
		message?: string | null;
		is_ordered?: boolean | null;
		created_time?: number | null;
		modified_time?: number | null;
		is_shared?: boolean | null;
		is_owned?: boolean | null;
		attributes?: SigneasyJsonValue | null;
		file_status?: string | null;
		is_shared_with_everyone?: boolean | null;
		file_content_type?: string | null;
	};
	'templates.upload': {
		group_info?: SigneasyJsonValue | null;
		id?: number | null;
		owner_user_id?: number | null;
		name?: string | null;
		metadata?: SigneasyJsonValue | null;
		message?: SigneasyJsonValue | null;
		is_ordered?: boolean | null;
		created_time?: number | null;
		modified_time?: number | null;
		is_shared?: boolean | null;
		is_owned?: boolean | null;
		attributes?: SigneasyJsonValue | null;
		file_status?: string | null;
		is_shared_with_everyone?: boolean | null;
		file_content_type?: string | null;
	};
	'users.me': {
		id?: number | null;
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		company?: SigneasyJsonValue | null;
		is_paid?: number | null;
		email_verified?: number | null;
		is_social?: number | null;
		account_type?: string | null;
		subscription_status?: string | null;
		billing_cycle?: string | null;
		document_credits?: number | null;
		envelope_credits_available?: number | null;
		envelope_credits_consumed?: number | null;
		grace_envelope_credits_available?: number | null;
		grace_envelope_credits_consumed?: number | null;
		imported_file_count?: number | null;
		signed_file_count?: number | null;
		rs_allowed?: boolean | null;
		remaining_rs_count?: SigneasyJsonValue | null;
		activation_time?: number | null;
		subscription_expiry_time?: number | null;
		last_modified_time?: number | null;
		created_time?: number | null;
		billing_subscription_id?: SigneasyJsonValue | null;
	};
};

export type SigneasyMutationAcknowledgment = {
	success: true;
	status: number;
	body?: unknown;
};
type SigneasyJsonMutation =
	| 'envelopes.create'
	| 'envelopes.updateSigners'
	| 'originals.upload'
	| 'signatureRequests.create'
	| 'signedTemplateRequests.delete'
	| 'templates.update'
	| 'templates.upload';
type SigneasyEmptyOperation =
	| 'embeddedRequests.cancel'
	| 'embeddedRequests.remind'
	| 'envelopes.cancel'
	| 'envelopes.reactivate'
	| 'envelopes.remind'
	| 'originals.delete'
	| 'selfSignedDocuments.delete'
	| 'signatureRequests.cancel'
	| 'signatureRequests.remind'
	| 'signedDocuments.delete'
	| 'signedEmbeddedRequests.delete'
	| 'signedEnvelopes.delete'
	| 'templates.delete';
export type SigneasyOperationOutputs = {
	[Id in keyof SigneasyDocumentedOutputs]: Id extends SigneasyEmptyOperation
		? SigneasyMutationAcknowledgment
		: Id extends SigneasyJsonMutation
			? SigneasyDocumentedOutputs[Id] | SigneasyMutationAcknowledgment
			: SigneasyDocumentedOutputs[Id];
};
