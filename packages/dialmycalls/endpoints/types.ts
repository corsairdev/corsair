import { z } from 'zod';

const uuid = z.string().uuid();
const requiredString = z.string();
const timestamp = z.string();
const emptyInput = z.object({}).strict();

// DialMyCalls documents Range as `records=start-end` and caps each request at 100 records.
const range = z
	.string()
	.regex(/^records=(\d+)-(\d+)$/)
	.superRefine((value, context) => {
		const match = /^records=(\d+)-(\d+)$/.exec(value);
		if (!match) return;
		const start = Number(match[1]);
		const end = Number(match[2]);
		if (start < 1 || end < start || end - start + 1 > 100) {
			context.addIssue({
				code: 'custom',
				message: 'Range must request 1-100 records',
			});
		}
	});
const pagedInput = { range: range.optional() };

const contactAttributes = z
	.object({
		phone: requiredString,
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		email: z.string().optional(),
	})
	.strict();

const recordAddMessage = z
	.object({
		gender: z.enum(['M', 'F']),
		message: z.literal('record').optional(),
	})
	.strict();
const pttAddMessage = z
	.object({
		gender: z.enum(['M', 'F']),
		message: z.enum(['pttmessage', 'pttmessage2', 'pttmessage3']).optional(),
	})
	.strict();
const pollingAddMessage = z
	.object({
		gender: z.enum(['M', 'F']),
		message: z.literal('polling').optional(),
	})
	.strict();
const optOutAddMessage = z
	.object({
		gender: z.enum(['M', 'F']),
		message: z.literal('optnotreceive').optional(),
		when: z.enum(['beginning', 'end']).optional(),
	})
	.strict();
const listenAddMessage = z
	.object({
		gender: z.enum(['M', 'F']),
		message: z.literal('repeat').optional(),
	})
	.strict();

const callAddOn = z.discriminatedUnion('type', [
	z
		.object({
			type: z.literal('record'),
			add_message: recordAddMessage.optional(),
		})
		.strict(),
	z
		.object({
			type: z.literal('ptt'),
			callerid_id: uuid,
			ringtone: z
				.enum([
					'elevator_music',
					'caribbean_music',
					'classical_music',
					'digital_ringing',
					'old_phone_ringing',
					'goofy_music',
				])
				.optional(),
			cpm: z.number().int().optional(),
			add_message: pttAddMessage.optional(),
		})
		.strict(),
	z
		.object({
			type: z.literal('polling'),
			// The reference calls this a list but does not publish an item object; the official SDK models its items as strings.
			options: z.array(z.string()).optional(),
			add_message: pollingAddMessage.optional(),
		})
		.strict(),
	z
		.object({
			type: z.literal('optout'),
			add_message: optOutAddMessage.optional(),
		})
		.strict(),
	z
		.object({
			type: z.literal('listen'),
			add_message: listenAddMessage.optional(),
		})
		.strict(),
]);

const account = z
	.object({
		credits_available: z.number().optional(),
		created_at: timestamp.optional(),
	})
	.passthrough();
const callerId = z
	.object({
		id: uuid.optional(),
		name: z.string().optional(),
		phone: z.string().optional(),
		approved: z.boolean().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const accessAccount = z
	.object({
		id: uuid.optional(),
		name: z.string().optional(),
		email: z.string().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const callRecipient = z
	.object({
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		miscellaneous: z.string().optional(),
		email: z.string().optional(),
		phone: z.string().optional(),
		extension: z.string().optional(),
		status: z
			.enum([
				'live_answer',
				'vm',
				'busy',
				'no_answer',
				'dialing',
				'not_connected',
				'queued',
			])
			.optional(),
		duration: z.number().int().optional(),
		add_on: z
			.array(z.object({ type: z.string(), result: z.string() }).passthrough())
			.optional(),
		attempts: z.string().optional(),
		successful: z.boolean().optional(),
		called_at: timestamp.optional(),
	})
	.passthrough();
const groupReference = z.object({ id: uuid }).passthrough();
const contact = z
	.object({
		id: uuid.optional(),
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		miscellaneous: z.string().optional(),
		phone: z.string().optional(),
		extension: z.string().optional(),
		email: z.string().optional(),
		extra1: z.string().optional(),
		groups: z.array(groupReference).optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const group = z
	.object({
		id: uuid.optional(),
		name: z.string().optional(),
		contacts_count: z.number().int().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const keyword = z
	.object({
		id: uuid.optional(),
		keyword: z.string().optional(),
		status: z
			.enum(['active', 'pendingdelete', 'onhold', 'billingdecline'])
			.optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const recording = z
	.object({
		id: uuid.optional(),
		name: z.string().optional(),
		type: z.enum(['text', 'sound']).optional(),
		seconds: z.number().int().optional(),
		url: z.string().optional(),
		processed: z.boolean().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const callService = z
	.object({
		id: uuid.optional(),
		accessaccount_id: uuid.optional(),
		name: z.string().optional(),
		recording_id: uuid.optional(),
		pending_cancel: z.boolean().optional(),
		credit_cost: z.number().optional(),
		total_recipients: z.number().int().optional(),
		send_at: timestamp.optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const service = z
	.object({
		id: uuid.optional(),
		accessaccount_id: uuid.optional(),
		name: z.string().optional(),
		pending_cancel: z.boolean().optional(),
		credit_cost: z.number().optional(),
		total_recipients: z.number().int().optional(),
		send_at: timestamp.optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const textRecipient = z
	.object({
		firstname: z.string().optional(),
		lastname: z.string().optional(),
		email: z.string().optional(),
		phone: z.string().optional(),
		status: z
			.enum([
				'delivered',
				'undeliverable',
				'enroute',
				'unknown',
				'non_mobile',
				'queued',
			])
			.optional(),
		successful: z.boolean().optional(),
	})
	.passthrough();
const incomingText = z
	.object({
		id: uuid.optional(),
		from_number: z.string().optional(),
		to_number: z.string().optional(),
		message: z.string().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const vanityNumber = z
	.object({
		id: uuid.optional(),
		phone: z.string().optional(),
		status: z
			.enum(['active', 'onhold', 'billingdecline', 'pendingdelete'])
			.optional(),
		minutes_used: z.number().optional(),
		minutes_allowed: z.number().optional(),
		voicemails_new: z.number().int().optional(),
		voicemails_old: z.number().int().optional(),
		next_bill_date: z.string().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const vanityVoicemail = z
	.object({
		id: uuid.optional(),
		from_phone: z.string().optional(),
		url: z.string().optional(),
		duration: z.number().int().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const shortcode = z
	.object({
		id: uuid.optional(),
		shortcode: z.string().optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const doNotContact = z
	.object({
		id: uuid.optional(),
		phone: z.string().optional(),
		type: z.enum(['call', 'text']).optional(),
		created_at: timestamp.optional(),
		updated_at: timestamp.optional(),
	})
	.passthrough();
const identifier = z.object({ id: uuid }).passthrough();

const meta = z
	.object({
		result: z.literal('success'),
		status: z.number().int(),
		request_id: uuid,
	})
	.passthrough();

// The v2 object tables enumerate documented fields but do not declare closed response objects; retain provider-added fields.
const response = <T extends z.ZodType>(results: T) =>
	z.object({ results, meta }).passthrough();

export const DialMyCallsEndpointInputSchemas = {
	getAccount: emptyInput,
	addCallerId: z
		.object({ phone: requiredString, name: requiredString })
		.strict(),
	addUnverifiedCallerId: z
		.object({ phone: requiredString, name: requiredString })
		.strict(),
	verifyCallerId: z.object({ callerIdId: uuid, pin: requiredString }).strict(),
	getCallerId: z.object({ callerIdId: uuid }).strict(),
	updateCallerId: z.object({ callerIdId: uuid, name: requiredString }).strict(),
	deleteCallerId: z.object({ callerIdId: uuid }).strict(),
	listCallerIds: z.object(pagedInput).strict(),
	createCall: z
		.object({
			name: requiredString,
			callerid_id: uuid,
			recording_id: uuid,
			machine_recording_id: uuid.optional(),
			send_at: timestamp.optional(),
			send_immediately: z.boolean().optional(),
			use_amd: z.boolean().optional(),
			send_email: z.boolean().optional(),
			accessaccount_id: uuid.optional(),
			contacts: z.array(contactAttributes),
			add_ons: z.array(callAddOn).optional(),
		})
		.strict(),
	getCall: z.object({ callId: uuid }).strict(),
	cancelCall: z.object({ callId: uuid }).strict(),
	listCallRecipients: z.object({ callId: uuid, ...pagedInput }).strict(),
	listCalls: z.object(pagedInput).strict(),
	addContact: z
		.object({
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			phone: requiredString,
			extension: z.string().optional(),
			email: z.string().optional(),
			extra1: z.string().optional(),
			groups: z.array(uuid).optional(),
		})
		.strict(),
	getContact: z.object({ contactId: uuid }).strict(),
	updateContact: z
		.object({
			contactId: uuid,
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			phone: requiredString,
			extension: z.string().optional(),
			email: z.string().optional(),
			extra1: z.string().optional(),
			groups: z.array(uuid).optional(),
		})
		.strict(),
	deleteContact: z.object({ contactId: uuid }).strict(),
	listContacts: z.object(pagedInput).strict(),
	listContactsInGroup: z.object({ groupId: uuid, ...pagedInput }).strict(),
	addGroup: z.object({ name: requiredString }).strict(),
	getGroup: z.object({ groupId: uuid }).strict(),
	updateGroup: z.object({ groupId: uuid, name: requiredString }).strict(),
	deleteGroup: z.object({ groupId: uuid }).strict(),
	listGroups: z.object(pagedInput).strict(),
	getKeyword: z.object({ keywordId: uuid }).strict(),
	deleteKeyword: z.object({ keywordId: uuid }).strict(),
	listKeywords: z.object(pagedInput).strict(),
	createRecordingTts: z
		.object({
			name: requiredString,
			gender: z.enum(['M', 'F']),
			language: z.enum(['en', 'es']),
			text: requiredString,
		})
		.strict(),
	createRecordingUrl: z
		.object({ name: requiredString, url: z.string().url() })
		.strict(),
	createRecordingPhone: z
		.object({
			name: requiredString,
			callerid_id: uuid.optional(),
			whitelabel: z.boolean().optional(),
			phone: requiredString,
			extension: z
				.string()
				.regex(/^\d{1,10}$/)
				.optional(),
		})
		.strict(),
	getRecording: z.object({ recordingId: uuid }).strict(),
	updateRecording: z
		.object({ recordingId: uuid, name: requiredString })
		.strict(),
	deleteRecording: z.object({ recordingId: uuid }).strict(),
	listRecordings: z.object(pagedInput).strict(),
	createText: z
		.object({
			name: requiredString,
			keyword_id: uuid,
			messages: z.array(requiredString).max(10),
			send_at: timestamp.optional(),
			send_immediately: z.boolean().optional(),
			send_email: z.boolean().optional(),
			accessaccount_id: uuid.optional(),
			shortcode_id: uuid.optional(),
			concatenate_sms: z.boolean().optional(),
			contacts: z.array(contactAttributes),
		})
		.strict(),
	getText: z.object({ textId: uuid }).strict(),
	cancelText: z.object({ textId: uuid }).strict(),
	listTextRecipients: z.object({ textId: uuid, ...pagedInput }).strict(),
	listTexts: z.object(pagedInput).strict(),
	getIncomingText: z.object({ textId: uuid }).strict(),
	deleteIncomingText: z.object({ textId: uuid }).strict(),
	listIncomingTexts: z.object(pagedInput).strict(),
	getVanityNumber: z.object({ vanityNumberId: uuid }).strict(),
	updateVanityNumber: z
		.object({
			vanityNumberId: uuid,
			call_options: z
				.object({
					voicemail: z.boolean().optional(),
					ptt: z.boolean().optional(),
					optin: z.boolean().optional(),
					repeat: z.boolean().optional(),
				})
				.strict()
				.optional(),
			recording_source: z
				.enum(['specific', 'lastsent', 'lastuploaded'])
				.optional(),
			specific_recording_id: uuid.optional(),
			play_cta: z.boolean().optional(),
			ptt_number_id: uuid.optional(),
		})
		.strict(),
	deleteVanityNumber: z.object({ vanityNumberId: uuid }).strict(),
	listVanityNumbers: z.object(pagedInput).strict(),
	listVanityVoicemails: z
		.object({ vanityNumberId: uuid, ...pagedInput })
		.strict(),
	getVanityVoicemail: z
		.object({ vanityNumberId: uuid, voicemailId: uuid })
		.strict(),
	deleteVanityVoicemail: z
		.object({ vanityNumberId: uuid, voicemailId: uuid })
		.strict(),
	addAccessAccount: z
		.object({
			email: requiredString,
			password: z.string().min(8).regex(/\d/).regex(/[A-Z]/),
			name: requiredString,
		})
		.strict(),
	getAccessAccount: z.object({ accessAccountId: uuid }).strict(),
	updateAccessAccount: z
		.object({
			accessAccountId: uuid,
			email: requiredString.optional(),
			password: z.string().min(8).regex(/\d/).regex(/[A-Z]/).optional(),
			name: requiredString.optional(),
		})
		.strict(),
	deleteAccessAccount: z.object({ accessAccountId: uuid }).strict(),
	listAccessAccounts: z.object(pagedInput).strict(),
	listDoNotContacts: z.object(pagedInput).strict(),
	listShortcodes: z.object(pagedInput).strict(),
} as const;

export const DialMyCallsEndpointOutputSchemas = {
	getAccount: response(account),
	addCallerId: response(callerId),
	addUnverifiedCallerId: response(callerId),
	verifyCallerId: response(callerId),
	getCallerId: response(callerId),
	updateCallerId: response(callerId),
	deleteCallerId: response(identifier),
	listCallerIds: response(z.array(callerId)),
	createCall: response(callService),
	getCall: response(callService),
	cancelCall: response(identifier),
	listCallRecipients: response(z.array(callRecipient)),
	listCalls: response(z.array(callService)),
	addContact: response(contact),
	getContact: response(contact),
	updateContact: response(contact),
	deleteContact: response(identifier),
	listContacts: response(z.array(contact)),
	listContactsInGroup: response(z.array(contact)),
	addGroup: response(group),
	getGroup: response(group),
	updateGroup: response(group),
	deleteGroup: response(identifier),
	listGroups: response(z.array(group)),
	getKeyword: response(keyword),
	deleteKeyword: response(identifier),
	listKeywords: response(z.array(keyword)),
	createRecordingTts: response(recording),
	createRecordingUrl: response(recording),
	createRecordingPhone: response(recording),
	getRecording: response(recording),
	updateRecording: response(recording),
	deleteRecording: response(identifier),
	listRecordings: response(z.array(recording)),
	createText: response(service),
	getText: response(service),
	cancelText: response(identifier),
	listTextRecipients: response(z.array(textRecipient)),
	listTexts: response(z.array(service)),
	getIncomingText: response(incomingText),
	deleteIncomingText: response(identifier),
	listIncomingTexts: response(z.array(incomingText)),
	getVanityNumber: response(vanityNumber),
	updateVanityNumber: response(vanityNumber),
	deleteVanityNumber: response(identifier),
	listVanityNumbers: response(z.array(vanityNumber)),
	listVanityVoicemails: response(z.array(vanityVoicemail)),
	getVanityVoicemail: response(z.array(vanityVoicemail)),
	deleteVanityVoicemail: response(z.array(vanityVoicemail)),
	addAccessAccount: response(accessAccount),
	getAccessAccount: response(accessAccount),
	updateAccessAccount: response(accessAccount),
	deleteAccessAccount: response(identifier),
	listAccessAccounts: response(z.array(accessAccount)),
	listDoNotContacts: response(z.array(doNotContact)),
	listShortcodes: response(z.array(shortcode)),
} as const;

export type DialMyCallsEndpointInputs = {
	[K in keyof typeof DialMyCallsEndpointInputSchemas]: z.infer<
		(typeof DialMyCallsEndpointInputSchemas)[K]
	>;
};

export type DialMyCallsEndpointOutputs = {
	[K in keyof typeof DialMyCallsEndpointOutputSchemas]: z.infer<
		(typeof DialMyCallsEndpointOutputSchemas)[K]
	>;
};
