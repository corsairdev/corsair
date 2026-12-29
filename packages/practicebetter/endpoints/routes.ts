import type { Route } from '../transport';

// https://api-docs.practicebetter.io
export const routes = {
	'clientPackages.list': {
		method: 'GET',
		path: '/consultant/packages/instances',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'expired',
			'limit',
			'packages',
			'records',
			'status',
		],
		riskLevel: 'read',
		description:
			'List the packages clients have, the newest first, cancelled ones too.',
	},
	'clientPackages.create': {
		method: 'POST',
		path: '/consultant/packages/instances',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give a client a package. It is confirmed at once and unpaid, and no invoice is made. The client is enrolled in the programs of the package. notify decides whether they are told. The automations of the account can send the client messages, forms or tasks.',
	},
	'clientPackages.get': {
		method: 'GET',
		path: '/consultant/packages/instances/{instanceId}',
		riskLevel: 'read',
		description:
			'Get one package of a client with its sessions, programs and payment status.',
	},
	'clientPackages.delete': {
		method: 'DELETE',
		path: '/consultant/packages/instances/{instanceId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete the package of a client. Its sessions, invoices, program enrollments and recurring payments go on, so recurring payments are still charged. The account owner can bring it back in Practice Better for 60 days. Your regulator may require you to keep this record.',
	},
	'clientPackages.cancel': {
		method: 'POST',
		path: '/consultant/packages/instances/{instanceId}/cancel',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Cancel the package of a client. The client is always told, and there is no way to leave that out. The record stays as cancelled.',
	},
	'clients.updateTags': {
		method: 'PUT',
		path: '/consultant/taggables',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add, remove or replace the tags of a client. Tags can decide which team members see the client, and other automations use them. set and removeall take away every tag there.',
	},
	'clients.list': {
		method: 'GET',
		path: '/consultant/records',
		query: [
			'after_id',
			'before_id',
			'child',
			'client',
			'details',
			'limit',
			'modified_eq',
			'modified_gte',
			'modified_lte',
			'status',
		],
		riskLevel: 'read',
		description:
			'List client records, the newest first. Prospective clients are left out unless status asks for pendingcreate. There is no search by name or email: page through and compare.',
	},
	'clients.create': {
		method: 'POST',
		path: '/consultant/records',
		body: 'json',
		fixed: {
			sendInvitation: false,
			sendNutriQ: false,
			sendNutriQv2: false,
			sendWellnessQuestionnaire: false,
		},
		riskLevel: 'write',
		description:
			'Add a client without sending anything. The email address must not belong to another client, unless parentRecordId makes this the record of a family member. The client counts toward the limit of the subscription. For an invitation by email use clients.createAndInvite.',
	},
	'clients.createAndInvite': {
		method: 'POST',
		path: '/consultant/records',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a client and email them: an invitation to the client portal, forms to fill in, or both.',
	},
	'clients.get': {
		method: 'GET',
		path: '/consultant/records/{recordId}',
		riskLevel: 'read',
		description:
			'Get one client record with contact details, insurance and tags.',
	},
	'clients.update': {
		method: 'PUT',
		path: '/consultant/records/{recordId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, address, notes and other personal details of a client. What you leave out stays. A text you give, such as notes, replaces the whole text there: read clients.get first to add to it. For the email address, mobile phone, contacts, healthcare providers and insurance use clients.updateContacts.',
	},
	'clients.updateContacts': {
		method: 'PUT',
		path: '/consultant/records/{recordId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the email address or mobile phone of a client, or the lists of contacts, healthcare providers and insurance. Invoices, forms and reminders go to the new email address, and session reminders by text to the new mobile phone. A list you give replaces the whole list there, so read clients.get first and send every entry you want to keep.',
	},
	'clients.setPortalAccess': {
		method: 'PUT',
		path: '/consultant/records/{recordId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let a client into the client portal, or shut them out. Shut out, they lose access at once and cannot join telehealth sessions there, and most messages may stop. A payment plan goes on charging them, they still get forms, and they can still book on a public booking page. Their data stays, and Practice Better does not tell them.',
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/consultant/records/{recordId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete a client with everything that belongs to them: sessions, invoices, packages, forms, files, notes and chats. Upcoming sessions are cancelled. Settle open invoices and packages before. It runs in the background. The account owner can bring it back in Practice Better for 60 days. Your regulator may require you to keep this record. To keep the data and only close the access, use clients.setPortalAccess.',
	},
	'sessions.listSlots': {
		method: 'GET',
		path: '/consultant/availability/slots',
		query: ['as_consultant', 'day', 'location', 'package', 'serviceId', 'type'],
		empty: true,
		riskLevel: 'read',
		description:
			'List the open times of a consultant for one service, in the 31 days from day. Times are in UTC. null means that there are none.',
	},
	'consultants.getProfile': {
		method: 'GET',
		path: '/consultant/profile',
		query: ['as_consultant'],
		riskLevel: 'read',
		description:
			'Get the account, profile and settings of a consultant. Without as_consultant it is the owner of the key.',
	},
	'consultants.updateProfile': {
		method: 'PUT',
		path: '/consultant/profile/basic',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, title, biography, designations, time zone or default currency of a consultant. Clients see most of it on the public booking page at once. What you leave out stays.',
	},
	'consultants.updateSocialLinks': {
		method: 'PUT',
		path: '/consultant/profile/social',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the social media names on the public profile of a consultant. What you leave out stays.',
	},
	'consultants.updateAvailability': {
		method: 'PUT',
		path: '/consultant/profile/availability',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the rules for when clients can book a consultant: out of office, limits, notice and buffers. It counts for bookings at once. What you leave out stays.',
	},
	'consultants.updateBookingSettings': {
		method: 'PUT',
		path: '/consultant/profile/booking',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change cancellation rules, no-show fees, calendar options and the reminders clients get. It counts for clients at once. What you leave out stays, and a group of values you give replaces the one there. Booking pages are edited in Practice Better.',
	},
	'consultants.updatePrintSettings': {
		method: 'PUT',
		path: '/consultant/profile/print',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change how PDFs of notes, forms, protocols and invoices look. What you leave out stays.',
	},
	'consultants.updateProtocolSettings': {
		method: 'PUT',
		path: '/consultant/profile/protocols',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose whether supplements in a protocol are added to the favorites of the consultant.',
	},
	'consultants.updateWebAnalytics': {
		method: 'PUT',
		path: '/consultant/profile/webanalytics',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the Google Analytics or Facebook Pixel id of the public booking page. Visits to the page, and for Google the client portal too, are then reported to that company. What you leave out stays.',
	},
	'dietLifestyle.get': {
		method: 'GET',
		path: '/consultant/dietlifestyle/{recordId}',
		empty: true,
		riskLevel: 'read',
		description:
			'Get the diet and lifestyle profile of a client. null means there is none yet.',
	},
	'dietLifestyle.create': {
		method: 'POST',
		path: '/consultant/dietlifestyle/{recordId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add the diet and lifestyle profile of a client. Each client can have one.',
	},
	'dietLifestyle.update': {
		method: 'PUT',
		path: '/consultant/dietlifestyle/{recordId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change answers in the diet and lifestyle profile of a client. What you leave out stays, and null clears an answer. A text you give replaces the whole text there, such as all dietary restrictions. Read dietLifestyle.get first and send all of it.',
	},
	'formRequests.list': {
		method: 'GET',
		path: '/consultant/formrequests',
		query: [
			'after_id',
			'before_id',
			'completed',
			'consultants',
			'created_eq',
			'created_gte',
			'created_lte',
			'limit',
			'records',
		],
		riskLevel: 'read',
		description:
			'List the forms that were sent to clients, the newest first, with whether they were filled in.',
	},
	'formRequests.send': {
		method: 'POST',
		path: '/consultant/formrequests',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Send forms to clients. Each gets one message with a link to all of them, also without access to the client portal. Name the clients in one way: clientRecordId, clientRecordIds or clientRecords. tagIds in clientRecords reaches everyone with one of the tags. Practice Better does not say when it fails for a single client, so check formRequests.list. An errorCode in the reply means that a form of a connected service was not sent.',
	},
	'formRequests.get': {
		method: 'GET',
		path: '/consultant/formrequests/{requestId}',
		riskLevel: 'read',
		description:
			'Get a completed form with the answers. A form the client has not finished cannot be read.',
	},
	'formRequests.download': {
		method: 'GET',
		path: '/consultant/formrequests/{requestId}',
		query: ['alt', 'notes'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Download a completed form as a PDF or spreadsheet, or the signature on it as an image.',
	},
	'forms.list': {
		method: 'GET',
		path: '/consultant/forms',
		query: ['after_id', 'before_id', 'limit', 'team_for'],
		riskLevel: 'read',
		description:
			'List forms, waivers, quizzes and attachments. formRequests.send needs an id from here.',
	},
	'insuranceClaims.list': {
		method: 'GET',
		path: '/consultant/insurance/cms1500',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'date_eq',
			'date_gte',
			'date_lte',
			'limit',
			'records',
			'submissionstatus',
		],
		riskLevel: 'read',
		description: 'List insurance claims (CMS-1500 forms), the newest first.',
	},
	'insuranceClaims.get': {
		method: 'GET',
		path: '/consultant/insurance/cms1500/{formId}',
		riskLevel: 'read',
		description:
			'Get one insurance claim (CMS-1500 form). Amounts are in cents.',
	},
	'insuranceClaims.download': {
		method: 'GET',
		path: '/consultant/insurance/cms1500/{formId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download an insurance claim as a PDF or as plain text.',
	},
	'invoices.list': {
		method: 'GET',
		path: '/consultant/payments/invoices',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'invoicedate_eq',
			'invoicedate_gte',
			'invoicedate_lte',
			'limit',
			'paymentstatus',
			'records',
		],
		riskLevel: 'read',
		description:
			'List invoices, the newest first, drafts too. Archived invoices are left out. Amounts are in cents.',
	},
	'invoices.get': {
		method: 'GET',
		path: '/consultant/payments/invoices/{invoiceId}',
		riskLevel: 'read',
		description:
			'Get one invoice with lines, payments and refunds. Amounts are in cents.',
	},
	'invoices.download': {
		method: 'GET',
		path: '/consultant/payments/invoices/{invoiceId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download an invoice as a PDF.',
	},
	'journalEntries.list': {
		method: 'GET',
		path: '/user/journalentries',
		query: [
			'after_id',
			'before_id',
			'entrydate_eq',
			'entrydate_gte',
			'entrydate_lte',
			'journals',
			'limit',
			'records',
			'types',
		],
		empty: true,
		riskLevel: 'read',
		description:
			'List what clients wrote or tracked in their journals: food, mood, sleep, activity and data from devices. Give the clients in records. null means that there is nothing.',
	},
	'labRequests.list': {
		method: 'GET',
		path: '/consultant/labrequests',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'created_eq',
			'created_gte',
			'created_lte',
			'limit',
			'records',
			'requeststatus',
		],
		riskLevel: 'read',
		description:
			'List lab requests, the newest first, with those from connected labs. For Rupa labs only the PDF results are given.',
	},
	'labRequests.get': {
		method: 'GET',
		path: '/consultant/labrequests/{labRequestId}',
		riskLevel: 'read',
		description: 'Get one lab request with its results.',
	},
	'labRequests.getAttachment': {
		method: 'GET',
		path: '/consultant/labrequests/{labRequestId}/attachments/{itemId}',
		riskLevel: 'read',
		description: 'Get the name, type and size of a file on a lab request.',
	},
	'labRequests.downloadAttachment': {
		method: 'GET',
		path: '/consultant/labrequests/{labRequestId}/attachments/{itemId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a file on a lab request, such as the results.',
	},
	'bloodMeasurements.list': {
		method: 'GET',
		path: '/consultant/measurements/{recordId}/blood',
		query: [
			'after_id',
			'before_id',
			'entrydate_eq',
			'entrydate_gte',
			'entrydate_lte',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the blood measurements of a client, the newest first. Values that were not measured are left out.',
	},
	'bloodMeasurements.create': {
		method: 'POST',
		path: '/consultant/measurements/{recordId}/blood',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Add blood measurements for one day. Practice Better would overwrite an entry of the same day, so the plugin looks first and refuses when there is one. An entry that is saved in the same moment can still be overwritten.',
	},
	'bloodMeasurements.update': {
		method: 'PUT',
		path: '/consultant/measurements/{recordId}/blood',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Change values in an entry of blood measurements. What you leave out stays, and null removes a value. An entry without any value left is deleted by Practice Better, so that is refused.',
	},
	'bloodMeasurements.delete': {
		method: 'DELETE',
		path: '/consultant/measurements/{recordId}/blood',
		query: ['measurementsId'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an entry of blood measurements. Your regulator may require you to keep this record.',
	},
	'bloodMeasurements.get': {
		method: 'GET',
		path: '/consultant/measurements/{recordId}/blood/{measurementsId}',
		riskLevel: 'read',
		description:
			'Get one entry of blood measurements. Give current as measurementsId for the latest.',
	},
	'bodyMeasurements.list': {
		method: 'GET',
		path: '/consultant/measurements/{recordId}/body',
		query: [
			'after_id',
			'before_id',
			'entrydate_eq',
			'entrydate_gte',
			'entrydate_lte',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the body measurements and vitals of a client, the newest first. Values that were not measured are left out.',
	},
	'bodyMeasurements.create': {
		method: 'POST',
		path: '/consultant/measurements/{recordId}/body',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Add body measurements and vitals for one day. Practice Better would overwrite an entry of the same day, so the plugin looks first and refuses when there is one. An entry that is saved in the same moment can still be overwritten.',
	},
	'bodyMeasurements.update': {
		method: 'PUT',
		path: '/consultant/measurements/{recordId}/body',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Change values in an entry of body measurements and vitals. What you leave out stays, and null removes a value. An entry without any value left is deleted by Practice Better, so that is refused.',
	},
	'bodyMeasurements.delete': {
		method: 'DELETE',
		path: '/consultant/measurements/{recordId}/body',
		query: ['measurementsId'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an entry of body measurements and vitals. Your regulator may require you to keep this record.',
	},
	'bodyMeasurements.get': {
		method: 'GET',
		path: '/consultant/measurements/{recordId}/body/{measurementsId}',
		riskLevel: 'read',
		description:
			'Get one entry of body measurements and vitals. Give current as measurementsId for the latest.',
	},
	'files.get': {
		method: 'GET',
		path: '/consultant/media/{itemId}',
		query: ['as_consultant'],
		riskLevel: 'read',
		description:
			'Get the name, type and size of a file. Ids of files are in the records they belong to.',
	},
	'files.download': {
		method: 'GET',
		path: '/consultant/media/{itemId}',
		query: ['alt', 'as_consultant'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Download a file. Ids of files are in the records they belong to.',
	},
	'medicalHistory.get': {
		method: 'GET',
		path: '/consultant/medicalhistory/{recordId}',
		empty: true,
		riskLevel: 'read',
		description:
			'Get the medical history of a client with conditions, allergies, medications and supplements. null means there is none yet.',
	},
	'medicalHistory.create': {
		method: 'POST',
		path: '/consultant/medicalhistory/{recordId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add the medical history of a client. Each client can have one.',
	},
	'medicalHistory.update': {
		method: 'PUT',
		path: '/consultant/medicalhistory/{recordId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change parts of the medical history of a client. What you leave out stays, and null clears a part. A text you give replaces the whole text there, such as all allergies, conditions or medications. Read medicalHistory.get first and send all of it. diagnosisCodes replaces the whole list. Prescriptions and allergies that came from another system stay as they are.',
	},
	'healthProducts.list': {
		method: 'GET',
		path: '/consultant/medicalhistory/{recordId}/healthproducts',
		riskLevel: 'read',
		description:
			'List the medications and supplements of a client, in medicationProducts and supplementProducts.',
	},
	'healthProducts.create': {
		method: 'POST',
		path: '/consultant/medicalhistory/{recordId}/healthproducts',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a medication or supplement to the record of a client. It is a note about what they take, not a prescription. The reply is its id.',
	},
	'healthProducts.update': {
		method: 'PUT',
		path: '/consultant/medicalhistory/{recordId}/healthproducts',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Replace a medication or supplement on the record of a client. Everything you leave out is cleared, so look at healthProducts.list first. A save has no fields for dosage, form, route, dose, time of day and treated conditions and would clear them. So an entry that has one of them is refused: change that one in Practice Better.',
	},
	'healthProducts.delete': {
		method: 'DELETE',
		path: '/consultant/medicalhistory/{recordId}/healthproducts/{productId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a medication or supplement from the record of a client. To say that they stopped taking it, set endDate with healthProducts.update, or in Practice Better when the entry has a dosage. Your regulator may require you to keep this record.',
	},
	'programs.list': {
		method: 'GET',
		path: '/consultant/courses',
		query: ['after_id', 'before_id', 'consultants', 'limit', 'team_for'],
		riskLevel: 'read',
		description: 'List programs, drafts and archived ones too.',
	},
	'programs.get': {
		method: 'GET',
		path: '/consultant/courses/{courseId}',
		riskLevel: 'read',
		description: 'Get one program with the content of its modules.',
	},
	'programs.listForClient': {
		method: 'GET',
		path: '/consultant/courses/enrollments/{recordId}',
		query: ['after_id', 'before_id', 'consultants', 'limit'],
		riskLevel: 'read',
		description: 'List the programs one client is enrolled in.',
	},
	'programs.listEnrollments': {
		method: 'GET',
		path: '/consultant/courses/{courseId}/enrollments',
		query: ['after_id', 'before_id', 'limit', 'q'],
		riskLevel: 'read',
		description:
			'List who is enrolled in a program, the newest first, archived enrollments too.',
	},
	'programs.enroll': {
		method: 'POST',
		path: '/consultant/courses/{courseId}/enrollments',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Enroll clients in a program. They get its welcome email if it has one, and its modules by its schedule. Name them with clientRecordIds or clientRecords, not both. tagIds enrolls everyone with one of the tags. Clients who are in it already are skipped. More than 20 are done in the background, and a client it fails for is not named, so check programs.listEnrollments.',
	},
	'programs.unenroll': {
		method: 'DELETE',
		path: '/consultant/courses/{courseId}/enrollments',
		query: [
			'purge',
			'purgechat',
			'purgechatmessages',
			'purgesessionenrollments',
			'recordId',
		],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take one client out of a program. The enrollment is deleted, and they can no longer open its modules. Forms, tasks, protocols and chat messages stay unless you ask for more.',
	},
	'programs.getEnrollment': {
		method: 'GET',
		path: '/consultant/courses/{courseId}/enrollments/{recordId}',
		riskLevel: 'read',
		description:
			'Get the progress of one client in a program, with the modules, forms and protocols they were given.',
	},
	'protocols.list': {
		method: 'GET',
		path: '/consultant/protocols',
		query: ['after_id', 'before_id', 'consultants', 'limit', 'records'],
		riskLevel: 'read',
		description:
			'List protocols, the newest first, drafts and archived ones too. The recommendations are left out here.',
	},
	'protocols.get': {
		method: 'GET',
		path: '/consultant/protocols/{protocolId}',
		riskLevel: 'read',
		description:
			'Get one protocol with its food, supplement and lifestyle recommendations.',
	},
	'protocols.download': {
		method: 'GET',
		path: '/consultant/protocols/{protocolId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a protocol as a PDF.',
	},
	'protocols.getAttachment': {
		method: 'GET',
		path: '/consultant/protocols/{protocolId}/attachments/{itemId}',
		riskLevel: 'read',
		description: 'Get the name, type and size of a file on a protocol.',
	},
	'protocols.downloadAttachment': {
		method: 'GET',
		path: '/consultant/protocols/{protocolId}/attachments/{itemId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a file on a protocol.',
	},
	'reference.listProvinces': {
		method: 'GET',
		path: '/geography/provinces',
		query: ['countryCode'],
		riskLevel: 'read',
		description:
			'List the provinces of Canada and the states of the US with their codes. Territories are left out.',
	},
	'reports.getInsuranceClaims': {
		method: 'POST',
		path: '/consultant/reports/insurance/claims',
		body: 'json',
		riskLevel: 'read',
		description:
			'Add up the insurance claims of a period that were sent to a connected clearinghouse. The period is about the first day of service, not the day of the claim.',
	},
	'reports.getPaymentHistory': {
		method: 'POST',
		path: '/consultant/reports/billing/paymenthistory',
		body: 'json',
		riskLevel: 'read',
		description:
			'Add up the payments of a period in one currency, with each payment. Refunds of those payments count, whenever they were made. Amounts are in cents.',
	},
	'reports.getStatement': {
		method: 'POST',
		path: '/consultant/reports/billing/statement',
		body: 'json',
		riskLevel: 'read',
		description:
			'List payments, refunds and write-offs of a period in one currency, the oldest first. Net is what is left after refunds and write-offs. Amounts are in cents.',
	},
	'reports.getSalesTax': {
		method: 'POST',
		path: '/consultant/reports/billing/salestax',
		body: 'json',
		riskLevel: 'read',
		description:
			'Add up the sales tax on the invoices of a period in one currency, by invoice date, paid or not. Amounts are in cents.',
	},
	'services.list': {
		method: 'GET',
		path: '/consultant/services',
		query: ['after_id', 'before_id', 'limit', 'team_for'],
		riskLevel: 'read',
		description:
			'List the services people can book. sessions.book and sessions.listSlots need an id from here.',
	},
	'packages.list': {
		method: 'GET',
		path: '/consultant/packages',
		query: ['after_id', 'before_id', 'limit'],
		riskLevel: 'read',
		description:
			'List the packages you sell. clientPackages.create needs an id from here.',
	},
	'sessionNotes.list': {
		method: 'GET',
		path: '/consultant/sessionnotes',
		query: [
			'after_id',
			'before_id',
			'completion',
			'consultants',
			'date_eq',
			'date_gte',
			'date_lte',
			'limit',
			'records',
		],
		riskLevel: 'read',
		description: 'List session notes, the newest first, drafts included.',
	},
	'sessionNotes.get': {
		method: 'GET',
		path: '/consultant/sessionnotes/{notesId}',
		riskLevel: 'read',
		description: 'Get one session note with its text.',
	},
	'sessionNotes.download': {
		method: 'GET',
		path: '/consultant/sessionnotes/{notesId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a session note as a PDF.',
	},
	'sessions.list': {
		method: 'GET',
		path: '/consultant/sessions',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'date_eq',
			'date_gte',
			'date_lte',
			'group',
			'limit',
			'records',
			'services',
		],
		riskLevel: 'read',
		description:
			'List sessions: one-on-one and group, past and future, cancelled ones too. They come by the date they were made, not by the date they take place, so filter with date_gte and date_lte.',
	},
	'sessions.book': {
		method: 'POST',
		path: '/consultant/sessions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Book a one-on-one session on the calendar of a consultant. notify decides whether the client is told, and only a client who was invited hears of it. The automations of the account can send the client messages, forms or tasks. Group services are not supported.',
	},
	'sessions.get': {
		method: 'GET',
		path: '/consultant/sessions/{sessionId}',
		query: ['recordId'],
		riskLevel: 'read',
		description:
			'Get one session. For a group session give recordId to get the notes of that client.',
	},
	'sessions.delete': {
		method: 'DELETE',
		path: '/consultant/sessions/{sessionId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a session from the record, with its video meeting. A group session goes for everybody in it. Nobody is told. Of a series only this session goes. Your regulator may require you to keep this record. To keep a trace of it, use sessions.cancel.',
	},
	'sessions.cancel': {
		method: 'POST',
		path: '/consultant/sessions/{sessionId}/cancel',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Cancel a one-on-one session. It stays in the record as cancelled, and its video meeting and reminders go. notify decides whether the client is told. Group sessions are not supported.',
	},
	'sessions.reschedule': {
		method: 'PUT',
		path: '/consultant/sessions/{sessionId}/date',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Move a one-on-one session, or change how long it takes. The client is told when the session is now or in the future, and a confirmation they gave is lost. A session of a series leaves the series.',
	},
	'superbills.list': {
		method: 'GET',
		path: '/consultant/insurance/superbills',
		query: [
			'after_id',
			'before_id',
			'consultants',
			'date_eq',
			'date_gte',
			'date_lte',
			'limit',
			'records',
		],
		riskLevel: 'read',
		description: 'List superbills, the newest first.',
	},
	'superbills.get': {
		method: 'GET',
		path: '/consultant/insurance/superbills/{billId}',
		riskLevel: 'read',
		description:
			'Get one superbill with diagnosis codes and charges. Amounts are in cents.',
	},
	'superbills.download': {
		method: 'GET',
		path: '/consultant/insurance/superbills/{billId}',
		query: ['alt'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a superbill as a PDF.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['after_id', 'before_id', 'limit'],
		riskLevel: 'read',
		description: 'List the tags of the account, the newest first.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a tag. If there is one with this name already, that one comes back. Letters, digits, spaces, dots, hyphens and underscores are kept.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{tagId}',
		riskLevel: 'read',
		description: 'Get one tag.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tagId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a tag for good and take it off every client. An automation can no longer add it. What becomes of automatic messages that go to people with this tag is not documented, so look at the automations first. A tag that decides what team members may see cannot be deleted.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/consultant/reminders/{reminderId}',
		query: ['recurring'],
		riskLevel: 'read',
		description: 'Get one task.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/consultant/reminders',
		query: [
			'after_id',
			'before_id',
			'completed',
			'consultants',
			'limit',
			'records',
			'type',
		],
		riskLevel: 'read',
		description: 'List tasks for you or for clients, the newest first.',
	},
	'consultants.list': {
		method: 'GET',
		path: '/company/administration/members',
		riskLevel: 'read',
		description:
			'List the practitioners and assistants of the practice, those without access too.',
	},
	'reference.listTimeZones': {
		method: 'GET',
		path: '/timezones',
		riskLevel: 'read',
		description:
			'List the time zone names Practice Better takes, such as Eastern Standard Time.',
	},
	'webhooks.listDeliveries': {
		method: 'GET',
		path: '/webhooks/delivery',
		query: [
			'endDate',
			'eventType',
			'maxAttempts',
			'minAttempts',
			'page',
			'pageSize',
			'startDate',
			'status',
			'subscriptionId',
		],
		riskLevel: 'read',
		description:
			'List what was sent to webhooks, the newest first, with the status and what went wrong.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks/subscription',
		query: ['eventType', 'isActive', 'status'],
		riskLevel: 'read',
		description:
			'List webhooks with their events and state. Of each address only the server is shown.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks/subscription',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send events about clients, sessions, invoices and more to an address. Practice Better first asks the address with a GET, and it has to repeat challenge and give a timestamp. plaintextSigningSecret signs the events and is shown only here. The same address with the same events gives back the webhook that is there, without a secret.',
	},
	'webhooks.listEventTypes': {
		method: 'GET',
		path: '/webhooks/subscription/event/types',
		riskLevel: 'read',
		description: 'List the event names webhooks.create takes, by group.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/subscription/{subscriptionId}',
		riskLevel: 'read',
		description: 'Get one webhook. Of its address only the server is shown.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/subscription/{subscriptionId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook with its secret. Its address gets no more events.',
	},
} as const satisfies Record<string, Route>;
