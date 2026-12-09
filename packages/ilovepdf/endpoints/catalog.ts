// Generated with endpoints/operation-types.ts from iLovePDF's OpenAPI spec:
// one entry per operation in ilovepdf-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ilovepdfSchemaEntry } from './openapi-schema';
import { createIlovepdfOperation as op } from './operations';

export const ilovepdfEndpointsNested = {
	files: {
		delete: op('files.delete'),
		upload: op('files.upload'),
	},
	signatures: {
		create: op('signatures.create'),
		delete: op('signatures.delete'),
		downloadAudit: op('signatures.downloadAudit'),
		downloadOriginal: op('signatures.downloadOriginal'),
		downloadSigned: op('signatures.downloadSigned'),
		extendExpiration: op('signatures.extendExpiration'),
		fixReceiverEmail: op('signatures.fixReceiverEmail'),
		fixSignerPhone: op('signatures.fixSignerPhone'),
		get: op('signatures.get'),
		getReceiver: op('signatures.getReceiver'),
		list: op('signatures.list'),
		sendReminders: op('signatures.sendReminders'),
		void: op('signatures.void'),
	},
	tasks: {
		connect: op('tasks.connect'),
		delete: op('tasks.delete'),
		download: op('tasks.download'),
		get: op('tasks.get'),
		getDownloadFilename: op('tasks.getDownloadFilename'),
		list: op('tasks.list'),
		process: op('tasks.process'),
		start: op('tasks.start'),
		startInRegion: op('tasks.startInRegion'),
	},
	webhooks: {
		subscribe: op('webhooks.subscribe'),
		unsubscribe: op('webhooks.unsubscribe'),
	},
} as const;

export const ilovepdfEndpointSchemas = {
	'files.delete': ilovepdfSchemaEntry('files.delete'),
	'files.upload': ilovepdfSchemaEntry('files.upload'),
	'signatures.create': ilovepdfSchemaEntry('signatures.create'),
	'signatures.delete': ilovepdfSchemaEntry('signatures.delete'),
	'signatures.downloadAudit': ilovepdfSchemaEntry('signatures.downloadAudit'),
	'signatures.downloadOriginal': ilovepdfSchemaEntry(
		'signatures.downloadOriginal',
	),
	'signatures.downloadSigned': ilovepdfSchemaEntry('signatures.downloadSigned'),
	'signatures.extendExpiration': ilovepdfSchemaEntry(
		'signatures.extendExpiration',
	),
	'signatures.fixReceiverEmail': ilovepdfSchemaEntry(
		'signatures.fixReceiverEmail',
	),
	'signatures.fixSignerPhone': ilovepdfSchemaEntry('signatures.fixSignerPhone'),
	'signatures.get': ilovepdfSchemaEntry('signatures.get'),
	'signatures.getReceiver': ilovepdfSchemaEntry('signatures.getReceiver'),
	'signatures.list': ilovepdfSchemaEntry('signatures.list'),
	'signatures.sendReminders': ilovepdfSchemaEntry('signatures.sendReminders'),
	'signatures.void': ilovepdfSchemaEntry('signatures.void'),
	'tasks.connect': ilovepdfSchemaEntry('tasks.connect'),
	'tasks.delete': ilovepdfSchemaEntry('tasks.delete'),
	'tasks.download': ilovepdfSchemaEntry('tasks.download'),
	'tasks.get': ilovepdfSchemaEntry('tasks.get'),
	'tasks.getDownloadFilename': ilovepdfSchemaEntry('tasks.getDownloadFilename'),
	'tasks.list': ilovepdfSchemaEntry('tasks.list'),
	'tasks.process': ilovepdfSchemaEntry('tasks.process'),
	'tasks.start': ilovepdfSchemaEntry('tasks.start'),
	'tasks.startInRegion': ilovepdfSchemaEntry('tasks.startInRegion'),
	'webhooks.subscribe': ilovepdfSchemaEntry('webhooks.subscribe'),
	'webhooks.unsubscribe': ilovepdfSchemaEntry('webhooks.unsubscribe'),
} satisfies RequiredPluginEndpointSchemas<typeof ilovepdfEndpointsNested>;

export const ilovepdfEndpointMeta = {
	'files.delete': {
		riskLevel: 'destructive',
		description:
			"Removes one uploaded file from a task before it is processed, by its `server_filename` from files.upload. tasks.process then runs without it; the file can't be restored.",
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			"Uploads a file to a task, the second step after tasks.start. Send the file's content as `file`, or a public URL as `cloud_file` for iLovePDF to download. Corsair reads at most 50 MB from `file` (content, or a URL Corsair downloads itself); send a larger file as `cloud_file` or in chunks (`chunk`, `chunks`, in order, starting at 0). The answer's `server_filename` goes in tasks.process `files`.",
	},
	'signatures.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint is used to create a signature request > Note: Signature works in a different way than the other tools, it does have an Start and > Upload, but not a Process or Download, so, before creating a Signature, the following steps > must be done (please consider that all the files must be a PDF\\*): > > 1. Call the tasks.start with the tool `sign` (tool `sign`). > 2. files.upload the needed files for that signature. > > \\* With the exception that you can upload a brand logo file.',
	},
	'signatures.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a signature request: its status changes to `deleted` and all its files (original, signed and audit trail) are removed from our servers. It can be called at any time, also while the request is in progress. Receivers are not notified and the credits are not refunded — to cancel an in-progress request and get the credits back, use signatures.void instead. A `signature.deleted` webhook event is sent.',
	},
	'signatures.downloadAudit': {
		riskLevel: 'read',
		description:
			'It downloads the audit PDF file. > Note: The signature request status must be `completed`. > Note: Call tasks.start (tool `sign`) and send the `server` it assigned.',
	},
	'signatures.downloadOriginal': {
		riskLevel: 'read',
		description:
			'It downloads the original files. It returns a PDF file if a single file was uploaded. Otherwise a zip file with all uploaded files is returned. > Note: Call tasks.start (tool `sign`) and send the `server` it assigned.',
	},
	'signatures.downloadSigned': {
		riskLevel: 'read',
		description:
			'It downloads the signed files. It returns a PDF file if a single file was uploaded. Otherwise a zip file with all uploaded files is returned. > Note: If the Signature request status is different from `completed`, the call to this > API will not return any files and it will yield an HTTP status code `400` > Note: Call tasks.start (tool `sign`) and send the `server` it assigned.',
	},
	'signatures.extendExpiration': {
		riskLevel: 'write',
		description:
			'Increase the number of days in order to prevent the request from expiring and give receivers extra time to perform remaining actions.',
	},
	'signatures.fixReceiverEmail': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to correct the receiver's email address in the event that the email was not delivered to a valid email address.",
	},
	'signatures.fixSignerPhone': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to correct the signers's mobile number in the event that the SMS was not delivered to a valid mobile number. > Note: Only applicable to receivers of type `signer`.",
	},
	'signatures.get': {
		riskLevel: 'read',
		description:
			'Returns a signature request: its status (`draft`, `sent`, `completed`, `void`, `declined`, `expired`), files, settings and receivers. The same object signature webhooks carry.',
	},
	'signatures.getReceiver': {
		riskLevel: 'read',
		description:
			"Returns one receiver of a signature request (a signer, validator or witness): name, email, phone, type, status and whether it needs an email or phone fix. `receiver_token_requester` is the receiver's `token_requester` from signatures.get; iLovePDF asks that it isn't shared outside your systems.",
	},
	'signatures.list': {
		riskLevel: 'read',
		description:
			"Lists the project's signature requests, `per-page` at a time (1 to 100, default 20) from `page` 0. They come oldest first by default (`sort_field` `created`, `sort_direction` `asc`); pass `sort_direction: 'desc'` for the newest first. `text` searches file names and receiver names and emails; `status` filters by one or more statuses. The answer headers carry the totals, which this operation doesn't return, so read pages until one comes back short.",
	},
	'signatures.sendReminders': {
		riskLevel: 'destructive',
		description:
			"When this endpoint is called, sends an email reminder to the receivers that did not finished its action. It is only available if the following conditions are met: - The signature status is `sent` - Signature mode is `multiple`. If you created the signature request from the API, then this value is always set to `multiple` > Note: There is a daily limit of 2 calls Reminders are only sent to signers and validators that haven't finished their action yet.",
	},
	'signatures.void': {
		riskLevel: 'destructive',
		description:
			'It voids a signature that it is currently in progress. Once voided, it will not be accessible for any receiver of the request.',
	},
	'tasks.connect': {
		riskLevel: 'write',
		description:
			"Starts a task with another tool on the results of a finished task, so the files don't have to be uploaded again. The answer has the new `task` and `files`, a map from each `server_filename` to its `filename` (not a list): turn its entries into tasks.process `files` (`[{ server_filename, filename }]`). The new task then works like any other: add or remove files, then process it.",
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			"All tasks and their related files are deleted after two hours of being processed. However, if you need to delete the task and all related files immediately, you can do so by sending a DELETE request to tasks.delete. When deleting a task, you'll get the `TaskDeleted` status in the response, but if the previous status was `TaskWaiting` the response will contain a `UploadDeleted`. If called again, it will throw the error `TaskNotFound` in the following requests.",
	},
	'tasks.download': {
		riskLevel: 'read',
		description:
			'Download the output files for the given task. If there is only one output file, it is served directly. If there is more than one file, they are served in a compressed ZIP folder. If there is more than one processed file, there will be multiple output files for every processed file. The ZIP will contain a folder for every processed file.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Send periodic GET calls to tasks.get to know the status of that task and if it has been completed (for example when the Process request was sent with `webhook` equal to *empty string*).',
	},
	'tasks.getDownloadFilename': {
		riskLevel: 'read',
		description:
			'Returns the name of the file that tasks.download will serve for the task (the output file, or the ZIP name when there are several), so you can name the file before downloading it.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'The /task resource gives information about processed tasks and the metadata related of their uploaded and result files. iLovePDF asks for the project secret key in the body of this call; Corsair sends the stored one, so the input has only the filters. When no task matches, iLovePDF answers with the plain string "Sorry, no tasks to show." and Corsair returns an empty list.',
	},
	'tasks.process': {
		riskLevel: 'destructive',
		description:
			"Once the files are uploaded for the Task, this resource initiates the processing of all files. In the request, you must specify which files you want to process from the uploaded ones in Step 2 (Upload). This means that you can request to process fewer files than the uploaded ones. If some files have an error while processing, you can check their status in the table of File Status Types (`FileStatus`). If the error is WrongPassword the response will throw a 400 error. However, the Task Status would be kept as TaskWaiting so you can try to resend the request to process files using the required passwords. When sending the request, you need to wait until the process is finished. However, if you don't want to wait, you can use the `webhook` parameter. The request body is made of the common parameters (`ProcessBase`) plus the extra parameters of the selected `tool`. ## File status types | Status | Meaning | |---|---| | FileSuccess | This file has been processed successfully. | | FileWaiting | This file is waiting to be processed. | | WrongPassword | This file has not been processed because needed a password and was not provided or incorrect. | | TimeOut | This file has not been processed correctly because it took more than your time limit to process it. | | ServerFileNotFound | This file has not been processed because has not been found in the server. | | DamagedFile | This file has not been processed because it was damaged or we were unable to read it. | | NoImages | This file has not been processed because we couldn't find any images to extract. Maybe there are vectors? | | NoImagesPagesConverted | PDF to JPG in `extract` mode: no images to extract, so the pages were converted to images instead. The file is processed and the task includes this warning. | | OutOfRange | This file has not been processed because some of the ranges do not match the number of pages. | | NonConformant | PDF file validation has not passed against PDF/A conformance provided. | | UnknownError | Unknown Error. |.",
	},
	'tasks.start': {
		riskLevel: 'write',
		description:
			"Starts a task for one `tool` and returns its `task` id and the `server` that handles it; every later call for the task (files.upload, tasks.process, tasks.download) goes to that server. The task runs in iLovePDF's default region; tasks.startInRegion picks one. Starting a task spends no credits, but an open task counts toward the open-task limit until it is processed or deleted. Signature requests start with the tool `sign`.",
	},
	'tasks.startInRegion': {
		riskLevel: 'write',
		description:
			'Same as tasks.start, in the region (jurisdiction) where the files are uploaded and processed: `eu`, `us`, `ca`, `fr`, `de`, `pl`, `in` or `sg`.',
	},
	'webhooks.subscribe': {
		riskLevel: 'destructive',
		description:
			"Sends the given event type to `url`: from then on iLovePDF posts that event's task or signature data (file names, signer names and emails) to the URL, unsigned. If the URL is already subscribed it is reused and the event is added to it. Up to 3 active webhooks per event type. webhooks.unsubscribe stops it.",
	},
	'webhooks.unsubscribe': {
		riskLevel: 'destructive',
		description:
			'Stops sending the given event type to `url`. When the URL has no events left, the webhook is removed from your account. Always returns `204`, also when there was no such subscription.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ilovepdfEndpointsNested>;
