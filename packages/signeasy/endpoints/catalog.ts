// Generated with endpoints/operation-types.ts from Signeasy's OpenAPI spec:
// one entry per operation in signeasy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { signeasySchemaEntry } from './openapi-schema';
import { createSigneasyOperation as op } from './operations';

export const signeasyEndpointsNested = {
	embeddedRequests: {
		cancel: op('embeddedRequests.cancel'),
		download: op('embeddedRequests.download'),
		get: op('embeddedRequests.get'),
		list: op('embeddedRequests.list'),
		remind: op('embeddedRequests.remind'),
	},
	envelopes: {
		cancel: op('envelopes.cancel'),
		create: op('envelopes.create'),
		downloadMerged: op('envelopes.downloadMerged'),
		downloadSplit: op('envelopes.downloadSplit'),
		get: op('envelopes.get'),
		getFields: op('envelopes.getFields'),
		list: op('envelopes.list'),
		reactivate: op('envelopes.reactivate'),
		remind: op('envelopes.remind'),
		updateSigners: op('envelopes.updateSigners'),
	},
	originals: {
		delete: op('originals.delete'),
		download: op('originals.download'),
		get: op('originals.get'),
		list: op('originals.list'),
		upload: op('originals.upload'),
	},
	selfSignedDocuments: {
		delete: op('selfSignedDocuments.delete'),
		download: op('selfSignedDocuments.download'),
		downloadCertificate: op('selfSignedDocuments.downloadCertificate'),
		get: op('selfSignedDocuments.get'),
		list: op('selfSignedDocuments.list'),
	},
	signatureRequests: {
		cancel: op('signatureRequests.cancel'),
		create: op('signatureRequests.create'),
		download: op('signatureRequests.download'),
		get: op('signatureRequests.get'),
		list: op('signatureRequests.list'),
		remind: op('signatureRequests.remind'),
	},
	signedDocuments: {
		delete: op('signedDocuments.delete'),
		download: op('signedDocuments.download'),
		downloadBundle: op('signedDocuments.downloadBundle'),
		downloadCertificate: op('signedDocuments.downloadCertificate'),
		get: op('signedDocuments.get'),
		list: op('signedDocuments.list'),
	},
	signedEmbeddedRequests: {
		delete: op('signedEmbeddedRequests.delete'),
		download: op('signedEmbeddedRequests.download'),
		downloadCertificate: op('signedEmbeddedRequests.downloadCertificate'),
		get: op('signedEmbeddedRequests.get'),
		list: op('signedEmbeddedRequests.list'),
	},
	signedEnvelopes: {
		delete: op('signedEnvelopes.delete'),
		downloadCertificate: op('signedEnvelopes.downloadCertificate'),
		downloadRecipientAttachments: op(
			'signedEnvelopes.downloadRecipientAttachments',
		),
		downloadSource: op('signedEnvelopes.downloadSource'),
		get: op('signedEnvelopes.get'),
		getByPendingId: op('signedEnvelopes.getByPendingId'),
		getFields: op('signedEnvelopes.getFields'),
		list: op('signedEnvelopes.list'),
	},
	signedTemplateRequests: {
		delete: op('signedTemplateRequests.delete'),
		download: op('signedTemplateRequests.download'),
		downloadCertificate: op('signedTemplateRequests.downloadCertificate'),
		get: op('signedTemplateRequests.get'),
	},
	templates: {
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
		upload: op('templates.upload'),
	},
	users: {
		me: op('users.me'),
	},
} as const;

export const signeasyEndpointSchemas = {
	'embeddedRequests.cancel': signeasySchemaEntry('embeddedRequests.cancel'),
	'embeddedRequests.download': signeasySchemaEntry('embeddedRequests.download'),
	'embeddedRequests.get': signeasySchemaEntry('embeddedRequests.get'),
	'embeddedRequests.list': signeasySchemaEntry('embeddedRequests.list'),
	'embeddedRequests.remind': signeasySchemaEntry('embeddedRequests.remind'),
	'envelopes.cancel': signeasySchemaEntry('envelopes.cancel'),
	'envelopes.create': signeasySchemaEntry('envelopes.create'),
	'envelopes.downloadMerged': signeasySchemaEntry('envelopes.downloadMerged'),
	'envelopes.downloadSplit': signeasySchemaEntry('envelopes.downloadSplit'),
	'envelopes.get': signeasySchemaEntry('envelopes.get'),
	'envelopes.getFields': signeasySchemaEntry('envelopes.getFields'),
	'envelopes.list': signeasySchemaEntry('envelopes.list'),
	'envelopes.reactivate': signeasySchemaEntry('envelopes.reactivate'),
	'envelopes.remind': signeasySchemaEntry('envelopes.remind'),
	'envelopes.updateSigners': signeasySchemaEntry('envelopes.updateSigners'),
	'originals.delete': signeasySchemaEntry('originals.delete'),
	'originals.download': signeasySchemaEntry('originals.download'),
	'originals.get': signeasySchemaEntry('originals.get'),
	'originals.list': signeasySchemaEntry('originals.list'),
	'originals.upload': signeasySchemaEntry('originals.upload'),
	'selfSignedDocuments.delete': signeasySchemaEntry(
		'selfSignedDocuments.delete',
	),
	'selfSignedDocuments.download': signeasySchemaEntry(
		'selfSignedDocuments.download',
	),
	'selfSignedDocuments.downloadCertificate': signeasySchemaEntry(
		'selfSignedDocuments.downloadCertificate',
	),
	'selfSignedDocuments.get': signeasySchemaEntry('selfSignedDocuments.get'),
	'selfSignedDocuments.list': signeasySchemaEntry('selfSignedDocuments.list'),
	'signatureRequests.cancel': signeasySchemaEntry('signatureRequests.cancel'),
	'signatureRequests.create': signeasySchemaEntry('signatureRequests.create'),
	'signatureRequests.download': signeasySchemaEntry(
		'signatureRequests.download',
	),
	'signatureRequests.get': signeasySchemaEntry('signatureRequests.get'),
	'signatureRequests.list': signeasySchemaEntry('signatureRequests.list'),
	'signatureRequests.remind': signeasySchemaEntry('signatureRequests.remind'),
	'signedDocuments.delete': signeasySchemaEntry('signedDocuments.delete'),
	'signedDocuments.download': signeasySchemaEntry('signedDocuments.download'),
	'signedDocuments.downloadBundle': signeasySchemaEntry(
		'signedDocuments.downloadBundle',
	),
	'signedDocuments.downloadCertificate': signeasySchemaEntry(
		'signedDocuments.downloadCertificate',
	),
	'signedDocuments.get': signeasySchemaEntry('signedDocuments.get'),
	'signedDocuments.list': signeasySchemaEntry('signedDocuments.list'),
	'signedEmbeddedRequests.delete': signeasySchemaEntry(
		'signedEmbeddedRequests.delete',
	),
	'signedEmbeddedRequests.download': signeasySchemaEntry(
		'signedEmbeddedRequests.download',
	),
	'signedEmbeddedRequests.downloadCertificate': signeasySchemaEntry(
		'signedEmbeddedRequests.downloadCertificate',
	),
	'signedEmbeddedRequests.get': signeasySchemaEntry(
		'signedEmbeddedRequests.get',
	),
	'signedEmbeddedRequests.list': signeasySchemaEntry(
		'signedEmbeddedRequests.list',
	),
	'signedEnvelopes.delete': signeasySchemaEntry('signedEnvelopes.delete'),
	'signedEnvelopes.downloadCertificate': signeasySchemaEntry(
		'signedEnvelopes.downloadCertificate',
	),
	'signedEnvelopes.downloadRecipientAttachments': signeasySchemaEntry(
		'signedEnvelopes.downloadRecipientAttachments',
	),
	'signedEnvelopes.downloadSource': signeasySchemaEntry(
		'signedEnvelopes.downloadSource',
	),
	'signedEnvelopes.get': signeasySchemaEntry('signedEnvelopes.get'),
	'signedEnvelopes.getByPendingId': signeasySchemaEntry(
		'signedEnvelopes.getByPendingId',
	),
	'signedEnvelopes.getFields': signeasySchemaEntry('signedEnvelopes.getFields'),
	'signedEnvelopes.list': signeasySchemaEntry('signedEnvelopes.list'),
	'signedTemplateRequests.delete': signeasySchemaEntry(
		'signedTemplateRequests.delete',
	),
	'signedTemplateRequests.download': signeasySchemaEntry(
		'signedTemplateRequests.download',
	),
	'signedTemplateRequests.downloadCertificate': signeasySchemaEntry(
		'signedTemplateRequests.downloadCertificate',
	),
	'signedTemplateRequests.get': signeasySchemaEntry(
		'signedTemplateRequests.get',
	),
	'templates.delete': signeasySchemaEntry('templates.delete'),
	'templates.get': signeasySchemaEntry('templates.get'),
	'templates.list': signeasySchemaEntry('templates.list'),
	'templates.update': signeasySchemaEntry('templates.update'),
	'templates.upload': signeasySchemaEntry('templates.upload'),
	'users.me': signeasySchemaEntry('users.me'),
} satisfies RequiredPluginEndpointSchemas<typeof signeasyEndpointsNested>;

export const signeasyEndpointMeta = {
	'embeddedRequests.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel an embedded sending envelope that's still out for signature.",
	},
	'embeddedRequests.download': {
		riskLevel: 'read',
		description: 'Download a pending embedded sending envelope as a PDF.',
	},
	'embeddedRequests.get': {
		riskLevel: 'read',
		description:
			'Get the status and details of one envelope sent through embedded sending. Use the `pending_file_id` from Fetch embedded sending URL.',
	},
	'embeddedRequests.list': {
		riskLevel: 'read',
		description:
			'List the embedded sending envelopes that are still waiting on signatures. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'embeddedRequests.remind': {
		riskLevel: 'destructive',
		description:
			"Email a reminder to the signers who haven't signed an embedded sending envelope yet. It only works when `embedded_signing` is `false`. This operation may send email to the recipients.",
	},
	'envelopes.cancel': {
		riskLevel: 'destructive',
		description: "Cancel an envelope that's still out for signature.",
	},
	'envelopes.create': {
		riskLevel: 'destructive',
		description:
			'Send one or more originals and templates to up to 45 signers in a single envelope. Place fields exactly where you need them. And set `embedded_signing` to `true` if you want signers to sign inside your own app. To hide Download or Reassign from your signers, add `disabled_signer_actions`. The request sends an envelope or signature request and can consume one production envelope from the account allowance.',
	},
	'envelopes.downloadMerged': {
		riskLevel: 'read',
		description:
			'Download every document in a pending envelope as one merged PDF, in the order you added them.',
	},
	'envelopes.downloadSplit': {
		riskLevel: 'read',
		description:
			'Download the documents in a pending envelope as a ZIP, with each document as its own PDF.',
	},
	'envelopes.get': {
		riskLevel: 'read',
		description:
			'Get the status, recipients, sources, and expiry of one envelope. Use the `id` you got back when you created it.',
	},
	'envelopes.getFields': {
		riskLevel: 'read',
		description:
			"> 📘 Advanced Plan > > Field data extraction is available only on the API Advanced Plan. Get every field on an envelope with the value its signer entered, the recipient who owns it, and any value that was pre-filled into it. It works at every status, from the moment you send the envelope to after it's signed, so you can read the first signer's values before the last signer finishes. Use the envelope's `id`. For older envelopes whose `signed_file_id` is different, that ID works too, and `id` in the response is always the `pending_file_id`. Webhooks don't carry field values. When `rs.signed` or `rs.completed` arrives, call this endpoint with the envelope's ID. The top-level `status` tells you whether the values are final. They are once it's `complete`. You get every field in one call, in document order (by source, then page, then top to bottom). There's no pagination. | `state` | What it means | | :--- | :--- | | `pending` | The field's recipient hasn't finished. `value` is `null`, and any pre-filled value is in `prefill`. | | `filled` | The recipient finished, and the field has a value. | | `skipped` | The recipient finished and left an optional field empty. `value` is `null`. A checkbox is never skipped. | Every value is a string or `null`. | Field type | `value` once filled | | :--- | :--- | | `text`, `name`, `email`, `title` | The text the signer entered. A number typed into a text field is still a string. | | `date` | The date as the signer saw it, such as `\"11/12/26\"`. `additional_info.format` names the format, such as `MM/DD/YY`. | | `checkbox` | `\"true\"` or `\"false\"`. Compare with `\"true\"`, because `\"false\"` is a non-empty string. | | `combobox` | The option the signer picked, one of the strings in `options`. | | `radio` | The picked button's position in `radio_positions`, counting from 1, such as `\"2\"`. That button has `selected` set to `true`. | | `signature`, `initials`, `stamp` | `\"applied\"` | `prefill` lists every value the field held before its recipient finished, oldest first. `prefilled_by.type` is `sender` for `prefill_value` on create, or `recipient` for an earlier signer named in `fillable_by.recipients`, with that signer's `recipient_id`. The last entry is what the recipient saw, so compare it with `value` to see whether they changed it. Only `text`, `checkbox`, and `combobox` fields can be pre-filled, so every other type has an empty `prefill`. To read one recipient's values when `rs.signed` arrives, pass their `recipient_id`. You get the fields they own. A value they pre-filled for a later signer sits in that signer's field, under `prefill`, so it isn't in the filtered result. Template merge fields aren't returned, because their values are written into the document when you send it. A `name` or `email` field sent without a `label` comes back labeled `Name` or `Email`. A draft from embedded sending that hasn't been sent yet returns `status` `draft_unmerged` and no fields. > 🚧 Known issues > > Recipient groups. Each group field comes back once for every member of the group, with that member's `recipient_id` and its own `field_id`. Once one member signs, the other members' copies stay `pending` with a `null` value, even after the envelope is `complete`. Read the copy that belongs to the member whose `status` is `finalized`. A fix is planned. > > Radio groups. `radio_positions` can come back in a different order from the one you sent on create. `value` counts from the order in this response, so match the picked button by its `x` and `y`, or by `selected`.",
	},
	'envelopes.list': {
		riskLevel: 'read',
		description:
			'List the envelopes that are still waiting on signatures, whether you sent them or need to sign them. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'envelopes.reactivate': {
		riskLevel: 'destructive',
		description:
			"Bring an expired envelope back so its signers can finish. Send the new expiry date in `expires_at`. You get a 204 with no body. The envelope keeps its ID, its `status` goes back to `incomplete`, and it shows up in Fetch all envelopes again. It works on envelopes sent by email with Create or send an envelope (`POST /rs/envelope`). Embedded signing envelopes, and envelopes sent with `POST /rs`, return 403. Pending, completed, and canceled envelopes return 400. For up to 11 hours after its `expiry_time`, an envelope can still count as pending and return 400. You can't edit signers on an expired envelope. Reactivate it first, then use Edit signer details. Reactivating an expired envelope is available only on the API Advanced Plan. Reach support or sales for more details. This operation may send email to the recipients.",
	},
	'envelopes.remind': {
		riskLevel: 'destructive',
		description:
			"Email a reminder to the signers who haven't signed yet. It only works on envelopes created with `embedded_signing` set to `false`. This operation may send email to the recipients.",
	},
	'envelopes.updateSigners': {
		riskLevel: 'destructive',
		description:
			"Fix a signer's email or name on a pending envelope without sending it again. You aren't charged for another envelope, and the audit trail records the change. The old signer's signing link stops working. Send one object for each signer you're changing. All four fields are required, so send the current name even when only the email changes. It works on any pending envelope, including ones sent without fields. An expired envelope returns 403, so reactivate it first. Wait about five minutes between edits to the same envelope. This operation may send email to the recipients.",
	},
	'originals.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an original. There's no undo, so download a copy first if you might need it.",
	},
	'originals.download': {
		riskLevel: 'read',
		description:
			'Download an original. It always comes back as a PDF, whatever format you uploaded.',
	},
	'originals.get': {
		riskLevel: 'read',
		description: 'Get the name and timestamps of one original by its ID.',
	},
	'originals.list': {
		riskLevel: 'read',
		description:
			"List every original in the account, with each file's ID, name, and timestamps.",
	},
	'originals.upload': {
		riskLevel: 'write',
		description:
			"Upload a document as an original so you can send it for signature or sign it yourself. Send it as `multipart/form-data`, up to 25 MB. The `id` you get back is what the envelope endpoints take as a source. An empty file returns 400 `empty_file`. A file named `.pdf` that isn't a valid PDF returns 400 `invalid_file`. A corrupted file in another format can still return 500. A password-protected PDF uploads, but you can't send it, so remove the password first.",
	},
	'selfSignedDocuments.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a self signed document. There's no undo, so download it first if you need a copy.",
	},
	'selfSignedDocuments.download': {
		riskLevel: 'read',
		description: 'Download a self signed document as a PDF.',
	},
	'selfSignedDocuments.downloadCertificate': {
		riskLevel: 'read',
		description:
			'Download the audit trail certificate of a self signed document as a PDF.',
	},
	'selfSignedDocuments.get': {
		riskLevel: 'read',
		description:
			'Get the details of one self signed document by its `signed_file_id`.',
	},
	'selfSignedDocuments.list': {
		riskLevel: 'read',
		description:
			"List every document you've signed yourself through embedded self signing. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.",
	},
	'signatureRequests.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel an envelope without fields that's still out for signature.",
	},
	'signatureRequests.create': {
		riskLevel: 'destructive',
		description:
			"Send an original for signature without placing any fields. Signers can sign anywhere on the document. Use it when you don't know where the signatures go. The request sends an envelope or signature request and can consume one production envelope from the account allowance.",
	},
	'signatureRequests.download': {
		riskLevel: 'read',
		description: 'Download a pending envelope without fields as a PDF.',
	},
	'signatureRequests.get': {
		riskLevel: 'read',
		description: 'Get the status and details of one envelope without fields.',
	},
	'signatureRequests.list': {
		riskLevel: 'read',
		description:
			'List your envelopes without fields that are still pending. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'signatureRequests.remind': {
		riskLevel: 'destructive',
		description:
			"Email a reminder to the signers who haven't signed yet. It only works on envelopes created with `embedded_signing` set to `false`. This operation may send email to the recipients.",
	},
	'signedDocuments.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a signed envelope without fields. There's no undo, so download it first if you need a copy.",
	},
	'signedDocuments.download': {
		riskLevel: 'read',
		description: 'Download a signed envelope without fields as a PDF.',
	},
	'signedDocuments.downloadBundle': {
		riskLevel: 'read',
		description:
			"Download the signed documents of an envelope in one call. Pick merged or split with `type`, and choose whether to add the audit trail certificate and the signers' attachments. Attachments are only available on the Advanced plan.",
	},
	'signedDocuments.downloadCertificate': {
		riskLevel: 'read',
		description:
			'Download the audit trail certificate of a signed envelope without fields as a PDF.',
	},
	'signedDocuments.get': {
		riskLevel: 'read',
		description:
			'Get the details of one signed envelope without fields, using its `signed_file_id`.',
	},
	'signedDocuments.list': {
		riskLevel: 'read',
		description:
			'List the envelopes without fields that have been fully signed. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'signedEmbeddedRequests.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a signed envelope. There's no undo, so download it first if you need a copy.",
	},
	'signedEmbeddedRequests.download': {
		riskLevel: 'read',
		description: 'Download a signed envelope as a PDF.',
	},
	'signedEmbeddedRequests.downloadCertificate': {
		riskLevel: 'read',
		description:
			'Download the audit trail certificate of a signed envelope as a PDF.',
	},
	'signedEmbeddedRequests.get': {
		riskLevel: 'read',
		description:
			'Get the details of one signed envelope that went out through embedded sending, using its `signed_file_id`.',
	},
	'signedEmbeddedRequests.list': {
		riskLevel: 'read',
		description:
			'List the signed envelopes that went out through embedded sending. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'signedEnvelopes.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a signed envelope. There's no undo, so download the documents and the certificate first.",
	},
	'signedEnvelopes.downloadCertificate': {
		riskLevel: 'read',
		description:
			'Download the audit trail certificate of a signed envelope as a PDF. It records who signed and when.',
	},
	'signedEnvelopes.downloadRecipientAttachments': {
		riskLevel: 'read',
		description:
			'Download everything one signer uploaded as attachments, in a single ZIP.',
	},
	'signedEnvelopes.downloadSource': {
		riskLevel: 'read',
		description:
			'Download one document from a signed envelope as a PDF. Pass the `source_file_id` of the document you want.',
	},
	'signedEnvelopes.get': {
		riskLevel: 'read',
		description:
			"Get the details of one signed envelope by its `signed_file_id`. The top-level fields describe the signed document. `envelope` holds the signature request it came from, with its status, sources, and recipients. `envelope.id` is that request's `pending_file_id`, which still works with Fetch an envelope. It's often the same number as `signed_file_id`, but older envelopes have different IDs.",
	},
	'signedEnvelopes.getByPendingId': {
		riskLevel: 'read',
		description:
			'Find the signed envelope for a pending envelope ID. The `id` in the response is the `signed_file_id` that the download and certificate endpoints need.',
	},
	'signedEnvelopes.getFields': {
		riskLevel: 'read',
		description:
			'> 📘 Advanced Plan > > Field data extraction is available only on the API Advanced Plan. Get the field values of a completed envelope. Once every recipient has signed, this returns exactly what [Fetch field values](ref:fetch-envelope-fields) returns, with the same parameters and rules. It takes the `signed_file_id` or the `pending_file_id`. > 🚧 Returns 400 until the envelope is complete > > Before every recipient has signed, this path returns 400 `invalid_document_state`, and so does a canceled envelope. [Fetch field values](ref:fetch-envelope-fields) answers at every status, so use that one unless you only read completed envelopes. A fix that makes this path answer at every status is planned.',
	},
	'signedEnvelopes.list': {
		riskLevel: 'read',
		description:
			'List the envelopes that have been fully signed. This list comes back a page at a time, newest first. You get up to 100 results per page. Set `size` for smaller pages. Use `offset` to get the next page, and keep going while `has_more` is `true`. Use size, offset and order to page through up to 100 results at a time. The count is the number returned on this page.',
	},
	'signedTemplateRequests.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a signed template document. There's no undo, so download it first if you need a copy.",
	},
	'signedTemplateRequests.download': {
		riskLevel: 'read',
		description: 'Download a signed template document as a PDF.',
	},
	'signedTemplateRequests.downloadCertificate': {
		riskLevel: 'read',
		description:
			'Download the audit trail certificate of a signed template document as a PDF.',
	},
	'signedTemplateRequests.get': {
		riskLevel: 'read',
		description:
			'Get the details of a signed document that was sent from a template, using its `signed_file_id`.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: "Delete a template. There's no undo.",
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get the details of one template by its ID.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List the templates in the account.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			"Change a template's name, message, roles, fields, and merge fields. `is_ordered` and `roles` are required on every call.",
	},
	'templates.upload': {
		riskLevel: 'write',
		description:
			'Upload a document and turn it into a template. Send it as `multipart/form-data`. Then add roles and fields with Update template or the embedded template editor.',
	},
	'users.me': {
		riskLevel: 'read',
		description:
			'Get the profile of the user the access token belongs to. It also shows the plan and how many envelope credits are left, so you can check before you send.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof signeasyEndpointsNested>;
