import type { Route } from '../transport';

// https://docs.paperless-ngx.com/api/
export const routes = {
	'permissions.setForObjects': {
		method: 'POST',
		path: '/bulk_edit_objects/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets who owns tags, correspondents, document types or storage paths and who may see and change them. With merge true, an owner is only set where there is none, and null changes nothing. Without merge, users and groups left out of a list that is given lose their access.',
	},
	'correspondents.list': {
		method: 'GET',
		path: '/correspondents/',
		query: [
			'full_perms',
			'id__in',
			'name__icontains',
			'ordering',
			'page',
			'page_size',
		],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the correspondents. Gives 25 at a time unless page_size says otherwise.',
	},
	'correspondents.create': {
		method: 'POST',
		path: '/correspondents/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a correspondent. With a match, new documents get it by themselves. match without matching_algorithm means any one of its words, in upper or lower case.',
	},
	'correspondents.get': {
		method: 'GET',
		path: '/correspondents/{id}/',
		query: ['full_perms'],
		riskLevel: 'read',
		description: 'Gives one correspondent.',
	},
	'correspondents.update': {
		method: 'PATCH',
		path: '/correspondents/{id}/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a correspondent. Fields left out stay. With a match, new documents get it by themselves. matching_algorithm and is_insensitive stay when left out too, and with matching_algorithm 0 a match does nothing.',
	},
	'correspondents.delete': {
		method: 'DELETE',
		path: '/correspondents/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a correspondent. Documents of it stay without a correspondent. Refused while a workflow filters on it, because without that filter the workflow would run on every document.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/custom_fields/',
		query: ['id__in', 'name__icontains', 'ordering', 'page', 'page_size'],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the custom fields. Gives 25 at a time unless page_size says otherwise.',
	},
	'customFields.create': {
		method: 'POST',
		path: '/custom_fields/',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a custom field.',
	},
	'customFields.get': {
		method: 'GET',
		path: '/custom_fields/{id}/',
		riskLevel: 'read',
		description: 'Gives one custom field, with the options of a select field.',
	},
	'customFields.update': {
		method: 'PATCH',
		path: '/custom_fields/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a custom field or changes its options. For a select field, give all options that should stay each time.',
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/custom_fields/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a custom field with its value on every document.',
	},
	'documentTypes.list': {
		method: 'GET',
		path: '/document_types/',
		query: [
			'full_perms',
			'id__in',
			'name__icontains',
			'ordering',
			'page',
			'page_size',
		],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the document types. Gives 25 at a time unless page_size says otherwise.',
	},
	'documentTypes.create': {
		method: 'POST',
		path: '/document_types/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a document type. With a match, new documents get it by themselves. match without matching_algorithm means any one of its words, in upper or lower case.',
	},
	'documentTypes.get': {
		method: 'GET',
		path: '/document_types/{id}/',
		query: ['full_perms'],
		riskLevel: 'read',
		description: 'Gives one document type.',
	},
	'documentTypes.update': {
		method: 'PATCH',
		path: '/document_types/{id}/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a document type. Fields left out stay. With a match, new documents get it by themselves. matching_algorithm and is_insensitive stay when left out too, and with matching_algorithm 0 a match does nothing.',
	},
	'documentTypes.delete': {
		method: 'DELETE',
		path: '/document_types/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a document type. Documents of it stay without a type. Refused while a workflow filters on it, because without that filter the workflow would run on every document.',
	},
	'documents.search': {
		method: 'GET',
		path: '/documents/',
		query: [
			'added__date__gte',
			'added__date__lte',
			'archive_serial_number',
			'correspondent__id__in',
			'correspondent__isnull',
			'created__date__gte',
			'created__date__lte',
			'custom_field_query',
			'document_type__id__in',
			'document_type__isnull',
			'fields',
			'full_perms',
			'has_duplicates',
			'id__in',
			'is_in_inbox',
			'is_tagged',
			'mime_type',
			'modified__date__gte',
			'modified__date__lte',
			'ordering',
			'owner__id__in',
			'page',
			'page_size',
			'query',
			'storage_path__id__in',
			'tags__id__all',
			'tags__id__in',
			'tags__id__none',
			'text',
			'title_search',
			'more_like_id',
			'truncate_content',
		],
		comma: [
			'correspondent__id__in',
			'document_type__id__in',
			'fields',
			'id__in',
			'owner__id__in',
			'storage_path__id__in',
			'tags__id__all',
			'tags__id__in',
			'tags__id__none',
		],
		riskLevel: 'read',
		description:
			'Finds documents by their text, tags, sender, type, dates or custom fields. Without ordering, a search for words gives the best match first and any other the newest. Gives 25 at a time unless page_size says otherwise.',
	},
	'documents.get': {
		method: 'GET',
		path: '/documents/{id}/',
		query: ['fields', 'full_perms'],
		comma: ['fields'],
		riskLevel: 'read',
		description:
			'Gives one document with its text, details, notes, custom fields and versions.',
	},
	'documents.update': {
		method: 'PATCH',
		path: '/documents/{id}/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the details of a document. Fields left out stay. Tags, custom fields, text and access have their own operations. Workflows of the server may run on it, and they can send email.',
	},
	'documents.setContent': {
		method: 'PATCH',
		path: '/documents/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replaces the text that Paperless-ngx keeps for searching a document. The text read from the file is lost until the document is processed again. Workflows of the server may run on it, and they can send email.',
	},
	'documents.getAiSuggestions': {
		method: 'GET',
		path: '/documents/{id}/ai_suggestions/',
		riskLevel: 'read',
		description:
			'Suggests a title and details with the AI service the server is set up with. It sends the text of the document to that service, which can cost money. Changes nothing.',
	},
	'documents.download': {
		method: 'GET',
		path: '/documents/{id}/download/',
		query: ['original'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives the file of a document: the archived PDF, or the original.',
	},
	'documents.listHistory': {
		method: 'GET',
		path: '/documents/{id}/history/',
		riskLevel: 'read',
		description: 'Lists the changes made to a document.',
	},
	'documents.getMetadata': {
		method: 'GET',
		path: '/documents/{id}/metadata/',
		riskLevel: 'read',
		description:
			'Gives the checksums, sizes, file names, language and barcodes of a document.',
	},
	'documents.listNotes': {
		method: 'GET',
		path: '/documents/{id}/notes/',
		riskLevel: 'read',
		description: 'Lists the notes on a document.',
	},
	'documents.addNote': {
		method: 'POST',
		path: '/documents/{id}/notes/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a note to a document. Everyone who can see the document can read it. Gives all its notes.',
	},
	'documents.deleteNote': {
		method: 'DELETE',
		path: '/documents/{document_id}/notes/',
		query: ['id'],
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one note. Gives the notes that are left.',
	},
	'documents.preview': {
		method: 'GET',
		path: '/documents/{id}/preview/',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives the file of a document as the browser shows it.',
	},
	'documents.getRoot': {
		method: 'GET',
		path: '/documents/{id}/root/',
		riskLevel: 'read',
		description: 'Gives the document a version belongs to.',
	},
	'documents.listShareLinks': {
		method: 'GET',
		path: '/documents/{id}/share_links/',
		riskLevel: 'read',
		description: 'Lists the public links to a document that still work.',
	},
	'documents.getSuggestions': {
		method: 'GET',
		path: '/documents/{id}/suggestions/',
		riskLevel: 'read',
		description:
			'Suggests a correspondent, type, tags, storage path and dates from what the server has learned. Changes nothing.',
	},
	'documents.getThumbnail': {
		method: 'GET',
		path: '/documents/{id}/thumb/',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives a small picture of the first page.',
	},
	'documents.addVersion': {
		method: 'POST',
		path: '/documents/{id}/update_version/',
		body: 'multipart',
		files: ['document'],
		riskLevel: 'write',
		description:
			'Uploads a new file for a document. It becomes the current version, and the earlier ones stay. The reply is the id of the task that reads it. Workflows of the server may run on it, and they can send email.',
	},
	'documents.renameVersion': {
		method: 'PATCH',
		path: '/documents/{id}/versions/{version_id}/',
		body: 'json',
		riskLevel: 'write',
		description: 'Names a version of a document.',
	},
	'documents.deleteVersion': {
		method: 'DELETE',
		path: '/documents/{id}/versions/{version_id}/',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a version of a document. The first version cannot be deleted.',
	},
	'documents.downloadMany': {
		method: 'POST',
		path: '/documents/bulk_download/',
		body: 'json',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives documents as one zip file.',
	},
	'documents.setCorrespondent': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sets the correspondent of documents. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.setDocumentType': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sets the type of documents. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.setStoragePath': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sets the storage path of documents. Their files are moved to match. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.modifyTags': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Puts tags on documents and takes others off. The parents of a tag are put on with it, and its children are taken off with it. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.setCustomFields': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sets custom fields of documents. A value that is there already is replaced. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.removeCustomFields': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes custom fields off documents. Their values are lost. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.setPermissions': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets who owns documents and who may see and change them. The owner is always set; with merge true only documents without one get it, and null changes nothing. Without merge, users and groups left out of a list that is given lose their access. The workflows of the server run for each of these documents, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.runWorkflow': {
		method: 'POST',
		path: '/documents/bulk_edit/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs one workflow on documents. It can change or delete them, send email and call other addresses, as it is set up. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.delete': {
		method: 'POST',
		path: '/documents/delete/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves documents with all their versions to the trash. trash.restore brings them back until the trash is emptied, which the server does by itself after a while. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.editPdf': {
		method: 'POST',
		path: '/documents/edit_pdf/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Reorders, turns, splits or leaves out pages of a PDF. The file it had stays as an earlier version or as the source document. Workflows of the server may run on it, and they can send email. Runs in the background. The task only starts the work, so its success does not mean that the new file is there: look at the document.',
	},
	'documents.email': {
		method: 'POST',
		path: '/documents/email/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Emails documents as attachments from the server, all in one message. It goes out at once.',
	},
	'documents.merge': {
		method: 'POST',
		path: '/documents/merge/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Joins documents into a new one. The sources stay. A file that cannot be opened as a PDF, such as a picture, is left out without a word unless archive_fallback is true: compare the pages of the new document with the sources. Workflows of the server may run on the new document. Runs in the background. The task only starts the work, so its success does not mean that the new file is there: look at the document.',
	},
	'documents.mergeAsVersions': {
		method: 'POST',
		path: '/documents/merge_as_versions/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Makes documents into versions of another one. They are no longer documents of their own, and their own title, tags and other details are lost. Workflows of the server may run on it, and they can send email. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.getNextArchiveNumber': {
		method: 'GET',
		path: '/documents/next_asn/',
		riskLevel: 'read',
		description: 'Gives the next free number for a paper original.',
	},
	'documents.upload': {
		method: 'POST',
		path: '/documents/post_document/',
		body: 'multipart',
		files: ['document'],
		riskLevel: 'write',
		description:
			'Uploads a file as a new document. The reply is the id of the task that reads it: tasks.list with that task_id gives the id of the document. The same file again makes a second document, unless the server is set to refuse it. Workflows of the server may run on it, and they can send email.',
	},
	'documents.removePassword': {
		method: 'POST',
		path: '/documents/remove_password/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes PDFs that open without a password. The files with the password stay. A file that has no password is skipped without a word. The workflows of the server run for each of these documents, and they can send email. Runs in the background. The task only starts the work, so its success does not mean that the new file is there: look at the document.',
	},
	'documents.reprocess': {
		method: 'POST',
		path: '/documents/reprocess/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Reads documents again and replaces their stored text and archived PDF. Text changed by hand is lost. Runs in the background. The task only starts the work, so its success does not mean that the new file is there: look at the document.',
	},
	'documents.rotate': {
		method: 'POST',
		path: '/documents/rotate/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Turns every page of PDF documents and saves the result as a new version of each. A document that is not a PDF is skipped without a word. The workflows of the server run for each of these documents, and they can send email. Runs in the background. The task only starts the work, so its success does not mean that the new file is there: look at the document.',
	},
	'documents.runZoneOcr': {
		method: 'POST',
		path: '/documents/run_zone_ocr/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Reads the zones of an OCR template and writes the values into the title, number, date or custom fields of documents, over what is there. Runs in the background; tasks.list with the task_id says how it went.',
	},
	'documents.countSelection': {
		method: 'POST',
		path: '/documents/selection_data/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Counts the tags, correspondents, types, storage paths and custom fields that documents have.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups/',
		query: ['name__icontains', 'ordering', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the groups with their permissions. Gives 25 at a time unless page_size says otherwise.',
	},
	'groups.create': {
		method: 'POST',
		path: '/groups/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Adds a group of users with permissions.',
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{id}/',
		riskLevel: 'read',
		description: 'Gives one group with its permissions.',
	},
	'groups.update': {
		method: 'PATCH',
		path: '/groups/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a group. Its members get and lose the permissions at once.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group. Its members lose the permissions they had through it.',
	},
	'system.listLogs': {
		method: 'GET',
		path: '/logs/',
		riskLevel: 'read',
		description: 'Lists the log files of the server. For administrators.',
	},
	'system.getLog': {
		method: 'GET',
		path: '/logs/{id}/',
		query: ['limit'],
		riskLevel: 'read',
		description:
			'Gives the lines of one log file. With limit it gives the last ones, without it all of them.',
	},
	'mailAccounts.list': {
		method: 'GET',
		path: '/mail_accounts/',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the mailboxes Paperless-ngx reads. Passwords are left out. Gives 25 at a time unless page_size says otherwise.',
	},
	'mailAccounts.create': {
		method: 'POST',
		path: '/mail_accounts/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a mailbox with its login. Nothing is read from it until a mail rule uses it.',
	},
	'mailAccounts.get': {
		method: 'GET',
		path: '/mail_accounts/{id}/',
		riskLevel: 'read',
		description: 'Gives one mailbox. Its password is left out.',
	},
	'mailAccounts.update': {
		method: 'PATCH',
		path: '/mail_accounts/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes how a mailbox is reached. Fields left out stay. A change of imap_server, imap_port or imap_security needs the password again, so that a saved one is not sent to another server.',
	},
	'mailAccounts.delete': {
		method: 'DELETE',
		path: '/mail_accounts/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a mailbox from Paperless-ngx with its rules. The mail itself stays. Refused while a workflow filters on one of those rules, because without that filter the workflow would run on every new document.',
	},
	'mailAccounts.process': {
		method: 'POST',
		path: '/mail_accounts/{id}/process/',
		riskLevel: 'destructive',
		description:
			'Reads a mailbox now by its rules, which can also move, mark or delete the mail. Runs in the background.',
	},
	'mailAccounts.test': {
		method: 'POST',
		path: '/mail_accounts/test/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Tries to sign in to a mailbox with these settings. Saves nothing.',
	},
	'mailRules.list': {
		method: 'GET',
		path: '/mail_rules/',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the mail rules. Gives 25 at a time unless page_size says otherwise.',
	},
	'mailRules.create': {
		method: 'POST',
		path: '/mail_rules/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a mail rule. A rule that is on takes in matching mail by itself, and its action marks, moves or deletes that mail in the mailbox. action 1 deletes it. A rule without a filter takes every mail. Left out, folder is INBOX and maximum_age 30 days.',
	},
	'mailRules.get': {
		method: 'GET',
		path: '/mail_rules/{id}/',
		riskLevel: 'read',
		description: 'Gives one mail rule.',
	},
	'mailRules.update': {
		method: 'PATCH',
		path: '/mail_rules/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a mail rule. Fields left out stay. A rule that is on takes in matching mail by itself, and its action marks, moves or deletes that mail in the mailbox. action 1 deletes it. A rule without a filter takes every mail.',
	},
	'mailRules.delete': {
		method: 'DELETE',
		path: '/mail_rules/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a mail rule. Documents it brought in stay. Refused while a workflow filters on it, because without that filter the workflow would run on every document.',
	},
	'ocrTemplates.list': {
		method: 'GET',
		path: '/ocr_templates/',
		query: ['ordering', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the OCR templates. Gives 25 at a time unless page_size says otherwise.',
	},
	'ocrTemplates.create': {
		method: 'POST',
		path: '/ocr_templates/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds an OCR template. A template that is on writes the values it reads into matching new documents.',
	},
	'ocrTemplates.get': {
		method: 'GET',
		path: '/ocr_templates/{id}/',
		riskLevel: 'read',
		description: 'Gives one OCR template.',
	},
	'ocrTemplates.update': {
		method: 'PATCH',
		path: '/ocr_templates/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an OCR template. Fields left out stay. A template that is on writes the values it reads into matching new documents. zones replaces all zones.',
	},
	'ocrTemplates.delete': {
		method: 'DELETE',
		path: '/ocr_templates/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an OCR template. Values it wrote stay.',
	},
	'ocrTemplates.getPageImage': {
		method: 'GET',
		path: '/ocr_templates/document-page-image/{doc_id}/{page}/',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives a page of a document as a picture, to measure zones on.',
	},
	'ocrTemplates.testZone': {
		method: 'POST',
		path: '/ocr_templates/test-zone/',
		body: 'json',
		riskLevel: 'read',
		description: 'Reads one zone of a document. Saves nothing.',
	},
	'mailRules.listProcessedMail': {
		method: 'GET',
		path: '/processed_mail/',
		query: ['ordering', 'page', 'page_size', 'rule', 'status'],
		riskLevel: 'read',
		description:
			'Lists the mail the rules have handled. Gives 25 at a time unless page_size says otherwise.',
	},
	'mailRules.getProcessedMail': {
		method: 'GET',
		path: '/processed_mail/{id}/',
		mixed: true,
		riskLevel: 'read',
		description: 'Gives one mail the rules have handled.',
	},
	'mailRules.deleteProcessedMail': {
		method: 'POST',
		path: '/processed_mail/bulk_delete/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes records of handled mail. The rules may take in that mail again.',
	},
	'profile.get': {
		method: 'GET',
		path: '/profile/',
		riskLevel: 'read',
		description: 'Gives the user the token belongs to.',
	},
	'savedViews.list': {
		method: 'GET',
		path: '/saved_views/',
		query: ['full_perms', 'ordering', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the saved views. Gives 25 at a time unless page_size says otherwise.',
	},
	'savedViews.create': {
		method: 'POST',
		path: '/saved_views/',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a saved view.',
	},
	'savedViews.get': {
		method: 'GET',
		path: '/saved_views/{id}/',
		query: ['full_perms'],
		riskLevel: 'read',
		description: 'Gives one saved view.',
	},
	'savedViews.update': {
		method: 'PATCH',
		path: '/saved_views/{id}/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a saved view. Fields left out stay. filter_rules replaces all rules of the view.',
	},
	'savedViews.delete': {
		method: 'DELETE',
		path: '/saved_views/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a saved view.',
	},
	'search.all': {
		method: 'GET',
		path: '/search/',
		query: ['db_only', 'query'],
		riskLevel: 'read',
		description:
			'Finds documents, tags, correspondents, types, mail rules, workflows and other records with these words, a few of each.',
	},
	'search.autocomplete': {
		method: 'GET',
		path: '/search/autocomplete/',
		query: ['limit', 'term'],
		riskLevel: 'read',
		description:
			'Gives words from the documents that start with these letters, 10 of them unless limit says otherwise.',
	},
	'shareLinks.listBundles': {
		method: 'GET',
		path: '/share_link_bundles/',
		query: [
			'created__date__gte',
			'created__date__lte',
			'expiration__date__gte',
			'expiration__date__lte',
			'ordering',
			'page',
			'page_size',
			'status',
		],
		riskLevel: 'read',
		description:
			'Lists the public links to several documents in one zip file. Gives 25 at a time unless page_size says otherwise.',
	},
	'shareLinks.createBundle': {
		method: 'POST',
		path: '/share_link_bundles/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a public link to several documents in one zip file. Anyone with the link can get them without signing in, for ever when expiration_days is null. The file is made in the background.',
	},
	'shareLinks.getBundle': {
		method: 'GET',
		path: '/share_link_bundles/{id}/',
		riskLevel: 'read',
		description:
			'Gives one public link to several documents, with the state of its zip file.',
	},
	'shareLinks.deleteBundle': {
		method: 'DELETE',
		path: '/share_link_bundles/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a public link to several documents. It stops working at once.',
	},
	'shareLinks.rebuildBundle': {
		method: 'POST',
		path: '/share_link_bundles/{id}/rebuild/',
		riskLevel: 'destructive',
		description:
			'Makes the zip file of a public link again with the current files.',
	},
	'shareLinks.list': {
		method: 'GET',
		path: '/share_links/',
		query: [
			'created__date__gte',
			'created__date__lte',
			'expiration__date__gte',
			'expiration__date__lte',
			'ordering',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'Lists the public links to single documents. The slug is the last part of the link: server address, /share/, slug. Gives 25 at a time unless page_size says otherwise.',
	},
	'shareLinks.create': {
		method: 'POST',
		path: '/share_links/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a public link to a document. Anyone with the link can open the file without signing in, for ever when expiration is null.',
	},
	'shareLinks.get': {
		method: 'GET',
		path: '/share_links/{id}/',
		riskLevel: 'read',
		description: 'Gives one public link.',
	},
	'shareLinks.delete': {
		method: 'DELETE',
		path: '/share_links/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a public link. It stops working at once.',
	},
	'system.getStatistics': {
		method: 'GET',
		path: '/statistics/',
		riskLevel: 'read',
		description:
			'Gives the number of documents, tags and other records, and the size of the inbox.',
	},
	'system.getStatus': {
		method: 'GET',
		path: '/status/',
		riskLevel: 'read',
		description:
			'Gives the version and the health of the server. For administrators.',
	},
	'storagePaths.list': {
		method: 'GET',
		path: '/storage_paths/',
		query: [
			'full_perms',
			'id__in',
			'name__icontains',
			'ordering',
			'page',
			'page_size',
			'path__icontains',
		],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the storage paths. Gives 25 at a time unless page_size says otherwise.',
	},
	'storagePaths.create': {
		method: 'POST',
		path: '/storage_paths/',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a storage path.',
	},
	'storagePaths.get': {
		method: 'GET',
		path: '/storage_paths/{id}/',
		query: ['full_perms'],
		riskLevel: 'read',
		description: 'Gives one storage path.',
	},
	'storagePaths.update': {
		method: 'PATCH',
		path: '/storage_paths/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a storage path. Fields left out stay. A new path moves the files of every document that has it. The workflows of the server run for each of these documents, and they can send email.',
	},
	'storagePaths.delete': {
		method: 'DELETE',
		path: '/storage_paths/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a storage path. Documents of it stay, and their files are moved. The workflows of the server run for each of these documents, and they can send email. Refused while a workflow filters on it, because without that filter the workflow would run on every document.',
	},
	'storagePaths.test': {
		method: 'POST',
		path: '/storage_paths/test/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Shows the file name a path would give a document. Saves nothing.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags/',
		query: [
			'full_perms',
			'id__in',
			'is_root',
			'name__icontains',
			'ordering',
			'page',
			'page_size',
		],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the tags. Gives 25 at a time unless page_size says otherwise.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a tag. A tag with a match is put on new documents by itself. match without matching_algorithm means any one of its words, in upper or lower case. A tag under another one brings its parent along.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{id}/',
		query: ['full_perms'],
		riskLevel: 'read',
		description: 'Gives one tag.',
	},
	'tags.update': {
		method: 'PATCH',
		path: '/tags/{id}/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a tag. Fields left out stay. A tag with a match is put on new documents by itself. matching_algorithm and is_insensitive stay when left out too, and with matching_algorithm 0 a match does nothing. A tag under another one brings its parent along.',
	},
	'tags.setParent': {
		method: 'PATCH',
		path: '/tags/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a tag under another one, or on its own with null. Every document that has the tag gets the new parent and the tags above it too. The workflows of the server run for each of these documents, and they can send email.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag. Every document loses the tag, and the tags under it are deleted too. Refused while a workflow filters on it, because without that filter the workflow would run on every document.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks/',
		query: [
			'acknowledged',
			'date_created_after',
			'date_created_before',
			'is_complete',
			'name',
			'ordering',
			'owner',
			'page',
			'page_size',
			'result',
			'status',
			'task_id',
			'task_type',
			'trigger_source',
		],
		riskLevel: 'read',
		description:
			'Lists background tasks, newest first. An upload or change is found by its task_id, and result_data holds the document or the reason it failed. Gives 25 at a time unless page_size says otherwise.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{id}/',
		riskLevel: 'read',
		description: 'Gives one background task by its number, not its task_id.',
	},
	'tasks.acknowledge': {
		method: 'POST',
		path: '/tasks/acknowledge/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Marks finished tasks as seen, so they leave the list in the web interface.',
	},
	'tasks.listActive': {
		method: 'GET',
		path: '/tasks/active/',
		query: [
			'acknowledged',
			'date_created_after',
			'date_created_before',
			'is_complete',
			'name',
			'owner',
			'result',
			'status',
			'task_type',
			'trigger_source',
		],
		riskLevel: 'read',
		description: 'Lists up to 50 tasks that wait or run.',
	},
	'tasks.run': {
		method: 'POST',
		path: '/tasks/run/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts a task of the server now: learning from the documents, checking the files, or renewing the AI index. For superusers.',
	},
	'tasks.countByStatus': {
		method: 'GET',
		path: '/tasks/status_counts/',
		riskLevel: 'read',
		description: 'Counts the tasks by state.',
	},
	'tasks.summarize': {
		method: 'GET',
		path: '/tasks/summary/',
		query: [
			'acknowledged',
			'date_created_after',
			'date_created_before',
			'days',
			'is_complete',
			'name',
			'owner',
			'result',
			'status',
			'task_type',
			'trigger_source',
		],
		riskLevel: 'read',
		description: 'Counts the tasks of the last days by kind and result.',
	},
	'trash.list': {
		method: 'GET',
		path: '/trash/',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'Lists the documents in the trash. Gives 25 at a time unless page_size says otherwise.',
	},
	'trash.restore': {
		method: 'POST',
		path: '/trash/',
		body: 'json',
		riskLevel: 'write',
		description: 'Brings documents back from the trash.',
	},
	'trash.delete': {
		method: 'POST',
		path: '/trash/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes documents in the trash for good, with their files. The server also says OK when it skipped one or failed, so check with trash.list.',
	},
	'trash.empty': {
		method: 'POST',
		path: '/trash/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every document in the trash for good, with its files, as far as this user may. The server also says OK when that failed, so check with trash.list.',
	},
	'users.list': {
		method: 'GET',
		path: '/users/',
		query: ['ordering', 'page', 'page_size', 'username__icontains'],
		riskLevel: 'read',
		description:
			'Lists the users. Gives 25 at a time unless page_size says otherwise.',
	},
	'users.create': {
		method: 'POST',
		path: '/users/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a user without a password. An administrator sets one in Paperless-ngx.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}/',
		riskLevel: 'read',
		description: 'Gives one user with their permissions.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/users/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a user, what they may do and whether they can sign in. Fields left out stay.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user. What they owned stays without an owner, so every user of the server can see it.',
	},
	'workflows.list': {
		method: 'GET',
		path: '/workflows/',
		query: ['enabled', 'id__in', 'page', 'page_size', 'trigger_type'],
		comma: ['id__in'],
		riskLevel: 'read',
		description:
			'Lists the workflows. Gives 25 at a time unless page_size says otherwise.',
	},
	'workflows.create': {
		method: 'POST',
		path: '/workflows/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a workflow. A workflow that is on runs by itself. Its actions can change or delete documents, send email and call other addresses. A trigger without a filter takes every document, and a scheduled one also those already in the archive. Email and trash actions behind such a trigger are refused here.',
	},
	'workflows.get': {
		method: 'GET',
		path: '/workflows/{id}/',
		riskLevel: 'read',
		description: 'Gives one workflow.',
	},
	'workflows.update': {
		method: 'PATCH',
		path: '/workflows/{id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a workflow. Fields left out stay. A workflow that is on runs by itself. Its actions can change or delete documents, send email and call other addresses. A trigger without a filter takes every document, and a scheduled one also those already in the archive. Email and trash actions behind such a trigger are refused here. triggers and actions replace all the ones it has.',
	},
	'workflows.delete': {
		method: 'DELETE',
		path: '/workflows/{id}/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a workflow.',
	},
} as const satisfies Record<string, Route>;
