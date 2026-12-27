import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
const tel = z
	.string()
	.regex(
		/^\+[1-9]\d{4,14}$/,
		'Write the number with + and the country code, such as +19195551234',
	);
const tels = z.array(tel).min(1);
// An address that came back with its path hidden can't be saved.
const hook = z
	.url({ protocol: /^https?$/ })
	.max(2048)
	.refine(
		(v) => !/(\*\*\*|%2a%2a%2a)/i.test(v),
		'Give the whole address, *** stands for a part that is hidden',
	)
	.refine(
		(v) => !/^https?:\/\/[^/?#]*@/i.test(v),
		'Leave the login out of the address',
	);
const bxml = z
	.string()
	.trim()
	.max(262144)
	.regex(
		/^(<\?xml[^>]*\?>\s*)?<Bxml[\s>][\s\S]*<\/Bxml>$/i,
		'Use a whole BXML document, from <Bxml> to </Bxml>',
	);
const label = z
	.string()
	.regex(/^[\w-]{1,255}$/, 'Use letters, digits, - and _ only');
const code = z.string().regex(/^\d{4,8}$/);
const mediaFile = z.strictObject({
	fileUrl: z.url(),
	thumbnailUrl: z.url().optional(),
});
// A button under an RCS message. The fields beside these three depend on its type.
const button = {
	text: z.string().min(1).max(25),
	postbackData: z.string().min(1),
};
const buttons = z
	.array(
		z.union([
			z.strictObject({
				type: z.enum(['REPLY', 'REQUEST_LOCATION']),
				...button,
			}),
			z.strictObject({
				type: z.literal('DIAL_PHONE'),
				...button,
				phoneNumber: tel,
			}),
			z.strictObject({
				type: z.literal('OPEN_URL'),
				...button,
				url: z.url(),
				application: z.enum(['BROWSER', 'WEBVIEW']).optional(),
				webviewViewMode: z.enum(['FULL', 'HALF', 'TALL']).optional(),
			}),
			z.strictObject({
				type: z.literal('SHOW_LOCATION'),
				...button,
				latitude: z.string(),
				longitude: z.string(),
				label: z.string().optional(),
			}),
			z.strictObject({
				type: z.literal('CREATE_CALENDAR_EVENT'),
				...button,
				title: z.string(),
				startTime: moment,
				endTime: moment,
				description: z.string().optional(),
			}),
		]),
	)
	.max(11);
const sender = { from: z.string().min(1), applicationId: z.string().min(1) };
const channel = z.union([
	z.strictObject({
		channel: z.literal('SMS'),
		...sender,
		content: z.strictObject({ text: z.string().min(1).max(2048) }),
	}),
	z.strictObject({
		channel: z.literal('MMS'),
		...sender,
		content: z.strictObject({
			text: z.string().max(2048).optional(),
			media: z.array(mediaFile).min(1),
		}),
	}),
	z.strictObject({
		channel: z.literal('RBM'),
		...sender,
		content: z.union([
			z.strictObject({
				text: z.string().min(1).max(3072),
				suggestions: buttons.optional(),
			}),
			z.strictObject({
				media: z.array(mediaFile).min(1),
				suggestions: buttons.optional(),
			}),
		]),
	}),
]);
// The reference gives no shape for these replies, only that the request worked. A
// blank answer to a finished change is fine too.
const undocumented = z.looseObject({
	status: z.boolean().nullish(),
	message: z.string().nullish(),
});

const callsListInput = z.strictObject({
	to: z.string().optional().describe('Filter results by the `to` field.'),
	from: z.string().optional().describe('Filter results by the `from` field.'),
	minStartTime: z
		.string()
		.optional()
		.describe(
			'Filter results to calls which have a `startTime` after or including `minStartTime` (in ISO8601 format).',
		),
	maxStartTime: z
		.string()
		.optional()
		.describe(
			'Filter results to calls which have a `startTime` before or including `maxStartTime` (in ISO8601 format).',
		),
	disconnectCause: z
		.string()
		.optional()
		.describe('Filter results to calls with specified call Disconnect Cause.'),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.optional()
		.describe(
			'Specifies the max number of calls that will be returned. The default is 1000.',
		),
	page_token: z
		.string()
		.min(1)
		.optional()
		.describe(
			'next_page_token of the page before. Give the same filters again.',
		),
});
const callsGetInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
});
const callsCreateInput = z.strictObject({
	body: z.strictObject({
		to: z
			.string()
			.min(1)
			.describe('A number such as +19195551234, or a SIP address.'),
		from: tel.describe(
			'A Bandwidth phone number on your account the call should come from (must be in E.164 format, like `+15555551212`) even if `privacy` is set to true.',
		),
		privacy: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Hide the calling number. The `displayName` field can be used to customize the displayed name.',
			),
		displayName: z
			.string()
			.max(256)
			.nullable()
			.optional()
			.describe(
				'The caller display name to use when the call is created. May not exceed 256 characters nor contain control characters such as new lines. If `privacy` is true, only the following values are valid: `Restricted`, `Anonymous`, `Private`, or `Unavailable`.',
			),
		uui: z
			.string()
			.nullable()
			.optional()
			.describe(
				"A comma-separated list of 'User-To-User' headers to be sent in the INVITE when calling a SIP URI. Each value must end with an 'encoding' parameter as described in <a href='https://tools.ietf.org/html/rfc7433'>RFC 7433</a>. Only 'jwt', 'base64' and 'hex' encodings are allowed.",
			),
		requestedAttestationLevel: z
			.enum(['A', 'B', 'C'])
			.nullable()
			.optional()
			.describe(
				"The STIR/SHAKEN attestation level (`A`, `B`, or `C`) you request Bandwidth sign this call with. Applies to outbound calls to US destinations only, and only to accounts that use the <a href='/docs/voice/stir-shaken/hosted-signing-service'>Hosted Signing Service</a>; it is ignored for all other accounts. Cannot be combined with `identity`.",
			),
		identity: z
			.string()
			.min(1)
			.max(2000)
			.nullable()
			.optional()
			.describe(
				'A complete SIP `Identity` header value that you signed yourself. It must be a valid STIR/SHAKEN PASSporT and may not exceed 2000 characters. Bandwidth sends it unmodified on the outbound call and does not sign the call. Bandwidth checks only the format and size of the value, not the signature.',
			),
		applicationId: identifier.describe(
			'The id of the application associated with the `from` number.',
		),
		answerUrl: hook.describe(
			"The full URL to send the <a href='/docs/voice/webhooks/answer'>Answer</a> event to when the called party answers. This endpoint should return the first <a href='/docs/voice/bxml'>BXML document</a> to be executed in the call. Must use `https` if specifying `username` and `password`.",
		),
		answerMethod: z
			.enum(['GET', 'POST'])
			.nullable()
			.optional()
			.describe(
				'The HTTP method to use to deliver the callback. GET or POST. Default value is POST.',
			),
		answerFallbackUrl: hook
			.optional()
			.describe(
				'A fallback url which, if provided, will be used to retry the `answer` webhook delivery in case `answerUrl` fails to respond Must use `https` if specifying `fallbackUsername` and `fallbackPassword`.',
			),
		answerFallbackMethod: z
			.enum(['GET', 'POST'])
			.nullable()
			.optional()
			.describe(
				'The HTTP method to use to deliver the callback. GET or POST. Default value is POST.',
			),
		disconnectUrl: hook
			.optional()
			.describe(
				"The URL to send the <a href='/docs/voice/webhooks/disconnect'>Disconnect</a> event to when the call ends. This event does not expect a BXML response.",
			),
		disconnectMethod: z
			.enum(['GET', 'POST'])
			.nullable()
			.optional()
			.describe(
				'The HTTP method to use to deliver the callback. GET or POST. Default value is POST.',
			),
		callTimeout: z
			.number()
			.min(1)
			.max(300)
			.nullable()
			.optional()
			.describe(
				'The timeout (in seconds) for the callee to answer the call after it starts ringing. If the call does not start ringing within 30s, the call will be cancelled regardless of this value. Can be any numeric value (including decimals) between 1 and 300. The default is 30.',
			),
		callbackTimeout: z
			.number()
			.min(1)
			.max(25)
			.nullable()
			.optional()
			.describe(
				'This is the timeout (in seconds) to use when delivering webhooks for the call. Can be any numeric value (including decimals) between 1 and 25. The default is 15.',
			),
		machineDetection: z
			.strictObject({
				mode: z
					.enum(['sync', 'async'])
					.optional()
					.describe(
						"The machine detection mode. If set to 'async', the detection result will be sent in a 'machineDetectionComplete' callback. If set to 'sync', the 'answer' callback will wait for the machine detection to complete and will include its result. The default is async.",
					),
				detectionTimeout: z
					.number()
					.nullable()
					.optional()
					.describe(
						'The timeout used for the whole operation, in seconds. If no result is determined in this period, a callback with a `timeout` result is sent. The default is 15.',
					),
				silenceTimeout: z
					.number()
					.nullable()
					.optional()
					.describe(
						"If no speech is detected in this period, a callback with a 'silence' result is sent. The default is 10.",
					),
				speechThreshold: z
					.number()
					.nullable()
					.optional()
					.describe(
						"When speech has ended and a result couldn't be determined based on the audio content itself, this value is used to determine if the speaker is a machine based on the speech duration. If the length of the speech detected is greater than or equal to this threshold, the result will be 'answering-machine'. The default is 10.",
					),
				speechEndThreshold: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Amount of silence (in seconds) before assuming the callee has finished speaking. The default is 5.',
					),
				machineSpeechEndThreshold: z
					.number()
					.nullable()
					.optional()
					.describe(
						'When an answering machine is detected, the amount of silence (in seconds) before assuming the message has finished playing. If not provided it will default to the speechEndThreshold value.',
					),
				delayResult: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						"If set to 'true' and if an answering machine is detected, the 'answering-machine' callback will be delayed until the machine is done speaking, or an end of message tone is detected, or until the 'detectionTimeout' is exceeded. If false, the 'answering-machine' result is sent immediately. The default is false.",
					),
				callbackUrl: hook
					.optional()
					.describe(
						"The URL to send the 'machineDetectionComplete' webhook when the detection is completed. Only for 'async' mode.",
					),
				callbackMethod: z
					.enum(['GET', 'POST'])
					.nullable()
					.optional()
					.describe(
						'The HTTP method to use to deliver the callback. GET or POST. Default value is POST.',
					),
				fallbackUrl: hook
					.optional()
					.describe(
						'A fallback URL which, if provided, will be used to retry the machine detection complete webhook delivery in case `callbackUrl` fails to respond',
					),
				fallbackMethod: z
					.enum(['GET', 'POST'])
					.nullable()
					.optional()
					.describe(
						'The HTTP method to use to deliver the callback. GET or POST. Default value is POST.',
					),
			})
			.optional()
			.describe(
				"The machine detection request used to perform <a href='/docs/voice/guides/machineDetection'>machine detection</a> on the call. Currently, there is an issue where decimal values are not getting processed correctly. Please use whole number values. We are working to resolve this issue.",
			),
		priority: z
			.number()
			.int()
			.min(1)
			.max(5)
			.nullable()
			.optional()
			.describe(
				'The priority of this call over other calls from your account. For example, if during a call your application needs to place a new call and bridge it with the current call, you might want to create the call with priority 1 so that it will be the next call picked off your queue, ahead of other less time sensitive calls. The default is 5.',
			),
		tag: z
			.string()
			.max(4096)
			.nullable()
			.optional()
			.describe(
				'A custom string that will be sent with all webhooks for this call unless overwritten by a future <a href=\'/docs/voice/bxml/tag\'>`<Tag>`</a> verb or `tag` attribute on another verb, or cleared. May be cleared by setting `tag=""` Max length 4096 characters.',
			),
	}),
});
const callsUpdateInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	body: z
		.strictObject({
			state: z
				.enum(['active', 'completed'])
				.nullable()
				.optional()
				.describe(
					'The call state. Possible values: `active` to redirect the call (default) `completed` to hang up the call if it is answered, cancel it if it is an unanswered outbound call, or reject it if it an unanswered inbound call',
				),
			redirectUrl: hook
				.optional()
				.describe(
					'The URL to send the Redirect event to which will provide new BXML. Required if `state` is `active`. Not allowed if `state` is `completed`.',
				),
			redirectMethod: z
				.enum(['GET', 'POST'])
				.nullable()
				.optional()
				.describe(
					'The HTTP method to use for the request to `redirectUrl`. GET or POST. Default value is POST.  Not allowed if `state` is `completed`.',
				),
			redirectFallbackUrl: hook
				.optional()
				.describe(
					'A fallback url which, if provided, will be used to retry the redirect callback delivery in case `redirectUrl` fails to respond.',
				),
			redirectFallbackMethod: z
				.enum(['GET', 'POST'])
				.nullable()
				.optional()
				.describe(
					'The HTTP method to use for the request to `redirectUrl`. GET or POST. Default value is POST.  Not allowed if `state` is `completed`.',
				),
			tag: z
				.string()
				.max(4096)
				.nullable()
				.optional()
				.describe(
					'A custom string that will be sent with this and all future callbacks unless overwritten by a future `tag` attribute or `<Tag>` verb, or cleared. May be cleared by setting `tag=""`. Max length 4096 characters. Not allowed if `state` is `completed`.',
				),
		})
		.refine((v) => v.state === 'completed' || v.redirectUrl !== undefined, {
			path: ['redirectUrl'],
			message: 'Give redirectUrl, or state completed to hang up',
		}),
});
const callsRunBxmlInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	bxml: bxml,
});
const accountGetCallQueueInput = z.strictObject({});
const conferencesListInput = z.strictObject({
	name: z.string().optional().describe('Filter results by the `name` field.'),
	minCreatedTime: z
		.string()
		.optional()
		.describe(
			'Filter results to conferences which have a `createdTime` after or at `minCreatedTime` (in ISO8601 format).',
		),
	maxCreatedTime: z
		.string()
		.optional()
		.describe(
			'Filter results to conferences which have a `createdTime` before or at `maxCreatedTime` (in ISO8601 format).',
		),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the max number of conferences that will be returned. The default is 1000.',
		),
	page_token: z
		.string()
		.min(1)
		.optional()
		.describe(
			'next_page_token of the page before. Give the same filters again.',
		),
});
const conferencesGetInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
});
const conferencesUpdateInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	body: z
		.strictObject({
			status: z
				.enum(['active', 'completed'])
				.nullable()
				.optional()
				.describe(
					'Setting the conference state to `completed` ends the conference and ejects all members. The default is active.',
				),
			redirectUrl: hook
				.optional()
				.describe(
					'The URL to send the conferenceRedirect event which will provide new BXML. Not allowed if `state` is `completed`, but required if `state` is `active`.',
				),
			redirectMethod: z
				.enum(['GET', 'POST'])
				.nullable()
				.optional()
				.describe(
					'The HTTP method to use for the request to `redirectUrl`. GET or POST. Default value is POST.  Not allowed if `state` is `completed`.',
				),
			redirectFallbackUrl: hook
				.optional()
				.describe(
					'A fallback url which, if provided, will be used to retry the `conferenceRedirect` webhook delivery in case `redirectUrl` fails to respond. Not allowed if `state` is `completed`.',
				),
			redirectFallbackMethod: z
				.enum(['GET', 'POST'])
				.nullable()
				.optional()
				.describe(
					'The HTTP method to use for the request to `redirectUrl`. GET or POST. Default value is POST.  Not allowed if `state` is `completed`.',
				),
		})
		.refine((v) => v.status === 'completed' || v.redirectUrl !== undefined, {
			path: ['redirectUrl'],
			message: 'Give redirectUrl, or status completed to end it',
		}),
});
const conferencesRunBxmlInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	bxml: bxml,
});
const conferencesGetMemberInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	memberId: segment.describe('Programmable Voice API Conference Member ID.'),
});
const conferencesUpdateMemberInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	memberId: segment.describe('Programmable Voice API Conference Member ID.'),
	body: some(
		z.strictObject({
			mute: z
				.boolean()
				.optional()
				.describe(
					"Whether or not this member is currently muted. Members who are muted are still able to hear other participants. Updates this member's mute status. Has no effect if omitted.",
				),
			hold: z
				.boolean()
				.optional()
				.describe(
					"Whether or not this member is currently on hold. Members who are on hold are not able to hear or speak in the conference. Updates this member's hold status. Has no effect if omitted.",
				),
			callIdsToCoach: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'If this member had a value set for `callIdsToCoach` in its Conference verb or this list was added with a previous PUT request to modify the member, this is that list of calls. Modifies the calls that this member is coaching. Has no effect if omitted.',
				),
		}),
	),
});
const conferencesListRecordingsInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
});
const conferencesGetRecordingInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const conferencesDownloadRecordingInput = z.strictObject({
	conferenceId: segment.describe('Programmable Voice API Conference ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsListInput = z.strictObject({
	to: z.string().optional().describe('Filter results by the `to` field.'),
	from: z.string().optional().describe('Filter results by the `from` field.'),
	minStartTime: z
		.string()
		.optional()
		.describe(
			'Filter results to recordings which have a `startTime` after or including `minStartTime` (in ISO8601 format).',
		),
	maxStartTime: z
		.string()
		.optional()
		.describe(
			'Filter results to recordings which have a `startTime` before `maxStartTime` (in ISO8601 format).',
		),
});
const recordingsListByCallInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
});
const recordingsGetInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsDownloadInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsSetStateInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	body: z.strictObject({
		state: z
			.enum(['paused', 'recording'])
			.describe(
				'The recording state. Possible values: `paused` to pause an active recording `recording` to resume a paused recording',
			),
	}),
});
const recordingsDeleteInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsDeleteMediaInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsGetTranscriptionInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const recordingsTranscribeInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
	body: z.strictObject({
		tag: z
			.string()
			.nullable()
			.optional()
			.describe(
				'(optional) The tag specified on call creation. If no tag was specified or it was previously cleared, this field will not be present.',
			),
		detectLanguage: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'A boolean value to indicate that the recording may not be in English, and the transcription service will need to detect the dominant language the recording is in and transcribe accordingly. Current supported languages are English, French, and Spanish. The default is false.',
			),
	}),
});
const recordingsDeleteTranscriptionInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	recordingId: segment.describe('Programmable Voice API Recording ID.'),
});
const transcriptionsListInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
});
const transcriptionsGetInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	transcriptionId: segment.describe('Programmable Voice API Transcription ID.'),
});
const transcriptionsDeleteInput = z.strictObject({
	callId: segment.describe('Programmable Voice API Call ID.'),
	transcriptionId: segment.describe('Programmable Voice API Transcription ID.'),
});
const messagesListInput = z
	.strictObject({
		messageId: identifier
			.optional()
			.describe(
				'The ID of the message to search for. Special characters need to be encoded using URL encoding. Message IDs could come in different formats, e.g., 9e0df4ca-b18d-40d7-a59f-82fcdf5ae8e6 and 1589228074636lm4k2je7j7jklbn2 are valid message ID formats. Note that you must include at least one query parameter.',
			),
		sourceTn: z
			.string()
			.optional()
			.describe(
				"The phone number that sent the message. Accepted values are: a single full phone number a comma separated list of full phone numbers (maximum of 10) or a single partial phone number (minimum of 5 characters e.g. '%2B1919').",
			),
		destinationTn: z
			.string()
			.optional()
			.describe(
				"The phone number that received the message. Accepted values are: a single full phone number a comma separated list of full phone numbers (maximum of 10) or a single partial phone number (minimum of 5 characters e.g. '%2B1919').",
			),
		messageStatus: z
			.enum([
				'RECEIVED',
				'QUEUED',
				'SENDING',
				'SENT',
				'FAILED',
				'DELIVERED',
				'ACCEPTED',
				'UNDELIVERED',
			])
			.optional()
			.describe(
				'The status of the message. One of RECEIVED QUEUED SENDING SENT FAILED DELIVERED ACCEPTED UNDELIVERED.',
			),
		messageDirection: z
			.enum(['INBOUND', 'OUTBOUND'])
			.optional()
			.describe('The direction of the message. One of INBOUND OUTBOUND.'),
		carrierName: z
			.string()
			.optional()
			.describe(
				'The name of the carrier used for this message. Possible values include but are not limited to Verizon and TMobile. Special characters need to be encoded using URL encoding (i.e. AT&T should be passed as AT%26T).',
			),
		messageType: z
			.enum(['sms', 'mms', 'rcs'])
			.optional()
			.describe('The type of message. Either sms or mms.'),
		errorCode: z
			.number()
			.int()
			.optional()
			.describe('The error code of the message.'),
		fromDateTime: z
			.string()
			.optional()
			.describe(
				'The start of the date range to search in ISO 8601 format. Uses the message receive time. The date range to search in is currently 14 days.',
			),
		toDateTime: z
			.string()
			.optional()
			.describe(
				'The end of the date range to search in ISO 8601 format. Uses the message receive time. The date range to search in is currently 14 days.',
			),
		campaignId: identifier
			.optional()
			.describe('The campaign ID of the message.'),
		product: z
			.enum([
				'LOCAL_A2P',
				'P2P',
				'SHORT_CODE_REACH',
				'TOLL_FREE',
				'HOSTED_SHORT_CODE',
				'ALPHA_NUMERIC',
				'RBM_MEDIA',
				'RBM_RICH',
				'RBM_CONVERSATIONAL',
			])
			.optional()
			.describe('Messaging product associated with the message.'),
		location: z
			.string()
			.optional()
			.describe('Location Id associated with the message.'),
		callingNumberCountryA3: z
			.string()
			.optional()
			.describe('Calling number country in A3 format.'),
		calledNumberCountryA3: z
			.string()
			.optional()
			.describe('Called number country in A3 format.'),
		fromSegmentCount: z
			.number()
			.int()
			.optional()
			.describe('Segment count (start range).'),
		toSegmentCount: z
			.number()
			.int()
			.optional()
			.describe('Segment count (end range).'),
		fromMessageSize: z
			.number()
			.int()
			.optional()
			.describe('Message size (start range).'),
		toMessageSize: z
			.number()
			.int()
			.optional()
			.describe('Message size (end range).'),
		sort: z
			.string()
			.regex(/^\w+:(asc|desc)$/)
			.describe('Field and direction, such as sourceTn:desc.')
			.optional(),
		pageToken: z
			.string()
			.optional()
			.describe('A base64 encoded value used for pagination of results.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'The maximum records requested in search result. Default 100. The sum of limit and after cannot be more than 10000.',
			),
		limitTotalCount: z
			.boolean()
			.optional()
			.describe(
				"When set to true, the response's totalCount field will have a maximum value of 10,000. When set to false, or excluded, this will give an accurate totalCount of all messages that match the provided filters. If you are experiencing latency, try using this parameter to limit your results.",
			),
	})
	.refine(
		(v) =>
			[
				v.messageId,
				v.sourceTn,
				v.destinationTn,
				v.fromDateTime,
				v.toDateTime,
				v.campaignId,
				v.messageStatus,
				v.messageDirection,
				v.carrierName,
				v.messageType,
				v.errorCode,
				v.product,
				v.location,
				v.pageToken,
				v.callingNumberCountryA3,
				v.calledNumberCountryA3,
				v.fromSegmentCount,
				v.toSegmentCount,
				v.fromMessageSize,
				v.toMessageSize,
			].some((x) => x !== undefined),
		{
			path: ['fromDateTime'],
			message: 'Bandwidth needs at least one filter, such as fromDateTime',
		},
	);
const messagesSendInput = z.strictObject({
	body: z
		.strictObject({
			applicationId: identifier.describe(
				'The ID of the Application your from number or senderId is associated with in the Bandwidth App.',
			),
			to: z
				.array(tel)
				.min(1)
				.describe(
					'More than one makes a group message where everybody sees everybody.',
				),
			from: z
				.string()
				.min(1)
				.describe(
					'One of your numbers, such as +19195554321, or a short code.',
				),
			text: z
				.string()
				.max(2048)
				.optional()
				.describe(
					'The contents of the text message. Must be 2048 characters or less.',
				),
			media: z
				.array(z.url())
				.min(1)
				.optional()
				.describe(
					'A list of URLs to include as media attachments as part of the message. Each URL can be at most 4096 characters.',
				),
			tag: z
				.string()
				.optional()
				.describe(
					'A custom string that will be included in callback events of the message. Max 1024 characters.',
				),
			priority: z
				.enum(['default', 'high'])
				.optional()
				.describe(
					"Specifies the message's sending priority with respect to other messages in your account. For best results and optimal throughput, reserve the 'high' priority setting for critical messages only.",
				),
			expiration: moment
				.optional()
				.describe(
					'A string with the date/time value that the message will automatically expire by. This must be a valid RFC-3339 value, e.g., 2021-03-14T01:59:26Z or 2021-03-13T20:59:26-05:00. Must be a date-time in the future.',
				),
		})
		.refine((v) => v.text !== undefined || v.media !== undefined, {
			path: ['text'],
			message: 'Give a text, media or both',
		}),
});
const messagesSendMultiChannelInput = z.strictObject({
	body: z.strictObject({
		to: tel,
		channelList: z.array(channel).min(1).max(4),
		tag: z.string().max(1024).optional(),
		priority: z.enum(['default', 'high']).optional(),
		expiration: moment.optional(),
	}),
});
const mediaListInput = z.strictObject({
	page_token: z
		.string()
		.min(1)
		.optional()
		.describe(
			'next_page_token of the page before. Give the same filters again.',
		),
});
const mediaDownloadInput = z.strictObject({
	mediaId: segment.describe('The name of the file, such as menu.png.'),
});
const mediaUploadInput = z.strictObject({
	mediaId: segment.describe('The name of the file, such as menu.png.'),
	file: FileInputSchema,
});
const mediaDeleteInput = z.strictObject({
	mediaId: segment.describe('The name of the file, such as menu.png.'),
});
const lookupsLookUpInput = z.strictObject({
	body: z.strictObject({
		phoneNumbers: tels.max(100).describe('Telephone numbers in E.164 format.'),
		rcsAgent: z
			.string()
			.optional()
			.describe(
				'Override the default RCS sender/agent ID used when checking RCS capabilities. When provided, this value is used as the `sender` in the RCS capability-check request instead of the account default. Must be 1–40 characters and contain only letters, digits, underscores, or hyphens.',
			),
	}),
});
const lookupsStartBulkInput = z.strictObject({
	body: z.strictObject({
		phoneNumbers: tels
			.max(15000)
			.describe('Telephone numbers in E.164 format.'),
	}),
});
const lookupsGetBulkInput = z.strictObject({
	requestId: segment.describe(
		'The phone number lookup request ID from Bandwidth.',
	),
});
const lookupsGetCallerNameInput = z.strictObject({
	phoneNumber: tel.describe(
		"The calling number (ANI) to look up, in E.164 format, starting with '+' (plus) symbol.",
	),
	dryRun: z
		.boolean()
		.describe(
			'If set to `true`, the request is performed as a dry run: a placeholder caller name is returned and the dip is not billed. Currently required to be `true`: during the first phase of the production rollout, billed dips are not yet available.',
		),
});
const codesSendByCallInput = z.strictObject({
	body: z.strictObject({
		to: tel.describe('The phone number to send the mfa code to.'),
		from: z
			.string()
			.min(1)
			.max(32)
			.describe('The application phone number, the sender of the mfa code.'),
		applicationId: identifier.describe(
			'The application unique ID, obtained from Bandwidth.',
		),
		scope: z
			.string()
			.max(25)
			.optional()
			.describe(
				'An optional field to denote what scope or action the mfa code is addressing. If not supplied, defaults to "2FA".',
			),
		message: z
			.string()
			.max(2048)
			.refine((v) => v.includes('{CODE}'), 'Put {CODE} where the code goes')
			.describe(
				'With {CODE} where the code goes. {NAME} and {SCOPE} work too.',
			),
		digits: z
			.number()
			.int()
			.min(4)
			.max(8)
			.describe(
				'The number of digits for your mfa code. The valid number ranges from 2 to 8, inclusively.',
			),
	}),
});
const codesSendByTextInput = z.strictObject({
	body: z.strictObject({
		to: tel.describe('The phone number to send the mfa code to.'),
		from: z
			.string()
			.min(1)
			.max(32)
			.describe('The application phone number, the sender of the mfa code.'),
		applicationId: identifier.describe(
			'The application unique ID, obtained from Bandwidth.',
		),
		scope: z
			.string()
			.max(25)
			.optional()
			.describe(
				'An optional field to denote what scope or action the mfa code is addressing. If not supplied, defaults to "2FA".',
			),
		message: z
			.string()
			.max(2048)
			.refine((v) => v.includes('{CODE}'), 'Put {CODE} where the code goes')
			.describe(
				'With {CODE} where the code goes. {NAME} and {SCOPE} work too.',
			),
		digits: z
			.number()
			.int()
			.min(4)
			.max(8)
			.describe(
				'The number of digits for your mfa code. The valid number ranges from 2 to 8, inclusively.',
			),
	}),
});
const codesVerifyInput = z.strictObject({
	body: z.strictObject({
		to: tel.describe('The phone number to send the mfa code to.'),
		scope: z
			.string()
			.optional()
			.describe(
				'An optional field to denote what scope or action the mfa code is addressing. If not supplied, defaults to "2FA".',
			),
		expirationTimeInMinutes: z
			.number()
			.min(1)
			.max(15)
			.describe(
				'The time period, in minutes, to validate the mfa code. By setting this to 3 minutes, it will mean any code generated within the last 3 minutes are still valid. The valid range for expiration time is between 0 and 15 minutes, exclusively and inclusively, respectively.',
			),
		code: code.describe('The generated mfa code to check if valid.'),
	}),
});
const phoneNumbersSearchInput = z.strictObject({
	body: z
		.strictObject({
			queryCriteria: z
				.array(
					z.strictObject({
						parameter: z
							.enum([
								'areaCode',
								'capabilityName',
								'city',
								'countryCodeA3',
								'locationDescription',
								'locationId',
								'locationName',
								'phoneNumber',
								'phoneNumberType',
								'rateCenterAbbreviation',
								'rateCenterState',
								'status',
								'subAccountId',
								'tagName',
								'tagValue',
							])
							.describe(
								'A phone number field that can be used as a `queryCriteria` parameter. Aggregations accept the same fields, except `tagName`, `tagValue`, `capabilityName` and `locationDescription`, which cannot be aggregated on. Matches numbers that have the capability. One of `inbound`, `outbound_national`, `outbound_international`, `messaging_allowed` or `es_supported` (emergency services supported) | `inbound` | | `city` | string | City of the number; international numbers only | `London` | | `countryCodeA3` | string | ISO 3166-1 alpha-3 country code of the number | `USA` | | `locationDescription` | string | Description of the location in locationId | `Dallas office` | | `locationId` | integer | Location (SIP peer) the number belongs to | `102` | | `locationName` | string | Name of the location in locationId | `Dallas` | | `phoneNumber` | string | Telephone number in E.164 format | `+12145550110` | | `phoneNumberType` | string | Type of the number, e.g.',
							),
						values: z
							.array(z.union([z.string(), z.number().int(), z.boolean()]))
							.describe(
								'The list of values to match against the specified parameter.',
							),
						operation: z
							.enum([
								'EQ',
								'NE',
								'GT',
								'GTE',
								'LT',
								'LTE',
								'STARTS_WITH',
								'ENDS_WITH',
								'CONTAINS',
								'MATCH',
							])
							.describe('The comparison operation to apply.'),
					}),
				)
				.optional(),
			multipleCriteriaOperator: z
				.enum(['OR', 'AND'])
				.optional()
				.describe(
					'The AND or OR operator to apply when specifying multiple query criteria in the queryCriteria array. AND and OR logic are mutually exclusive. AND logic is used by default.',
				),
			pageSize: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe(
					'Maximum number of results to return in the response. The default is 100.',
				),
			sort: z
				.strictObject({
					parameter: z
						.string()
						.min(1)
						.describe('Query parameter or property to sort on.'),
					order: z
						.enum(['ASC', 'DESC'])
						.optional()
						.describe(
							'Sorting order in ascending or descending order. The default is ASC.',
						),
				})
				.optional()
				.describe('Requested sorting order for response.'),
			fieldsToReturn: z
				.array(z.string())
				.optional()
				.describe(
					'List of fields to return for each phone number. If not provided, all available fields will be shown by default.',
				),
			afterCursor: z
				.string()
				.optional()
				.describe(
					'Opaque cursor used to retrieve the next set of results. Omit it to get the first page, then provide the `data.nextAfterCursor` value from the previous response to continue paging.',
				),
		})
		.optional(),
});
const phoneNumbersCountInput = z.strictObject({
	body: z
		.strictObject({
			queryCriteria: z
				.array(
					z.strictObject({
						parameter: z
							.enum([
								'areaCode',
								'capabilityName',
								'city',
								'countryCodeA3',
								'locationDescription',
								'locationId',
								'locationName',
								'phoneNumber',
								'phoneNumberType',
								'rateCenterAbbreviation',
								'rateCenterState',
								'status',
								'subAccountId',
								'tagName',
								'tagValue',
							])
							.describe(
								'A phone number field that can be used as a `queryCriteria` parameter. Aggregations accept the same fields, except `tagName`, `tagValue`, `capabilityName` and `locationDescription`, which cannot be aggregated on. Matches numbers that have the capability. One of `inbound`, `outbound_national`, `outbound_international`, `messaging_allowed` or `es_supported` (emergency services supported) | `inbound` | | `city` | string | City of the number; international numbers only | `London` | | `countryCodeA3` | string | ISO 3166-1 alpha-3 country code of the number | `USA` | | `locationDescription` | string | Description of the location in locationId | `Dallas office` | | `locationId` | integer | Location (SIP peer) the number belongs to | `102` | | `locationName` | string | Name of the location in locationId | `Dallas` | | `phoneNumber` | string | Telephone number in E.164 format | `+12145550110` | | `phoneNumberType` | string | Type of the number, e.g.',
							),
						values: z
							.array(z.union([z.string(), z.number().int(), z.boolean()]))
							.describe(
								'The list of values to match against the specified parameter.',
							),
						operation: z
							.enum([
								'EQ',
								'NE',
								'GT',
								'GTE',
								'LT',
								'LTE',
								'STARTS_WITH',
								'ENDS_WITH',
								'CONTAINS',
								'MATCH',
							])
							.describe('The comparison operation to apply.'),
					}),
				)
				.optional()
				.describe(
					'Filter conditions to scope which phone numbers are aggregated (omit or pass an empty list to aggregate over all matching documents).',
				),
			multipleCriteriaOperator: z
				.enum(['OR', 'AND'])
				.optional()
				.describe(
					'The AND or OR operator to apply when specifying multiple query criteria in the queryCriteria array. AND and OR logic are mutually exclusive. AND logic is used by default.',
				),
			aggregationCriteria: z
				.array(
					z.strictObject({
						parameter: z
							.string()
							.min(1)
							.describe(
								'The field name to aggregate on. Supported fields are the searchField values, except `tagName`, `tagValue`, `capabilityName` and `locationDescription`, which cannot be aggregated on.',
							),
						subAggregations: z
							.array(z.json())
							.optional()
							.describe(
								'Nested aggregations to run within each bucket produced by this criterion.',
							),
					}),
				)
				.optional()
				.describe('Fields to bucket/group matching phone numbers by.'),
		})
		.optional(),
});
const phoneNumbersListInServiceInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'An ID of the first element in a page. This value will indicate the first value, not the page number, of the initial entry in the page being requested. The initial page is tagged with the ID `1` as a convention. The default is 1.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.describe('The number of elements to retrieve'),
	startDate: z
		.string()
		.optional()
		.describe(
			'The starting date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The ending date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	countryCodeA3: z
		.string()
		.optional()
		.describe('Country code of the address in ISO 3166-1 alpha-3 format.'),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.optional()
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
	areaCode: z
		.string()
		.optional()
		.describe(
			'The 1 to 6 digit area code associated with the phone number. The system defaults to return all area codes when the query parameter is not passed. The countryCodeA3 is a required parameter with areaCode.',
		),
	city: z
		.string()
		.optional()
		.describe(
			'The name of the city. The system defaults to return all cities when the query parameter is not passed. The countryCodeA3 is a required parameter with city. Some phone number types like TOLL_FREE may not have any associated cities.',
		),
	tier: z
		.number()
		.int()
		.optional()
		.describe(
			'A service tier indicating the the vendor class that the TN is associated with. Tier indicates whether the TN is on-net, domestic offnet, Canadian, etc.',
		),
	npaNxx: z
		.number()
		.int()
		.optional()
		.describe(
			'<p>The 6-digit prefix associated with the TN.</p><ul><li>Allowed number ranges for NPA are [2-9] for the first digit and [0-9] for both the second and third digits.</li><li>Allowed number ranges for NXX are [2-9] for the first digit and [0-9] for both the second and third digits.</li></ul>',
		),
	npaNxxx: z
		.number()
		.int()
		.optional()
		.describe(
			'<p>The 7-digit prefix associated with the TN.</p><ul><li>Allowed number ranges for NPA are [2-9] for the first digit and [0-9] for both the second and third digits.</li><li>Allowed number ranges for NXXX are [2-9] for the first digit and [0-9] the rest of the (X) digits.</li></ul>',
		),
	lata: z
		.number()
		.int()
		.optional()
		.describe(
			'A Rate Center search filter - all returned TNs will be in the entered Rate Center. Typically this is a 3 or 5 digit value.',
		),
	state: z
		.string()
		.optional()
		.describe(
			'A State search filter - all returned TNs will be in the entered State. This is a 2-character State or Province abbreviation.',
		),
	ratecenter: z
		.string()
		.optional()
		.describe(
			'A Rate Center search filter - all returned TNs will be in the entered Rate Center. This `ratecenter` must be combined with a `state` in the query. If State is not included in the query then the query will fail.',
		),
});
const phoneNumbersCountInServiceInput = z.strictObject({});
const phoneNumbersListDisconnectedInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'An ID of the first element in a page. This value will indicate the first value, not the page number, of the initial entry in the page being requested. The initial page is tagged with the ID `1` as a convention. The default is 1.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.describe('The number of elements to retrieve'),
	startDate: z
		.string()
		.optional()
		.describe(
			'The starting date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The ending date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
});
const phoneNumbersCountDisconnectedInput = z.strictObject({
	startDate: z
		.string()
		.optional()
		.describe(
			'The starting date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The ending date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
});
const phoneNumbersGetInput = z.strictObject({ tn: tel });
const phoneNumbersGetDetailsInput = z.strictObject({ tn: tel });
const phoneNumbersGetEmergencyAddressInput = z.strictObject({
	tn: tel.describe('A 10 Digit TN'),
});
const phoneNumbersGetRateCenterInput = z.strictObject({ tn: tel });
const phoneNumbersGetLataInput = z.strictObject({ tn: tel });
const phoneNumbersGetLocalCallingAreaInput = z.strictObject({ tn: tel });
const phoneNumbersGetLocationInput = z.strictObject({ tn: tel });
const phoneNumbersGetSubAccountInput = z.strictObject({ tn: tel });
const phoneNumbersListMessagingRoutesInput = z.strictObject({ tn: tel });
const availableNumbersSearchInput = z.strictObject({
	countryCodeA3: z
		.string()
		.optional()
		.describe(
			'Country code in ISO 3166-1 alpha-3 format (e.g. USA, CAN, GBR). Only one country code may be specified. Required for all international (non-NANP) searches. When not provided, the search defaults to USA and CAN, and only NANP-specific search parameters are applicable.',
		),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.optional()
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
	areaCode: z
		.string()
		.optional()
		.describe(
			'The 1 to 6 digit area code associated with the phone number. The system defaults to return all area codes when the query parameter is not passed. The countryCodeA3 is a required parameter with areaCode.',
		),
	city: z
		.string()
		.optional()
		.describe(
			'The name of the city. The system defaults to return all cities when the query parameter is not passed. The countryCodeA3 is a required parameter with city. Some phone number types like TOLL_FREE may not have any associated cities.',
		),
	features: z
		.string()
		.optional()
		.describe(
			'**Deprecated** — use `capabilities` instead. The product features supported by the number. Multiple values can be specified by repeating the parameter.',
		),
	quantity: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.describe(
			'Maximum number of results to return. Defaults to 5000. - With `searchPattern` (consecutive search): must be **10**, **25**, **50**, or **100**. Returns up to 10 blocks, capped at 1000 total numbers. - With `enableConsecutive=true`: must not exceed **100**.',
		),
	enableTNDetail: z
		.boolean()
		.optional()
		.describe(
			'If set to true, a list of details associated with the telephone number (rate center, abbreviation, city, etc.) will be displayed along with the TN. The default is false.',
		),
	LCA: z
		.boolean()
		.optional()
		.describe(
			'If set to true, restricts results to phone numbers within the local calling area of the specified search criteria. Defaults to true.',
		),
	endsIn: z
		.boolean()
		.optional()
		.describe(
			'Intended to be used with `localVanity` only. If set to true, the search will look for only numbers which end in the specified `localVanity` value; otherwise the `localVanity` sequence can be matched anywhere in the last 7 number digits. The default is false.',
		),
	npaNxx: z
		.number()
		.int()
		.optional()
		.describe(
			'The 6-digit prefix associated with the TN. - Allowed number ranges for NPA: [2-9] for the first digit, [0-9] for the second and third digits. - Allowed number ranges for NXX: [2-9] for the first digit, [0-9] for the second and third digits.',
		),
	npaNxxx: z
		.number()
		.int()
		.optional()
		.describe(
			'The 7-digit prefix associated with the TN. - Allowed number ranges for NPA: [2-9] for the first digit, [0-9] for the second and third digits. - Allowed number ranges for NXXX: [2-9] for the first digit, [0-9] for the remaining digits.',
		),
	lata: z
		.number()
		.int()
		.optional()
		.describe(
			'Local Access and Transport Area (LATA) code — a geographic region used in telecom routing. A maximum five-digit (XXXXX) numeric value.',
		),
	rateCenter: z
		.string()
		.optional()
		.describe('The abbreviation for the rate center.'),
	state: z
		.string()
		.optional()
		.describe('The two-letter state abbreviation (e.g. NC, ON).'),
	tollFreeVanity: z
		.string()
		.optional()
		.describe(
			'The toll-free requested vanity number. Valid range is 7+ alphanumeric characters.',
		),
	tollFreeWildCardPattern: z
		.string()
		.optional()
		.describe(
			'The toll-free requested wildcard pattern. Must be a 3-character pattern using digits and `*` as a wildcard (e.g. `8**`, `80*`).',
		),
	localVanity: z
		.string()
		.optional()
		.describe(
			'Requested vanity number. Valid range is from 4 to 7 alphanumeric characters.',
		),
	searchPattern: z
		.string()
		.optional()
		.describe(
			'Pattern used to search for consecutive blocks of available phone numbers. Supplying this parameter enables consecutive number search mode.',
		),
	enableConsecutive: z
		.boolean()
		.optional()
		.describe(
			'If set to true, restricts results to consecutive phone numbers only (NANP searches only). - At least one geographic or toll-free filter must be provided: `areaCode`, `npaNxx`, `npaNxxx`, `rateCenter`, `city`, `zip`, `state`, `lata`, `tollFreeVanity`, `tollFreeWildCardPattern`, or `localVanity`. - `quantity` must not exceed **100**.',
		),
	zip: z
		.number()
		.int()
		.optional()
		.describe('A five-digit (XXXXX) or nine-digit (XXXXX-XXXX) format value.'),
	orderBy: z
		.string()
		.optional()
		.describe(
			'The field by which the results should be sorted. Possible values: fullNumber, npaNxxx, npaNxx, areaCode.',
		),
});
const availableNumbersListExchangesInput = z.strictObject({
	areaCode: z
		.string()
		.optional()
		.describe(
			'The allowed number ranges are [2-9] for the first digit and [0-9] for both the second and third digits.',
		),
	state: z.string().optional().describe('A 2 character state code'),
	quantity: z
		.number()
		.int()
		.optional()
		.describe(
			'Filters out any Npa-Nxx grouped phone numbers whose quantity falls short of the given quantity.',
		),
});
const reservationsCreateInput = z.strictObject({
	body: z.strictObject({
		phoneNumber: tel.describe('Telephone Number in E.164 format.'),
	}),
});
const reservationsGetInput = z.strictObject({ reservationid: segment });
const reservationsDeleteInput = z.strictObject({ reservationid: segment });
const numberOrdersListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.describe(
			'An ID of the first element in a page. This value will indicate the first value, not the page number, of the initial entry in the page being requested. The initial page is tagged with the ID `1` as a convention. The default is 1.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.describe('The number of elements to retrieve'),
	startDate: z
		.string()
		.optional()
		.describe(
			'The starting date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The ending date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	customerOrderId: identifier
		.optional()
		.describe(
			'Filter orders by a customer-assigned reference ID. Because `customerOrderId` is not unique — Bandwidth applies no uniqueness constraint — this query may return multiple orders if the same value was used across multiple orders. Each result will have a distinct Bandwidth-assigned `orderId`.',
		),
	status: z
		.enum([
			'RECEIVED',
			'COMPLETE',
			'PARTIAL',
			'FAILED',
			'BACKORDERED',
			'PROCESSING',
		])
		.optional()
		.describe('The status of the orders that should be in the returned set'),
	userId: identifier.optional().describe('The userId that submitted the order'),
});
const numberOrdersGetInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
	tndetail: z
		.boolean()
		.optional()
		.describe(
			'if true, an extended payload describing details about the ordered phone numbers will be provided. The default is false.',
		),
});
const numberOrdersGetHistoryInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const numberOrdersListNumbersInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const numberOrdersCreateInput = z.strictObject({
	body: z.strictObject({
		autoActivate: z
			.boolean()
			.optional()
			.describe(
				'AutoActivate is used to indicate whether the service should be activated upon completion of the order. If not specified, the default value is true.',
			),
		backOrderRequested: z.boolean().nullable().optional(),
		closeOrder: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Applicable to new phone number orders where backOrderRequested=true and the order is still in progress. Setting this property to true will close the backorder process and set the order to a terminal state. The default is false.',
			),
		customerOrderId: identifier
			.optional()
			.describe(
				'Optional customer-defined reference ID for this order. Only alphanumeric values, dashes and spaces are allowed. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`.',
			),
		locationId: identifier.optional(),
		name: z.string().optional(),
		orderType: z.union([
			z.strictObject({
				phoneNumbers: z.array(z.string()),
				reservationIds: z.array(z.string()).optional(),
				type: z.enum(['existingPhoneNumberOrderType']),
			}),
			z.strictObject({
				areaCode: z.string().optional(),
				city: z.string().optional(),
				countryCodeA3: z.string().optional(),
				enableLCA: z.boolean().optional(),
				endsIn: z.boolean().nullable().optional(),
				lata: z.string().optional(),
				localVanity: z.string().optional(),
				npaNxx: z.string().optional(),
				npaNxxX: z.string().optional(),
				quantity: z.number().int(),
				rateCenter: z.string().optional(),
				state: z.string().optional(),
				type: z.enum(['combinedSearchAndOrderType']),
				zip: z.string().optional(),
			}),
			z.strictObject({
				type: z.enum(['countryAndPhoneNumberTypeSearchAndOrderType']),
				countryCodeA3: z.string().min(1),
				phoneNumberType: z.enum([
					'GEOGRAPHIC',
					'NATIONAL',
					'MOBILE',
					'TOLL_FREE',
					'SHARED_COST',
				]),
				areaCode: z.string().min(1),
				city: z.string().min(1),
				quantity: z.number().int(),
			}),
		]),
		partialAllowed: z.boolean().nullable().optional(),
		phoneNumberAttributes: z
			.array(z.enum(['PROTECTED', 'EXTERNAL', 'IMPORTED']))
			.optional(),
		requirementsPackageId: identifier.optional(),
		subAccountId: identifier,
		voiceConfigurationPackageId: identifier.optional(),
		voiceIntegrationIds: z
			.array(z.string())
			.optional()
			.describe(
				'A list of voice integration identifiers to associate with the phone numbers upon activation, which will configure them with the specified voice integration settings.',
			),
		tags: z
			.array(
				z.strictObject({
					tagName: z
						.string()
						.min(1)
						.describe(
							'Name of a tag to associate with a phone number. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
						),
					tagValue: z
						.string()
						.min(1)
						.describe(
							'Value of a tag to associate with a phone number. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
						),
				}),
			)
			.optional()
			.describe(
				'Tags to associate with the phone numbers being ordered on order completion. For `PARTIAL` or `FAILED` orders, the tags will not be applied to phone numbers which are not successfully added to your account.',
			),
	}),
});
const numberOrdersUpdateInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
	body: some(
		z.strictObject({
			closeOrder: z
				.boolean()
				.optional()
				.describe(
					'Request that the order be closed (cancel backorder process).',
				),
			customerOrderId: identifier
				.optional()
				.describe(
					'Optional customer-defined reference ID for this order. Only alphanumeric values, dashes and spaces are allowed. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`.',
				),
			name: z.string().optional(),
		}),
	),
});
const disconnectsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'An ID of the first element in a page. This value will indicate the first value, not the page number, of the initial entry in the page being requested. The initial page is tagged with the ID `1` as a convention. The default is 1.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe('The number of elements to retrieve'),
	startDate: z
		.string()
		.optional()
		.describe(
			'The starting date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	endDate: z
		.string()
		.optional()
		.describe(
			'The ending date of a search in yy-mm-dd format. startdate and enddate <strong>must</strong> be used as a pair.',
		),
	userid: z
		.string()
		.optional()
		.describe('The user ID associated with disconnected phone numbers'),
	status: z.string().optional().describe('The status of the order'),
});
const disconnectsGetInput = z.strictObject({
	disconnectId: segment.describe('Disconnect Order ID'),
	tndetail: z
		.boolean()
		.optional()
		.describe(
			"If set to true, displays the disconnect order's telephone order information in greater detail. The default is False.",
		),
});
const disconnectsCreateInput = z.strictObject({
	body: z.strictObject({
		customerOrderId: identifier
			.optional()
			.describe(
				'Optional customer-defined reference ID for this order. Only alphanumeric values, dashes and spaces are allowed. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`.',
			),
		disconnectOrderType: z.strictObject({
			phoneNumbers: tels
				.max(5000)
				.describe('A list of telephone numbers to disconnect.'),
			protected: z
				.enum(['TRUE', 'FALSE', 'UNCHANGED'])
				.optional()
				.describe(
					'Change protected status of telephones during disconnection. The default is UNCHANGED.',
				),
		}),
	}),
});
const coverageListCountriesInput = z.strictObject({
	countryCodeA3: z
		.string()
		.optional()
		.describe(
			"Country code in ISO 3166-1 alpha-3 format (e.g. 'GBR' for United Kingdom, 'USA' for United States of America, 'BEL' for Belgium, etc.).",
		),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.optional()
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
	city: z
		.string()
		.optional()
		.describe(
			'The name of the city. The system defaults to return all cities when the query parameter is not passed. The countryCodeA3 is a required parameter with city. Some phone number types like TOLL_FREE may not have any associated cities.',
		),
	areaCode: z
		.string()
		.optional()
		.describe(
			'The 1 to 6 digit area code associated with the phone number. The system defaults to return all area codes when the query parameter is not passed. The countryCodeA3 is a required parameter with areaCode.',
		),
	includeAvailableQuantity: z
		.boolean()
		.optional()
		.describe(
			'A flag to enable the quantity of available phone numbers to be listed in the response.',
		),
	includeExchanges: z
		.boolean()
		.optional()
		.describe(
			'A flag to enable exchange information to be listed in the response for NANP countries (USA, CAN, and PRI). The default is false.',
		),
	regionName: z.string().optional().describe('The state or province name'),
});
const coverageListCitiesInput = z.strictObject({
	state: z.string().min(1).describe('A 2 character state code.'),
	available: z
		.boolean()
		.optional()
		.describe(
			'If set to true, the payload includes the quantity of the available phone numbers in that city.',
		),
	supported: z
		.boolean()
		.optional()
		.describe(
			'If set to true, the payload will show rate centers that Bandwidth serves directly.',
		),
});
const coverageListRateCentersInput = z.strictObject({
	state: z.string().min(1).describe('A 2 character state code.'),
	available: z
		.boolean()
		.optional()
		.describe(
			'If set to true, the payload includes the quantity of the available phone numbers in that rate center.',
		),
	supported: z
		.boolean()
		.optional()
		.describe(
			'If set to true, the payload will show rate centers that Bandwidth serves directly.',
		),
});
const coverageListCoveredRateCentersInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.describe(
			"The starting value for a paginated response. The default is '1', indicating the first page of results.",
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.describe(
			'The number of rate centers to include in a paginated result payload.',
		),
	state: z.string().optional().describe('A 2 character state code'),
	abbreviation: z.string().optional().describe("A rate center's abbreviation."),
	name: z.string().optional().describe('The name of a rate center.'),
	zip: z
		.string()
		.optional()
		.describe('A 5 digit ZIP code of the area covered by the rate center.'),
	city: z
		.string()
		.optional()
		.describe('The name of a city covered by the rate center.'),
	lata: z.number().optional().describe("A 3 or 5 digit rate center's LATA."),
	tier: z
		.number()
		.optional()
		.describe(
			'The tier associated with covered rate center; a value from 0 to 5.',
		),
	npa: z
		.number()
		.optional()
		.describe('The 3 digit NPA or area code covered by the rate center.'),
	npaNxx: z
		.number()
		.optional()
		.describe('The 6 digits NPA and NXX values covered by the rate center.'),
	npaNxxX: z
		.number()
		.optional()
		.describe(
			'The 7 digits of the NPA, NXX, and thousands-block values covered by the rate center.',
		),
});
const coverageGetRateCenterInput = z.strictObject({ rateCenterId: segment });
const tagsListInput = z.strictObject({
	tagName: z
		.strictObject({
			eq: z.string().optional().describe('A tag name to filter by.'),
		})
		.optional()
		.describe('Filter by tag name. If omitted, all tag names will be included'),
	tagValue: z
		.strictObject({
			eq: z.string().optional().describe('A tag value to filter by.'),
		})
		.optional()
		.describe(
			'Filter by tag value. If omitted, all tag values will be included',
		),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'The number of records to return. If not specified, the default size is 500.',
		),
	pageNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of the page to return. If not specified, the default page is 0.',
		),
});
const tagsUpdateInput = z.strictObject({
	tagName: label.describe(
		'Name of tag. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
	),
	tagValue: label.describe(
		'Value of tag. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
	),
	body: z.strictObject({
		action: z
			.enum(['MOVE', 'REMOVE'])
			.describe(
				'The MOVE action moves phone numbers to a specific tag. The REMOVE action removes phone numbers from a specific tag.',
			),
		phoneNumbers: tels.describe('The list of phone numbers in E.164 format.'),
	}),
});
const tagsDeleteInput = z.strictObject({
	tagName: label.describe(
		'Name of tag. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
	),
	tagValue: label.describe(
		'Value of tag. Only alphanumeric values, dashes and underscores are allowed. Between 1 and 255 characters. Is case sensitive.',
	),
});
const movesListInput = z.strictObject({
	status: z
		.string()
		.optional()
		.describe('The status of the Move TNs order being searched for.'),
	tn: z
		.string()
		.optional()
		.describe('A Phone Number (TN) that is referenced in the order.'),
	customerOrderId: identifier
		.optional()
		.describe(
			'Filter orders by a customer-assigned reference ID. Because `customerOrderId` is not unique — Bandwidth applies no uniqueness constraint — this query may return multiple orders if the same value was used across multiple orders. Each result will have a distinct Bandwidth-assigned `orderId`.',
		),
	createdDateFrom: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date after this date will be included. Format is yyyy-MM-dd.",
		),
	createdDateTo: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date before this date will be included. Format is yyyy-MM-dd.",
		),
	modifiedDateFrom: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the starting date of a date range (inclusive) that will be used to find Move TNs orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
	modifiedDateTo: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the ending date of a date range (inclusive) that will be used to find Move TNs orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'The number of order records to return. If not specified, the default size is 500.',
		),
	page: z
		.string()
		.regex(/^\d+$/)
		.optional()
		.describe(
			'The number of the page to return. If not specified, the default page is 1.',
		),
	orderDetails: z
		.boolean()
		.optional()
		.describe(
			'When true, the full details of each order are returned instead of the order summary. Defaults to false.',
		),
});
const movesGetInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const movesGetHistoryInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const movesCheckInput = z.strictObject({
	body: z.strictObject({
		subAccountId: identifier.describe(
			'The ID of the sub-account to which the phone numbers will be moved.',
		),
		locationId: identifier.describe(
			'The ID of the location to which the phone numbers will be moved.',
		),
		phoneNumbers: tels.describe('The list of phone numbers in E.164 format.'),
		sourceAccountId: identifier
			.optional()
			.describe(
				"ID of source account, in the case of moving numbers across accounts. Omit this field for within-account moves — sending the destination account's own ID in this field is rejected.",
			),
		messagingService: z
			.enum(['USE_DESTINATION_SETTINGS', 'USE_CURRENT_NUMBER_SETTINGS'])
			.optional()
			.describe(
				"The action to be taken on the messaging service when moving numbers. This field ensures that the destination account has compatible messaging settings to support moving numbers. If the validation passes, the numbers are moved without altering their existing messaging settings. However, if the validation fails, the order will be rejected with an error messaging indicating incompatible settings. If set to `USE_DESTINATION_SETTINGS`, this will apply the destination location's messaging settings to the number. If set to `USE_CURRENT_NUMBER_SETTINGS`, this will validate and apply whether the destination location can accept the numbers' existing messaging settings.",
			),
		e911ServiceAction: z
			.enum(['MOVE', 'DELETE'])
			.optional()
			.describe(
				'This parameter provides flexibility on handling the E911 service of a number when moving to a new account. It is only valid for cross-account moves — setting it on a within-account move is rejected. The default is to `MOVE`, but that may not be possible, resulting in an error where `DELETE` is required. For example, if moving numbers to an account that uses PIDFLO for E911 then `e911ServiceAction = DELETE` is required, and the E911 service will need to be configured on the numbers after the move.',
			),
		voiceConfigurationPackageId: identifier
			.optional()
			.describe(
				'The identifier of the voice configuration package containing the voice origination settings. Upon activation, phone numbers will be configured with the voice origination settings specified in the voice configuration package.',
			),
		requirementsPackageId: identifier
			.optional()
			.describe(
				'The identifier of the requirements package containing the end user details for the phone numbers. This is required if the numbers are being moved across accounts and if they are a part of a country and number type which has end user validation requirements.',
			),
	}),
});
const movesCreateInput = z.strictObject({
	body: z.strictObject({
		phoneNumbers: tels.describe(
			'List of phone numbers to be moved. Maximum of 5,000 allowed per POST.',
		),
		subAccountId: identifier.describe(
			'The ID of the sub-account (site) to which the phone number will be moved.',
		),
		customerOrderId: identifier
			.optional()
			.describe(
				'Optional customer-defined reference ID for this order. Only alphanumeric values, dashes and spaces are allowed. Max length is 255 characters. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`.',
			),
		locationId: identifier.describe(
			'The ID of the location (SIP peer), in the given sub-account, to which the phone number will be moved.',
		),
		sourceAccountId: identifier
			.optional()
			.describe(
				"The ID of the source account, in the case of moving numbers across accounts. Omit this field for within-account moves — sending the destination account's own ID in this field is rejected.",
			),
		e911ServiceAction: z
			.enum(['MOVE', 'DELETE'])
			.optional()
			.describe(
				'Only valid when moving to a different account using `sourceAccountId`; setting this field on a within-account move is rejected. When set to `MOVE` (default) the E911 service information (if applied to the number) will be moved with the number to the new account. When set to `DELETE` the E911 service will be removed from the number.',
			),
		voiceConfigurationPackageId: identifier
			.optional()
			.describe(
				'The identifier of the voice configuration package containing the voice origination settings. Upon activation, phone numbers will be configured with the voice origination settings specified in the voice configuration package.',
			),
		requirementsPackageId: identifier
			.optional()
			.describe(
				'The identifier of the requirements package containing the end user details for the phone numbers. This is required if the numbers are being moved across accounts and if they are a part of a country and number type which has end user validation requirements.',
			),
		messagingService: z
			.enum(['USE_DESTINATION_SETTINGS', 'USE_CURRENT_NUMBER_SETTINGS'])
			.optional()
			.describe(
				"The action to be taken on the messaging service when moving numbers. This field ensures that the destination account has compatible messaging settings to support moving numbers. If the validation passes, the numbers are moved without altering their existing messaging settings. However, if the validation fails, the order will be rejected with an error messaging indicating incompatible settings. If set to `USE_DESTINATION_SETTINGS`, this will apply the destination location's messaging settings to the number. If set to `USE_CURRENT_NUMBER_SETTINGS`, this will validate and apply whether the destination location can accept the numbers' existing messaging settings.",
			),
		name: z.string().optional().describe('Optional name for the order.'),
	}),
});
const activationCheckInput = z.strictObject({
	body: z.strictObject({ phoneNumbers: tels }),
});
const activationListOrdersInput = z.strictObject({
	customerOrderId: z
		.strictObject({
			eq: z.string().optional(),
			startsWith: z.string().optional(),
		})
		.optional()
		.describe('Query by customer order ID.'),
	pageNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of the page to return. If not specified, the default page is 0.',
		),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'The number of records to return. If not specified, the default size is 500.',
		),
	verbose: z
		.boolean()
		.optional()
		.describe(
			'A flag to get detailed lists of the completed, failed, partial and missing requirements numbers of the orders returned in the response. The default is false.',
		),
});
const activationGetOrderInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const activationCreateOrderInput = z.strictObject({
	body: z.strictObject({
		customerOrderId: identifier
			.optional()
			.describe(
				'An optional customer-defined reference ID for this order. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`. Only alphanumeric values, dashes, and spaces are allowed. Max length is 255 characters.',
			),
		phoneNumbers: tels,
		services: z
			.strictObject({
				voice: z
					.array(
						z.enum([
							'ALL',
							'INBOUND',
							'OUTBOUND_NATIONAL',
							'OUTBOUND_INTERNATIONAL',
						]),
					)
					.optional(),
				messaging: z.array(z.enum(['ALL'])).optional(),
				emergency: z.array(z.enum(['ALL'])).optional(),
			})
			.describe('Service types on which to apply specific action'),
		action: z.enum(['ACTIVATE', 'DEACTIVATE']),
	}),
});
const assignmentsListInput = z.strictObject({
	status: z
		.array(z.enum(['COMPLETE', 'PARTIAL', 'FAILED']))
		.min(1)
		.optional()
		.describe(
			"The status of the Phone Numbers Assignment order being searched for. COMPLETE, PARTIAL, and FAILED are 'terminal' states indicating that the order has finished all processing.",
		),
	tn: z
		.string()
		.optional()
		.describe('A Phone Number (TN) that is referenced in the order'),
	customerOrderId: identifier
		.optional()
		.describe(
			'The Customer Order ID is an ID assigned by the account owner to provide a reference number for the Phone Numbers Assignment order.',
		),
	createdDateFrom: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date after this date will be included. Format is yyyy-MM-dd",
		),
	createdDateTo: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date before this date will be included. Format is yyyy-MM-dd",
		),
	orderIdFragment: z
		.string()
		.optional()
		.describe(
			'This search parameter represents the internal Bandwidth App API ID that has been assigned to the Phone Numbers Assignment order. This parameter is the first few characters of the internal ID - the entire ID does not need to be specified.',
		),
	action: z
		.enum(['ASSIGNED', 'UNASSIGNED'])
		.optional()
		.describe(
			'Whether or not the results should be restricted to ASSIGNED or UNASSIGNED assignment actions.',
		),
	modifiedDateFrom: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the starting date of a date range (inclusive) that will be used to find Phone Numbers Assignment orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
	modifiedDateTo: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the ending date of a date range (inclusive) that will be used to find Phone Numbers Assignment orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
});
const assignmentsGetInput = z.strictObject({
	orderId: segment.describe('Phone Numbers Assignment order ID'),
});
const assignmentsCreateInput = z.strictObject({
	body: z.strictObject({
		customerOrderId: identifier
			.optional()
			.describe(
				'Optional customer-defined reference ID for this order. Only alphanumeric values, dashes and spaces are allowed. Not unique — Bandwidth applies no uniqueness constraint, so multiple orders may share the same value. Each order receives its own unique Bandwidth-assigned `orderId`.',
			),
		action: z
			.enum(['ASSIGN', 'UNASSIGN'])
			.describe(
				'The assignment action to perform on the provided phone numbers.',
			),
		phoneNumbers: tels.describe(
			'List of phone numbers in E.164 format to assign or unassign.',
		),
	}),
});
const reputationGetAccountInput = z.strictObject({});
const reputationListNumbersInput = z.strictObject({
	groupId: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of group IDs to filter by'),
		})
		.optional()
		.describe('Filter by group ID. If omitted, all groups will be included'),
	customerId: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of customer IDs to filter by'),
		})
		.optional()
		.describe(
			'Filter by customer ID. If omitted, all customers will be included',
		),
	phoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of phone numbers to filter by'),
		})
		.optional()
		.describe(
			'Filter by phone number. If omitted, all phone numbers will be included',
		),
	carriersReputationSummary: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe(
					'A comma-separated list of `carriersReputationSummary` values to filter by. Allowed values are `STATUS_PENDING`, `FLAGGED`, `CLEAN`. If omitted, all values will be included',
				),
		})
		.optional()
		.describe(
			'Filter by `carriersReputationSummary`. Allowed values are `STATUS_PENDING`, `FLAGGED`, `CLEAN`. If omitted, all values will be included',
		),
	pageNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of the page to return. If not specified, the default page is 0.',
		),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'The number of records to return. If not specified, the default size is 500.',
		),
});
const reputationGetStatsInput = z.strictObject({
	groupId: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of group IDs to filter by'),
		})
		.optional()
		.describe('Filter by group ID. If omitted, all groups will be included'),
	phoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of phone numbers to filter by'),
		})
		.optional()
		.describe(
			'Filter by phone number. If omitted, all phone numbers will be included',
		),
	carriersReputationSummary: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe(
					'A comma-separated list of `carriersReputationSummary` values to filter by. Allowed values are `STATUS_PENDING`, `FLAGGED`, `CLEAN`. If omitted, all values will be included',
				),
		})
		.optional()
		.describe(
			'Filter by `carriersReputationSummary`. Allowed values are `STATUS_PENDING`, `FLAGGED`, `CLEAN`. If omitted, all values will be included',
		),
	customerId: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('A comma-separated list of customer IDs to filter by'),
		})
		.optional()
		.describe(
			'Filter by customer ID. If omitted, all customers will be included',
		),
});
const reputationGetHistoryInput = z.strictObject({
	phoneNumber: tel.describe(
		'The phone number in E.164 format (e.g., +18558647776)',
	),
	scanTime: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Filter for reputation scans performed on or after this date and time (ISO 8601 format). If not specified, defaults to 3 months before the current date and time.',
				),
			lte: moment
				.optional()
				.describe(
					'Filter for reputation scans performed on or before this date and time (ISO 8601 format).',
				),
		})
		.optional()
		.describe(
			'Filter based on the time at which the reputation scan was performed. If omitted, all scan times will be included.',
		),
	pageNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of the page to return. If not specified, the default page is 0.',
		),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.optional()
		.describe(
			'The number of records to return. If not specified, the default size is 500.',
		),
});
const reputationListGroupsInput = z.strictObject({});
const reputationGetGroupInput = z.strictObject({
	groupId: segment.describe('The ID of the group'),
});
const reputationCreateGroupInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().min(1),
		intent: z
			.string()
			.regex(/^[A-Z]{3,4}$/)
			.describe(
				'Such as CUSE for customer service, APPR for appointment reminders, DEBC for debt collection or NPF for non-profit.',
			),
		customerId: z
			.number()
			.int()
			.positive()
			.optional()
			.describe('Only for accounts that sell to other companies.'),
	}),
});
const reputationUpdateGroupInput = z.strictObject({
	groupId: segment.describe('The ID of the group'),
	body: some(
		z.strictObject({
			name: z.string().optional().describe('The name of the group'),
			description: z
				.string()
				.optional()
				.describe('The description of the group'),
			intent: z
				.enum([
					'GOVN',
					'SATE',
					'ACCS',
					'SURV',
					'POLI',
					'FUND',
					'DEBC',
					'APPR',
					'INFO',
					'CUSE',
					'APPS',
					'BILL',
					'EMER',
					'ATTO',
					'FSER',
					'FRES',
					'HOSP',
					'INSU',
					'PHAR',
					'REST',
					'COLL',
					'NPF',
					'MUL',
				])
				.optional()
				.describe(
					'The intent or purpose of the group. This indicates how the phone numbers in the group will be used.',
				),
		}),
	),
});
const reputationDeleteGroupInput = z.strictObject({
	groupId: segment.describe('The ID of the group'),
});
const reputationSetNumbersInput = z.strictObject({
	body: z
		.strictObject({
			action: z
				.enum(['ADD', 'REMOVE'])
				.describe('The action to take with the specified phone numbers.'),
			groupId: identifier
				.optional()
				.describe(
					'The ID of the group to which phone numbers are being added. Required for the `ADD` action and ignored for the `REMOVE` action.',
				),
			phoneNumbers: tels
				.max(5000)
				.describe('The list of phone numbers in E.164 format.'),
		})
		.refine((v) => v.action !== 'ADD' || v.groupId !== undefined, {
			path: ['groupId'],
			message: 'Name the group to add them to',
		}),
});
const accountGetInput = z.strictObject({});
const accountCountSeatsInput = z.strictObject({});
const subAccountsListInput = z.strictObject({
	phoneNumberCounts: z
		.boolean()
		.optional()
		.describe(
			'Provides response payload with total phone number count for every Sub-Account on Account if specified as true. The default is false.',
		),
	locationDetails: z
		.boolean()
		.optional()
		.describe(
			'Provides a response payload with a list of locations for every Sub-Account on Account with fields: <ul> <li>LocationId (PeerId)</li> <li>LocationName (PeerName)</li> <li>Description</li> <li>IsDefaultLocation (IsDefaultPeer)</li> <li>Address</li> <li>FinalDestinationUri</li> <li>PremiseTrunks</li> <li>CallingName</li> <li>SsSendToCustomer</li> </ul> <p>Also each Sub-Account will contain a count of locations on it:</p> <ul> <li>SipPeerCount</li> </ul>',
		),
	summary: z
		.boolean()
		.optional()
		.describe(
			'Provides response payload with list of basic information about every Location for every Sub-Account on Account and overrides sipPeerDetails parameter if specified as true. The default is false.',
		),
});
const subAccountsGetInput = z.strictObject({
	siteId: segment.describe('Sub-Account ID'),
});
const subAccountsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		customerProvidedId: z.string().optional(),
		customerName: z.string().optional(),
	}),
});
const subAccountsDeleteInput = z.strictObject({
	siteId: segment.describe('Sub-Account ID'),
});
const subAccountsCountNumbersInput = z.strictObject({
	siteId: segment.describe('ID of the Site to retrieve count of TNs'),
});
const locationsListInput = z.strictObject({
	siteId: segment.describe('Sub-Account ID'),
});
const locationsGetInput = z.strictObject({
	siteId: segment.describe('Sub-Account ID'),
	sipPeerId: segment.describe('ID of the location'),
});
const locationsListNumbersInput = z.strictObject({
	siteId: segment.describe('Site ID, also known as Sub-Account'),
	sippeerId: segment.describe('ID of the Sip Peer to retrieve TNs information'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'The number of the paged results to be displayed. The default is 1.',
		),
	size: z
		.number()
		.int()
		.min(1)
		.max(5000)
		.describe(
			'The quantity of results displayed for each page. The default is 5000.',
		),
	includeAttributes: z
		.boolean()
		.optional()
		.describe(
			'If the value is false SipPeerTelephoneNumber will contain FullNumber tags only. This makes processing faster. The default is true.',
		),
});
const locationsCountNumbersInput = z.strictObject({
	siteId: segment.describe('Site ID, also known as Sub-Account'),
	sippeerId: segment.describe('ID of the Sip Peer to retrieve TNs count'),
});
const locationsGetNumberInput = z.strictObject({
	siteId: segment.describe('Site ID, also known as Sub-Account'),
	sippeerId: segment.describe('ID of the Sip Peer to retrieve TN information'),
	tn: tel.describe('A E.164 Telephone Number'),
});
const locationsUpdateNumberInput = z.strictObject({
	siteId: segment.describe('ID of the sub-account (site).'),
	sippeerId: segment.describe('ID of the SIP peer (location).'),
	tn: tel.describe('A E.164 phone number.'),
	body: some(
		z.strictObject({
			phoneNumber: z.string().optional().describe('The E.164 phone number.'),
			rpidFormat: z
				.enum(['10digit', '11digit', 'e164', 'false'])
				.optional()
				.describe('RPID format for the phone number.'),
			rewriteUser: z
				.string()
				.max(25)
				.optional()
				.describe('Rewrite user setting.'),
			callForward: z
				.string()
				.optional()
				.describe('Call forwarding number in E.164 format.'),
			callingNameDisplay: z
				.enum(['true', 'false'])
				.optional()
				.describe('Whether calling name display is enabled.'),
			tnAttributes: z
				.array(z.string())
				.optional()
				.describe(
					'TN attributes (NANP only). Valid values include Protected, External, Imported.',
				),
			messagingSettings: z
				.strictObject({
					smsEnabled: z
						.boolean()
						.optional()
						.describe('Whether SMS is enabled for this number.'),
				})
				.optional(),
		}),
	),
});
const applicationsListInput = z.strictObject({});
const applicationsGetInput = z.strictObject({
	applicationId: segment.describe('Application ID'),
});
const applicationsListLocationsInput = z.strictObject({
	applicationId: segment.describe('Application ID'),
});
const applicationsCreateInput = z.strictObject({
	body: z.strictObject({
		applicationName: z.string(),
		callInitiatedCallbackUrl: hook.optional(),
		callInitiatedFallbackMethod: z.string().optional(),
		callInitiatedFallbackUrl: hook.optional(),
		callInitiatedMethod: z.string().optional(),
		callStatusCallbackUrl: z.union([hook, z.literal('remove')]).optional(),
		callStatusMethod: z.string().optional(),
		callbackTimeout: z.string().optional(),
		callbackUrl: hook.optional(),
		inboundCallbackUrl: hook.optional(),
		msgCallbackUrl: hook.optional(),
		outboundCallbackUrl: hook.optional(),
		requestedCallbackTypes: z
			.array(
				z.enum([
					'MESSAGE_SENDING',
					'MESSAGE_SENT',
					'MESSAGE_FAILED',
					'MESSAGE_DELIVERED',
				]),
			)
			.optional(),
		serviceType: z.enum(['Voice-V2', 'Messaging-V2']),
	}),
});
const applicationsUpdateInput = z.strictObject({
	applicationId: segment.describe('Application ID'),
	body: some(
		z.strictObject({
			applicationName: z.string().optional(),
			callInitiatedCallbackUrl: hook.optional(),
			callInitiatedFallbackMethod: z.string().optional(),
			callInitiatedFallbackUrl: hook.optional(),
			callInitiatedMethod: z.string().optional(),
			callStatusCallbackUrl: z.union([hook, z.literal('remove')]).optional(),
			callStatusMethod: z.string().optional(),
			callbackTimeout: z.string().optional(),
			callbackUrl: hook.optional(),
			inboundCallbackUrl: hook.optional(),
			msgCallbackUrl: hook.optional(),
			outboundCallbackUrl: hook.optional(),
			requestedCallbackTypes: z
				.array(
					z.enum([
						'MESSAGE_SENDING',
						'MESSAGE_SENT',
						'MESSAGE_FAILED',
						'MESSAGE_DELIVERED',
					]),
				)
				.optional(),
		}),
	),
});
const applicationsDeleteInput = z.strictObject({
	applicationId: segment.describe('Application ID'),
});
const campaignsListInput = z.strictObject({
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	brandId: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filtering and sorting parameter for `brandId`. This will be the TCR-assigned brand ID.',
		),
	campaignName: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `campaignName`.'),
	campaignId: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filtering and sorting parameter for `campaignId`. This will be the TCR-assigned identifier for the campaign.',
		),
	bandwidthId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe(
			'Filtering parameter for `bandwidthId`, the internally generated identified used by Bandwidth.',
		),
	status: z
		.strictObject({
			eq: z
				.enum([
					'REGISTERING',
					'REGISTERED',
					'DECLINED',
					'UNREGISTERING',
					'EXPIRED',
					'SUSPENDED',
					'ERROR',
				])
				.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `status`.'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	modifiedDate: z
		.strictObject({
			gt: moment.optional(),
			lt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting parameter for `modifiedDate`.'),
	vettingStatus: z
		.strictObject({
			eq: z
				.enum(['APPROVED', 'PENDING', 'REJECTED', 'UNKNOWN', 'SUSPENDED'])
				.optional()
				.describe(
					'The overall vetting status of a campaign, based on `BANDWIDTH_DCA`, `DCA2_ACCEPTED`, `DCA2_READY`, and `PROXY` partner IDs in the `approvals` list.',
				),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `vettingStatus`.'),
});
const campaignsGetInput = z.strictObject({
	campaignId: segment.describe(
		'This ID can be the TCR-assigned identifier for the campaign, or the internally generated identifier used by Bandwidth to track the campaign before it is submitted to TCR. The latter is returned when a campaign is created.',
	),
});
const campaignsGetHistoryInput = z.strictObject({
	campaignId: segment.describe(
		'This ID can be the TCR-assigned identifier for the campaign, or the internally generated identifier used by Bandwidth to track the campaign before it is submitted to TCR. The latter is returned when a campaign is created.',
	),
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	message: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering and sorting parameter for `message`.'),
	userName: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering and sorting parameter for `userName`.'),
});
const campaignsListNumbersInput = z.strictObject({
	campaignId: segment.describe(
		'This ID can be the TCR-assigned identifier for the campaign, or the internally generated identifier used by Bandwidth to track the campaign before it is submitted to TCR. The latter is returned when a campaign is created.',
	),
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	phoneNumber: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `phoneNumber`.'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	modifiedDate: z
		.strictObject({
			gt: moment.optional(),
			lt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting parameter for `modifiedDate`.'),
	customerProfileId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering parameter for `customerProfileId`.'),
});
const campaignsDeactivateInput = z.strictObject({
	campaignId: segment.describe(
		'This ID can be the TCR-assigned identifier for the campaign, or the internally generated identifier used by Bandwidth to track the campaign before it is submitted to TCR. The latter is returned when a campaign is created.',
	),
});
const campaignsNudgeInput = z.strictObject({
	campaignId: segment.describe(
		'This ID can be the TCR-assigned identifier for the campaign, or the internally generated identifier used by Bandwidth to track the campaign before it is submitted to TCR. The latter is returned when a campaign is created.',
	),
	body: z.strictObject({
		nudgeIntent: z
			.enum(['APPEAL_REJECTION', 'REVIEW'])
			.describe(
				'The intent of a campaign nudge request. Which action is awaiting review?',
			),
		description: z
			.string()
			.max(1024)
			.optional()
			.describe('A description of the reason for the nudge request.'),
	}),
});
const brandsListInput = z.strictObject({
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	customerProfileId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering parameter for `customerProfileId`.'),
	bandwidthId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe(
			'Filtering parameter for `bandwidthId`, the internally generated identified used by Bandwidth.',
		),
	brandId: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filtering and sorting parameter for `brandId`. This will be the TCR-assigned brand ID.',
		),
	brandIdentityStatus: z
		.strictObject({
			contains: z
				.enum([
					'REGISTERING',
					'SELF_DECLARED',
					'VERIFIED',
					'VETTED_VERIFIED',
					'UNVERIFIED',
					'ERROR',
				])
				.optional()
				.describe('The identity status of the brand in TCR.'),
			eq: z
				.union([
					z.enum([
						'REGISTERING',
						'SELF_DECLARED',
						'VERIFIED',
						'VETTED_VERIFIED',
						'UNVERIFIED',
						'ERROR',
					]),
					z.array(
						z.enum([
							'REGISTERING',
							'SELF_DECLARED',
							'VERIFIED',
							'VETTED_VERIFIED',
							'UNVERIFIED',
							'ERROR',
						]),
					),
				])
				.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filtering and sorting parameter for `brandIdentityStatus`. `eq` accepts a single status or a list of statuses, e.g. `brandIdentityStatus[eq]=[VERIFIED,VETTED_VERIFIED]`.',
		),
	brandType: z
		.strictObject({
			contains: z
				.enum([
					'PRIVATE_PROFIT',
					'PUBLIC_PROFIT',
					'NON_PROFIT',
					'GOVERNMENT',
					'SOLE_PROPRIETOR',
				])
				.optional()
				.describe(
					'Entity type behind the brand. This is the form of business establishment.',
				),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `brandType`'),
	companyName: z
		.strictObject({
			contains: z
				.string()
				.max(255)
				.optional()
				.describe('Legal Company Name of the brand.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `companyName`'),
	displayName: z
		.strictObject({
			contains: z
				.string()
				.max(255)
				.optional()
				.describe('Display name of the brand.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `displayName`'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	modifiedDate: z
		.strictObject({
			gt: moment.optional(),
			lt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting parameter for `modifiedDate`.'),
});
const brandsGetInput = z.strictObject({
	brandId: segment.describe(
		'This can be the TCR-assigned brand ID, the Bandwidth-assigned identifier for this brand, or the customer profile ID that is associated to the brand in the given account (the last two IDs can be used even before the brand is successfully submitted to TCR).',
	),
});
const brandsListVettingsInput = z.strictObject({
	brandId: segment.describe(
		'This can be the TCR-assigned brand ID, the Bandwidth-assigned identifier for this brand, or the customer profile ID that is associated to the brand in the given account (the last two IDs can be used even before the brand is successfully submitted to TCR).',
	),
	bandwidthId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe(
			'Filtering parameter for `bandwidthId`, the internally generated identified used by Bandwidth.',
		),
	vettingId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe(
			"Filtering parameter for the external vetting provider's vetting identifier.",
		),
});
const campaignsListAllNumbersInput = z.strictObject({
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	status: z
		.strictObject({
			contains: z
				.enum(['PROCESSING', 'SUCCESS', 'FAILURE'])
				.optional()
				.describe('The status of a 10DLC registration'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `status`.'),
	phoneNumber: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Filtering and sorting parameter for `phoneNumber`.'),
	campaignId: z
		.strictObject({
			contains: z.string().optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filtering and sorting parameter for `campaignId`. This will be the TCR-assigned identifier for the campaign.',
		),
	customerProfileId: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering parameter for `customerProfileId`.'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	modifiedDate: z
		.strictObject({
			gt: moment.optional(),
			lt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting parameter for `modifiedDate`.'),
});
const campaignsGetNumberInput = z.strictObject({
	phoneNumber: tel.describe('Phone number in full E.164 format'),
});
const campaignsGetNumberHistoryInput = z.strictObject({
	phoneNumber: tel.describe('Phone number in full E.164 format'),
	offset: z
		.number()
		.optional()
		.describe(
			'Offset for pagination (from zero, the first returned record). The default is 0.',
		),
	limit: z
		.number()
		.max(250)
		.optional()
		.describe('Limit (page size) for pagination. The default is 50.'),
	createdDate: z
		.strictObject({
			lt: moment.optional(),
			gt: moment.optional(),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('Sorting and filtering parameter for `createdDate`.'),
	message: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering and sorting parameter for `message`.'),
	userName: z
		.strictObject({ contains: z.string().optional() })
		.optional()
		.describe('Filtering and sorting parameter for `userName`.'),
});
const tollFreeGetVerificationInput = z.strictObject({
	phoneNumber: tel.describe(
		'Valid Toll-Free telephone number in E.164 format.',
	),
});
const tollFreeListUseCasesInput = z.strictObject({});
const tollFreeRequestVerificationInput = z.strictObject({
	body: z.strictObject({
		businessAddress: z.strictObject({
			name: z
				.string()
				.min(1)
				.max(500)
				.describe('The name of the business using the toll-free number.'),
			addr1: z
				.string()
				.min(1)
				.max(500)
				.describe('The address of the business using the toll-free number.'),
			addr2: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('The address of the business using the toll-free number.'),
			city: z
				.string()
				.min(1)
				.max(500)
				.describe('The city of the business using the toll-free number.'),
			state: z
				.string()
				.min(1)
				.max(500)
				.describe('The state of the business using the toll-free number.'),
			zip: z
				.string()
				.min(1)
				.describe('The zip of the business using the toll-free number.'),
			url: z
				.url()
				.describe('The website of the business using the toll-free number.'),
		}),
		businessContact: z.strictObject({
			firstName: z
				.string()
				.min(1)
				.max(500)
				.describe(
					'The first name of the business contact using the toll-free number.',
				),
			lastName: z
				.string()
				.min(1)
				.max(500)
				.describe(
					'The last name of the business contact using the toll-free number.',
				),
			email: email,
			phoneNumber: z
				.string()
				.min(1)
				.max(500)
				.describe('Contact telephone number'),
		}),
		messageVolume: z
			.number()
			.int()
			.min(10)
			.max(10000000)
			.describe(
				'Estimated monthly volume of messages from the toll-free number.',
			),
		phoneNumbers: tels,
		useCase: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'The category of the use case. Must be a single value that exactly matches one of the values returned by tollFree.listUseCases. Starting February 2, 2027, requests with a value that is not on that list will be rejected.',
			),
		useCaseSummary: z
			.string()
			.min(1)
			.max(500)
			.describe('A general idea of the use case and customer.'),
		productionMessageContent: z
			.string()
			.min(1)
			.max(1000)
			.describe('Example of message content.'),
		optInWorkflow: z.strictObject({
			description: z.string().min(1).max(500),
			imageUrls: z.array(z.string().min(1).max(500)),
			confirmationResponse: z.string().max(500).nullable().optional(),
		}),
		additionalInformation: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('Any additional information.'),
		isvReseller: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('ISV name.'),
		privacyPolicyUrl: z
			.string()
			.max(500)
			.optional()
			.describe(
				'The Toll-Free Verification request privacy policy URL. This field will become required in February 2027.',
			),
		termsAndConditionsUrl: z
			.string()
			.max(500)
			.optional()
			.describe(
				'The Toll-Free Verification request terms and conditions policy URL. This field will become required in February 2027.',
			),
		businessDba: z
			.string()
			.max(500)
			.optional()
			.describe("The company 'Doing Business As'."),
		businessRegistrationNumber: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Government-issued business identifying number. **As of October 19th, 2026 this field is required when `businessEntityType` is _not_ `SOLE_PROPRIETOR`. If this field is provided, `businessRegistrationType` and `businessRegistrationIssuingCountry` are also required.**',
			),
		businessRegistrationType: z
			.enum([
				'EIN',
				'CBN',
				'NEQ',
				'PROVINCIAL_NUMBER',
				'CRN',
				'VAT',
				'ACN',
				'ABN',
				'BRN',
				'SIREN',
				'SIRET',
				'NZBN',
				'UST_IDNR',
				'CIF',
				'NIF',
				'CNPJ',
				'UID',
				'OTHER',
			])
			.nullable()
			.optional()
			.describe(
				'The type of business registration number. **As of October 19th, 2026 this field is required when `businessRegistrationNumber` is provided.**',
			),
		businessRegistrationIssuingCountry: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The country issuing the business registration in ISO-3166-1 alpha-3 format. Alpha-2 format is accepted by the API, but alpha-3 is highly encouraged.',
			),
		businessEntityType: z
			.enum([
				'SOLE_PROPRIETOR',
				'PRIVATE_PROFIT',
				'PUBLIC_PROFIT',
				'NON_PROFIT',
				'GOVERNMENT',
			])
			.describe(
				'The type of registered business. **As of October 19th, 2026 submissions using a value other than `SOLE_PROPRIETOR` must provide a value for `businessRegistrationNumber`, `businessRegistrationType`, and `businessRegistrationIssuingCountry`. Failure to adhere to these constraints will result in a 400 Bad Request rejection.**',
			),
		helpMessageResponse: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('A message that gets sent to users requesting help.'),
		ageGatedContent: z
			.boolean()
			.optional()
			.describe('Indicates whether the content is age-gated.'),
	}),
});
const tollFreeUpdateVerificationInput = z.strictObject({
	phoneNumber: tel.describe(
		'Valid Toll-Free telephone number in E.164 format.',
	),
	body: z.strictObject({
		submission: z.strictObject({
			businessAddress: z.strictObject({
				name: z
					.string()
					.min(1)
					.max(500)
					.describe('The name of the business using the toll-free number.'),
				addr1: z
					.string()
					.min(1)
					.max(500)
					.describe('The address of the business using the toll-free number.'),
				addr2: z
					.string()
					.max(500)
					.nullable()
					.optional()
					.describe('The address of the business using the toll-free number.'),
				city: z
					.string()
					.min(1)
					.max(500)
					.describe('The city of the business using the toll-free number.'),
				state: z
					.string()
					.min(1)
					.max(500)
					.describe('The state of the business using the toll-free number.'),
				zip: z
					.string()
					.min(1)
					.describe('The zip of the business using the toll-free number.'),
				url: z
					.url()
					.describe('The website of the business using the toll-free number.'),
			}),
			businessContact: z.strictObject({
				firstName: z
					.string()
					.min(1)
					.max(500)
					.describe(
						'The first name of the business contact using the toll-free number.',
					),
				lastName: z
					.string()
					.min(1)
					.max(500)
					.describe(
						'The last name of the business contact using the toll-free number.',
					),
				email: email,
				phoneNumber: z
					.string()
					.min(1)
					.max(500)
					.describe('Contact telephone number'),
			}),
			messageVolume: z
				.number()
				.int()
				.min(10)
				.max(10000000)
				.describe(
					'Estimated monthly volume of messages from the toll-free number.',
				),
			useCase: z
				.string()
				.min(1)
				.max(500)
				.describe(
					'The category of the use case. Must be a single value that exactly matches one of the values returned by tollFree.listUseCases. Starting February 2, 2027, requests with a value that is not on that list will be rejected.',
				),
			useCaseSummary: z
				.string()
				.min(1)
				.max(500)
				.describe('A general idea of the use case and customer.'),
			productionMessageContent: z
				.string()
				.min(1)
				.max(1000)
				.describe('Example of message content.'),
			optInWorkflow: z.strictObject({
				description: z.string().min(1).max(500),
				imageUrls: z.array(z.string().min(1).max(500)),
				confirmationResponse: z.string().max(500).nullable().optional(),
			}),
			additionalInformation: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('Any additional information.'),
			isvReseller: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('ISV name.'),
			privacyPolicyUrl: z
				.string()
				.max(500)
				.optional()
				.describe(
					'The Toll-Free Verification request privacy policy URL. This field will become required in February 2027.',
				),
			termsAndConditionsUrl: z
				.string()
				.max(500)
				.optional()
				.describe(
					'The Toll-Free Verification request terms and conditions policy URL. This field will become required in February 2027.',
				),
			businessDba: z
				.string()
				.max(500)
				.optional()
				.describe("The company 'Doing Business As'."),
			businessRegistrationNumber: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe(
					'Government-issued business identifying number. **As of October 19th, 2026 this field is required when `businessEntityType` is _not_ `SOLE_PROPRIETOR`. If this field is provided, `businessRegistrationType` and `businessRegistrationIssuingCountry` are also required.**',
				),
			businessRegistrationType: z
				.enum([
					'EIN',
					'CBN',
					'NEQ',
					'PROVINCIAL_NUMBER',
					'CRN',
					'VAT',
					'ACN',
					'ABN',
					'BRN',
					'SIREN',
					'SIRET',
					'NZBN',
					'UST_IDNR',
					'CIF',
					'NIF',
					'CNPJ',
					'UID',
					'OTHER',
				])
				.nullable()
				.optional()
				.describe(
					'The type of business registration number. **As of October 19th, 2026 this field is required when `businessRegistrationNumber` is provided.**',
				),
			businessEntityType: z
				.enum([
					'SOLE_PROPRIETOR',
					'PRIVATE_PROFIT',
					'PUBLIC_PROFIT',
					'NON_PROFIT',
					'GOVERNMENT',
				])
				.describe(
					'The type of registered business. **As of October 19th, 2026 submissions using a value other than `SOLE_PROPRIETOR` must provide a value for `businessRegistrationNumber`, `businessRegistrationType`, and `businessRegistrationIssuingCountry`. Failure to adhere to these constraints will result in a 400 Bad Request rejection.**',
				),
			businessRegistrationIssuingCountry: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The country issuing the business registration in ISO-3166-1 alpha-3 format. Alpha-2 format is accepted by the API, but alpha-3 is highly encouraged.',
				),
			helpMessageResponse: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('A message that gets sent to users requesting help.'),
			ageGatedContent: z
				.boolean()
				.optional()
				.describe('Indicates whether the content is age-gated.'),
		}),
	}),
});
const tollFreeDeleteVerificationInput = z.strictObject({
	phoneNumber: tel.describe(
		'Valid Toll-Free telephone number in E.164 format.',
	),
});
const shortCodesListInput = z.strictObject({
	offset: z
		.number()
		.int()
		.optional()
		.describe('The offset number of the results to return. The default is 0.'),
	limit: z
		.number()
		.int()
		.max(250)
		.optional()
		.describe(
			'The number of entities to return based in the offset. The default is 50.',
		),
	shortCode: z
		.strictObject({ eq: z.string().optional() })
		.optional()
		.describe("Query param to filter by 'shortCode'"),
	country: z
		.strictObject({ eq: z.enum(['USA', 'CAN']).optional() })
		.optional()
		.describe("Query param to filter by 'country'"),
});
const shortCodesGetInput = z.strictObject({
	shortCode: segment.describe('The short code number used in the request.'),
	country: segment.describe('The short code number country.'),
});
const shortCodesGetHistoryInput = z.strictObject({
	shortCode: segment,
	country: segment.describe('The short code number country.'),
	offset: z
		.number()
		.int()
		.optional()
		.describe('The offset number of the results to return. The default is 0.'),
	limit: z
		.number()
		.int()
		.max(250)
		.optional()
		.describe(
			'The number of entities to return based in the offset. The default is 50.',
		),
	version: z
		.strictObject({ sort: z.enum(['ASC', 'DESC']).optional() })
		.optional()
		.describe('Sorting parameters for `version`'),
});
const shortCodesListCampaignsInput = z.strictObject({
	customerProfileId: z
		.strictObject({
			contains: z
				.string()
				.max(36)
				.optional()
				.describe(
					'The unique identifier of the customer profile associated with this short code campaign.',
				),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'The query parameter for the unique identifier of the customer profile. This is used to sort and filter the short code campaigns by the customer profile.',
		),
	customerProfileName: z
		.strictObject({
			contains: z
				.string()
				.max(500)
				.optional()
				.describe(
					'The name of the customer profile associated with this short code campaign.',
				),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'The query parameter for the name of the customer profile. This is used to sort and filter the short code campaigns by the customer profile.',
		),
	countryCode: z
		.string()
		.optional()
		.describe(
			'The query parameter for the country code of the short code. This is used to sort and filter the short code campaigns by country code.',
		),
	shortCodePhoneNumber: z
		.strictObject({
			contains: z
				.string()
				.max(10)
				.optional()
				.describe(
					'The short code phone number associated with this campaign. This field may be an empty string if the campaign is not yet associated with a short code.',
				),
		})
		.optional()
		.describe(
			'The query parameter for the short code. This is used to sort and filter the short code campaigns by the short code.',
		),
	campaignStatus: z
		.strictObject({
			contains: z
				.enum([
					'PENDING_USE_CASE_REVIEW',
					'PENDING_BW_REVIEW',
					'PROVISIONING_SHORTCODE',
					'ACTION_REQUIRED',
					'PENDING_CARRIER_REVIEW',
					'APPROVED',
					'DENIED',
					'ABANDONED',
					'DELETED',
				])
				.optional()
				.describe('The status of the short code campaign.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional(),
	lastUpdated: z
		.strictObject({ sort: z.enum(['ASC', 'DESC']).optional() })
		.optional(),
	campaignName: z
		.strictObject({
			contains: z.string().optional().describe('The name for this campaign'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional(),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'The query parameter for the number of results to return. This limits the number of short code campaigns returned.',
		),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The query parameter for the number of results to skip. This skips the number of short code campaigns returned.',
		),
});
const shortCodesGetCampaignInput = z.strictObject({
	campaignId: segment.describe(
		'The path parameter for the unique identifier of the campaign.',
	),
});
const shortCodesGetCampaignHistoryInput = z.strictObject({
	campaignId: segment.describe(
		'The path parameter for the unique identifier of the campaign.',
	),
	version: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The query parameter for the version of the campaign. This filters the short code campaign histories by the version.',
		),
});
const whatsappListNumbersInput = z.strictObject({
	approvedDisplayName: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `approvedDisplayName` (case insensitive). Defaults to sorting by `approvedDisplayName` in ascending order (`sort=ASC`).',
		),
	status: z
		.strictObject({
			eq: z
				.enum(['PROCESSING', 'REGISTERED', 'FAILED', 'DEREGISTERED'])
				.optional()
				.describe(
					"The current lifecycle status of a phone number's WhatsApp registration.",
				),
		})
		.optional()
		.describe(
			'Filter the results to phone numbers in a specific WhatsApp status.',
		),
	wabaId: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
		})
		.optional()
		.describe('Filter the results to phone numbers belonging to this WABA.'),
	businessPortfolioId: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
		})
		.optional()
		.describe('Filter the results to this business portfolio.'),
	customerProfileId: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
		})
		.optional()
		.describe(
			'Filter the results to phone numbers associated with this customer profile ID.',
		),
	createdDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `createdDate`. Defaults to sorting by most recently created first (`sort=DESC`).',
		),
	modifiedDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `modifiedDate`. Defaults to sorting by most recently modified first (`sort=DESC`).',
		),
	limit: z
		.number()
		.int()
		.min(0)
		.max(250)
		.optional()
		.describe(
			'Max number of records returned. Defaults to 50; the maximum is 250.',
		),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Position in the dataset of a particular record to start the response.',
		),
});
const whatsappGetNumberInput = z.strictObject({
	phoneNumber: tel.describe(
		'The phone number in E.164 format, including the leading `+`.',
	),
});
const whatsappGetNumberHistoryInput = z.strictObject({
	phoneNumber: tel.describe(
		'The phone number in E.164 format, including the leading `+`.',
	),
	createdDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `createdDate`. Defaults to sorting by most recently created first (`sort=DESC`).',
		),
	limit: z
		.number()
		.int()
		.min(0)
		.max(250)
		.optional()
		.describe(
			'Max number of records returned. Defaults to 50; the maximum is 250.',
		),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Position in the dataset of a particular record to start the response.',
		),
});
const whatsappListAccountsInput = z.strictObject({
	businessPortfolioId: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
		})
		.optional()
		.describe('Filter the results to this business portfolio.'),
	name: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe('Filter and sort the results by `name` (case insensitive).'),
	createdDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `createdDate`. Defaults to sorting by most recently created first (`sort=DESC`).',
		),
	modifiedDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `modifiedDate`. Defaults to sorting by most recently modified first (`sort=DESC`).',
		),
	limit: z
		.number()
		.int()
		.min(0)
		.max(250)
		.optional()
		.describe(
			'Max number of records returned. Defaults to 50; the maximum is 250.',
		),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Position in the dataset of a particular record to start the response.',
		),
});
const whatsappGetAccountInput = z.strictObject({
	wabaId: segment.describe("Meta's WhatsApp Business Account (WABA) ID."),
});
const whatsappListPortfoliosInput = z.strictObject({
	name: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe('Filter and sort the results by `name` (case insensitive).'),
	createdDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `createdDate`. Defaults to sorting by most recently created first (`sort=DESC`).',
		),
	modifiedDate: z
		.strictObject({
			eq: moment.optional(),
			gte: moment.optional(),
			lte: moment.optional(),
			sort: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe(
					'Sort direction. The default varies by field: name-like fields default to ascending (A-Z); date fields default to descending (most recent first).',
				),
		})
		.optional()
		.describe(
			'Filter and sort the results by `modifiedDate`. Defaults to sorting by most recently modified first (`sort=DESC`).',
		),
	customerProfileId: z
		.strictObject({
			eq: z.string().optional(),
			contains: z.string().optional(),
		})
		.optional()
		.describe(
			'Filter the results to phone numbers associated with this customer profile ID.',
		),
	limit: z
		.number()
		.int()
		.min(0)
		.max(250)
		.optional()
		.describe(
			'Max number of records returned. Defaults to 50; the maximum is 250.',
		),
	offset: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Position in the dataset of a particular record to start the response.',
		),
});
const whatsappGetPortfolioInput = z.strictObject({
	businessPortfolioId: segment.describe("Meta's business portfolio ID."),
});
const portInsCheckNumbersInput = z.strictObject({
	groupByRateCenter: z
		.boolean()
		.optional()
		.describe(
			'Controls how portable phone numbers are grouped in the response. When `true` (default) or omitted, numbers are grouped by rate center and each group includes a `rateCenter` object. Applies to US and Canada (NANP) numbers only; international and toll-free groups ignore this parameter.',
		),
	body: z.strictObject({ phoneNumbers: tels.max(5000) }),
});
const portInsListLeadTimesInput = z.strictObject({
	countryCodeA3: z
		.string()
		.optional()
		.describe('Country code of the address in ISO 3166-1 alpha-3 format.'),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.optional()
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
});
const portInsListCarriersInput = z.strictObject({
	countryCodeA3: z
		.string()
		.min(1)
		.describe('Country code of the address in ISO 3166-1 alpha-3 format.'),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
});
const portInsListNeededDocumentsInput = z.strictObject({
	countryCodeA3: z
		.string()
		.min(1)
		.describe('Country code of the address in ISO 3166-1 alpha-3 format.'),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
});
const portInsListInput = z.strictObject({
	page: z
		.string()
		.min(1)
		.describe('1 for the first page, then the ID in the next link.'),
	size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.describe('The number of port-ins retrieved. The default is 300.'),
	status: z
		.strictObject({
			eq: z.string().optional().describe('Exact match on processing status.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filter and sort parameter for processing status. Legacy scalar form (`status=complete`) is preserved for backward compatibility. V3 bracket form adds sort control: `status[eq]=COMPLETE` (filter) and `status[sort]=ASC` (sort). Multiple values may be comma-separated for OR semantics (e.g. `status[eq]=PENDING,COMPLETE`).',
		),
	startdate: day
		.optional()
		.describe(
			'<p>The earliest date that the order was last modified. <strong>NOTE: </strong> startdate and enddate must be simultaneously declared.</p>',
		),
	enddate: day
		.optional()
		.describe(
			'<p>The latest date that the order was last modified. <strong>NOTE: </strong> startdate and enddate must be simultaneously declared.</p>',
		),
	tn: z
		.number()
		.int()
		.positive()
		.optional()
		.describe(
			'<p><b class="required">*</b> The billing telephone number associated with the port-in(s). Note that tn cannot be combined with any of the date-based query parameters (date, startdate, or enddate).</p>',
		),
	countryCodeA3: z
		.string()
		.optional()
		.describe('Country code of the address in ISO 3166-1 alpha-3 format.'),
	phoneNumberType: z
		.enum(['GEOGRAPHIC', 'NATIONAL', 'MOBILE', 'TOLL_FREE', 'SHARED_COST'])
		.optional()
		.describe(
			'The type of phone number. The system defaults to return phone numbers of all types when the query parameter is not passed. The countryCodeA3 is a required parameter with phone number type.',
		),
	customerOrderId: z
		.strictObject({
			eq: z.string().optional().describe('Exact match on Customer Order ID.'),
			startsWith: z
				.string()
				.optional()
				.describe('Prefix match on Customer Order ID.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filter and sort parameter for Customer Order ID. Legacy scalar form (`customerOrderId=PO-58472159`) is preserved for backward compatibility. V3 bracket form adds sort control: `customerOrderId[eq]`, `customerOrderId[startsWith]`, `customerOrderId[sort]`.',
		),
	pon: z
		.strictObject({
			eq: z.string().optional().describe('Exact match on PON.'),
			startsWith: z.string().optional().describe('Prefix match on PON.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'Filter and sort parameter for PON (Port Order Number). Legacy scalar form (`pon=979E019287CDF6A1`) is preserved for backward compatibility. V3 bracket form adds sort control: `pon[eq]`, `pon[startsWith]`, `pon[sort]`.',
		),
	date: day
		.optional()
		.describe(
			'The date when orders were modified. Note that this differs from the last modified date of an order. For example, if an order reached FOC on 2020-01-15, and completed on 2020-01-16, searching by date 2020-01-15 will return an entry for the order in FOC state with last modified date of 1/15.',
		),
	orderId: z
		.strictObject({
			eq: z.string().optional().describe('Exact match on Order ID.'),
			startsWith: z.string().optional().describe('Prefix match on Order ID.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe('V3 filter and sort parameter for Order ID.'),
	orderDate: z
		.strictObject({
			gte: day
				.optional()
				.describe('Include orders created on or after this date.'),
			lte: day
				.optional()
				.describe('Include orders created on or before this date.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'V3 filter and sort parameter for order creation date (ISO 8601, YYYY-MM-DD).',
		),
	lastUpdated: z
		.strictObject({
			gte: day
				.optional()
				.describe('Include orders last modified on or after this date.'),
			lte: day
				.optional()
				.describe('Include orders last modified on or before this date.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'V3 filter and sort parameter for last-modified date (ISO 8601, YYYY-MM-DD).',
		),
	btn: z
		.strictObject({
			eq: z.string().optional().describe('Exact match on BTN.'),
			sort: z.enum(['ASC', 'DESC']).optional(),
		})
		.optional()
		.describe(
			'V3 filter and sort parameter for BTN (Billing Telephone Number).',
		),
});
const portInsGetInput = z.strictObject({
	orderId: segment.describe('The port-in order ID.'),
});
const portInsGetStatisticsInput = z.strictObject({});
const portInsGetStatusHistoryInput = z.strictObject({
	pon: z
		.string()
		.optional()
		.describe(
			'<p><b class="required">*</b> The port order number. Note that pon cannot be combined with any of the date-based query parameters (date, startdate, or enddate).</p>',
		),
	orderId: identifier
		.optional()
		.describe('Unique identifier for a port-in order within our platform.'),
});
const portInsListNumbersInput = z.strictObject({
	orderId: segment.describe('The port-in order ID.'),
});
const portInsListDatesInput = z.strictObject({
	orderId: segment.describe('The port-in order ID.'),
});
const portInsGetActivationInput = z.strictObject({
	orderId: segment.describe('The port-in order ID.'),
});
const portInsActivateInput = z.strictObject({
	orderId: segment.describe('The port-in order ID.'),
	body: z.strictObject({
		autoActivationDate: moment.describe(
			'The date when auto activation is requested. RFC 3339 format.',
		),
	}),
});
const portInsCancelInput = z.strictObject({ orderId: segment });
const portInsListNotesInput = z.strictObject({ orderId: segment });
const portInsListDocumentsInput = z.strictObject({
	portinOrderId: segment.describe(
		'ID of a port-in order to retrieve or modify',
	),
});
const portInsGetDocumentInput = z.strictObject({
	portinOrderId: segment.describe(
		'ID of a port-in order to retrieve or modify',
	),
	documentId: segment.describe('ID of the uploaded document'),
});
const portInsDownloadDocumentInput = z.strictObject({
	portinOrderId: segment.describe(
		'ID of a port-in order to retrieve or modify',
	),
	documentId: segment.describe('ID of the uploaded document'),
});
const portInsDeleteDocumentInput = z.strictObject({
	portinOrderId: segment.describe(
		'ID of a port-in order to retrieve or modify',
	),
	documentId: segment.describe('ID of the uploaded document'),
});
const portOutsListInput = z.strictObject({
	page: z
		.string()
		.min(1)
		.describe('1 for the first page, then the ID in the next link.'),
	size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.describe('The number of port-outs retrieved. The default is 300.'),
	status: z
		.string()
		.optional()
		.describe('Displays the port-outs with the given status.'),
	date: z
		.string()
		.optional()
		.describe('The date of when the order was placed.'),
	startdate: z
		.string()
		.optional()
		.describe('The earliest date that the order was last modified.'),
	enddate: z
		.string()
		.optional()
		.describe('The latest date that the order was last modified.'),
	countryCodeA3: z
		.string()
		.optional()
		.describe('Country code used to filter results.'),
});
const portOutsGetInput = z.strictObject({
	orderId: segment.describe('The port-out order ID.'),
});
const portOutsListNotesInput = z.strictObject({
	orderId: segment.describe('ID of order to retrieve'),
});
const lineOptionsListInput = z.strictObject({
	status: z
		.enum(['RECEIVED', 'PROCESSING', 'COMPLETE', 'PARTIAL', 'FAILED'])
		.optional()
		.describe('The status of the TN Options order being searched for.'),
	phoneNumber: z
		.string()
		.optional()
		.describe('A phone number that is referenced in the order.'),
	customerOrderId: identifier
		.optional()
		.describe(
			'Filter orders by a customer-assigned reference ID. Because `customerOrderId` is not unique — Bandwidth applies no uniqueness constraint — this query may return multiple orders if the same value was used across multiple orders. Each result will have a distinct Bandwidth-assigned `orderId`.',
		),
	modifiedDateFrom: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the starting date of a date range (inclusive) that will be used to find TN Options orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
	modifiedDateTo: z
		.string()
		.optional()
		.describe(
			'For Date-based searches, the ending date of a date range (inclusive) that will be used to find TN Options orders that were modified within the date range. It is in the form yyyy-MM-dd.',
		),
	createdDateFrom: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date after this date will be included. Format is yyyy-MM-dd.",
		),
	createdDateTo: z
		.string()
		.optional()
		.describe(
			"Checks the order's creation date against this value. Orders that have a creation date before this date will be included. Format is yyyy-MM-dd.",
		),
	lastModifiedAfter: z
		.string()
		.optional()
		.describe(
			"Checks the order's last modified date against this value. Orders that have a modification date after this date will be included. Format is yyyy-MM-dd.",
		),
	lastModifiedBy: z
		.string()
		.optional()
		.describe(
			'This is the user-name of the user that last modified the TN Options order.',
		),
	orderIdFragment: z
		.string()
		.optional()
		.describe(
			'<b>*</b> This search parameter represents the internal Bandwidth App API ID that has been assigned to the TN Options order. This parameter is the first few characters of the internal ID - the entire ID does not need to be specified.',
		),
	orderDetails: z
		.boolean()
		.optional()
		.describe(
			'If set to true, a list of order details will be displayed instead the summary information.',
		),
});
const lineOptionsGetInput = z.strictObject({
	orderId: segment.describe(
		'Order ID is the unique identifier for the TN Options order. It is a UUID that is generated by Bandwidth when the order is created. It can be used to retrieve the details of a specific TN Options order.',
	),
});
const lineOptionsGetHistoryInput = z.strictObject({
	orderId: segment.describe(
		'Order ID is the unique identifier for the TN Options order. It is a UUID that is generated by Bandwidth when the order is created. It can be used to retrieve the details of a specific TN Options order.',
	),
});
const lineOptionsCreateInput = z.strictObject({
	body: z.strictObject({
		customerOrderId: z
			.string()
			.regex(/^[\w -]{1,255}$/)
			.optional(),
		tnOptionGroups: z
			.array(
				some(
					z
						.strictObject({
							phoneNumbers: tels,
							sms: z
								.enum(['ON', 'OFF', 'UNCHANGED', 'SYSTEM_DEFAULT'])
								.optional(),
							a2pSettings: z
								.strictObject({
									action: z.enum([
										'UNCHANGED',
										'SYSTEM_DEFAULT',
										'OFF',
										'DELETE',
										'AS_SPECIFIED',
									]),
									campaignId: z.string().min(1).optional(),
								})
								.refine(
									(v) =>
										v.action !== 'AS_SPECIFIED' || v.campaignId !== undefined,
									{ path: ['campaignId'], message: 'Name the campaign' },
								)
								.optional()
								.describe('AS_SPECIFIED puts the numbers on the campaign.'),
							callForward: z
								.union([tel, z.enum(['UNCHANGED', 'SYSTEM_DEFAULT'])])
								.optional()
								.describe('All calls go to this phone.'),
							callingNameDisplay: z
								.enum(['ON', 'OFF', 'UNCHANGED', 'SYSTEM_DEFAULT'])
								.optional(),
							protected: z
								.enum(['true', 'false', 'UNCHANGED', 'SYSTEM_DEFAULT'])
								.optional()
								.describe(
									'true guards a number against being given back by mistake.',
								),
						})
						.refine(
							(v) =>
								Object.entries(v).some(
									([key, value]) =>
										key !== 'phoneNumbers' && value !== undefined,
								),
							'Name an option to change',
						),
				),
			)
			.min(1),
	}),
});
const insightsListCallsInput = z.strictObject({
	callId: identifier.optional().describe('Exact Match, any valid call ID.'),
	sipCallId: identifier
		.optional()
		.describe('Filter Type: Exact Match, any valid SIP call ID.'),
	programmableCallId: identifier
		.optional()
		.describe(
			'Filter Type: Exact Match, any valid Programmable Voice call ID.',
		),
	startTime: z
		.string()
		.min(1)
		.describe('A range such as gte:2027-01-01T00:00:00Z, in UTC.')
		.optional(),
	endTime: z
		.string()
		.min(1)
		.describe('A range such as lte:2027-01-02T00:00:00Z, in UTC.')
		.optional(),
	callingNumber: z
		.string()
		.optional()
		.describe(
			'Short number exact match, Short number Multimatch, Short number prefix match, E.164 exact match, E.164 Multimatch, E.164 prefix match, Alphanumeric exact match, Alphanumeric Multimatch, Alphanumeric prefix match.',
		),
	calledNumber: z
		.string()
		.optional()
		.describe(
			'Short number exact match, Short number Multimatch, Short number prefix match, E.164 exact match, E.164 Multimatch, E.164 prefix match, Alphanumeric exact match, Alphanumeric Multimatch, Alphanumeric prefix match.',
		),
	callDirection: z
		.array(
			z.enum([
				'INBOUND',
				'INBOUND-FORWARDED',
				'OUTBOUND',
				'OUTBOUND-FORWARDED',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Direction of call. Filter Type: Exact Match, Multi Match. Example: * Exact Match: OUTBOUND * Multi Match: OUTBOUND-FORWARDED,OUTBOUND',
		),
	callType: z
		.enum([
			'EMERGENCY',
			'INBOUND-TFOOS',
			'INFORMATION',
			'INTERNATIONAL',
			'INTERNATIONAL-INTERNAL',
			'INTERSTATE',
			'INTRASTATE',
			'INTL-BLOCK',
			'LOCAL',
			'OPERATOR',
			'OTHER-N11',
			'SIPURI-EXT',
			'TOLLFREE-IN',
			'TOLLFREE-OUT',
			'UNDETERMINED',
		])
		.optional()
		.describe('Filter Type: Exact Match, any valid call type.'),
	callResult: z
		.enum(['COMPLETE', 'INCOMPLETE'])
		.optional()
		.describe('Filter Type: Exact Match, any valid call result type.'),
	hangUpSource: z
		.enum(['BANDWIDTH_INTERNAL', 'CALLED_PARTY', 'CALLING_PARTY'])
		.optional()
		.describe('Filter Type: Exact Match, any valid hang up source.'),
	sipResponseCode: z
		.array(z.union([z.string(), z.number().int()]))
		.min(1)
		.optional()
		.describe(
			'Filter Type: Exact Match, Multi Match. Example: * Exact Match: 200 * Multi Match: 200, 202',
		),
	subAccount: z
		.string()
		.optional()
		.describe('Filter Type: Exact Match. Examples: 1234,2345'),
	locationId: identifier
		.optional()
		.describe('Filter Type: Exact Match. Examples: 1234,2345'),
	sourceCountryCodeA3: z
		.string()
		.optional()
		.describe(
			'Filter by the source country of the call using ISO 3166-1 alpha-3 country codes (e.g. `USA`, `IRL`). Accepts an exact match or a comma-separated list for multi-match (e.g. `USA,CAN`).',
		),
	destinationCountryCodeA3: z
		.string()
		.optional()
		.describe(
			'Filter by the destination country of the call using ISO 3166-1 alpha-3 country codes (e.g. `USA`, `IRL`). Accepts an exact match or a comma-separated list for multi-match (e.g. `USA,CAN`).',
		),
	sourceIp: z
		.string()
		.optional()
		.describe(
			'Filter by the source IP address of the call. Accepts IPv4 or IPv6 format. IPv6 colons must be URL-encoded as `%3A`. Filter Type: Exact Match.',
		),
	destinationIp: z
		.string()
		.optional()
		.describe(
			'Filter by the destination IP address of the call. Accepts IPv4 or IPv6 format. IPv6 colons must be URL-encoded as `%3A`. Filter Type: Exact Match.',
		),
	qualityStatus: z
		.enum(['GOOD', 'AVERAGE', 'BAD'])
		.optional()
		.describe(
			'Filter by the overall call quality status, derived from a combination of Jitter, Latency, and Packet Loss Percentage. Only available for accounts with the Advanced Quality Metrics feature.',
		),
	attestationIndicator: z
		.array(z.enum(['A', 'B', 'C']))
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Filter by STIR/SHAKEN attestation level. Filter Type: Exact Match or Multi Match (comma-separated).',
		),
	sort: z
		.string()
		.optional()
		.describe(
			'The field and direction to sort by, combined with a colon. Direction is one of asc, desc.',
		),
	offset: z
		.number()
		.int()
		.optional()
		.describe('Return records starting at the nth record.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('The maximum records to return per page. The default is 100.'),
	region: z
		.enum(['US', 'EU', 'ALL'])
		.optional()
		.describe(
			'Filter Type: Exact Match, any valid region. Use ALL to search both US and EU regions in a single call. Defaults to US.',
		),
});
const insightsGetCallInput = z.strictObject({
	callId: segment.describe(
		'Filter Type: Exact Match, any valid call ID. By default this is treated as a plain string. If the call ID contains characters that are not permitted in a URL path (notably `/`), pass it as a base64url (RFC 4648 §5) encoded string and set the `callIdEncoding` query parameter to `BASE64_URL` so it is decoded before lookup.',
	),
	callIdEncoding: z
		.enum(['RAW', 'BASE64_URL'])
		.optional()
		.describe(
			'Opt-in encoding applied to the `callId` path parameter. When set to `BASE64_URL`, the `callId` is decoded as a base64url (RFC 4648 §5) string before lookup. This allows call IDs containing characters that are not permitted in a URL path (notably `/`) to be passed safely. When omitted or set to `RAW`, the `callId` is used verbatim.',
		),
	region: z
		.enum(['US', 'EU', 'ALL'])
		.optional()
		.describe(
			'Filter Type: Exact Match, any valid region. Use ALL to search both US and EU regions in a single call. Defaults to US.',
		),
});
const insightsGetCallCountsInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callResult: z
		.strictObject({
			eq: z
				.enum(['COMPLETED', 'INCOMPLETE'])
				.optional()
				.describe('Filter results by call completion status.'),
		})
		.optional()
		.describe(
			'Filter results by call completion status. Accepts a single value: `COMPLETED` or `INCOMPLETE`. If not provided, results for all call results will be returned.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetMinutesOfUseInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callResult: z
		.strictObject({
			eq: z
				.enum(['COMPLETED', 'INCOMPLETE'])
				.optional()
				.describe('Filter results by call completion status.'),
		})
		.optional()
		.describe(
			'Filter results by call completion status. Accepts a single value: `COMPLETED` or `INCOMPLETE`. If not provided, results for all call results will be returned.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetConnectionRatesInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callResult: z
		.strictObject({
			eq: z
				.enum(['COMPLETED', 'INCOMPLETE'])
				.optional()
				.describe('Filter results by call completion status.'),
		})
		.optional()
		.describe(
			'Filter results by call completion status. Accepts a single value: `COMPLETED` or `INCOMPLETE`. If not provided, results for all call results will be returned.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetCompletedCallsInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callResult: z
		.strictObject({
			eq: z
				.enum(['COMPLETED', 'INCOMPLETE'])
				.optional()
				.describe('Filter results by call completion status.'),
		})
		.optional()
		.describe(
			'Filter results by call completion status. Accepts a single value: `COMPLETED` or `INCOMPLETE`. If not provided, results for all call results will be returned.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetFailedCallsInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetErrorRatesInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetAverageDurationsInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetShortCallsInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetNetworkEfficiencyInput = z.strictObject({
	direction: z
		.strictObject({
			eq: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe('Filter call data to only inbound or outbound calls.'),
		})
		.optional()
		.describe(
			'Filter call data to only inbound or outbound calls. If not provided, both inbound and outbound calls are returned in the results.',
		),
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callResult: z
		.strictObject({
			eq: z
				.enum(['COMPLETED', 'INCOMPLETE'])
				.optional()
				.describe('Filter results by call completion status.'),
		})
		.optional()
		.describe(
			'Filter results by call completion status. Accepts a single value: `COMPLETED` or `INCOMPLETE`. If not provided, results for all call results will be returned.',
		),
	responseCode: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of SIP response codes'),
		})
		.optional()
		.describe(
			'List of SIP response codes to filter for. These are three digit codes, i.e. regex pattern `\\d{3}`. If not set, then all response codes are included.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetCallsPerSecondInput = z.strictObject({
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const insightsGetConcurrentCallsInput = z.strictObject({
	timestamp: z
		.strictObject({
			gte: moment
				.optional()
				.describe(
					'Greater than or equal to the specified date and time (start of range).',
				),
			lte: moment
				.optional()
				.describe(
					'Less than or equal to the specified date and time (end of range).',
				),
		})
		.optional()
		.describe(
			"Timestamp range filter for the time range to return records for. Use `gte` for the beginning of the range (defaults to '7 days ago' if not specified). Use `lte` for the end of the range (defaults to 'now' if not specified). Values should include timezone, else UTC will be assumed.",
		),
	fromPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by originating phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	toPhoneNumber: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of phone numbers in E.164 format'),
		})
		.optional()
		.describe(
			'Filter results by destination phone number(s) in E.164 format (e.g. `+353123456`). Accepts a comma-separated list of numbers. **Warning:** Using this parameter may result in dramatically slower responses. To improve performance, use additional query parameters to reduce the scope of your query.',
		),
	subAccount: z
		.strictObject({ eq: z.string().optional().describe('Sub-Account ID') })
		.optional()
		.describe(
			'Filter results by Sub-Account ID. The user making this API call must have access to the specified sub-account.',
		),
	callType: z
		.strictObject({
			eq: z
				.enum([
					'EMERGENCY',
					'INBOUND_TFOOS',
					'INFORMATION',
					'INTERNATIONAL',
					'INTERNATIONAL_INTERNAL',
					'INTERSTATE',
					'INTRASTATE',
					'INTL_BLOCK',
					'LOCAL',
					'OPERATOR',
					'OTHER_N11',
					'SIPURI_EXT',
					'TOLLFREE_IN',
					'TOLLFREE_OUT',
					'UNDETERMINED',
				])
				.optional()
				.describe('Filter results by call type.'),
		})
		.optional()
		.describe(
			'Filter results by call type. Accepts a single value from the enum defined in the schema (e.g. `INTERNATIONAL`, `EMERGENCY`, `LOCAL`). If not provided, results for all call types will be returned.',
		),
	hangUpSource: z
		.strictObject({
			eq: z
				.enum(['CALLED_PARTY', 'CALLING_PARTY', 'BANDWIDTH_INTERNAL'])
				.optional()
				.describe('Filter results by hang up source.'),
		})
		.optional()
		.describe(
			'Filter results by hang up source. Accepts a single value: `CALLED_PARTY` or `CALLING_PARTY`. If not provided, results for all hang up sources will be returned.',
		),
	sourceCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by source country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all source countries will be returned.',
		),
	destinationCountryCodeA3: z
		.strictObject({
			eq: z
				.string()
				.optional()
				.describe('Comma-separated list of ISO A3 country codes'),
		})
		.optional()
		.describe(
			'Filter results by destination country. Accepts a comma-separated list of ISO A3 country codes (e.g. `USA`, `CAN`). If not provided, results for all destination countries will be returned.',
		),
});
const reportsListInput = z.strictObject({
	category: z
		.enum(['CHARGES', 'NUMBER_DETAILS', 'USAGE'])
		.describe('The report category to filter by.'),
});
const reportsGetInput = z.strictObject({
	reportId: segment.describe('The ID of the report.'),
});
const reportsDownloadInput = z.strictObject({
	reportId: segment.describe('The ID of the report.'),
});
const reportsListDefinitionsInput = z.strictObject({
	category: z
		.enum(['CHARGES', 'NUMBER_DETAILS', 'USAGE'])
		.optional()
		.describe('Filter report definitions by category classification.'),
	domain: z
		.enum(['EMERGENCY', 'MESSAGING', 'VOICE'])
		.optional()
		.describe('Filter report definitions by product domain.'),
	reportName: z
		.string()
		.optional()
		.describe('Filter report definitions by exact report name.'),
	offset: z
		.number()
		.int()
		.optional()
		.describe('Return records starting at the nth record.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.optional()
		.describe('The maximum records to return per page. The default is 100.'),
});
const reportsGetDefinitionInput = z.strictObject({
	reportDefinitionId: segment.describe('The UUID of the report definition.'),
});
const reportsRunInput = z.strictObject({
	reportDefinitionId: segment.describe('The UUID of the report definition.'),
	body: z.strictObject({
		queryCriteria: z
			.array(
				z.strictObject({
					parameter: z
						.string()
						.min(1)
						.describe(
							'Name of the parameter to filter on. Must match a `filterName` returned by reports.getDefinition.',
						),
					operator: z
						.enum([
							'EQUAL',
							'GREATER',
							'LESSER',
							'LESSER_OR_EQUAL',
							'GREATER_OR_EQUAL',
							'LIKE',
							'IN',
							'CONTAINS',
							'STARTS_WITH',
							'BETWEEN',
						])
						.describe(
							'Comparison operator applied to `values` against `parameter`. - `EQUAL` (`=`) — exact match; single value. - `GREATER` (`>`) — strictly greater than; single value. - `LESSER` (`<`) — strictly less than; single value. - `LESSER_OR_EQUAL` (`<=`) — less than or equal to; single value. - `LIKE` — SQL-style pattern match; single value.',
						),
					values: z
						.array(z.string())
						.min(1)
						.describe(
							"Operand value(s) for the operator, always serialized as strings (the server parses each value according to the parameter's declared type from the report definition). Most operators take a single value; `IN` accepts one or more; `BETWEEN` expects exactly two values `[lower, upper]`.",
						),
				}),
			)
			.min(1)
			.describe(
				'List of criteria to apply to the report. At least one criterion is required; individual reports may require specific parameters — call reports.getDefinition to see which parameters are marked `required: true` for that report.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.nullable()
			.optional()
			.describe('Number of rows to return per page. The default is 50.'),
		pageNumber: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Zero-based index of the page to return. The default is 0.'),
	}),
});
const reportsCreateInput = z.strictObject({
	body: z.strictObject({
		category: z
			.enum(['CHARGES', 'NUMBER_DETAILS', 'USAGE'])
			.describe('The category classification of the report definition.'),
		domain: z
			.enum(['EMERGENCY', 'MESSAGING', 'VOICE'])
			.describe('The product domain the report definition belongs to.'),
		reportName: z.string(),
		accountIds: z
			.array(z.string())
			.optional()
			.describe(
				'The accounts whose data the scheduled report covers. These are the same account IDs you would provide when triggering a report directly, not the account(s) that own or administer the schedule.',
			),
		filters: z
			.record(z.string(), z.array(z.string()))
			.optional()
			.describe(
				'Use the Get Report Definitions endpoint to see the filters available for a report.',
			),
		region: z
			.enum(['US', 'EU'])
			.optional()
			.describe(
				'The region where the report will run. Defaults to the only available region. Required if multiple regions are available.',
			),
		breakdown: z
			.string()
			.optional()
			.describe('The filter name to breakdown the report by.'),
		useNotifications: z
			.boolean()
			.optional()
			.describe(
				'When `true`, a notification is sent when the report is ready for download. Requires notifications to be enabled on the account. The default is false.',
			),
	}),
});
const reportsListSchedulesInput = z.strictObject({
	categoryFilter: z
		.array(z.enum(['CHARGES', 'NUMBER_DETAILS', 'USAGE']))
		.min(1)
		.optional()
		.describe(
			'Show only schedules for reports in this category (for example, USAGE or CHARGES). To include more than one category, separate them with commas (for example, `USAGE,CHARGES`); a schedule is included if it matches any of them. Leave out to see all categories.',
		),
	domainFilter: z
		.array(z.enum(['EMERGENCY', 'MESSAGING', 'VOICE']))
		.min(1)
		.optional()
		.describe(
			'Show only schedules for reports in this product area (for example, MESSAGING or VOICE). To include more than one area, separate them with commas (for example, `MESSAGING,VOICE`); a schedule is included if it matches any of them. Leave out to see all areas.',
		),
	reportNameFilter: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Show only schedules for the report with this name (for example, MDRs or CDRs). To include more than one report, separate the names with commas (for example, `MDRs,CDRs`); a schedule is included if it matches any of them. Each whole name must match, but capital letters do not matter.',
		),
	accountIdsFilter: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Show only schedules for specific accounts. To include more than one account, separate the account IDs with commas (for example, `123456,654321`); a schedule is included if it matches any of them.',
		),
	enabledFilter: z
		.boolean()
		.optional()
		.describe(
			'Show only schedules that are turned on (`true`) or only schedules that are turned off (`false`). Leave out to see both.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.optional()
		.describe('The maximum records to return per page. The default is 100.'),
	offset: z
		.number()
		.int()
		.optional()
		.describe('Return records starting at the nth record.'),
});
const reportsGetScheduleInput = z.strictObject({
	scheduleId: segment.describe(
		'The ID of the report schedule, as returned when the schedule was created.',
	),
});
const reportsCreateScheduleInput = z.strictObject({
	body: z.strictObject({
		category: z
			.enum(['CHARGES', 'NUMBER_DETAILS', 'USAGE'])
			.describe('The category classification of the report definition.'),
		domain: z
			.enum(['EMERGENCY', 'MESSAGING', 'VOICE'])
			.describe('The product domain the report definition belongs to.'),
		reportName: z
			.string()
			.min(1)
			.describe(
				'The name of the report to run on a schedule (for example, MDRs). Together with `category` and `domain`, this identifies which report you are scheduling. Use `GET /v1/reportDefinitions` to see the reports available to you.',
			),
		ownerAccountId: identifier.describe(
			'The account that owns this schedule. You must have access to this account. This is not the same as `accountIds`: `ownerAccountId` is who manages the schedule, while `accountIds` is whose data the report covers. It cannot be changed after the schedule is created.',
		),
		scheduleName: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'A friendly name for the schedule, to help you recognize it later (for example, "Monthly messaging usage"). Optional, up to 255 characters, and cannot contain line breaks or other control characters. An empty value is not accepted when creating a schedule.',
			),
		accountIds: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				"The accounts whose data the report covers. These are the same account IDs you would use if you ran the report yourself. They are not necessarily the account that owns the schedule (see `ownerAccountId`). If omitted, defaults to the account(s) tied to the caller's token.",
			),
		filters: z
			.record(z.string(), z.array(z.string()))
			.nullable()
			.optional()
			.describe(
				'Narrows down what the report includes (for example, a date range or a phone number). Each key is a filter name and each value is a list of the values to match. Use the Get Report Definitions endpoint to see which filters a report supports. `${END}` is the last day of the month.',
			),
		region: z.enum(['US', 'EU']).nullable().optional(),
		cronExpression: z
			.string()
			.min(9)
			.describe(
				'Five cron fields in UTC, such as 0 6 1 * * for the 1st of each month at 6.',
			),
		startsAt: moment
			.nullable()
			.optional()
			.describe(
				'The date and time (UTC) when the schedule should start running. Optional. If left out, the schedule starts as soon as it is created. This cannot be more than 4 minutes in the past.',
			),
		endsAt: moment
			.nullable()
			.optional()
			.describe(
				"The date and time (UTC) when the schedule should stop running. Optional. If left out, the schedule keeps running until you disable or delete it. It must be in the future, after `startsAt`, and after the schedule's first run.",
			),
		breakdown: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Splits each scheduled report into separate files, one for each value in this column (for example, one file per location). Optional. Use one of the `value`s listed under `breakdowns` for the report in `GET /v1/reportDefinitions` (for example, `LOCATION_NAME` or `SUBACCOUNT_NAME`). The same breakdown is used every time the schedule runs.',
			),
		enabled: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Turns the schedule on or off. When `false`, no new reports are generated until you turn it back on. Turning a schedule off takes effect immediately, including for a run that is due later the same day. For example, if a report is due at 13:00 and you turn the schedule off at 12:30, that 13:00 report will not be generated.',
			),
		useNotifications: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether to send an email when a scheduled report is ready. Defaults to `false`. The email addresses are not stored on the schedule. They come from the Bandwidth Subscriptions service, where you choose who receives scheduled report emails. To set up recipients, see https://dev.bandwidth.com/docs/account/subscriptions-overview/.',
			),
	}),
});
const reportsUpdateScheduleInput = z.strictObject({
	scheduleId: segment.describe(
		'The ID of the report schedule, as returned when the schedule was created.',
	),
	body: some(
		z.strictObject({
			scheduleName: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'A friendly name for the schedule, to help you recognize it later (for example, "Monthly messaging usage"). Optional, up to 255 characters, and cannot contain line breaks or other control characters. On update, send an empty value to remove the name.',
				),
			accountIds: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'The accounts whose data the report covers. These are the same account IDs you would use if you ran the report yourself. They are not necessarily the account that owns the schedule (see `ownerAccountId`). Sending `null` has no effect; the schedule keeps its existing accounts.',
				),
			filters: z
				.record(z.string(), z.array(z.string()))
				.nullable()
				.optional()
				.describe(
					"Replaces the schedule's filters completely. Send an empty object (`{}`) to clear all filters, but only if the report has no required filters; otherwise the request is rejected with a 400, so include every required filter. Sending `null` or leaving it out keeps the existing filters.",
				),
			region: z
				.enum(['US', 'EU'])
				.nullable()
				.optional()
				.describe(
					'Sending `null` has no effect; the schedule keeps its existing region.',
				),
			cronExpression: z
				.string()
				.min(9)
				.describe(
					'Five cron fields in UTC, such as 0 6 1 * * for the 1st of each month at 6.',
				)
				.optional(),
			startsAt: moment
				.nullable()
				.optional()
				.describe(
					'The date and time (UTC) when the schedule should start running. Optional. If left out, the schedule starts as soon as it is created. This cannot be more than 4 minutes in the past. Sending `null` has no effect; the schedule keeps its existing start time.',
				),
			endsAt: moment
				.nullable()
				.optional()
				.describe(
					"The date and time (UTC) when the schedule should stop running. Optional. If left out, the schedule keeps running until you disable or delete it. It must be in the future, after `startsAt`, and after the schedule's first run. To remove an existing end date, use `neverEnds` instead; sending `null` does not remove it.",
				),
			neverEnds: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Set to `true` to remove the end date so the schedule keeps running until you disable or delete it. Sending both `endsAt` and `neverEnds: true` in the same request is rejected with a 400. Sending `false` is the same as leaving it out.',
				),
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Turns the schedule on or off. When `false`, no new reports are generated until you turn it back on. Turning a schedule off takes effect immediately, including for a run that is due later the same day. For example, if a report is due at 13:00 and you turn the schedule off at 12:30, that 13:00 report will not be generated.',
				),
			useNotifications: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether to send an email when a scheduled report is ready. Defaults to `false`. Sending `null` has no effect; the schedule keeps its current setting. The email addresses are not stored on the schedule. They come from the Bandwidth Subscriptions service, where you choose who receives scheduled report emails.',
				),
			breakdown: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Changes the column on which a scheduled report is split into separate files (for example, one file per location). Use one of the `value`s listed under `breakdowns` for the report in `GET /v1/reportDefinitions` (for example, `LOCATION_NAME` or `SUBACCOUNT_NAME`); any other value is rejected with a `400` response.',
				),
		}),
	),
});
const reportsDeleteScheduleInput = z.strictObject({
	scheduleId: segment.describe(
		'The ID of the report schedule, as returned when the schedule was created.',
	),
});
export const bandwidthEndpointInputSchemas: {
	'calls.list': typeof callsListInput;
	'calls.get': typeof callsGetInput;
	'calls.create': typeof callsCreateInput;
	'calls.update': typeof callsUpdateInput;
	'calls.runBxml': typeof callsRunBxmlInput;
	'account.getCallQueue': typeof accountGetCallQueueInput;
	'conferences.list': typeof conferencesListInput;
	'conferences.get': typeof conferencesGetInput;
	'conferences.update': typeof conferencesUpdateInput;
	'conferences.runBxml': typeof conferencesRunBxmlInput;
	'conferences.getMember': typeof conferencesGetMemberInput;
	'conferences.updateMember': typeof conferencesUpdateMemberInput;
	'conferences.listRecordings': typeof conferencesListRecordingsInput;
	'conferences.getRecording': typeof conferencesGetRecordingInput;
	'conferences.downloadRecording': typeof conferencesDownloadRecordingInput;
	'recordings.list': typeof recordingsListInput;
	'recordings.listByCall': typeof recordingsListByCallInput;
	'recordings.get': typeof recordingsGetInput;
	'recordings.download': typeof recordingsDownloadInput;
	'recordings.setState': typeof recordingsSetStateInput;
	'recordings.delete': typeof recordingsDeleteInput;
	'recordings.deleteMedia': typeof recordingsDeleteMediaInput;
	'recordings.getTranscription': typeof recordingsGetTranscriptionInput;
	'recordings.transcribe': typeof recordingsTranscribeInput;
	'recordings.deleteTranscription': typeof recordingsDeleteTranscriptionInput;
	'transcriptions.list': typeof transcriptionsListInput;
	'transcriptions.get': typeof transcriptionsGetInput;
	'transcriptions.delete': typeof transcriptionsDeleteInput;
	'messages.list': typeof messagesListInput;
	'messages.send': typeof messagesSendInput;
	'messages.sendMultiChannel': typeof messagesSendMultiChannelInput;
	'media.list': typeof mediaListInput;
	'media.download': typeof mediaDownloadInput;
	'media.upload': typeof mediaUploadInput;
	'media.delete': typeof mediaDeleteInput;
	'lookups.lookUp': typeof lookupsLookUpInput;
	'lookups.startBulk': typeof lookupsStartBulkInput;
	'lookups.getBulk': typeof lookupsGetBulkInput;
	'lookups.getCallerName': typeof lookupsGetCallerNameInput;
	'codes.sendByCall': typeof codesSendByCallInput;
	'codes.sendByText': typeof codesSendByTextInput;
	'codes.verify': typeof codesVerifyInput;
	'phoneNumbers.search': typeof phoneNumbersSearchInput;
	'phoneNumbers.count': typeof phoneNumbersCountInput;
	'phoneNumbers.listInService': typeof phoneNumbersListInServiceInput;
	'phoneNumbers.countInService': typeof phoneNumbersCountInServiceInput;
	'phoneNumbers.listDisconnected': typeof phoneNumbersListDisconnectedInput;
	'phoneNumbers.countDisconnected': typeof phoneNumbersCountDisconnectedInput;
	'phoneNumbers.get': typeof phoneNumbersGetInput;
	'phoneNumbers.getDetails': typeof phoneNumbersGetDetailsInput;
	'phoneNumbers.getEmergencyAddress': typeof phoneNumbersGetEmergencyAddressInput;
	'phoneNumbers.getRateCenter': typeof phoneNumbersGetRateCenterInput;
	'phoneNumbers.getLata': typeof phoneNumbersGetLataInput;
	'phoneNumbers.getLocalCallingArea': typeof phoneNumbersGetLocalCallingAreaInput;
	'phoneNumbers.getLocation': typeof phoneNumbersGetLocationInput;
	'phoneNumbers.getSubAccount': typeof phoneNumbersGetSubAccountInput;
	'phoneNumbers.listMessagingRoutes': typeof phoneNumbersListMessagingRoutesInput;
	'availableNumbers.search': typeof availableNumbersSearchInput;
	'availableNumbers.listExchanges': typeof availableNumbersListExchangesInput;
	'reservations.create': typeof reservationsCreateInput;
	'reservations.get': typeof reservationsGetInput;
	'reservations.delete': typeof reservationsDeleteInput;
	'numberOrders.list': typeof numberOrdersListInput;
	'numberOrders.get': typeof numberOrdersGetInput;
	'numberOrders.getHistory': typeof numberOrdersGetHistoryInput;
	'numberOrders.listNumbers': typeof numberOrdersListNumbersInput;
	'numberOrders.create': typeof numberOrdersCreateInput;
	'numberOrders.update': typeof numberOrdersUpdateInput;
	'disconnects.list': typeof disconnectsListInput;
	'disconnects.get': typeof disconnectsGetInput;
	'disconnects.create': typeof disconnectsCreateInput;
	'coverage.listCountries': typeof coverageListCountriesInput;
	'coverage.listCities': typeof coverageListCitiesInput;
	'coverage.listRateCenters': typeof coverageListRateCentersInput;
	'coverage.listCoveredRateCenters': typeof coverageListCoveredRateCentersInput;
	'coverage.getRateCenter': typeof coverageGetRateCenterInput;
	'tags.list': typeof tagsListInput;
	'tags.update': typeof tagsUpdateInput;
	'tags.delete': typeof tagsDeleteInput;
	'moves.list': typeof movesListInput;
	'moves.get': typeof movesGetInput;
	'moves.getHistory': typeof movesGetHistoryInput;
	'moves.check': typeof movesCheckInput;
	'moves.create': typeof movesCreateInput;
	'activation.check': typeof activationCheckInput;
	'activation.listOrders': typeof activationListOrdersInput;
	'activation.getOrder': typeof activationGetOrderInput;
	'activation.createOrder': typeof activationCreateOrderInput;
	'assignments.list': typeof assignmentsListInput;
	'assignments.get': typeof assignmentsGetInput;
	'assignments.create': typeof assignmentsCreateInput;
	'reputation.getAccount': typeof reputationGetAccountInput;
	'reputation.listNumbers': typeof reputationListNumbersInput;
	'reputation.getStats': typeof reputationGetStatsInput;
	'reputation.getHistory': typeof reputationGetHistoryInput;
	'reputation.listGroups': typeof reputationListGroupsInput;
	'reputation.getGroup': typeof reputationGetGroupInput;
	'reputation.createGroup': typeof reputationCreateGroupInput;
	'reputation.updateGroup': typeof reputationUpdateGroupInput;
	'reputation.deleteGroup': typeof reputationDeleteGroupInput;
	'reputation.setNumbers': typeof reputationSetNumbersInput;
	'account.get': typeof accountGetInput;
	'account.countSeats': typeof accountCountSeatsInput;
	'subAccounts.list': typeof subAccountsListInput;
	'subAccounts.get': typeof subAccountsGetInput;
	'subAccounts.create': typeof subAccountsCreateInput;
	'subAccounts.delete': typeof subAccountsDeleteInput;
	'subAccounts.countNumbers': typeof subAccountsCountNumbersInput;
	'locations.list': typeof locationsListInput;
	'locations.get': typeof locationsGetInput;
	'locations.listNumbers': typeof locationsListNumbersInput;
	'locations.countNumbers': typeof locationsCountNumbersInput;
	'locations.getNumber': typeof locationsGetNumberInput;
	'locations.updateNumber': typeof locationsUpdateNumberInput;
	'applications.list': typeof applicationsListInput;
	'applications.get': typeof applicationsGetInput;
	'applications.listLocations': typeof applicationsListLocationsInput;
	'applications.create': typeof applicationsCreateInput;
	'applications.update': typeof applicationsUpdateInput;
	'applications.delete': typeof applicationsDeleteInput;
	'campaigns.list': typeof campaignsListInput;
	'campaigns.get': typeof campaignsGetInput;
	'campaigns.getHistory': typeof campaignsGetHistoryInput;
	'campaigns.listNumbers': typeof campaignsListNumbersInput;
	'campaigns.deactivate': typeof campaignsDeactivateInput;
	'campaigns.nudge': typeof campaignsNudgeInput;
	'brands.list': typeof brandsListInput;
	'brands.get': typeof brandsGetInput;
	'brands.listVettings': typeof brandsListVettingsInput;
	'campaigns.listAllNumbers': typeof campaignsListAllNumbersInput;
	'campaigns.getNumber': typeof campaignsGetNumberInput;
	'campaigns.getNumberHistory': typeof campaignsGetNumberHistoryInput;
	'tollFree.getVerification': typeof tollFreeGetVerificationInput;
	'tollFree.listUseCases': typeof tollFreeListUseCasesInput;
	'tollFree.requestVerification': typeof tollFreeRequestVerificationInput;
	'tollFree.updateVerification': typeof tollFreeUpdateVerificationInput;
	'tollFree.deleteVerification': typeof tollFreeDeleteVerificationInput;
	'shortCodes.list': typeof shortCodesListInput;
	'shortCodes.get': typeof shortCodesGetInput;
	'shortCodes.getHistory': typeof shortCodesGetHistoryInput;
	'shortCodes.listCampaigns': typeof shortCodesListCampaignsInput;
	'shortCodes.getCampaign': typeof shortCodesGetCampaignInput;
	'shortCodes.getCampaignHistory': typeof shortCodesGetCampaignHistoryInput;
	'whatsapp.listNumbers': typeof whatsappListNumbersInput;
	'whatsapp.getNumber': typeof whatsappGetNumberInput;
	'whatsapp.getNumberHistory': typeof whatsappGetNumberHistoryInput;
	'whatsapp.listAccounts': typeof whatsappListAccountsInput;
	'whatsapp.getAccount': typeof whatsappGetAccountInput;
	'whatsapp.listPortfolios': typeof whatsappListPortfoliosInput;
	'whatsapp.getPortfolio': typeof whatsappGetPortfolioInput;
	'portIns.checkNumbers': typeof portInsCheckNumbersInput;
	'portIns.listLeadTimes': typeof portInsListLeadTimesInput;
	'portIns.listCarriers': typeof portInsListCarriersInput;
	'portIns.listNeededDocuments': typeof portInsListNeededDocumentsInput;
	'portIns.list': typeof portInsListInput;
	'portIns.get': typeof portInsGetInput;
	'portIns.getStatistics': typeof portInsGetStatisticsInput;
	'portIns.getStatusHistory': typeof portInsGetStatusHistoryInput;
	'portIns.listNumbers': typeof portInsListNumbersInput;
	'portIns.listDates': typeof portInsListDatesInput;
	'portIns.getActivation': typeof portInsGetActivationInput;
	'portIns.activate': typeof portInsActivateInput;
	'portIns.cancel': typeof portInsCancelInput;
	'portIns.listNotes': typeof portInsListNotesInput;
	'portIns.listDocuments': typeof portInsListDocumentsInput;
	'portIns.getDocument': typeof portInsGetDocumentInput;
	'portIns.downloadDocument': typeof portInsDownloadDocumentInput;
	'portIns.deleteDocument': typeof portInsDeleteDocumentInput;
	'portOuts.list': typeof portOutsListInput;
	'portOuts.get': typeof portOutsGetInput;
	'portOuts.listNotes': typeof portOutsListNotesInput;
	'lineOptions.list': typeof lineOptionsListInput;
	'lineOptions.get': typeof lineOptionsGetInput;
	'lineOptions.getHistory': typeof lineOptionsGetHistoryInput;
	'lineOptions.create': typeof lineOptionsCreateInput;
	'insights.listCalls': typeof insightsListCallsInput;
	'insights.getCall': typeof insightsGetCallInput;
	'insights.getCallCounts': typeof insightsGetCallCountsInput;
	'insights.getMinutesOfUse': typeof insightsGetMinutesOfUseInput;
	'insights.getConnectionRates': typeof insightsGetConnectionRatesInput;
	'insights.getCompletedCalls': typeof insightsGetCompletedCallsInput;
	'insights.getFailedCalls': typeof insightsGetFailedCallsInput;
	'insights.getErrorRates': typeof insightsGetErrorRatesInput;
	'insights.getAverageDurations': typeof insightsGetAverageDurationsInput;
	'insights.getShortCalls': typeof insightsGetShortCallsInput;
	'insights.getNetworkEfficiency': typeof insightsGetNetworkEfficiencyInput;
	'insights.getCallsPerSecond': typeof insightsGetCallsPerSecondInput;
	'insights.getConcurrentCalls': typeof insightsGetConcurrentCallsInput;
	'reports.list': typeof reportsListInput;
	'reports.get': typeof reportsGetInput;
	'reports.download': typeof reportsDownloadInput;
	'reports.listDefinitions': typeof reportsListDefinitionsInput;
	'reports.getDefinition': typeof reportsGetDefinitionInput;
	'reports.run': typeof reportsRunInput;
	'reports.create': typeof reportsCreateInput;
	'reports.listSchedules': typeof reportsListSchedulesInput;
	'reports.getSchedule': typeof reportsGetScheduleInput;
	'reports.createSchedule': typeof reportsCreateScheduleInput;
	'reports.updateSchedule': typeof reportsUpdateScheduleInput;
	'reports.deleteSchedule': typeof reportsDeleteScheduleInput;
} = {
	'calls.list': callsListInput,
	'calls.get': callsGetInput,
	'calls.create': callsCreateInput,
	'calls.update': callsUpdateInput,
	'calls.runBxml': callsRunBxmlInput,
	'account.getCallQueue': accountGetCallQueueInput,
	'conferences.list': conferencesListInput,
	'conferences.get': conferencesGetInput,
	'conferences.update': conferencesUpdateInput,
	'conferences.runBxml': conferencesRunBxmlInput,
	'conferences.getMember': conferencesGetMemberInput,
	'conferences.updateMember': conferencesUpdateMemberInput,
	'conferences.listRecordings': conferencesListRecordingsInput,
	'conferences.getRecording': conferencesGetRecordingInput,
	'conferences.downloadRecording': conferencesDownloadRecordingInput,
	'recordings.list': recordingsListInput,
	'recordings.listByCall': recordingsListByCallInput,
	'recordings.get': recordingsGetInput,
	'recordings.download': recordingsDownloadInput,
	'recordings.setState': recordingsSetStateInput,
	'recordings.delete': recordingsDeleteInput,
	'recordings.deleteMedia': recordingsDeleteMediaInput,
	'recordings.getTranscription': recordingsGetTranscriptionInput,
	'recordings.transcribe': recordingsTranscribeInput,
	'recordings.deleteTranscription': recordingsDeleteTranscriptionInput,
	'transcriptions.list': transcriptionsListInput,
	'transcriptions.get': transcriptionsGetInput,
	'transcriptions.delete': transcriptionsDeleteInput,
	'messages.list': messagesListInput,
	'messages.send': messagesSendInput,
	'messages.sendMultiChannel': messagesSendMultiChannelInput,
	'media.list': mediaListInput,
	'media.download': mediaDownloadInput,
	'media.upload': mediaUploadInput,
	'media.delete': mediaDeleteInput,
	'lookups.lookUp': lookupsLookUpInput,
	'lookups.startBulk': lookupsStartBulkInput,
	'lookups.getBulk': lookupsGetBulkInput,
	'lookups.getCallerName': lookupsGetCallerNameInput,
	'codes.sendByCall': codesSendByCallInput,
	'codes.sendByText': codesSendByTextInput,
	'codes.verify': codesVerifyInput,
	'phoneNumbers.search': phoneNumbersSearchInput,
	'phoneNumbers.count': phoneNumbersCountInput,
	'phoneNumbers.listInService': phoneNumbersListInServiceInput,
	'phoneNumbers.countInService': phoneNumbersCountInServiceInput,
	'phoneNumbers.listDisconnected': phoneNumbersListDisconnectedInput,
	'phoneNumbers.countDisconnected': phoneNumbersCountDisconnectedInput,
	'phoneNumbers.get': phoneNumbersGetInput,
	'phoneNumbers.getDetails': phoneNumbersGetDetailsInput,
	'phoneNumbers.getEmergencyAddress': phoneNumbersGetEmergencyAddressInput,
	'phoneNumbers.getRateCenter': phoneNumbersGetRateCenterInput,
	'phoneNumbers.getLata': phoneNumbersGetLataInput,
	'phoneNumbers.getLocalCallingArea': phoneNumbersGetLocalCallingAreaInput,
	'phoneNumbers.getLocation': phoneNumbersGetLocationInput,
	'phoneNumbers.getSubAccount': phoneNumbersGetSubAccountInput,
	'phoneNumbers.listMessagingRoutes': phoneNumbersListMessagingRoutesInput,
	'availableNumbers.search': availableNumbersSearchInput,
	'availableNumbers.listExchanges': availableNumbersListExchangesInput,
	'reservations.create': reservationsCreateInput,
	'reservations.get': reservationsGetInput,
	'reservations.delete': reservationsDeleteInput,
	'numberOrders.list': numberOrdersListInput,
	'numberOrders.get': numberOrdersGetInput,
	'numberOrders.getHistory': numberOrdersGetHistoryInput,
	'numberOrders.listNumbers': numberOrdersListNumbersInput,
	'numberOrders.create': numberOrdersCreateInput,
	'numberOrders.update': numberOrdersUpdateInput,
	'disconnects.list': disconnectsListInput,
	'disconnects.get': disconnectsGetInput,
	'disconnects.create': disconnectsCreateInput,
	'coverage.listCountries': coverageListCountriesInput,
	'coverage.listCities': coverageListCitiesInput,
	'coverage.listRateCenters': coverageListRateCentersInput,
	'coverage.listCoveredRateCenters': coverageListCoveredRateCentersInput,
	'coverage.getRateCenter': coverageGetRateCenterInput,
	'tags.list': tagsListInput,
	'tags.update': tagsUpdateInput,
	'tags.delete': tagsDeleteInput,
	'moves.list': movesListInput,
	'moves.get': movesGetInput,
	'moves.getHistory': movesGetHistoryInput,
	'moves.check': movesCheckInput,
	'moves.create': movesCreateInput,
	'activation.check': activationCheckInput,
	'activation.listOrders': activationListOrdersInput,
	'activation.getOrder': activationGetOrderInput,
	'activation.createOrder': activationCreateOrderInput,
	'assignments.list': assignmentsListInput,
	'assignments.get': assignmentsGetInput,
	'assignments.create': assignmentsCreateInput,
	'reputation.getAccount': reputationGetAccountInput,
	'reputation.listNumbers': reputationListNumbersInput,
	'reputation.getStats': reputationGetStatsInput,
	'reputation.getHistory': reputationGetHistoryInput,
	'reputation.listGroups': reputationListGroupsInput,
	'reputation.getGroup': reputationGetGroupInput,
	'reputation.createGroup': reputationCreateGroupInput,
	'reputation.updateGroup': reputationUpdateGroupInput,
	'reputation.deleteGroup': reputationDeleteGroupInput,
	'reputation.setNumbers': reputationSetNumbersInput,
	'account.get': accountGetInput,
	'account.countSeats': accountCountSeatsInput,
	'subAccounts.list': subAccountsListInput,
	'subAccounts.get': subAccountsGetInput,
	'subAccounts.create': subAccountsCreateInput,
	'subAccounts.delete': subAccountsDeleteInput,
	'subAccounts.countNumbers': subAccountsCountNumbersInput,
	'locations.list': locationsListInput,
	'locations.get': locationsGetInput,
	'locations.listNumbers': locationsListNumbersInput,
	'locations.countNumbers': locationsCountNumbersInput,
	'locations.getNumber': locationsGetNumberInput,
	'locations.updateNumber': locationsUpdateNumberInput,
	'applications.list': applicationsListInput,
	'applications.get': applicationsGetInput,
	'applications.listLocations': applicationsListLocationsInput,
	'applications.create': applicationsCreateInput,
	'applications.update': applicationsUpdateInput,
	'applications.delete': applicationsDeleteInput,
	'campaigns.list': campaignsListInput,
	'campaigns.get': campaignsGetInput,
	'campaigns.getHistory': campaignsGetHistoryInput,
	'campaigns.listNumbers': campaignsListNumbersInput,
	'campaigns.deactivate': campaignsDeactivateInput,
	'campaigns.nudge': campaignsNudgeInput,
	'brands.list': brandsListInput,
	'brands.get': brandsGetInput,
	'brands.listVettings': brandsListVettingsInput,
	'campaigns.listAllNumbers': campaignsListAllNumbersInput,
	'campaigns.getNumber': campaignsGetNumberInput,
	'campaigns.getNumberHistory': campaignsGetNumberHistoryInput,
	'tollFree.getVerification': tollFreeGetVerificationInput,
	'tollFree.listUseCases': tollFreeListUseCasesInput,
	'tollFree.requestVerification': tollFreeRequestVerificationInput,
	'tollFree.updateVerification': tollFreeUpdateVerificationInput,
	'tollFree.deleteVerification': tollFreeDeleteVerificationInput,
	'shortCodes.list': shortCodesListInput,
	'shortCodes.get': shortCodesGetInput,
	'shortCodes.getHistory': shortCodesGetHistoryInput,
	'shortCodes.listCampaigns': shortCodesListCampaignsInput,
	'shortCodes.getCampaign': shortCodesGetCampaignInput,
	'shortCodes.getCampaignHistory': shortCodesGetCampaignHistoryInput,
	'whatsapp.listNumbers': whatsappListNumbersInput,
	'whatsapp.getNumber': whatsappGetNumberInput,
	'whatsapp.getNumberHistory': whatsappGetNumberHistoryInput,
	'whatsapp.listAccounts': whatsappListAccountsInput,
	'whatsapp.getAccount': whatsappGetAccountInput,
	'whatsapp.listPortfolios': whatsappListPortfoliosInput,
	'whatsapp.getPortfolio': whatsappGetPortfolioInput,
	'portIns.checkNumbers': portInsCheckNumbersInput,
	'portIns.listLeadTimes': portInsListLeadTimesInput,
	'portIns.listCarriers': portInsListCarriersInput,
	'portIns.listNeededDocuments': portInsListNeededDocumentsInput,
	'portIns.list': portInsListInput,
	'portIns.get': portInsGetInput,
	'portIns.getStatistics': portInsGetStatisticsInput,
	'portIns.getStatusHistory': portInsGetStatusHistoryInput,
	'portIns.listNumbers': portInsListNumbersInput,
	'portIns.listDates': portInsListDatesInput,
	'portIns.getActivation': portInsGetActivationInput,
	'portIns.activate': portInsActivateInput,
	'portIns.cancel': portInsCancelInput,
	'portIns.listNotes': portInsListNotesInput,
	'portIns.listDocuments': portInsListDocumentsInput,
	'portIns.getDocument': portInsGetDocumentInput,
	'portIns.downloadDocument': portInsDownloadDocumentInput,
	'portIns.deleteDocument': portInsDeleteDocumentInput,
	'portOuts.list': portOutsListInput,
	'portOuts.get': portOutsGetInput,
	'portOuts.listNotes': portOutsListNotesInput,
	'lineOptions.list': lineOptionsListInput,
	'lineOptions.get': lineOptionsGetInput,
	'lineOptions.getHistory': lineOptionsGetHistoryInput,
	'lineOptions.create': lineOptionsCreateInput,
	'insights.listCalls': insightsListCallsInput,
	'insights.getCall': insightsGetCallInput,
	'insights.getCallCounts': insightsGetCallCountsInput,
	'insights.getMinutesOfUse': insightsGetMinutesOfUseInput,
	'insights.getConnectionRates': insightsGetConnectionRatesInput,
	'insights.getCompletedCalls': insightsGetCompletedCallsInput,
	'insights.getFailedCalls': insightsGetFailedCallsInput,
	'insights.getErrorRates': insightsGetErrorRatesInput,
	'insights.getAverageDurations': insightsGetAverageDurationsInput,
	'insights.getShortCalls': insightsGetShortCallsInput,
	'insights.getNetworkEfficiency': insightsGetNetworkEfficiencyInput,
	'insights.getCallsPerSecond': insightsGetCallsPerSecondInput,
	'insights.getConcurrentCalls': insightsGetConcurrentCallsInput,
	'reports.list': reportsListInput,
	'reports.get': reportsGetInput,
	'reports.download': reportsDownloadInput,
	'reports.listDefinitions': reportsListDefinitionsInput,
	'reports.getDefinition': reportsGetDefinitionInput,
	'reports.run': reportsRunInput,
	'reports.create': reportsCreateInput,
	'reports.listSchedules': reportsListSchedulesInput,
	'reports.getSchedule': reportsGetScheduleInput,
	'reports.createSchedule': reportsCreateScheduleInput,
	'reports.updateSchedule': reportsUpdateScheduleInput,
	'reports.deleteSchedule': reportsDeleteScheduleInput,
};
const callsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			applicationId: reference.nullish(),
			accountId: reference.nullish(),
			callId: reference.nullish(),
			parentCallId: reference.nullish(),
			to: z.string().nullish(),
			from: z.string().nullish(),
			direction: z.string().nullish(),
			state: z.string().nullish(),
			stirShaken: z.record(z.string(), z.string()).nullish(),
			requestedAttestationLevel: z.string().nullish(),
			identity: z.string().nullish(),
			enqueuedTime: z.string().nullish(),
			startTime: z.string().nullish(),
			answerTime: z.string().nullish(),
			endTime: z.string().nullish(),
			disconnectCause: z.string().nullish(),
			errorMessage: z.string().nullish(),
			errorId: reference.nullish(),
			lastUpdate: z.string().nullish(),
		}),
	),
	next_page_token: z
		.string()
		.optional()
		.describe(
			'Pass it as page_token for the next page. Missing on the last one.',
		),
});
const callsGetOutput = z.looseObject({
	applicationId: reference.nullish(),
	accountId: reference.nullish(),
	callId: reference.nullish(),
	parentCallId: reference.nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	direction: z.string().nullish(),
	state: z.string().nullish(),
	stirShaken: z.record(z.string(), z.string()).nullish(),
	requestedAttestationLevel: z.string().nullish(),
	identity: z.string().nullish(),
	enqueuedTime: z.string().nullish(),
	startTime: z.string().nullish(),
	answerTime: z.string().nullish(),
	endTime: z.string().nullish(),
	disconnectCause: z.string().nullish(),
	errorMessage: z.string().nullish(),
	errorId: reference.nullish(),
	lastUpdate: z.string().nullish(),
});
const callsCreateOutput = z.looseObject({
	applicationId: reference.nullish(),
	accountId: reference.nullish(),
	callId: reference.nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	enqueuedTime: z.string().nullish(),
	callUrl: z.string().nullish(),
	callTimeout: numeric.nullish(),
	callbackTimeout: numeric.nullish(),
	tag: z.string().nullish(),
	answerMethod: z.string().nullish(),
	answerUrl: z.string().nullish(),
	answerFallbackMethod: z.string().nullish(),
	answerFallbackUrl: z.string().nullish(),
	disconnectMethod: z.string().nullish(),
	disconnectUrl: z.string().nullish(),
	username: z.string().nullish(),
	password: z.string().nullish(),
	fallbackUsername: z.string().nullish(),
	fallbackPassword: z.string().nullish(),
	priority: numeric.nullish(),
	requestedAttestationLevel: z.string().nullish(),
	identity: z.string().nullish(),
});
const callsUpdateOutput = z.null();
const callsRunBxmlOutput = z.null();
const accountGetCallQueueOutput = z.looseObject({
	currentCallQueueSize: numeric.nullish(),
	maxCallQueueSize: numeric.nullish(),
});
const conferencesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			createdTime: z.string().nullish(),
			completedTime: z.string().nullish(),
			conferenceEventUrl: z.string().nullish(),
			conferenceEventMethod: z.string().nullish(),
			tag: z.string().nullish(),
			activeMembers: z
				.array(
					z.looseObject({
						callId: reference.nullish(),
						conferenceId: reference.nullish(),
						memberUrl: z.string().nullish(),
						mute: z.boolean().nullish(),
						hold: z.boolean().nullish(),
						callIdsToCoach: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	next_page_token: z
		.string()
		.optional()
		.describe(
			'Pass it as page_token for the next page. Missing on the last one.',
		),
});
const conferencesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	createdTime: z.string().nullish(),
	completedTime: z.string().nullish(),
	conferenceEventUrl: z.string().nullish(),
	conferenceEventMethod: z.string().nullish(),
	tag: z.string().nullish(),
	activeMembers: z
		.array(
			z.looseObject({
				callId: reference.nullish(),
				conferenceId: reference.nullish(),
				memberUrl: z.string().nullish(),
				mute: z.boolean().nullish(),
				hold: z.boolean().nullish(),
				callIdsToCoach: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const conferencesUpdateOutput = z.null();
const conferencesRunBxmlOutput = z.null();
const conferencesGetMemberOutput = z.looseObject({
	callId: reference.nullish(),
	conferenceId: reference.nullish(),
	memberUrl: z.string().nullish(),
	mute: z.boolean().nullish(),
	hold: z.boolean().nullish(),
	callIdsToCoach: z.array(z.string()).nullish(),
});
const conferencesUpdateMemberOutput = z.null();
const conferencesListRecordingsOutput = z.array(
	z.looseObject({
		accountId: reference.nullish(),
		conferenceId: reference.nullish(),
		name: z.string().nullish(),
		recordingId: reference.nullish(),
		duration: z.string().nullish(),
		channels: numeric.nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		fileFormat: z.string().nullish(),
		status: z.string().nullish(),
		mediaUrl: z.string().nullish(),
		recordingName: z.string().nullish(),
	}),
);
const conferencesGetRecordingOutput = z.looseObject({
	accountId: reference.nullish(),
	conferenceId: reference.nullish(),
	name: z.string().nullish(),
	recordingId: reference.nullish(),
	duration: z.string().nullish(),
	channels: numeric.nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	fileFormat: z.string().nullish(),
	status: z.string().nullish(),
	mediaUrl: z.string().nullish(),
	recordingName: z.string().nullish(),
});
const conferencesDownloadRecordingOutput = FileOutputSchema;
const recordingsListOutput = z.array(
	z.looseObject({
		applicationId: reference.nullish(),
		accountId: reference.nullish(),
		callId: reference.nullish(),
		parentCallId: reference.nullish(),
		recordingId: reference.nullish(),
		to: z.string().nullish(),
		from: z.string().nullish(),
		transferCallerId: reference.nullish(),
		transferTo: z.string().nullish(),
		duration: z.string().nullish(),
		direction: z.string().nullish(),
		channels: numeric.nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		fileFormat: z.string().nullish(),
		status: z.string().nullish(),
		mediaUrl: z.string().nullish(),
		transcription: z
			.looseObject({
				id: reference.nullish(),
				status: z.string().nullish(),
				completedTime: z.string().nullish(),
				url: z.string().nullish(),
			})
			.nullish(),
		recordingName: z.string().nullish(),
	}),
);
const recordingsListByCallOutput = z.array(
	z.looseObject({
		applicationId: reference.nullish(),
		accountId: reference.nullish(),
		callId: reference.nullish(),
		parentCallId: reference.nullish(),
		recordingId: reference.nullish(),
		to: z.string().nullish(),
		from: z.string().nullish(),
		transferCallerId: reference.nullish(),
		transferTo: z.string().nullish(),
		duration: z.string().nullish(),
		direction: z.string().nullish(),
		channels: numeric.nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		fileFormat: z.string().nullish(),
		status: z.string().nullish(),
		mediaUrl: z.string().nullish(),
		transcription: z
			.looseObject({
				id: reference.nullish(),
				status: z.string().nullish(),
				completedTime: z.string().nullish(),
				url: z.string().nullish(),
			})
			.nullish(),
		recordingName: z.string().nullish(),
	}),
);
const recordingsGetOutput = z.looseObject({
	applicationId: reference.nullish(),
	accountId: reference.nullish(),
	callId: reference.nullish(),
	parentCallId: reference.nullish(),
	recordingId: reference.nullish(),
	to: z.string().nullish(),
	from: z.string().nullish(),
	transferCallerId: reference.nullish(),
	transferTo: z.string().nullish(),
	duration: z.string().nullish(),
	direction: z.string().nullish(),
	channels: numeric.nullish(),
	startTime: z.string().nullish(),
	endTime: z.string().nullish(),
	fileFormat: z.string().nullish(),
	status: z.string().nullish(),
	mediaUrl: z.string().nullish(),
	transcription: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			completedTime: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	recordingName: z.string().nullish(),
});
const recordingsDownloadOutput = FileOutputSchema;
const recordingsSetStateOutput = z.null();
const recordingsDeleteOutput = z.null();
const recordingsDeleteMediaOutput = z.null();
const recordingsGetTranscriptionOutput = z.looseObject({
	transcripts: z
		.array(
			z.looseObject({
				speaker: numeric.nullish(),
				text: z.string().nullish(),
				confidence: numeric.nullish(),
			}),
		)
		.nullish(),
	clips: z
		.array(
			z.looseObject({
				speaker: numeric.nullish(),
				text: z.string().nullish(),
				confidence: numeric.nullish(),
				startTimeSeconds: numeric.nullish(),
				endTimeSeconds: numeric.nullish(),
			}),
		)
		.nullish(),
});
const recordingsTranscribeOutput = z.null();
const recordingsDeleteTranscriptionOutput = z.null();
const transcriptionsListOutput = z.array(
	z.looseObject({
		transcriptionId: reference.nullish(),
		transcriptionName: z.string().nullish(),
		transcriptionUrl: z.string().nullish(),
	}),
);
const transcriptionsGetOutput = z.looseObject({
	accountId: reference.nullish(),
	callId: reference.nullish(),
	transcriptionId: reference.nullish(),
	tracks: z
		.array(
			z.looseObject({
				detectedLanguage: z.string().nullish(),
				track: z.string().nullish(),
				transcript: z.string().nullish(),
				confidence: numeric.nullish(),
			}),
		)
		.nullish(),
});
const transcriptionsDeleteOutput = z.null();
const messagesListOutput = z.looseObject({
	totalCount: numeric.nullish(),
	pageInfo: z
		.looseObject({
			prevPage: z.string().nullish(),
			nextPage: z.string().nullish(),
			prevPageToken: z.string().nullish(),
			nextPageToken: z.string().nullish(),
		})
		.nullish(),
	messages: z
		.array(
			z.looseObject({
				messageId: reference.nullish(),
				accountId: reference.nullish(),
				sourceTn: z.string().nullish(),
				destinationTn: z.string().nullish(),
				messageStatus: z.string().nullish(),
				messageDirection: z.string().nullish(),
				messageType: z.string().nullish(),
				segmentCount: numeric.nullish(),
				errorCode: numeric.nullish(),
				receiveTime: z.string().nullish(),
				carrierName: z.string().nullish(),
				messageSize: numeric.nullish(),
				messageLength: numeric.nullish(),
				attachmentCount: numeric.nullish(),
				recipientCount: numeric.nullish(),
				campaignClass: z.string().nullish(),
				campaignId: reference.nullish(),
				bwLatency: numeric.nullish(),
				carrierLatency: numeric.nullish(),
				callingNumberCountryA3: z.string().nullish(),
				calledNumberCountryA3: z.string().nullish(),
				product: z.string().nullish(),
				location: z.string().nullish(),
			}),
		)
		.nullish(),
});
const messagesSendOutput = z.looseObject({
	id: reference.nullish(),
	owner: z.string().nullish(),
	applicationId: reference.nullish(),
	time: z.string().nullish(),
	segmentCount: numeric.nullish(),
	direction: z.string().nullish(),
	to: z.array(z.string()).nullish(),
	from: z.string().nullish(),
	media: z.array(z.string()).nullish(),
	text: z.string().nullish(),
	tag: z.string().nullish(),
	priority: z.string().nullish(),
	expiration: z.string().nullish(),
});
const messagesSendMultiChannelOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({ rel: z.string().nullish(), href: z.string().nullish() }),
		)
		.nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			time: z.string().nullish(),
			direction: z.string().nullish(),
			to: z.array(z.string()).nullish(),
			channelList: z
				.array(
					z.union([
						z.looseObject({
							from: z.string().nullish(),
							applicationId: reference.nullish(),
							channel: z.string().nullish(),
							content: z.json().nullish(),
							owner: z.string().nullish(),
						}),
						z.looseObject({
							from: z.string().nullish(),
							applicationId: reference.nullish(),
							channel: z.string().nullish(),
							content: z.looseObject({ text: z.json().nullish() }).nullish(),
							owner: z.string().nullish(),
						}),
						z.looseObject({
							from: z.string().nullish(),
							applicationId: reference.nullish(),
							channel: z.string().nullish(),
							content: z
								.looseObject({
									text: z.json().nullish(),
									media: z.json().nullish(),
								})
								.nullish(),
							owner: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			tag: z.string().nullish(),
			priority: z.string().nullish(),
			expiration: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const mediaListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			content: z.string().nullish(),
			contentLength: numeric.nullish(),
			mediaName: z.string().nullish(),
		}),
	),
	next_page_token: z
		.string()
		.optional()
		.describe(
			'Pass it as page_token for the next page. Missing on the last one.',
		),
});
const mediaDownloadOutput = FileOutputSchema;
const mediaUploadOutput = z.null();
const mediaDeleteOutput = z.null();
const lookupsLookUpOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			requestId: reference.nullish(),
			status: z.string().nullish(),
			results: z
				.array(
					z.looseObject({
						phoneNumber: z.string().nullish(),
						lineType: z.string().nullish(),
						messagingProvider: z.string().nullish(),
						voiceProvider: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						deactivationReporter: z.string().nullish(),
						deactivationDate: z.string().nullish(),
						deactivationEvent: z.string().nullish(),
						latestMessageDeliveryStatus: z.string().nullish(),
						initialMessageDeliveryStatusDate: z.string().nullish(),
						latestMessageDeliveryStatusDate: z.string().nullish(),
						rcsEnabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				meta: z
					.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						message: z.string().nullish(),
						code: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const lookupsStartBulkOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			requestId: reference.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				meta: z
					.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						message: z.string().nullish(),
						code: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const lookupsGetBulkOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			requestId: reference.nullish(),
			status: z.string().nullish(),
			results: z
				.array(
					z.looseObject({
						phoneNumber: z.string().nullish(),
						lineType: z.string().nullish(),
						messagingProvider: z.string().nullish(),
						voiceProvider: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						deactivationReporter: z.string().nullish(),
						deactivationDate: z.string().nullish(),
						deactivationEvent: z.string().nullish(),
						latestMessageDeliveryStatus: z.string().nullish(),
						initialMessageDeliveryStatusDate: z.string().nullish(),
						latestMessageDeliveryStatusDate: z.string().nullish(),
						rcsEnabled: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				meta: z
					.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						message: z.string().nullish(),
						code: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const lookupsGetCallerNameOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			callerName: z.string().nullish(),
			requestId: reference.nullish(),
			dryRun: z.boolean().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
						method: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullable(),
});
const codesSendByCallOutput = z.looseObject({ callId: reference.nullish() });
const codesSendByTextOutput = z.looseObject({ messageId: reference.nullish() });
const codesVerifyOutput = z.looseObject({ valid: z.boolean().nullish() });
const phoneNumbersSearchOutput = z.looseObject({
	data: z
		.looseObject({
			count: numeric.nullish(),
			phoneNumbers: z
				.array(
					z.looseObject({
						accountId: reference.nullish(),
						phoneNumber: z.string().nullish(),
						subAccountId: reference.nullish(),
						countryCodeA3: z.string().nullish(),
						locationId: reference.nullish(),
						phoneNumberType: z.string().nullish(),
						status: z.string().nullish(),
						tags: z
							.array(
								z.looseObject({
									accountId: reference.nullish(),
									tagName: z.string().nullish(),
									tagValue: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			nextAfterCursor: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullable(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	page: z.looseObject({ pageSize: numeric.nullish() }).nullish(),
});
const phoneNumbersCountOutput = z.looseObject({
	data: z
		.looseObject({
			totalCount: numeric.nullish(),
			results: z
				.array(
					z.looseObject({
						parameter: z.string().nullish(),
						value: z.union([z.string(), numeric, z.boolean()]).nullish(),
						count: numeric.nullish(),
						subAggregations: z.array(z.json()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullable(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
});
const phoneNumbersListInServiceOutput = z.looseObject({
	totalCount: numeric.nullish(),
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
});
const phoneNumbersCountInServiceOutput = z.looseObject({
	count: numeric.nullish(),
});
const phoneNumbersListDisconnectedOutput = z.looseObject({
	totalCount: numeric.nullish(),
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
});
const phoneNumbersCountDisconnectedOutput = z.looseObject({
	count: numeric.nullish(),
});
const phoneNumbersGetOutput = z.looseObject({
	phoneNumber: z.string().nullish(),
	status: z.string().nullish(),
	lastModifiedDate: z.string().nullish(),
	orderCreateDate: z.string().nullish(),
	orderId: reference.nullish(),
	orderType: z.string().nullish(),
	inServiceDate: z.string().nullish(),
	subAccountId: reference.nullish(),
	accountId: reference.nullish(),
});
const phoneNumbersGetDetailsOutput = z.looseObject({
	accountId: reference.nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	countryCodeA3: z.string().nullish(),
	features: z
		.array(
			z.looseObject({
				featureType: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	hostedPhoneNumberDetails: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				features: z
					.array(
						z.looseObject({
							featureType: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				lastModified: z.string().nullish(),
				location: z
					.looseObject({
						address: z
							.looseObject({
								addressLine2: z.string().nullish(),
								addressType: z.string().nullish(),
								city: z.string().nullish(),
								country: z.string().nullish(),
								county: z.string().nullish(),
								houseNumber: z.string().nullish(),
								housePrefix: z.string().nullish(),
								houseSuffix: z.string().nullish(),
								latitude: z.string().nullish(),
								longitude: z.string().nullish(),
								plusFour: z.string().nullish(),
								postDirectional: z.string().nullish(),
								preDirectional: z.string().nullish(),
								resetAddressFields: z.boolean().nullish(),
								stateCode: z.string().nullish(),
								streetName: z.string().nullish(),
								streetSuffix: z.string().nullish(),
								zip: z.string().nullish(),
							})
							.nullish(),
						billingIdentifier: z.string().nullish(),
						callVerificationEnabled: z.boolean().nullish(),
						callingName: z
							.looseObject({
								display: z.boolean().nullish(),
								enforced: z.boolean().nullish(),
							})
							.nullish(),
						description: z.string().nullish(),
						finalDestinationUri: z.string().nullish(),
						isDefaultLocation: z.boolean().nullish(),
						locationId: reference.nullish(),
						locationName: z.string().nullish(),
						originationRoutePlan: z
							.looseObject({
								action: z.string().nullish(),
								id: reference.nullish(),
								routes: z
									.array(
										z.looseObject({
											botId: reference.nullish(),
											endpoint: z.string().nullish(),
											endpointType: z.string().nullish(),
											name: z.string().nullish(),
											priority: numeric.nullish(),
											weight: numeric.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						phoneNumberCount: numeric.nullish(),
						pindropEnabled: z.boolean().nullish(),
						premiseTrunks: z.string().nullish(),
						products: z.array(z.string()).nullish(),
						ssSendToCustomer: z.string().nullish(),
						suggestedAddresses: z
							.array(
								z.looseObject({
									addressLine2: z.string().nullish(),
									addressType: z.string().nullish(),
									city: z.string().nullish(),
									country: z.string().nullish(),
									county: z.string().nullish(),
									houseNumber: z.string().nullish(),
									housePrefix: z.string().nullish(),
									houseSuffix: z.string().nullish(),
									latitude: z.string().nullish(),
									longitude: z.string().nullish(),
									plusFour: z.string().nullish(),
									postDirectional: z.string().nullish(),
									preDirectional: z.string().nullish(),
									resetAddressFields: z.boolean().nullish(),
									stateCode: z.string().nullish(),
									streetName: z.string().nullish(),
									streetSuffix: z.string().nullish(),
									zip: z.string().nullish(),
								}),
							)
							.nullish(),
						terminationHosts: z
							.looseObject({
								terminationHost: z
									.array(
										z.looseObject({
											customerTrafficAllowed: z.string().nullish(),
											hostName: z.string().nullish(),
											port: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						voiceHostGroups: z
							.array(
								z.looseObject({
									hosts: z
										.array(
											z.looseObject({
												hostName: z.json().nullish(),
												port: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						voiceHosts: z
							.looseObject({
								hosts: z
									.array(
										z.looseObject({
											hostName: z.string().nullish(),
											port: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				messagingSettings: z
					.looseObject({
						a2pState: z.string().nullish(),
						phoneNumberDetailsNnRoute: z
							.looseObject({
								name: z.union([z.string(), z.number()]).nullish(),
								nnid: numeric.nullish(),
							})
							.nullish(),
						campaignFullyProvisioned: z.boolean().nullish(),
						campaignId: reference.nullish(),
						messageClass: z.string().nullish(),
						smsEnabled: z.union([z.string(), z.boolean()]).nullish(),
					})
					.nullish(),
				phoneNumberAttributes: z.array(z.string()).nullish(),
				phoneNumberOptions: z
					.looseObject({
						callForward: z.string().nullish(),
						callVerificationEnabled: z.string().nullish(),
						callingNameDisplay: z.string().nullish(),
						finalDestinationUri: z.string().nullish(),
						numberFormat: z.string().nullish(),
						pindropEnabled: z.string().nullish(),
						portOutPasscode: z.string().nullish(),
						rewriteUser: z.string().nullish(),
						rpidFormat: z.string().nullish(),
					})
					.nullish(),
				serviceTypes: z.array(z.string()).nullish(),
				subAccount: z
					.looseObject({
						address: z
							.looseObject({
								addressLine2: z.string().nullish(),
								addressType: z.string().nullish(),
								city: z.string().nullish(),
								country: z.string().nullish(),
								county: z.string().nullish(),
								houseNumber: z.string().nullish(),
								housePrefix: z.string().nullish(),
								houseSuffix: z.string().nullish(),
								latitude: z.string().nullish(),
								longitude: z.string().nullish(),
								plusFour: z.string().nullish(),
								postDirectional: z.string().nullish(),
								preDirectional: z.string().nullish(),
								resetAddressFields: z.boolean().nullish(),
								stateCode: z.string().nullish(),
								streetName: z.string().nullish(),
								streetSuffix: z.string().nullish(),
								zip: z.string().nullish(),
							})
							.nullish(),
						customerName: z.string().nullish(),
						customerProvidedId: reference.nullish(),
						description: z.string().nullish(),
						id: reference.nullish(),
						linkedAddresses: z
							.array(
								z.looseObject({
									AddressId: reference.nullish(),
									AddressType: z.string().nullish(),
								}),
							)
							.nullish(),
						locationCount: numeric.nullish(),
						locations: z
							.array(
								z.looseObject({
									address: z
										.looseObject({
											addressLine2: z.string().nullish(),
											addressType: z.string().nullish(),
											city: z.string().nullish(),
											country: z.string().nullish(),
											county: z.string().nullish(),
											houseNumber: z.string().nullish(),
											housePrefix: z.string().nullish(),
											houseSuffix: z.string().nullish(),
											latitude: z.string().nullish(),
											longitude: z.string().nullish(),
											plusFour: z.string().nullish(),
											postDirectional: z.string().nullish(),
											preDirectional: z.string().nullish(),
											resetAddressFields: z.boolean().nullish(),
											stateCode: z.string().nullish(),
											streetName: z.string().nullish(),
											streetSuffix: z.string().nullish(),
											zip: z.string().nullish(),
										})
										.nullish(),
									billingIdentifier: z.string().nullish(),
									callVerificationEnabled: z.boolean().nullish(),
									callingName: z
										.looseObject({
											display: z.boolean().nullish(),
											enforced: z.boolean().nullish(),
										})
										.nullish(),
									description: z.string().nullish(),
									finalDestinationUri: z.string().nullish(),
									isDefaultLocation: z.boolean().nullish(),
									locationId: reference.nullish(),
									locationName: z.string().nullish(),
									originationRoutePlan: z
										.looseObject({
											action: z.string().nullish(),
											id: reference.nullish(),
											routes: z.array(z.json()).nullish(),
										})
										.nullish(),
									phoneNumberCount: numeric.nullish(),
									pindropEnabled: z.boolean().nullish(),
									premiseTrunks: z.string().nullish(),
									products: z.array(z.string()).nullish(),
									ssSendToCustomer: z.string().nullish(),
									suggestedAddresses: z
										.array(
											z.looseObject({
												addressLine2: z.json().nullish(),
												addressType: z.json().nullish(),
												city: z.json().nullish(),
												country: z.json().nullish(),
												county: z.json().nullish(),
												houseNumber: z.json().nullish(),
												housePrefix: z.json().nullish(),
												houseSuffix: z.json().nullish(),
												latitude: z.json().nullish(),
												longitude: z.json().nullish(),
												plusFour: z.json().nullish(),
												postDirectional: z.json().nullish(),
												preDirectional: z.json().nullish(),
												resetAddressFields: z.json().nullish(),
												stateCode: z.json().nullish(),
												streetName: z.json().nullish(),
												streetSuffix: z.json().nullish(),
												zip: z.json().nullish(),
											}),
										)
										.nullish(),
									terminationHosts: z
										.looseObject({
											terminationHost: z.array(z.json()).nullish(),
										})
										.nullish(),
									voiceHostGroups: z
										.array(z.looseObject({ hosts: z.json().nullish() }))
										.nullish(),
									voiceHosts: z
										.looseObject({ hosts: z.array(z.json()).nullish() })
										.nullish(),
								}),
							)
							.nullish(),
						name: z.string().nullish(),
						totalPhoneNumberCount: numeric.nullish(),
						ucTrunkingConfiguration: z
							.looseObject({
								type: z.string().nullish(),
								usageCategory: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	hostedVoiceAccountId: reference.nullish(),
	isHostedVoice: z.boolean().nullish(),
	isOnNetVendor: z.boolean().nullish(),
	isTollFree: z.boolean().nullish(),
	lastModified: z.string().nullish(),
	lata: numeric.nullish(),
	location: z
		.looseObject({
			address: z
				.looseObject({
					addressLine2: z.string().nullish(),
					addressType: z.string().nullish(),
					city: z.string().nullish(),
					country: z.string().nullish(),
					county: z.string().nullish(),
					houseNumber: z.string().nullish(),
					housePrefix: z.string().nullish(),
					houseSuffix: z.string().nullish(),
					latitude: z.string().nullish(),
					longitude: z.string().nullish(),
					plusFour: z.string().nullish(),
					postDirectional: z.string().nullish(),
					preDirectional: z.string().nullish(),
					resetAddressFields: z.boolean().nullish(),
					stateCode: z.string().nullish(),
					streetName: z.string().nullish(),
					streetSuffix: z.string().nullish(),
					zip: z.string().nullish(),
				})
				.nullish(),
			billingIdentifier: z.string().nullish(),
			callVerificationEnabled: z.boolean().nullish(),
			callingName: z
				.looseObject({
					display: z.boolean().nullish(),
					enforced: z.boolean().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
			finalDestinationUri: z.string().nullish(),
			isDefaultLocation: z.boolean().nullish(),
			locationId: reference.nullish(),
			locationName: z.string().nullish(),
			originationRoutePlan: z
				.looseObject({
					action: z.string().nullish(),
					id: reference.nullish(),
					routes: z
						.array(
							z.looseObject({
								botId: reference.nullish(),
								endpoint: z.string().nullish(),
								endpointType: z.string().nullish(),
								name: z.string().nullish(),
								priority: numeric.nullish(),
								weight: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			phoneNumberCount: numeric.nullish(),
			pindropEnabled: z.boolean().nullish(),
			premiseTrunks: z.string().nullish(),
			products: z.array(z.string()).nullish(),
			ssSendToCustomer: z.string().nullish(),
			suggestedAddresses: z
				.array(
					z.looseObject({
						addressLine2: z.string().nullish(),
						addressType: z.string().nullish(),
						city: z.string().nullish(),
						country: z.string().nullish(),
						county: z.string().nullish(),
						houseNumber: z.string().nullish(),
						housePrefix: z.string().nullish(),
						houseSuffix: z.string().nullish(),
						latitude: z.string().nullish(),
						longitude: z.string().nullish(),
						plusFour: z.string().nullish(),
						postDirectional: z.string().nullish(),
						preDirectional: z.string().nullish(),
						resetAddressFields: z.boolean().nullish(),
						stateCode: z.string().nullish(),
						streetName: z.string().nullish(),
						streetSuffix: z.string().nullish(),
						zip: z.string().nullish(),
					}),
				)
				.nullish(),
			terminationHosts: z
				.looseObject({
					terminationHost: z
						.array(
							z.looseObject({
								customerTrafficAllowed: z.string().nullish(),
								hostName: z.string().nullish(),
								port: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			voiceHostGroups: z
				.array(
					z.looseObject({
						hosts: z
							.array(
								z.looseObject({
									hostName: z.string().nullish(),
									port: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			voiceHosts: z
				.looseObject({
					hosts: z
						.array(
							z.looseObject({
								hostName: z.string().nullish(),
								port: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	messagingSettings: z
		.looseObject({
			a2pState: z.string().nullish(),
			phoneNumberDetailsNnRoute: z
				.looseObject({ name: z.string().nullish(), nnid: numeric.nullish() })
				.nullish(),
			campaignFullyProvisioned: z.boolean().nullish(),
			campaignId: reference.nullish(),
			messageClass: z.string().nullish(),
			smsEnabled: z.string().nullish(),
		})
		.nullish(),
	operatorCode: z.string().nullish(),
	operatorId: reference.nullish(),
	originationRoutePlan: z
		.looseObject({
			action: z.string().nullish(),
			id: reference.nullish(),
			routes: z
				.array(
					z.looseObject({
						botId: reference.nullish(),
						endpoint: z.string().nullish(),
						endpointType: z.string().nullish(),
						name: z.string().nullish(),
						priority: numeric.nullish(),
						weight: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	phoneNumber: z.string().nullish(),
	phoneNumberAttributes: z.array(z.string()).nullish(),
	phoneNumberOptions: z
		.looseObject({
			callForward: z.string().nullish(),
			callVerificationEnabled: z.string().nullish(),
			callingNameDisplay: z.string().nullish(),
			finalDestinationUri: z.string().nullish(),
			numberFormat: z.string().nullish(),
			pindropEnabled: z.string().nullish(),
			portOutPasscode: z.string().nullish(),
			rewriteUser: z.string().nullish(),
			rpidFormat: z.string().nullish(),
		})
		.nullish(),
	phoneNumberType: z.string().nullish(),
	rateCenter: z.string().nullish(),
	requirementsPackageId: reference.nullish(),
	serviceTypes: z.array(z.string()).nullish(),
	state: z.string().nullish(),
	status: z.string().nullish(),
	subAccount: z
		.looseObject({
			address: z
				.looseObject({
					addressLine2: z.string().nullish(),
					addressType: z.string().nullish(),
					city: z.string().nullish(),
					country: z.string().nullish(),
					county: z.string().nullish(),
					houseNumber: z.string().nullish(),
					housePrefix: z.string().nullish(),
					houseSuffix: z.string().nullish(),
					latitude: z.string().nullish(),
					longitude: z.string().nullish(),
					plusFour: z.string().nullish(),
					postDirectional: z.string().nullish(),
					preDirectional: z.string().nullish(),
					resetAddressFields: z.boolean().nullish(),
					stateCode: z.string().nullish(),
					streetName: z.string().nullish(),
					streetSuffix: z.string().nullish(),
					zip: z.string().nullish(),
				})
				.nullish(),
			customerName: z.string().nullish(),
			customerProvidedId: reference.nullish(),
			description: z.string().nullish(),
			id: reference.nullish(),
			linkedAddresses: z
				.array(
					z.looseObject({
						AddressId: reference.nullish(),
						AddressType: z.string().nullish(),
					}),
				)
				.nullish(),
			locationCount: numeric.nullish(),
			locations: z
				.array(
					z.looseObject({
						address: z
							.looseObject({
								addressLine2: z.string().nullish(),
								addressType: z.string().nullish(),
								city: z.string().nullish(),
								country: z.string().nullish(),
								county: z.string().nullish(),
								houseNumber: z.string().nullish(),
								housePrefix: z.string().nullish(),
								houseSuffix: z.string().nullish(),
								latitude: z.string().nullish(),
								longitude: z.string().nullish(),
								plusFour: z.string().nullish(),
								postDirectional: z.string().nullish(),
								preDirectional: z.string().nullish(),
								resetAddressFields: z.boolean().nullish(),
								stateCode: z.string().nullish(),
								streetName: z.string().nullish(),
								streetSuffix: z.string().nullish(),
								zip: z.string().nullish(),
							})
							.nullish(),
						billingIdentifier: z.string().nullish(),
						callVerificationEnabled: z.boolean().nullish(),
						callingName: z
							.looseObject({
								display: z.boolean().nullish(),
								enforced: z.boolean().nullish(),
							})
							.nullish(),
						description: z.string().nullish(),
						finalDestinationUri: z.string().nullish(),
						isDefaultLocation: z.boolean().nullish(),
						locationId: reference.nullish(),
						locationName: z.string().nullish(),
						originationRoutePlan: z
							.looseObject({
								action: z.string().nullish(),
								id: reference.nullish(),
								routes: z
									.array(
										z.looseObject({
											botId: reference.nullish(),
											endpoint: z.string().nullish(),
											endpointType: z.string().nullish(),
											name: z.string().nullish(),
											priority: numeric.nullish(),
											weight: numeric.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						phoneNumberCount: numeric.nullish(),
						pindropEnabled: z.boolean().nullish(),
						premiseTrunks: z.string().nullish(),
						products: z.array(z.string()).nullish(),
						ssSendToCustomer: z.string().nullish(),
						suggestedAddresses: z
							.array(
								z.looseObject({
									addressLine2: z.string().nullish(),
									addressType: z.string().nullish(),
									city: z.string().nullish(),
									country: z.string().nullish(),
									county: z.string().nullish(),
									houseNumber: z.string().nullish(),
									housePrefix: z.string().nullish(),
									houseSuffix: z.string().nullish(),
									latitude: z.string().nullish(),
									longitude: z.string().nullish(),
									plusFour: z.string().nullish(),
									postDirectional: z.string().nullish(),
									preDirectional: z.string().nullish(),
									resetAddressFields: z.boolean().nullish(),
									stateCode: z.string().nullish(),
									streetName: z.string().nullish(),
									streetSuffix: z.string().nullish(),
									zip: z.string().nullish(),
								}),
							)
							.nullish(),
						terminationHosts: z
							.looseObject({
								terminationHost: z
									.array(
										z.looseObject({
											customerTrafficAllowed: z.string().nullish(),
											hostName: z.string().nullish(),
											port: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						voiceHostGroups: z
							.array(
								z.looseObject({
									hosts: z
										.array(
											z.looseObject({
												hostName: z.json().nullish(),
												port: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						voiceHosts: z
							.looseObject({
								hosts: z
									.array(
										z.looseObject({
											hostName: z.string().nullish(),
											port: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			name: z.string().nullish(),
			totalPhoneNumberCount: numeric.nullish(),
			ucTrunkingConfiguration: z
				.looseObject({
					type: z.string().nullish(),
					usageCategory: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	tier: numeric.nullish(),
	vendorId: reference.nullish(),
	vendorName: z.string().nullish(),
});
const phoneNumbersGetEmergencyAddressOutput = z.looseObject({
	address: z
		.looseObject({
			name: z.string().nullish(),
			houseNumber: z.string().nullish(),
			streetName: z.string().nullish(),
			city: z.string().nullish(),
			stateCode: z.string().nullish(),
			zip: z.string().nullish(),
			plusFour: z.string().nullish(),
		})
		.nullish(),
	emergencyNotificationGroup: z
		.looseObject({
			identifier: z.string().nullish(),
			description: z.string().nullish(),
		})
		.nullish(),
});
const phoneNumbersGetRateCenterOutput = z.looseObject({
	state: z.string().nullish(),
	rateCenter: z.string().nullish(),
});
const phoneNumbersGetLataOutput = z.looseObject({ lata: z.string().nullish() });
const phoneNumbersGetLocalCallingAreaOutput = z.looseObject({
	npaNxx: z.array(z.string()).nullish(),
	location: z
		.looseObject({
			rateCenters: z
				.array(
					z.looseObject({
						state: z.string().nullish(),
						rateCenters: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const phoneNumbersGetLocationOutput = z.looseObject({
	locationId: reference.nullish(),
	locationName: z.string().nullish(),
});
const phoneNumbersGetSubAccountOutput = z.looseObject({
	subAccountId: reference.nullish(),
	subAccountName: z.string().nullish(),
});
const phoneNumbersListMessagingRoutesOutput = z.looseObject({
	nnRoutes: z
		.array(
			z.looseObject({ nnid: z.string().nullish(), name: z.string().nullish() }),
		)
		.nullish(),
});
const availableNumbersSearchOutput = z.union([
	z.looseObject({
		phoneNumbers: z.array(z.string()).nullish(),
		resultCount: numeric.nullish(),
	}),
	z.looseObject({
		resultCount: numeric.nullish(),
		telephoneNumberDetails: z
			.array(
				z.union([
					z.looseObject({
						city: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						fullNumber: z.string().nullish(),
						lata: numeric.nullish(),
						phoneNumberType: z.string().nullish(),
						rateCenter: z.string().nullish(),
						state: z.string().nullish(),
						tier: numeric.nullish(),
						vendorId: reference.nullish(),
						vendorName: z.string().nullish(),
					}),
					z.looseObject({
						areaCode: z.union([z.string(), z.number()]).nullish(),
						city: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						fullNumber: z.string().nullish(),
						phoneNumberType: z.string().nullish(),
						tier: numeric.nullish(),
					}),
				]),
			)
			.nullish(),
	}),
	z.looseObject({
		metadata: z
			.array(
				z.looseObject({
					availableEndingRange: z.string().nullish(),
					availableQuantity: numeric.nullish(),
					availableStartingRange: z.string().nullish(),
					phoneNumberType: z.string().nullish(),
					phoneNumbers: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
]);
const availableNumbersListExchangesOutput = z.looseObject({
	availableNpaNxx: z
		.array(
			z.looseObject({
				city: z.string().nullish(),
				npa: z.string().nullish(),
				nxx: z.string().nullish(),
				quantity: numeric.nullish(),
				state: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reservationsCreateOutput = z.null();
const reservationsGetOutput = z.looseObject({
	accountId: reference.nullish(),
	phoneNumber: z.string().nullish(),
	reservationExpires: numeric.nullish(),
	reservationId: reference.nullish(),
});
const reservationsDeleteOutput = z.null();
const numberOrdersListOutput = z.looseObject({
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	orders: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				customerOrderId: reference.nullish(),
				lastModifiedDate: z.string().nullish(),
				orderDate: z.string().nullish(),
				orderId: reference.nullish(),
				orderStatus: z.string().nullish(),
				orderType: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				phoneNumberDetails: z
					.looseObject({
						cities: z
							.array(
								z.looseObject({
									city: z.string().nullish(),
									count: numeric.nullish(),
								}),
							)
							.nullish(),
						rateCenters: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									rateCenter: z.string().nullish(),
								}),
							)
							.nullish(),
						states: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									state: z.string().nullish(),
								}),
							)
							.nullish(),
						tiers: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									tier: numeric.nullish(),
								}),
							)
							.nullish(),
						vendors: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									onNetVendor: z.boolean().nullish(),
									vendorId: reference.nullish(),
									vendorName: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				summary: z.string().nullish(),
				userId: reference.nullish(),
				voiceIntegrationIds: z.array(z.string()).nullish(),
				bulkNumberSyncId: reference.nullish(),
				tags: z
					.array(
						z.looseObject({
							tagName: z.string().nullish(),
							tagValue: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	totalCount: numeric.nullish(),
});
const numberOrdersGetOutput = z.looseObject({
	completedPhoneNumbers: z.array(z.string()).nullish(),
	completedQuantity: numeric.nullish(),
	createdByUser: z.string().nullish(),
	failedPhoneNumbers: z.array(z.string()).nullish(),
	failedQuantity: numeric.nullish(),
	lastModifiedDate: z.string().nullish(),
	orderCompleteDate: z.string().nullish(),
	orderStatus: z.string().nullish(),
	voiceIntegrationIds: z.array(z.string()).nullish(),
	bulkNumberSyncId: reference.nullish(),
	serviceActivationOrderStatus: z.string().nullish(),
	orderType: z
		.union([
			z.looseObject({
				phoneNumbers: z.array(z.string()).nullish(),
				reservationIds: z.array(z.string()).nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				enableLCA: z.boolean().nullish(),
				quantity: numeric.nullish(),
				rateCenter: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				areaCode: z.string().nullish(),
				quantity: numeric.nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				enableLCA: z.boolean().nullish(),
				npaNxx: z.string().nullish(),
				quantity: numeric.nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				quantity: numeric.nullish(),
				tollFreeWildCardPattern: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				quantity: numeric.nullish(),
				tollFreeVanity: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				lata: z.string().nullish(),
				quantity: numeric.nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				quantity: numeric.nullish(),
				type: z.string().nullish(),
				zip: z.string().nullish(),
			}),
			z.looseObject({
				city: z.string().nullish(),
				quantity: numeric.nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				quantity: numeric.nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
			}),
			z.looseObject({
				areaCode: z.string().nullish(),
				city: z.string().nullish(),
				countryCodeA3: z.string().nullish(),
				enableLCA: z.boolean().nullish(),
				endsIn: z.boolean().nullish(),
				lata: z.string().nullish(),
				localVanity: z.string().nullish(),
				npaNxx: z.string().nullish(),
				npaNxxX: z.string().nullish(),
				quantity: numeric.nullish(),
				rateCenter: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				zip: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				countryCodeA3: z.string().nullish(),
				phoneNumberType: z.string().nullish(),
				areaCode: z.string().nullish(),
				city: z.string().nullish(),
				quantity: numeric.nullish(),
			}),
		])
		.nullish(),
	pendingQuantity: numeric.nullish(),
	serviceActivationOrderId: reference.nullish(),
	summary: z.string().nullish(),
	tags: z
		.array(
			z.looseObject({
				tagName: z.string().nullish(),
				tagValue: z.string().nullish(),
			}),
		)
		.nullish(),
});
const numberOrdersGetHistoryOutput = z.looseObject({
	orderHistory: z
		.array(
			z.looseObject({
				author: z.string().nullish(),
				difference: z.string().nullish(),
				note: z.string().nullish(),
				orderDate: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const numberOrdersListNumbersOutput = z.looseObject({
	count: numeric.nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
});
const numberOrdersCreateOutput = z.looseObject({
	order: z
		.looseObject({
			autoActivate: z.boolean().nullish(),
			backOrderRequested: z.boolean().nullish(),
			closeOrder: z.boolean().nullish(),
			customerOrderId: reference.nullish(),
			id: reference.nullish(),
			lastModifiedBy: z.string().nullish(),
			locationId: reference.nullish(),
			name: z.string().nullish(),
			orderCreateDate: z.string().nullish(),
			orderType: z
				.union([
					z.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						reservationIds: z.array(z.string()).nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						areaCode: z.string().nullish(),
						city: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						enableLCA: z.boolean().nullish(),
						endsIn: z.boolean().nullish(),
						lata: z.string().nullish(),
						localVanity: z.string().nullish(),
						npaNxx: z.string().nullish(),
						npaNxxX: z.string().nullish(),
						quantity: numeric.nullish(),
						rateCenter: z.string().nullish(),
						state: z.string().nullish(),
						type: z.string().nullish(),
						zip: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						countryCodeA3: z.string().nullish(),
						phoneNumberType: z.string().nullish(),
						areaCode: z.string().nullish(),
						city: z.string().nullish(),
						quantity: numeric.nullish(),
					}),
				])
				.nullish(),
			partialAllowed: z.boolean().nullish(),
			phoneNumberAttributes: z.array(z.string()).nullish(),
			requirementsPackageId: reference.nullish(),
			subAccountId: reference.nullish(),
			voiceConfigurationPackageId: reference.nullish(),
			voiceIntegrationIds: z.array(z.string()).nullish(),
			bulkNumberSyncId: reference.nullish(),
			tags: z
				.array(
					z.looseObject({
						tagName: z.string().nullish(),
						tagValue: z.string().nullish(),
					}),
				)
				.nullish(),
			orderStatus: z.string().nullish(),
		})
		.nullish(),
});
const numberOrdersUpdateOutput = z.null();
const disconnectsListOutput = z.looseObject({
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	orders: z
		.array(
			z.looseObject({
				lastModifiedDate: z.string().nullish(),
				orderDate: z.string().nullish(),
				orderId: reference.nullish(),
				orderStatus: z.string().nullish(),
				orderType: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				phoneNumberDetails: z
					.looseObject({
						cities: z
							.array(
								z.looseObject({
									city: z.string().nullish(),
									count: numeric.nullish(),
								}),
							)
							.nullish(),
						rateCenters: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									rateCenter: z.string().nullish(),
								}),
							)
							.nullish(),
						states: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									state: z.string().nullish(),
								}),
							)
							.nullish(),
						tiers: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									tier: numeric.nullish(),
								}),
							)
							.nullish(),
						vendors: z
							.array(
								z.looseObject({
									count: numeric.nullish(),
									onNetVendor: z.boolean().nullish(),
									vendorId: reference.nullish(),
									vendorName: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				userId: reference.nullish(),
			}),
		)
		.nullish(),
	phoneNumberCount: numeric.nullish(),
});
const disconnectsGetOutput = z.looseObject({
	customerOrderId: reference.nullish(),
	disconnectOrderType: z
		.looseObject({
			disconnectMode: z.string().nullish(),
			phoneNumbers: z.array(z.string()).nullish(),
			protected: z.string().nullish(),
		})
		.nullish(),
	disconnectedPhoneNumbers: z.array(z.string()).nullish(),
	id: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	orderStatus: z.string().nullish(),
});
const disconnectsCreateOutput = z.looseObject({
	createdByUser: z.string().nullish(),
	customerOrderId: reference.nullish(),
	disconnectOrderType: z
		.looseObject({
			disconnectMode: z.string().nullish(),
			phoneNumbers: z.array(z.string()).nullish(),
			protected: z.string().nullish(),
		})
		.nullish(),
	id: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	orderStatus: z.string().nullish(),
});
const coverageListCountriesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			countryCodeA3: z.string().nullish(),
			phoneNumberType: z.string().nullish(),
			regions: z
				.array(
					z.looseObject({
						areaCode: z.string().nullish(),
						availablePhoneNumberQuantity: numeric.nullish(),
						city: z.string().nullish(),
						exchange: z.string().nullish(),
						regionName: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullable(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			method: z.string().nullish(),
			rel: z.string().nullish(),
		}),
	),
});
const coverageListCitiesOutput = z.looseObject({
	resultCount: numeric.nullish(),
	cities: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rcAbbreviation: z.string().nullish(),
				availablePhoneNumberCount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const coverageListRateCentersOutput = z.looseObject({
	resultCount: numeric.nullish(),
	rateCenters: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				abbreviation: z.string().nullish(),
				availablePhoneNumberCount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const coverageListCoveredRateCentersOutput = z.looseObject({
	totalCount: numeric.nullish(),
	coveredRateCenters: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				abbreviation: z.string().nullish(),
				state: z.string().nullish(),
				lata: numeric.nullish(),
				availableNumberCount: numeric.nullish(),
				limitedAvailableNumberCount: numeric.nullish(),
				zipCodes: z.array(z.string()).nullish(),
				cities: z.array(z.string()).nullish(),
				tiers: z.array(z.string()).nullish(),
				npaNxxXs: z.array(z.string()).nullish(),
				npas: z.array(z.string()).nullish(),
				localRateCenterIds: z.array(numeric).nullish(),
			}),
		)
		.nullish(),
	links: z
		.looseObject({ first: z.string().nullish(), next: z.string().nullish() })
		.nullish(),
});
const coverageGetRateCenterOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	abbreviation: z.string().nullish(),
	state: z.string().nullish(),
	lata: numeric.nullish(),
	availableNumberCount: numeric.nullish(),
	limitedAvailableNumberCount: numeric.nullish(),
	zipCodes: z.array(z.string()).nullish(),
	cities: z.array(z.string()).nullish(),
	tiers: z.array(z.string()).nullish(),
	npaNxxXs: z.array(z.string()).nullish(),
	npas: z.array(z.string()).nullish(),
	localRateCenterIds: z.array(numeric).nullish(),
});
const tagsListOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			totalCount: numeric.nullish(),
			tags: z
				.array(
					z.looseObject({
						tagName: z.string().nullish(),
						tagValue: z.string().nullish(),
						phoneNumbers: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const tagsUpdateOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			tagName: z.string().nullish(),
			tagValue: z.string().nullish(),
			phoneNumbers: z.array(z.string()).nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const tagsDeleteOutput = z.null();
const movesListOutput = z.looseObject({
	totalCount: numeric.nullish(),
	links: z
		.looseObject({
			first: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
			last: z.string().nullish(),
		})
		.nullish(),
	orders: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				sourceAccountId: reference.nullish(),
				userId: reference.nullish(),
				orderId: reference.nullish(),
				customerOrderId: reference.nullish(),
				lastModifiedDate: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				orderType: z.string().nullish(),
				orderDate: z.string().nullish(),
				orderStatus: z.string().nullish(),
			}),
		)
		.nullish(),
	moveTnsOrder: z
		.array(
			z.looseObject({
				orderId: reference.nullish(),
				accountId: reference.nullish(),
				name: z.string().nullish(),
				lastModifiedDate: z.string().nullish(),
				lastModifiedBy: z.string().nullish(),
				createdByUser: z.string().nullish(),
				customerOrderId: reference.nullish(),
				subAccountId: reference.nullish(),
				sourceAccountId: reference.nullish(),
				locationId: reference.nullish(),
				e911ServiceAction: z.string().nullish(),
				messagingService: z.string().nullish(),
				voiceConfigurationPackageId: reference.nullish(),
				requirementsPackageId: reference.nullish(),
				orderCreateDate: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
				orderStatus: z.string().nullish(),
				errors: z
					.array(
						z.looseObject({
							code: numeric.nullish(),
							description: z.string().nullish(),
							phoneNumbers: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							phoneNumber: z.string().nullish(),
							type: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const movesGetOutput = z.looseObject({
	orderId: reference.nullish(),
	accountId: reference.nullish(),
	name: z.string().nullish(),
	lastModifiedDate: z.string().nullish(),
	lastModifiedBy: z.string().nullish(),
	createdByUser: z.string().nullish(),
	customerOrderId: reference.nullish(),
	subAccountId: reference.nullish(),
	sourceAccountId: reference.nullish(),
	locationId: reference.nullish(),
	e911ServiceAction: z.string().nullish(),
	messagingService: z.string().nullish(),
	voiceConfigurationPackageId: reference.nullish(),
	requirementsPackageId: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	orderStatus: z.string().nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const movesGetHistoryOutput = z.looseObject({
	orderHistory: z
		.array(
			z.looseObject({
				orderDate: z.string().nullish(),
				note: z.string().nullish(),
				author: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const movesCheckOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			validPhoneNumbers: z.array(z.string()).nullish(),
			errors: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						description: z.string().nullish(),
						meta: z
							.looseObject({ phoneNumbers: z.array(z.string()).nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const movesCreateOutput = z.looseObject({
	orderId: reference.nullish(),
	accountId: reference.nullish(),
	name: z.string().nullish(),
	lastModifiedDate: z.string().nullish(),
	lastModifiedBy: z.string().nullish(),
	createdByUser: z.string().nullish(),
	customerOrderId: reference.nullish(),
	subAccountId: reference.nullish(),
	sourceAccountId: reference.nullish(),
	locationId: reference.nullish(),
	e911ServiceAction: z.string().nullish(),
	messagingService: z.string().nullish(),
	voiceConfigurationPackageId: reference.nullish(),
	requirementsPackageId: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	orderStatus: z.string().nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const activationCheckOutput = z.looseObject({
	data: z
		.looseObject({
			phoneNumbers: z
				.array(
					z.looseObject({
						phoneNumber: z.string().nullish(),
						services: z
							.looseObject({
								voice: z
									.looseObject({
										status: z.string().nullish(),
										inbound: z
											.looseObject({
												reasons: z.array(z.json()).nullish(),
												status: z.string().nullish(),
											})
											.nullish(),
										outboundNational: z
											.looseObject({
												reasons: z.array(z.json()).nullish(),
												status: z.string().nullish(),
											})
											.nullish(),
										outboundInternational: z
											.looseObject({
												reasons: z.array(z.json()).nullish(),
												status: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								messaging: z
									.looseObject({
										status: z.string().nullish(),
										reasons: z
											.array(
												z.looseObject({
													code: z.json().nullish(),
													description: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								emergency: z
									.looseObject({
										status: z.string().nullish(),
										reasons: z
											.array(
												z.looseObject({
													code: z.json().nullish(),
													description: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullable(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
});
const activationListOrdersOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				serviceActivationOrders: z
					.array(
						z.looseObject({
							requestedPhoneNumbers: z.array(z.string()).nullish(),
							services: z
								.looseObject({
									voice: z.array(z.string()).nullish(),
									messaging: z.array(z.string()).nullish(),
									emergency: z.array(z.string()).nullish(),
								})
								.nullish(),
							action: z.string().nullish(),
							customerOrderId: reference.nullish(),
							orderId: reference.nullish(),
							orderStatus: z.string().nullish(),
							orderDate: z.string().nullish(),
							lastModifiedDate: z.string().nullish(),
							userId: reference.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
				pageNumber: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				serviceActivationOrders: z
					.array(
						z.looseObject({
							requestedPhoneNumbers: z.array(z.string()).nullish(),
							services: z
								.looseObject({
									voice: z.array(z.string()).nullish(),
									messaging: z.array(z.string()).nullish(),
									emergency: z.array(z.string()).nullish(),
								})
								.nullish(),
							action: z.string().nullish(),
							customerOrderId: reference.nullish(),
							orderId: reference.nullish(),
							orderStatus: z.string().nullish(),
							orderDate: z.string().nullish(),
							lastModifiedDate: z.string().nullish(),
							userId: reference.nullish(),
							completedPhoneNumbers: z.array(z.string()).nullish(),
							failedPhoneNumbers: z.array(z.string()).nullish(),
							partialPhoneNumbers: z.array(z.string()).nullish(),
							missingRequirementsPhoneNumbers: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
				pageNumber: numeric.nullish(),
			})
			.nullish(),
	}),
]);
const activationGetOrderOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			customerOrderId: reference.nullish(),
			userId: reference.nullish(),
			orderDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			orderId: reference.nullish(),
			orderStatus: z.string().nullish(),
			action: z.string().nullish(),
			completedPhoneNumbers: z.array(z.string()).nullish(),
			failedPhoneNumbers: z.array(z.string()).nullish(),
			partialPhoneNumbers: z.array(z.string()).nullish(),
			missingRequirementsPhoneNumbers: z.array(z.string()).nullish(),
			requestedPhoneNumbers: z.array(z.string()).nullish(),
			services: z
				.looseObject({
					voice: z.array(z.string()).nullish(),
					messaging: z.array(z.string()).nullish(),
					emergency: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			code: numeric.nullish(),
			description: z.string().nullish(),
			meta: z
				.array(
					z.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						service: z.string().nullish(),
						serviceType: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const activationCreateOrderOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			customerOrderId: reference.nullish(),
			userId: reference.nullish(),
			orderDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			orderId: reference.nullish(),
			orderStatus: z.string().nullish(),
			action: z.string().nullish(),
			completedPhoneNumbers: z.array(z.string()).nullish(),
			failedPhoneNumbers: z.array(z.string()).nullish(),
			partialPhoneNumbers: z.array(z.string()).nullish(),
			missingRequirementsPhoneNumbers: z.array(z.string()).nullish(),
			requestedPhoneNumbers: z.array(z.string()).nullish(),
			services: z
				.looseObject({
					voice: z.array(z.string()).nullish(),
					messaging: z.array(z.string()).nullish(),
					emergency: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			code: numeric.nullish(),
			description: z.string().nullish(),
			meta: z
				.array(
					z.looseObject({
						phoneNumbers: z.array(z.string()).nullish(),
						service: z.string().nullish(),
						serviceType: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const assignmentsListOutput = z.looseObject({
	totalCount: numeric.nullish(),
	orders: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				totalQuantity: numeric.nullish(),
				failedQuantity: numeric.nullish(),
				userId: reference.nullish(),
				orderDate: z.string().nullish(),
				orderType: z.string().nullish(),
				orderStatus: z.string().nullish(),
				action: z.string().nullish(),
				orderId: reference.nullish(),
				customerOrderId: reference.nullish(),
			}),
		)
		.nullish(),
});
const assignmentsGetOutput = z.looseObject({
	orderCreateDate: z.string().nullish(),
	accountId: reference.nullish(),
	createdByUser: z.string().nullish(),
	orderId: reference.nullish(),
	processingStatus: z.string().nullish(),
	totalQuantity: numeric.nullish(),
	failedQuantity: numeric.nullish(),
	customerOrderId: reference.nullish(),
	action: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const assignmentsCreateOutput = z.looseObject({
	orderCreateDate: z.string().nullish(),
	accountId: reference.nullish(),
	createdByUser: z.string().nullish(),
	orderId: reference.nullish(),
	processingStatus: z.string().nullish(),
	totalQuantity: numeric.nullish(),
	failedQuantity: numeric.nullish(),
	customerOrderId: reference.nullish(),
	action: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const reputationGetAccountOutput = z.looseObject({
	data: z
		.looseObject({
			accountId: reference.nullish(),
			createdAt: z.string().nullish(),
			status: z.string().nullish(),
			accountType: z.string().nullish(),
			customersEnabled: z.boolean().nullish(),
			features: z.array(z.string()).nullish(),
		})
		.nullish(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	errors: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			code: numeric.nullish(),
			meta: z.record(z.string(), z.json()).nullish(),
			source: z
				.looseObject({
					parameter: z.string().nullish(),
					field: z.string().nullish(),
					header: z.string().nullish(),
					reference: z.string().nullish(),
				})
				.nullish(),
		}),
	),
});
const reputationListNumbersOutput = z.union([
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					phoneNumber: z.string().nullish(),
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
					lastTest: z.string().nullish(),
					lastFlagged: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					phoneNumber: z.string().nullish(),
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					customerId: reference.nullish(),
					customerName: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
					lastTest: z.string().nullish(),
					lastFlagged: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					phoneNumber: z.string().nullish(),
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					ftcRiskRating: z.string().nullish(),
					nomoroboRiskRating: z.string().nullish(),
					ihsRiskRating: z.string().nullish(),
					ttsRiskRating: z.string().nullish(),
					robokillerRiskRating: z.string().nullish(),
					youmailRiskRating: z.string().nullish(),
					fccRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
					lastTest: z.string().nullish(),
					lastFlagged: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					phoneNumber: z.string().nullish(),
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					customerId: reference.nullish(),
					customerName: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					ftcRiskRating: z.string().nullish(),
					nomoroboRiskRating: z.string().nullish(),
					ihsRiskRating: z.string().nullish(),
					ttsRiskRating: z.string().nullish(),
					robokillerRiskRating: z.string().nullish(),
					youmailRiskRating: z.string().nullish(),
					fccRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
					lastTest: z.string().nullish(),
					lastFlagged: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
]);
const reputationGetStatsOutput = z.looseObject({
	data: z
		.looseObject({
			totalNumbers: numeric.nullish(),
			carriersReputationSummaryCounts: z
				.looseObject({
					STATUS_PENDING: numeric.nullish(),
					FLAGGED: numeric.nullish(),
					CLEAN: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	errors: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						parameter: z.string().nullish(),
						field: z.string().nullish(),
						header: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullable(),
});
const reputationGetHistoryOutput = z.union([
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					scanTime: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					scanTime: z.string().nullish(),
					attRiskRating: z.string().nullish(),
					verizonRiskRating: z.string().nullish(),
					tmobileRiskRating: z.string().nullish(),
					ftcRiskRating: z.string().nullish(),
					nomoroboRiskRating: z.string().nullish(),
					ihsRiskRating: z.string().nullish(),
					ttsRiskRating: z.string().nullish(),
					robokillerRiskRating: z.string().nullish(),
					youmailRiskRating: z.string().nullish(),
					fccRiskRating: z.string().nullish(),
					carriersReputationSummary: z.string().nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		page: z
			.looseObject({
				pageNumber: numeric.nullish(),
				pageSize: numeric.nullish(),
				totalElements: numeric.nullish(),
				totalPages: numeric.nullish(),
			})
			.nullish(),
	}),
]);
const reputationListGroupsOutput = z.union([
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					description: z.string().nullish(),
					intent: z.string().nullish(),
					phoneNumberCount: numeric.nullish(),
					createdAt: z.string().nullish(),
					brandId: reference.nullish(),
					brandStatus: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		data: z
			.array(
				z.looseObject({
					groupId: reference.nullish(),
					groupName: z.string().nullish(),
					description: z.string().nullish(),
					intent: z.string().nullish(),
					phoneNumberCount: numeric.nullish(),
					createdAt: z.string().nullish(),
					brandId: reference.nullish(),
					brandStatus: z.string().nullish(),
					customerId: reference.nullish(),
					customerName: z.string().nullish(),
				}),
			)
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
]);
const reputationGetGroupOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				groupId: reference.nullish(),
				groupName: z.string().nullish(),
				description: z.string().nullish(),
				intent: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				createdAt: z.string().nullish(),
				brandId: reference.nullish(),
				brandStatus: z.string().nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				groupId: reference.nullish(),
				groupName: z.string().nullish(),
				description: z.string().nullish(),
				intent: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				createdAt: z.string().nullish(),
				brandId: reference.nullish(),
				brandStatus: z.string().nullish(),
				customerId: reference.nullish(),
				customerName: z.string().nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
]);
const reputationCreateGroupOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				groupId: reference.nullish(),
				groupName: z.string().nullish(),
				description: z.string().nullish(),
				intent: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				createdAt: z.string().nullish(),
				brandId: reference.nullish(),
				brandStatus: z.string().nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				groupId: reference.nullish(),
				groupName: z.string().nullish(),
				description: z.string().nullish(),
				intent: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				createdAt: z.string().nullish(),
				brandId: reference.nullish(),
				brandStatus: z.string().nullish(),
				customerId: reference.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					code: numeric.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							parameter: z.string().nullish(),
							field: z.string().nullish(),
							header: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
]);
const reputationUpdateGroupOutput = z.looseObject({
	data: z.json().optional(),
	errors: z.array(z.json()).nullish(),
	links: z.array(z.json()).nullish(),
});
const reputationDeleteGroupOutput = z.null();
const reputationSetNumbersOutput = z.looseObject({
	data: z
		.looseObject({
			action: z.string().nullish(),
			groupId: reference.nullish(),
			updatedPhoneNumbers: z.array(z.string()).nullish(),
		})
		.nullish(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	errors: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			code: numeric.nullish(),
			meta: z.record(z.string(), z.json()).nullish(),
			source: z
				.looseObject({
					parameter: z.string().nullish(),
					field: z.string().nullish(),
					header: z.string().nullish(),
					reference: z.string().nullish(),
				})
				.nullish(),
		}),
	),
});
const accountGetOutput = z.looseObject({
	accountId: reference.nullish(),
	globalAccountNumber: z.string().nullish(),
	companyName: z.string().nullish(),
	contact: z
		.looseObject({
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			email: z.string().nullish(),
			fax: z.string().nullish(),
			mobile: z.string().nullish(),
			otherPhone: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			suffix: z.string().nullish(),
			title: z.string().nullish(),
			websiteAddress: z.string().nullish(),
		})
		.nullish(),
	customerSegment: z.string().nullish(),
	tiers: z.array(numeric).nullish(),
	accountRelationship: z.string().nullish(),
	accountType: z.string().nullish(),
	address: z
		.looseObject({
			addressLine1: z.string().nullish(),
			addressLine2: z.string().nullish(),
			addressType: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			county: z.string().nullish(),
			houseNumber: z.string().nullish(),
			housePrefix: z.string().nullish(),
			houseSuffix: z.string().nullish(),
			latitude: z.string().nullish(),
			longitude: z.string().nullish(),
			plusFour: z.string().nullish(),
			postDirectional: z.string().nullish(),
			preDirectional: z.string().nullish(),
			stateCode: z.string().nullish(),
			streetName: z.string().nullish(),
			streetSuffix: z.string().nullish(),
			zip: z.string().nullish(),
		})
		.nullish(),
	altSpid: z.string().nullish(),
	associatedCatapultAccount: z.string().nullish(),
	billingCycle: numeric.nullish(),
	default911Provider: z.string().nullish(),
	externalId: reference.nullish(),
	linkedAddresses: z
		.array(
			z.looseObject({
				addressId: reference.nullish(),
				addressType: z.string().nullish(),
				link: z.string().nullish(),
			}),
		)
		.nullish(),
	maxTnsForAutomatedPort: numeric.nullish(),
	nenaId: reference.nullish(),
	penaltyType: z.string().nullish(),
	portCarrierType: z.string().nullish(),
	pricing: z.string().nullish(),
	spid: z.string().nullish(),
	supportLevel: z.string().nullish(),
});
const accountCountSeatsOutput = z.looseObject({
	ucTrunkingSeats: z
		.looseObject({ phoneNumberCount: numeric.nullish() })
		.nullish(),
});
const subAccountsListOutput = z.looseObject({
	subAccounts: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				ucTrunkingConfiguration: z
					.looseObject({ type: z.string().nullish() })
					.nullish(),
				locations: z
					.array(
						z.looseObject({
							locationId: reference.nullish(),
							locationName: z.string().nullish(),
							description: z.string().nullish(),
							phoneNumberCount: numeric.nullish(),
							isDefaultLocation: z.boolean().nullish(),
						}),
					)
					.nullish(),
				totalPhoneNumberCount: numeric.nullish(),
				locationCount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const subAccountsGetOutput = z.looseObject({
	id: reference.nullish(),
	address: z
		.looseObject({
			addressLine1: z.string().nullish(),
			addressLine2: z.string().nullish(),
			addressType: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			county: z.string().nullish(),
			houseNumber: z.string().nullish(),
			housePrefix: z.string().nullish(),
			houseSuffix: z.string().nullish(),
			latitude: z.string().nullish(),
			longitude: z.string().nullish(),
			plusFour: z.string().nullish(),
			postDirectional: z.string().nullish(),
			preDirectional: z.string().nullish(),
			stateCode: z.string().nullish(),
			streetName: z.string().nullish(),
			streetSuffix: z.string().nullish(),
			zip: z.string().nullish(),
		})
		.nullish(),
	ucTrunkingConfiguration: z
		.looseObject({
			type: z.string().nullish(),
			usageCategory: z.string().nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	linkedAddresses: z
		.array(
			z.looseObject({
				addressId: reference.nullish(),
				addressType: z.string().nullish(),
				link: z.string().nullish(),
			}),
		)
		.nullish(),
	customerProvidedId: reference.nullish(),
	customerName: z.string().nullish(),
});
const subAccountsCreateOutput = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const subAccountsDeleteOutput = z.null();
const subAccountsCountNumbersOutput = z.looseObject({
	totalCount: numeric.nullish(),
});
const locationsListOutput = z.looseObject({
	locations: z
		.array(
			z.looseObject({
				locationId: reference.nullish(),
				locationName: z.string().nullish(),
				description: z.string().nullish(),
				isDefaultLocation: z.boolean().nullish(),
				finalDestinationUri: z.string().nullish(),
				voiceHosts: z
					.union([
						z.looseObject({
							hosts: z
								.array(
									z.looseObject({
										hostName: z.string().nullish(),
										port: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
						z.array(z.json()),
					])
					.nullish(),
				voiceHostGroups: z
					.array(
						z.looseObject({
							hosts: z
								.array(
									z.looseObject({
										hostName: z.string().nullish(),
										port: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				originationRoutePlan: z
					.looseObject({
						id: reference.nullish(),
						originationRoutes: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									endpoint: z.string().nullish(),
									priority: numeric.nullish(),
									weight: numeric.nullish(),
									endpointType: z.string().nullish(),
								}),
							)
							.nullish(),
						action: z.string().nullish(),
					})
					.nullish(),
				terminationHosts: z
					.union([
						z.looseObject({
							terminationHosts: z
								.array(
									z.looseObject({
										hostName: z.string().nullish(),
										port: z.string().nullish(),
										customerTrafficAllowed: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
						z.array(z.json()),
					])
					.nullish(),
				products: z.array(z.string()).nullish(),
				address: z
					.looseObject({
						addressLine1: z.string().nullish(),
						addressLine2: z.string().nullish(),
						addressType: z.string().nullish(),
						city: z.string().nullish(),
						country: z.string().nullish(),
						county: z.string().nullish(),
						houseNumber: z.string().nullish(),
						housePrefix: z.string().nullish(),
						houseSuffix: z.string().nullish(),
						latitude: z.string().nullish(),
						longitude: z.string().nullish(),
						plusFour: z.string().nullish(),
						postDirectional: z.string().nullish(),
						preDirectional: z.string().nullish(),
						stateCode: z.string().nullish(),
						streetName: z.string().nullish(),
						streetSuffix: z.string().nullish(),
						zip: z.string().nullish(),
					})
					.nullish(),
				premiseTrunks: z.string().nullish(),
				callingName: z
					.looseObject({
						display: z.boolean().nullish(),
						enforced: z.boolean().nullish(),
					})
					.nullish(),
				suggestedAddresses: z
					.array(
						z.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							addressType: z.string().nullish(),
							city: z.string().nullish(),
							country: z.string().nullish(),
							county: z.string().nullish(),
							houseNumber: z.string().nullish(),
							housePrefix: z.string().nullish(),
							houseSuffix: z.string().nullish(),
							latitude: z.string().nullish(),
							longitude: z.string().nullish(),
							plusFour: z.string().nullish(),
							postDirectional: z.string().nullish(),
							preDirectional: z.string().nullish(),
							stateCode: z.string().nullish(),
							streetName: z.string().nullish(),
							streetSuffix: z.string().nullish(),
							zip: z.string().nullish(),
						}),
					)
					.nullish(),
				phoneNumberCount: numeric.nullish(),
				ssSendToCustomer: z.string().nullish(),
				pindropEnabled: z.string().nullish(),
				callVerificationEnabled: z.string().nullish(),
			}),
		)
		.nullish(),
});
const locationsGetOutput = z.looseObject({
	locationId: reference.nullish(),
	locationName: z.string().nullish(),
	description: z.string().nullish(),
	isDefaultLocation: z.boolean().nullish(),
	finalDestinationUri: z.string().nullish(),
	voiceHosts: z
		.union([
			z.looseObject({
				hosts: z
					.array(
						z.looseObject({
							hostName: z.string().nullish(),
							port: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	voiceHostGroups: z
		.array(
			z.looseObject({
				hosts: z
					.array(
						z.looseObject({
							hostName: z.string().nullish(),
							port: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	originationRoutePlan: z
		.looseObject({
			id: reference.nullish(),
			originationRoutes: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						endpoint: z.string().nullish(),
						priority: numeric.nullish(),
						weight: numeric.nullish(),
						endpointType: z.string().nullish(),
					}),
				)
				.nullish(),
			action: z.string().nullish(),
		})
		.nullish(),
	terminationHosts: z
		.union([
			z.looseObject({
				terminationHosts: z
					.array(
						z.looseObject({
							hostName: z.string().nullish(),
							port: z.string().nullish(),
							customerTrafficAllowed: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	products: z.array(z.string()).nullish(),
	address: z
		.looseObject({
			addressLine1: z.string().nullish(),
			addressLine2: z.string().nullish(),
			addressType: z.string().nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			county: z.string().nullish(),
			houseNumber: z.string().nullish(),
			housePrefix: z.string().nullish(),
			houseSuffix: z.string().nullish(),
			latitude: z.string().nullish(),
			longitude: z.string().nullish(),
			plusFour: z.string().nullish(),
			postDirectional: z.string().nullish(),
			preDirectional: z.string().nullish(),
			stateCode: z.string().nullish(),
			streetName: z.string().nullish(),
			streetSuffix: z.string().nullish(),
			zip: z.string().nullish(),
		})
		.nullish(),
	premiseTrunks: z.string().nullish(),
	callingName: z
		.looseObject({
			display: z.boolean().nullish(),
			enforced: z.boolean().nullish(),
		})
		.nullish(),
	suggestedAddresses: z
		.array(
			z.looseObject({
				addressLine1: z.string().nullish(),
				addressLine2: z.string().nullish(),
				addressType: z.string().nullish(),
				city: z.string().nullish(),
				country: z.string().nullish(),
				county: z.string().nullish(),
				houseNumber: z.string().nullish(),
				housePrefix: z.string().nullish(),
				houseSuffix: z.string().nullish(),
				latitude: z.string().nullish(),
				longitude: z.string().nullish(),
				plusFour: z.string().nullish(),
				postDirectional: z.string().nullish(),
				preDirectional: z.string().nullish(),
				stateCode: z.string().nullish(),
				streetName: z.string().nullish(),
				streetSuffix: z.string().nullish(),
				zip: z.string().nullish(),
			}),
		)
		.nullish(),
	phoneNumberCount: numeric.nullish(),
	ssSendToCustomer: z.string().nullish(),
	pindropEnabled: z.string().nullish(),
	callVerificationEnabled: z.string().nullish(),
});
const locationsListNumbersOutput = z.looseObject({
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	phoneNumbers: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				callForward: z.string().nullish(),
				callingNameDisplay: z.boolean().nullish(),
				phoneNumberAttributes: z.array(z.string()).nullish(),
				messagingSettings: z
					.looseObject({ smsEnabled: z.boolean().nullish() })
					.nullish(),
			}),
		)
		.nullish(),
});
const locationsCountNumbersOutput = z.looseObject({
	totalCount: numeric.nullish(),
	cnamCount: numeric.nullish(),
	lidbCount: numeric.nullish(),
	dldaCount: numeric.nullish(),
	daCount: numeric.nullish(),
});
const locationsGetNumberOutput = z.looseObject({
	phoneNumber: z.string().nullish(),
	callForward: z.string().nullish(),
	callingNameDisplay: z.boolean().nullish(),
	phoneNumberAttributes: z.array(z.string()).nullish(),
	messagingSettings: z
		.looseObject({ smsEnabled: z.boolean().nullish() })
		.nullish(),
});
const locationsUpdateNumberOutput = z.looseObject({
	sipPeerTelephoneNumber: z
		.looseObject({
			warnings: z
				.array(
					z.looseObject({
						phoneNumber: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const applicationsListOutput = z.looseObject({
	applications: z
		.array(
			z.looseObject({
				applicationId: reference.nullish(),
				applicationName: z.string().nullish(),
				callInitiatedCallbackUrl: z.string().nullish(),
				callInitiatedFallbackCreds: z
					.looseObject({
						password: z.string().nullish(),
						userId: reference.nullish(),
					})
					.nullish(),
				callInitiatedFallbackMethod: z.string().nullish(),
				callInitiatedFallbackUrl: z.string().nullish(),
				callInitiatedMethod: z.string().nullish(),
				callStatusCallbackUrl: z.string().nullish(),
				callStatusMethod: z.string().nullish(),
				callbackCreds: z
					.looseObject({
						password: z.string().nullish(),
						userId: reference.nullish(),
					})
					.nullish(),
				callbackTimeout: z.string().nullish(),
				callbackUrl: z.string().nullish(),
				inboundCallbackCreds: z
					.looseObject({
						password: z.string().nullish(),
						userId: reference.nullish(),
					})
					.nullish(),
				inboundCallbackUrl: z.string().nullish(),
				msgCallbackUrl: z.string().nullish(),
				outboundCallbackCreds: z
					.looseObject({
						password: z.string().nullish(),
						userId: reference.nullish(),
					})
					.nullish(),
				outboundCallbackUrl: z.string().nullish(),
				requestedCallbackTypes: z.array(z.string()).nullish(),
				serviceType: z.string().nullish(),
			}),
		)
		.nullish(),
});
const applicationsGetOutput = z.looseObject({
	applicationId: reference.nullish(),
	applicationName: z.string().nullish(),
	callInitiatedCallbackUrl: z.string().nullish(),
	callInitiatedFallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callInitiatedFallbackMethod: z.string().nullish(),
	callInitiatedFallbackUrl: z.string().nullish(),
	callInitiatedMethod: z.string().nullish(),
	callStatusCallbackUrl: z.string().nullish(),
	callStatusMethod: z.string().nullish(),
	callbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callbackTimeout: z.string().nullish(),
	callbackUrl: z.string().nullish(),
	inboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	inboundCallbackUrl: z.string().nullish(),
	msgCallbackUrl: z.string().nullish(),
	outboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	outboundCallbackUrl: z.string().nullish(),
	requestedCallbackTypes: z.array(z.string()).nullish(),
	serviceType: z.string().nullish(),
});
const applicationsListLocationsOutput = z.looseObject({
	associatedLocations: z
		.array(
			z.looseObject({
				subAccountId: reference.nullish(),
				subAccountName: z.string().nullish(),
				locationId: reference.nullish(),
				locationName: z.string().nullish(),
			}),
		)
		.nullish(),
});
const applicationsCreateOutput = z.looseObject({
	applicationId: reference.nullish(),
	applicationName: z.string().nullish(),
	callInitiatedCallbackUrl: z.string().nullish(),
	callInitiatedFallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callInitiatedFallbackMethod: z.string().nullish(),
	callInitiatedFallbackUrl: z.string().nullish(),
	callInitiatedMethod: z.string().nullish(),
	callStatusCallbackUrl: z.string().nullish(),
	callStatusMethod: z.string().nullish(),
	callbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callbackTimeout: z.string().nullish(),
	callbackUrl: z.string().nullish(),
	inboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	inboundCallbackUrl: z.string().nullish(),
	msgCallbackUrl: z.string().nullish(),
	outboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	outboundCallbackUrl: z.string().nullish(),
	requestedCallbackTypes: z.array(z.string()).nullish(),
	serviceType: z.string().nullish(),
});
const applicationsUpdateOutput = z.looseObject({
	applicationId: reference.nullish(),
	applicationName: z.string().nullish(),
	callInitiatedCallbackUrl: z.string().nullish(),
	callInitiatedFallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callInitiatedFallbackMethod: z.string().nullish(),
	callInitiatedFallbackUrl: z.string().nullish(),
	callInitiatedMethod: z.string().nullish(),
	callStatusCallbackUrl: z.string().nullish(),
	callStatusMethod: z.string().nullish(),
	callbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	callbackTimeout: z.string().nullish(),
	callbackUrl: z.string().nullish(),
	inboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	inboundCallbackUrl: z.string().nullish(),
	msgCallbackUrl: z.string().nullish(),
	outboundCallbackCreds: z
		.looseObject({
			password: z.string().nullish(),
			userId: reference.nullish(),
		})
		.nullish(),
	outboundCallbackUrl: z.string().nullish(),
	requestedCallbackTypes: z.array(z.string()).nullish(),
	serviceType: z.string().nullish(),
});
const applicationsDeleteOutput = z.null();
const campaignsListOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				campaignId: reference.nullish(),
				bandwidthId: reference.nullish(),
				campaignName: z.string().nullish(),
				status: z.string().nullish(),
				customerProfileId: reference.nullish(),
				brandId: reference.nullish(),
				brandDisplayName: z.string().nullish(),
				usecase: z.string().nullish(),
				description: z.string().nullish(),
				numberPool: z.boolean().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
				vettingStatus: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
});
const campaignsGetOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			campaignId: reference.nullish(),
			bandwidthId: reference.nullish(),
			cspId: reference.nullish(),
			customerProfileId: reference.nullish(),
			brandId: reference.nullish(),
			brandDisplayName: z.string().nullish(),
			campaignName: z.string().nullish(),
			imported: z.boolean().nullish(),
			status: z.string().nullish(),
			createdDate: z.string().nullish(),
			modifiedDate: z.string().nullish(),
			accountId: reference.nullish(),
			approvals: z
				.array(
					z.looseObject({
						partnerId: reference.nullish(),
						decision: z.string().nullish(),
						reason: z.string().nullish(),
						messageClass: z.string().nullish(),
						tpm: numeric.nullish(),
						mmsTpm: numeric.nullish(),
						brandTier: z.string().nullish(),
						brandDailyCap: numeric.nullish(),
					}),
				)
				.nullish(),
			usecase: z.string().nullish(),
			subUsecases: z.array(z.string()).nullish(),
			resellerId: reference.nullish(),
			description: z.string().nullish(),
			embeddedLink: z.boolean().nullish(),
			embeddedPhone: z.boolean().nullish(),
			termsAndConditions: z.boolean().nullish(),
			numberPool: z.boolean().nullish(),
			ageGated: z.boolean().nullish(),
			directLending: z.boolean().nullish(),
			subscriberOptIn: z.boolean().nullish(),
			subscriberOptOut: z.boolean().nullish(),
			subscriberHelp: z.boolean().nullish(),
			sample1: z.string().nullish(),
			sample2: z.string().nullish(),
			sample3: z.string().nullish(),
			sample4: z.string().nullish(),
			sample5: z.string().nullish(),
			messageFlow: z.string().nullish(),
			helpMessage: z.string().nullish(),
			autoRenewal: z.boolean().nullish(),
			helpKeywords: z.string().nullish(),
			optinMessage: z.string().nullish(),
			optinKeywords: z.string().nullish(),
			optoutMessage: z.string().nullish(),
			optoutKeywords: z.string().nullish(),
			privacyPolicyLink: z.string().nullish(),
			termsAndConditionsLink: z.string().nullish(),
			embeddedLinkSample: z.string().nullish(),
			vettingStatus: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const campaignsGetHistoryOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				createdDate: z.string().nullish(),
				userName: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
});
const campaignsListNumbersOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				campaignId: reference.nullish(),
				status: z.string().nullish(),
				customerProfileId: reference.nullish(),
				brandId: reference.nullish(),
				nnid: z.string().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
});
const campaignsDeactivateOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			campaignId: reference.nullish(),
			bandwidthId: reference.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullable(),
});
const campaignsNudgeOutput = z.null();
const brandsListOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				brandId: reference.nullish(),
				bandwidthId: reference.nullish(),
				accounts: z
					.array(
						z.looseObject({
							accountId: reference.nullish(),
							customerProfileId: reference.nullish(),
						}),
					)
					.nullish(),
				brandType: z.string().nullish(),
				brandIdentityStatus: z.string().nullish(),
				authenticationStatus: z.string().nullish(),
				companyName: z.string().nullish(),
				displayName: z.string().nullish(),
				website: z.string().nullish(),
				businessContactEmail: z.string().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
});
const brandsGetOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				brandId: reference.nullish(),
				bandwidthId: reference.nullish(),
				accounts: z
					.array(
						z.looseObject({
							accountId: reference.nullish(),
							customerProfileId: reference.nullish(),
						}),
					)
					.nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
				imported: z.boolean().nullish(),
				brandIdentityStatus: z.string().nullish(),
				authenticationStatus: z.string().nullish(),
				brandType: z.string().nullish(),
				brandRelationship: z.string().nullish(),
				city: z.string().nullish(),
				companyName: z.string().nullish(),
				displayName: z.string().nullish(),
				ein: z.string().nullish(),
				einIssuingCountry: z.string().nullish(),
				einIssuingCountryCodeA3: z.string().nullish(),
				email: z.string().nullish(),
				evpVettingScore: numeric.nullish(),
				governmentEntity: z.boolean().nullish(),
				phone: z.string().nullish(),
				politicalCommitteeLocale: z.string().nullish(),
				postalCode: z.string().nullish(),
				country: z.string().nullish(),
				countryCodeA3: z.string().nullish(),
				russell3000: z.boolean().nullish(),
				section527: z.boolean().nullish(),
				state: z.string().nullish(),
				street: z.string().nullish(),
				stockExchange: z.string().nullish(),
				stockSymbol: z.string().nullish(),
				taxExemptStatus: z.string().nullish(),
				website: z.string().nullish(),
				vertical: z.string().nullish(),
				businessContactEmail: z.string().nullish(),
				businessContactEmailVerifiedDate: z.string().nullish(),
				businessContactTitle: z.string().nullish(),
				businessContactFirstName: z.string().nullish(),
				businessContactLastName: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const brandsListVettingsOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				bandwidthId: reference.nullish(),
				evpId: reference.nullish(),
				vettingId: reference.nullish(),
				vettingToken: z.string().nullish(),
				vettingClass: z.string().nullish(),
				vettingStatus: z.string().nullish(),
				vettingScore: numeric.nullish(),
				reasons: z.array(z.string()).nullish(),
				vettingDetails: z.record(z.string(), z.string()).nullish(),
				vettedDate: z.string().nullish(),
				createdDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
});
const campaignsListAllNumbersOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				campaignId: reference.nullish(),
				status: z.string().nullish(),
				customerProfileId: reference.nullish(),
				brandId: reference.nullish(),
				nnid: z.string().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
});
const campaignsGetNumberOutput = z.looseObject({
	data: z
		.looseObject({
			phoneNumber: z.string().nullish(),
			campaignId: reference.nullish(),
			status: z.string().nullish(),
			customerProfileId: reference.nullish(),
			brandId: reference.nullish(),
			nnid: z.string().nullish(),
			createdDate: z.string().nullish(),
			modifiedDate: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
});
const campaignsGetNumberHistoryOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				createdDate: z.string().nullish(),
				userName: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
});
const tollFreeGetVerificationOutput = z.looseObject({
	phoneNumber: z.string().nullish(),
	status: z.string().nullish(),
	internalTicketNumber: z.string().nullish(),
	declineReasonDescription: z.string().nullish(),
	denialStatusCode: numeric.nullish(),
	rejectionCode: z.string().nullish(),
	additionalDenialReasons: z
		.array(
			z.looseObject({
				statusCode: numeric.nullish(),
				reason: z.string().nullish(),
				resubmitAllowed: z.boolean().nullish(),
				rejectionCode: z.string().nullish(),
			}),
		)
		.nullish(),
	resubmitAllowed: z.boolean().nullish(),
	decisionSource: z.string().nullish(),
	verificationStatus: z.string().nullish(),
	submissionStatus: z.string().nullish(),
	createdDateTime: z.string().nullish(),
	modifiedDateTime: z.string().nullish(),
	submission: z
		.looseObject({
			businessAddress: z
				.looseObject({
					name: z.string().nullish(),
					addr1: z.string().nullish(),
					addr2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			businessContact: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					phoneNumber: z.string().nullish(),
				})
				.nullish(),
			messageVolume: numeric.nullish(),
			useCase: z.string().nullish(),
			useCaseSummary: z.string().nullish(),
			productionMessageContent: z.string().nullish(),
			optInWorkflow: z
				.looseObject({
					description: z.string().nullish(),
					imageUrls: z.array(z.string()).nullish(),
					confirmationResponse: z.string().nullish(),
				})
				.nullish(),
			additionalInformation: z.string().nullish(),
			isvReseller: z.string().nullish(),
			privacyPolicyUrl: z.string().nullish(),
			termsAndConditionsUrl: z.string().nullish(),
			businessDba: z.string().nullish(),
			businessRegistrationNumber: z.string().nullish(),
			businessRegistrationType: z.string().nullish(),
			businessRegistrationIssuingCountry: z.string().nullish(),
			businessEntityType: z.string().nullish(),
		})
		.nullish(),
	blocked: z.boolean().nullish(),
	blockedReason: z.string().nullish(),
	cvToken: z.string().nullish(),
});
const tollFreeListUseCasesOutput = z.array(z.string());
const tollFreeRequestVerificationOutput = z.null();
const tollFreeUpdateVerificationOutput = z.null();
const tollFreeDeleteVerificationOutput = z.null();
const shortCodesListOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				carrierStatuses: z
					.array(
						z.looseObject({
							activatedDate: z.string().nullish(),
							modifiedDate: z.string().nullish(),
							carrierId: reference.nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				country: z.string().nullish(),
				createdDateTime: z.string().nullish(),
				customerManagedLease: z.boolean().nullish(),
				lease: z
					.looseObject({
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
						contactEmail: z.string().nullish(),
						autoRenew: z.boolean().nullish(),
						autoRenewMonths: numeric.nullish(),
					})
					.nullish(),
				modifiedDateTime: z.string().nullish(),
				shortCode: z.string().nullish(),
				sipPeerId: reference.nullish(),
				siteId: reference.nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				version: numeric.nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				description: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const shortCodesGetOutput = z.looseObject({
	accountId: reference.nullish(),
	carrierStatuses: z
		.array(
			z.looseObject({
				activatedDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
				carrierId: reference.nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	country: z.string().nullish(),
	createdDateTime: z.string().nullish(),
	customerManagedLease: z.boolean().nullish(),
	lease: z
		.looseObject({
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			contactEmail: z.string().nullish(),
			autoRenew: z.boolean().nullish(),
			autoRenewMonths: numeric.nullish(),
		})
		.nullish(),
	modifiedDateTime: z.string().nullish(),
	shortCode: z.string().nullish(),
	sipPeerId: reference.nullish(),
	siteId: reference.nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	version: numeric.nullish(),
});
const shortCodesGetHistoryOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				shortCode: z.string().nullish(),
				country: z.string().nullish(),
				operation: z.string().nullish(),
				user: z.string().nullish(),
				accountId: reference.nullish(),
				siteId: reference.nullish(),
				sipPeerId: reference.nullish(),
				type: z.string().nullish(),
				lease: z
					.looseObject({
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
						contactEmail: z.string().nullish(),
						autoRenew: z.boolean().nullish(),
						autoRenewMonths: numeric.nullish(),
					})
					.nullish(),
				createdDateTime: z.string().nullish(),
				modifiedDateTime: z.string().nullish(),
				status: z.string().nullish(),
				customerManagedLease: z.boolean().nullish(),
				carrierStatuses: z
					.array(
						z.looseObject({
							activatedDate: z.string().nullish(),
							modifiedDate: z.string().nullish(),
							carrierId: reference.nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				version: numeric.nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				description: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const shortCodesListCampaignsOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				addressId: reference.nullish(),
				physicalAddressId: reference.nullish(),
				campaignId: reference.nullish(),
				campaignStatus: z.string().nullish(),
				carrierStatus: z
					.array(
						z.looseObject({
							activatedDate: z.string().nullish(),
							modifiedDate: z.string().nullish(),
							carrierId: reference.nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				countryCodeA3: z.string().nullish(),
				createdOn: z.string().nullish(),
				customerProfileId: reference.nullish(),
				customerProfileName: z.string().nullish(),
				deleted: z.boolean().nullish(),
				feedback: z
					.array(
						z.looseObject({
							comment: z.string().nullish(),
							createdOn: z.string().nullish(),
							userName: z.string().nullish(),
						}),
					)
					.nullish(),
				lastUpdatedOn: z.string().nullish(),
				shortCodePhoneNumber: z.string().nullish(),
				version: numeric.nullish(),
				billingType: z.string().nullish(),
				callToActionSample: z.string().nullish(),
				callToActionType: z.array(z.json()).nullish(),
				campaignName: z.string().nullish(),
				customerProvidedShortCode: z.string().nullish(),
				customerSupportEmail: z.string().nullish(),
				customerSupportPhoneNumber: z.string().nullish(),
				customerSupportUrl: z.string().nullish(),
				doubleOptInMessage: z.string().nullish(),
				estimatedDailyVolumeMms: z.string().nullish(),
				estimatedDailyVolumeSms: z.string().nullish(),
				exampleAdvertisementAttachmentUrl: z.string().nullish(),
				exampleAdvertisementUrl: z.string().nullish(),
				exampleAlertMessage: z.string().nullish(),
				exampleSecondAlertMessage: z.string().nullish(),
				helpMessage: z.string().nullish(),
				isAdultContent: z.boolean().nullish(),
				isMigratedShortCode: z.boolean().nullish(),
				isSelfOwned: z.boolean().nullish(),
				keywords: z.string().nullish(),
				leaseReceiptAttachmentUrl: z.string().nullish(),
				messageSenderUrl: z.string().nullish(),
				messageType: z.string().nullish(),
				migrationLetterAttachmentUrl: z.json().nullish(),
				optInConfirmationMessage: z.string().nullish(),
				optInExplanation: z.string().nullish(),
				optInType: z.array(z.string()).nullish(),
				optInTypeOther: z.string().nullish(),
				optOutExplanation: z.string().nullish(),
				optOutMessage: z.string().nullish(),
				privacyPolicyUrl: z.string().nullish(),
				programDescription: z.string().nullish(),
				programType: z.string().nullish(),
				shortCodeLeaseContactEmail: z.string().nullish(),
				shortCodeLeaseLength: z.string().nullish(),
				shortCodeType: z.string().nullish(),
				termsAndConditionsAttachmentUrl: z.string().nullish(),
				termsAndConditionsUrl: z.string().nullish(),
				brandType: z.string().nullish(),
				legalEntityType: z.string().nullish(),
				organizationName: z.string().nullish(),
				registrationCountryCodeA3: z.string().nullish(),
				registrationStateCode: z.string().nullish(),
				stockMarketSymbol: z.string().nullish(),
				federalTaxId: reference.nullish(),
				dunsNumber: z.string().nullish(),
				giinNumber: z.string().nullish(),
				legalEntityId: reference.nullish(),
				subsidiariesAndLegalAffiliates: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z.array(z.record(z.string(), z.json()).nullable()).nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const shortCodesGetCampaignOutput = z.looseObject({
	data: z
		.looseObject({
			accountId: reference.nullish(),
			addressId: reference.nullish(),
			physicalAddressId: reference.nullish(),
			campaignId: reference.nullish(),
			campaignStatus: z.string().nullish(),
			carrierStatus: z
				.array(
					z.looseObject({
						activatedDate: z.string().nullish(),
						modifiedDate: z.string().nullish(),
						carrierId: reference.nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			countryCodeA3: z.string().nullish(),
			createdOn: z.string().nullish(),
			customerProfileId: reference.nullish(),
			customerProfileName: z.string().nullish(),
			deleted: z.boolean().nullish(),
			feedback: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						createdOn: z.string().nullish(),
						userName: z.string().nullish(),
					}),
				)
				.nullish(),
			lastUpdatedOn: z.string().nullish(),
			shortCodePhoneNumber: z.string().nullish(),
			supportTickets: z
				.array(
					z.looseObject({
						category: z.string().nullish(),
						description: z.string().nullish(),
						priority: z.string().nullish(),
						ticketId: reference.nullish(),
						title: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			version: numeric.nullish(),
			billingType: z.string().nullish(),
			callToActionSample: z.string().nullish(),
			callToActionType: z.array(z.json()).nullish(),
			campaignName: z.string().nullish(),
			customerProvidedShortCode: z.string().nullish(),
			customerSupportEmail: z.string().nullish(),
			customerSupportPhoneNumber: z.string().nullish(),
			customerSupportUrl: z.string().nullish(),
			doubleOptInMessage: z.string().nullish(),
			estimatedDailyVolumeMms: z.string().nullish(),
			estimatedDailyVolumeSms: z.string().nullish(),
			exampleAdvertisementAttachmentUrl: z.string().nullish(),
			exampleAdvertisementUrl: z.string().nullish(),
			exampleAlertMessage: z.string().nullish(),
			exampleSecondAlertMessage: z.string().nullish(),
			helpMessage: z.string().nullish(),
			isAdultContent: z.boolean().nullish(),
			isMigratedShortCode: z.boolean().nullish(),
			isSelfOwned: z.boolean().nullish(),
			keywords: z.string().nullish(),
			leaseReceiptAttachmentUrl: z.string().nullish(),
			messageSenderUrl: z.string().nullish(),
			messageType: z.string().nullish(),
			migrationLetterAttachmentUrl: z.json().nullish(),
			optInConfirmationMessage: z.string().nullish(),
			optInExplanation: z.string().nullish(),
			optInType: z.array(z.string()).nullish(),
			optInTypeOther: z.string().nullish(),
			optOutExplanation: z.string().nullish(),
			optOutMessage: z.string().nullish(),
			privacyPolicyUrl: z.string().nullish(),
			programDescription: z.string().nullish(),
			programType: z.string().nullish(),
			shortCodeLeaseContactEmail: z.string().nullish(),
			shortCodeLeaseLength: z.string().nullish(),
			shortCodeType: z.string().nullish(),
			termsAndConditionsAttachmentUrl: z.string().nullish(),
			termsAndConditionsUrl: z.string().nullish(),
			brandType: z.string().nullish(),
			legalEntityType: z.string().nullish(),
			organizationName: z.string().nullish(),
			registrationCountryCodeA3: z.string().nullish(),
			registrationStateCode: z.string().nullish(),
			stockMarketSymbol: z.string().nullish(),
			federalTaxId: reference.nullish(),
			dunsNumber: z.string().nullish(),
			giinNumber: z.string().nullish(),
			legalEntityId: reference.nullish(),
			subsidiariesAndLegalAffiliates: z.string().nullish(),
		})
		.nullish(),
	errors: z.array(z.record(z.string(), z.json()).nullable()).nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const shortCodesGetCampaignHistoryOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				addressId: reference.nullish(),
				physicalAddressId: reference.nullish(),
				campaignId: reference.nullish(),
				campaignStatus: z.string().nullish(),
				carrierStatus: z
					.array(
						z.looseObject({
							activatedDate: z.string().nullish(),
							modifiedDate: z.string().nullish(),
							carrierId: reference.nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				countryCodeA3: z.string().nullish(),
				createdOn: z.string().nullish(),
				customerProfileId: reference.nullish(),
				customerProfileName: z.string().nullish(),
				deleted: z.boolean().nullish(),
				lastUpdatedOn: z.string().nullish(),
				operationDescription: z.string().nullish(),
				shortCodePhoneNumber: z.string().nullish(),
				version: numeric.nullish(),
				billingType: z.string().nullish(),
				callToActionSample: z.string().nullish(),
				callToActionType: z.array(z.json()).nullish(),
				campaignName: z.string().nullish(),
				customerProvidedShortCode: z.string().nullish(),
				customerSupportEmail: z.string().nullish(),
				customerSupportPhoneNumber: z.string().nullish(),
				customerSupportUrl: z.string().nullish(),
				doubleOptInMessage: z.string().nullish(),
				estimatedDailyVolumeMms: z.string().nullish(),
				estimatedDailyVolumeSms: z.string().nullish(),
				exampleAdvertisementAttachmentUrl: z.string().nullish(),
				exampleAdvertisementUrl: z.string().nullish(),
				exampleAlertMessage: z.string().nullish(),
				exampleSecondAlertMessage: z.string().nullish(),
				helpMessage: z.string().nullish(),
				isAdultContent: z.boolean().nullish(),
				isMigratedShortCode: z.boolean().nullish(),
				isSelfOwned: z.boolean().nullish(),
				keywords: z.string().nullish(),
				leaseReceiptAttachmentUrl: z.string().nullish(),
				messageSenderUrl: z.string().nullish(),
				messageType: z.string().nullish(),
				migrationLetterAttachmentUrl: z.json().nullish(),
				optInConfirmationMessage: z.string().nullish(),
				optInExplanation: z.string().nullish(),
				optInType: z.array(z.string()).nullish(),
				optInTypeOther: z.string().nullish(),
				optOutExplanation: z.string().nullish(),
				optOutMessage: z.string().nullish(),
				privacyPolicyUrl: z.string().nullish(),
				programDescription: z.string().nullish(),
				programType: z.string().nullish(),
				shortCodeLeaseContactEmail: z.string().nullish(),
				shortCodeLeaseLength: z.string().nullish(),
				shortCodeType: z.string().nullish(),
				termsAndConditionsAttachmentUrl: z.string().nullish(),
				termsAndConditionsUrl: z.string().nullish(),
				brandType: z.string().nullish(),
				legalEntityType: z.string().nullish(),
				organizationName: z.string().nullish(),
				registrationCountryCodeA3: z.string().nullish(),
				registrationStateCode: z.string().nullish(),
				stockMarketSymbol: z.string().nullish(),
				federalTaxId: reference.nullish(),
				dunsNumber: z.string().nullish(),
				giinNumber: z.string().nullish(),
				legalEntityId: reference.nullish(),
				subsidiariesAndLegalAffiliates: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z.array(z.record(z.string(), z.json()).nullable()).nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const whatsappListNumbersOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				phoneNumberId: reference.nullish(),
				wabaId: reference.nullish(),
				wabaName: z.string().nullish(),
				businessPortfolioId: reference.nullish(),
				businessPortfolioName: z.string().nullish(),
				customerProfileId: reference.nullish(),
				requestedDisplayName: z.string().nullish(),
				approvedDisplayName: z.string().nullish(),
				displayNameStatus: z.string().nullish(),
				status: z.string().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const whatsappGetNumberOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			phoneNumber: z.string().nullish(),
			phoneNumberId: reference.nullish(),
			wabaId: reference.nullish(),
			wabaName: z.string().nullish(),
			businessPortfolioId: reference.nullish(),
			businessPortfolioName: z.string().nullish(),
			customerProfileId: reference.nullish(),
			requestedDisplayName: z.string().nullish(),
			approvedDisplayName: z.string().nullish(),
			displayNameStatus: z.string().nullish(),
			status: z.string().nullish(),
			createdDate: z.string().nullish(),
			modifiedDate: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const whatsappGetNumberHistoryOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				createdDate: z.string().nullish(),
				userName: z.string().nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const whatsappListAccountsOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				wabaId: reference.nullish(),
				businessPortfolioId: reference.nullish(),
				businessPortfolioName: z.string().nullish(),
				name: z.string().nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const whatsappGetAccountOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			wabaId: reference.nullish(),
			businessPortfolioId: reference.nullish(),
			businessPortfolioName: z.string().nullish(),
			name: z.string().nullish(),
			createdDate: z.string().nullish(),
			modifiedDate: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const whatsappListPortfoliosOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				businessPortfolioId: reference.nullish(),
				name: z.string().nullish(),
				customerProfileId: reference.nullish(),
				createdDate: z.string().nullish(),
				modifiedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
	page: z
		.looseObject({
			pageNumber: numeric.nullish(),
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
		})
		.nullish(),
});
const whatsappGetPortfolioOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.looseObject({
			businessPortfolioId: reference.nullish(),
			name: z.string().nullish(),
			customerProfileId: reference.nullish(),
			createdDate: z.string().nullish(),
			modifiedDate: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: z.string().nullish(),
				source: z.record(z.string(), z.string()).nullish(),
			}),
		)
		.nullish(),
});
const portInsCheckNumbersOutput = z
	.looseObject({
		data: z
			.looseObject({
				nonPortablePhoneNumbers: z
					.array(
						z.looseObject({
							countryCodeA3: z.string().nullish(),
							phoneNumber: z.string().nullish(),
							phoneNumberType: z.string().nullish(),
							reasons: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
				portablePhoneNumbers: z
					.array(
						z.looseObject({
							complianceRequirements: z
								.array(z.looseObject({ name: z.string().nullish() }))
								.nullish(),
							countryCodeA3: z.string().nullish(),
							earliestEstimate: z.json().nullish(),
							losingCarrier: z
								.looseObject({
									name: z.string().nullish(),
									spid: z.string().nullish(),
								})
								.nullish(),
							phoneNumberType: z.string().nullish(),
							phoneNumbers: z.array(z.string()).nullish(),
							portType: z.string().nullish(),
							portingDocuments: z
								.array(z.looseObject({ name: z.string().nullish() }))
								.nullish(),
							rateCenter: z
								.looseObject({
									lata: z.string().nullish(),
									name: z.string().nullish(),
									state: z.string().nullish(),
									tier: z.string().nullish(),
									vendor: z.string().nullish(),
								})
								.nullish(),
							respOrg: z
								.looseObject({
									exception: z.boolean().nullish(),
									id: reference.nullish(),
								})
								.nullish(),
							vendor: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		errors: z
			.array(
				z.looseObject({
					code: numeric.nullish(),
					description: z.string().nullish(),
					id: reference.nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					source: z
						.looseObject({
							field: z.string().nullish(),
							header: z.string().nullish(),
							parameter: z.string().nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullable(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					method: z.string().nullish(),
					rel: z.string().nullish(),
				}),
			)
			.nullable(),
	})
	.nullable();
const portInsListLeadTimesOutput = z.looseObject({
	data: z
		.looseObject({
			leadTimes: z
				.array(
					z.looseObject({
						countryCodeA3: z.string().nullish(),
						leadTime: numeric.nullish(),
						phoneNumberType: z.string().nullish(),
					}),
				)
				.nullish(),
			totalCount: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const portInsListCarriersOutput = z.looseObject({
	data: z
		.looseObject({
			losingCarriers: z
				.array(
					z.looseObject({
						countryCodeA3: z.string().nullish(),
						name: z.string().nullish(),
						phoneNumberType: z.string().nullish(),
					}),
				)
				.nullish(),
			totalCount: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.looseObject({
			href: z.string().nullish(),
			method: z.string().nullish(),
			rel: z.string().nullish(),
		})
		.nullish(),
});
const portInsListNeededDocumentsOutput = z.looseObject({
	data: z
		.looseObject({
			referenceDocuments: z
				.array(
					z.looseObject({
						business: z
							.array(
								z.looseObject({
									description: z.string().nullish(),
									requiredDocument: z.boolean().nullish(),
									supportedFileTypes: z.array(z.json()).nullish(),
									template: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						countryCodeA3: z.string().nullish(),
						phoneNumberType: z.string().nullish(),
						residential: z
							.array(
								z.looseObject({
									description: z.string().nullish(),
									requiredDocument: z.boolean().nullish(),
									supportedFileTypes: z.array(z.json()).nullish(),
									template: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			totalCount: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.looseObject({
			href: z.string().nullish(),
			method: z.string().nullish(),
			rel: z.string().nullish(),
		})
		.nullish(),
});
const portInsListOutput = z.looseObject({
	totalCount: numeric.nullish(),
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	lnpPortInfoForGivenStatus: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				countOfTns: numeric.nullish(),
				customerOrderId: reference.nullish(),
				userId: reference.nullish(),
				lastModifiedDate: z.string().nullish(),
				orderDate: z.string().nullish(),
				orderId: reference.nullish(),
				orderType: z.string().nullish(),
				actualFocDate: z.string().nullish(),
				billingTelephoneNumber: z.string().nullish(),
				companyName: z.string().nullish(),
				internal: z.boolean().nullish(),
				lnpLosingCarrierId: reference.nullish(),
				lnpLosingCarrierName: z.string().nullish(),
				processingStatus: z.string().nullish(),
				requestedFocDate: z.string().nullish(),
				respOrgException: z.boolean().nullish(),
				controllingRespOrgId: reference.nullish(),
				targetRespOrgId: reference.nullish(),
				tags: z
					.array(
						z.looseObject({
							tagName: z.string().nullish(),
							tagValue: z.string().nullish(),
						}),
					)
					.nullish(),
				vendorId: reference.nullish(),
				vendorName: z.string().nullish(),
				pon: z.string().nullish(),
				countryCodeA3: z.string().nullish(),
				phoneNumberType: z.string().nullish(),
				operatorCode: z.string().nullish(),
				operatorRoutingPrefix: z.string().nullish(),
			}),
		)
		.nullish(),
});
const portInsGetOutput = z.union([
	z.looseObject({
		billingTelephoneNumber: z.string().nullish(),
		errors: z
			.union([
				z.array(
					z.looseObject({
						code: numeric.nullish(),
						description: z.string().nullish(),
						phoneNumbers: z.array(z.string()).nullish(),
					}),
				),
				z.record(z.string(), z.json()),
			])
			.nullish(),
		loaAuthorizingPerson: z.string().nullish(),
		locationId: reference.nullish(),
		newBillingTelephoneNumber: z.string().nullish(),
		orderId: reference.nullish(),
		phoneNumberAttributes: z.array(z.string()).nullish(),
		phoneNumberGroups: z
			.array(
				z.looseObject({
					locationId: reference.nullish(),
					phoneNumbers: z.array(z.string()).nullish(),
					voiceConfigurationPackageId: reference.nullish(),
				}),
			)
			.nullish(),
		phoneNumbers: z.array(z.string()).nullish(),
		processingStatus: z.string().nullish(),
		status: z
			.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
		subAccountId: reference.nullish(),
		subscriber: z
			.looseObject({
				accountNumber: z.string().nullish(),
				addressId: reference.nullish(),
				businessName: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				middleInitial: z.string().nullish(),
				name: z.string().nullish(),
				pinNumber: z.string().nullish(),
				serviceAddress: z
					.looseObject({
						addressLine2: z.string().nullish(),
						addressType: z.string().nullish(),
						city: z.string().nullish(),
						country: z.string().nullish(),
						county: z.string().nullish(),
						houseNumber: z.string().nullish(),
						housePrefix: z.string().nullish(),
						houseSuffix: z.string().nullish(),
						latitude: z.string().nullish(),
						longitude: z.string().nullish(),
						plusFour: z.string().nullish(),
						postDirectional: z.string().nullish(),
						preDirectional: z.string().nullish(),
						resetAddressFields: z.boolean().nullish(),
						stateCode: z.string().nullish(),
						streetName: z.string().nullish(),
						streetSuffix: z.string().nullish(),
						zip: z.string().nullish(),
					})
					.nullish(),
				subscriberType: z.string().nullish(),
				vatNumber: z.string().nullish(),
			})
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					tagName: z.string().nullish(),
					tagValue: z.string().nullish(),
				}),
			)
			.nullish(),
		triggered: z.boolean().nullish(),
		wirelessInfo: z
			.looseObject({
				accountNumber: z.string().nullish(),
				pinNumber: z.string().nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		errors: z
			.array(
				z.looseObject({
					code: numeric.nullish(),
					description: z.string().nullish(),
					phoneNumbers: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		internal: z.boolean().nullish(),
		loaAuthorizingPerson: z.string().nullish(),
		locationId: reference.nullish(),
		orderId: reference.nullish(),
		phoneNumbers: z.array(z.string()).nullish(),
		processingStatus: z.string().nullish(),
		respOrgException: z.boolean().nullish(),
		rocRequired: z.boolean().nullish(),
		status: z
			.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
		subAccountId: reference.nullish(),
		tags: z
			.array(
				z.looseObject({
					tagName: z.string().nullish(),
					tagValue: z.string().nullish(),
				}),
			)
			.nullish(),
		targetRespOrgId: reference.nullish(),
	}),
	z.looseObject({
		countryCodeA3: z.string().nullish(),
		errors: z
			.array(
				z.looseObject({
					code: numeric.nullish(),
					description: z.string().nullish(),
					phoneNumbers: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		locationId: reference.nullish(),
		losingCarrierName: z.string().nullish(),
		missingRequirements: z
			.array(
				z.looseObject({
					description: z.string().nullish(),
					requirement: z.string().nullish(),
				}),
			)
			.nullish(),
		operatorCode: z.string().nullish(),
		operatorRoutingPrefix: z.string().nullish(),
		orderId: reference.nullish(),
		phoneNumberType: z.string().nullish(),
		phoneNumbers: z.array(z.string()).nullish(),
		portType: z.string().nullish(),
		processingStatus: z.string().nullish(),
		requirementsPackageId: reference.nullish(),
		status: z
			.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
		subAccountId: reference.nullish(),
		subscriber: z
			.union([
				z.looseObject({
					addressId: reference.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					middleInitial: z.string().nullish(),
					subscriberType: z.string().nullish(),
				}),
				z.looseObject({
					addressId: reference.nullish(),
					businessName: z.string().nullish(),
					subscriberType: z.string().nullish(),
					vatNumber: z.string().nullish(),
				}),
			])
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					tagName: z.string().nullish(),
					tagValue: z.string().nullish(),
				}),
			)
			.nullish(),
		voiceConfigurationPackageId: reference.nullish(),
	}),
]);
const portInsGetStatisticsOutput = z.looseObject({
	statusCounts: z
		.looseObject({
			EXCEPTION: numeric.nullish(),
			FOC: numeric.nullish(),
			PENDING_DOCUMENTS: numeric.nullish(),
			SUBMITTED: numeric.nullish(),
			REQUESTED_CANCEL: numeric.nullish(),
			REQUESTED_SUPP: numeric.nullish(),
			MISSING_REQUIREMENT: numeric.nullish(),
			PENDING_CARRIER_APPROVAL: numeric.nullish(),
		})
		.nullish(),
	totalOrders: numeric.nullish(),
	timestamp: z.string().nullish(),
});
const portInsGetStatusHistoryOutput = z.looseObject({
	data: z
		.looseObject({ pon: z.json().nullish(), status: z.json().nullish() })
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const portInsListNumbersOutput = z.looseObject({
	count: numeric.nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
});
const portInsListDatesOutput = z.looseObject({
	data: z
		.looseObject({
			focDates: z
				.array(
					z.looseObject({
						start: z.string().nullish(),
						end: z.string().nullish(),
					}),
				)
				.nullish(),
			unavailableFocDates: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						reason: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				code: numeric.nullish(),
			}),
		)
		.nullable(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
});
const portInsGetActivationOutput = z.looseObject({
	activatedPhoneNumbers: z.array(z.string()).nullish(),
	notYetActivatedPhoneNumbers: z.array(z.string()).nullish(),
	autoActivationDate: z.string().nullish(),
	activationInProgress: z.boolean().nullish(),
});
const portInsActivateOutput = z.looseObject({
	activatedPhoneNumbers: z.array(z.string()).nullish(),
	notYetActivatedPhoneNumbers: z.array(z.string()).nullish(),
	autoActivationDate: z.string().nullish(),
	activationInProgress: z.boolean().nullish(),
});
const portInsCancelOutput = z.looseObject({
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	orderId: reference.nullish(),
	processingStatus: z.string().nullish(),
	status: z
		.looseObject({ code: numeric.nullish(), description: z.string().nullish() })
		.nullish(),
});
const portInsListNotesOutput = z.looseObject({
	notes: z
		.union([
			z.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					LastDateModifier: z.string().nullish(),
					UserId: reference.nullish(),
				}),
			),
			z.record(z.string(), z.json()),
		])
		.nullish(),
});
const portInsListDocumentsOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				createdDateTime: z.string().nullish(),
				documentId: reference.nullish(),
				status: z.string().nullish(),
				updatedDateTime: z.string().nullish(),
				contentType: z.string().nullish(),
				customReference: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const portInsGetDocumentOutput = z.looseObject({
	data: z
		.looseObject({
			createdDateTime: z.string().nullish(),
			documentId: reference.nullish(),
			status: z.string().nullish(),
			updatedDateTime: z.string().nullish(),
			contentType: z.string().nullish(),
			customReference: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				id: reference.nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				source: z
					.looseObject({
						field: z.string().nullish(),
						header: z.string().nullish(),
						parameter: z.string().nullish(),
						reference: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				method: z.string().nullish(),
				rel: z.string().nullish(),
			}),
		)
		.nullish(),
});
const portInsDownloadDocumentOutput = FileOutputSchema;
const portInsDeleteDocumentOutput = z.null();
const portOutsListOutput = z.looseObject({
	links: z
		.looseObject({
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.nullish(),
	orders: z
		.array(
			z.looseObject({
				accountId: reference.nullish(),
				actualFocDate: z.string().nullish(),
				billingPhoneNumber: z.string().nullish(),
				companyName: z.string().nullish(),
				countryCodeA3: z.string().nullish(),
				lastModifiedDate: z.string().nullish(),
				losingCarrierId: reference.nullish(),
				losingCarrierName: z.string().nullish(),
				operatorCode: z.string().nullish(),
				operatorRoutingPrefix: z.string().nullish(),
				orderDate: z.string().nullish(),
				orderId: reference.nullish(),
				orderType: z.string().nullish(),
				phoneNumberCount: numeric.nullish(),
				phoneNumberType: z.string().nullish(),
				pon: z.string().nullish(),
				processingStatus: z.string().nullish(),
				requestedFocDate: z.string().nullish(),
				userId: reference.nullish(),
				vendorId: reference.nullish(),
				vendorName: z.string().nullish(),
			}),
		)
		.nullish(),
	totalCount: numeric.nullish(),
});
const portOutsGetOutput = z.looseObject({
	requestedFocDate: z.string().nullish(),
	actualFocDate: z.string().nullish(),
	phoneNumbers: z.array(z.string()).nullish(),
	accountId: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	lastModifiedDate: z.string().nullish(),
	userId: reference.nullish(),
	portOutStatus: z.string().nullish(),
	pon: z.string().nullish(),
	spid: z.string().nullish(),
	newCarrierPrefix: z.string().nullish(),
	newCarrierName: z.string().nullish(),
	internal: z.boolean().nullish(),
	countryCodeA3: z.string().nullish(),
});
const portOutsListNotesOutput = z.looseObject({
	notes: z
		.union([
			z.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					LastDateModifier: z.string().nullish(),
					UserId: reference.nullish(),
				}),
			),
			z.record(z.string(), z.json()),
		])
		.nullish(),
});
const lineOptionsListOutput = z.union([
	z.looseObject({
		totalCount: numeric.nullish(),
		orders: z
			.array(
				z.looseObject({
					accountId: reference.nullish(),
					phoneNumberCount: numeric.nullish(),
					userId: reference.nullish(),
					lastModifiedDate: z.string().nullish(),
					orderDate: z.string().nullish(),
					orderType: z.string().nullish(),
					orderStatus: z.string().nullish(),
					orderId: reference.nullish(),
				}),
			)
			.nullish(),
	}),
	z.looseObject({
		totalCount: numeric.nullish(),
		orders: z
			.array(
				z.looseObject({
					orderId: reference.nullish(),
					accountId: reference.nullish(),
					lastModifiedDate: z.string().nullish(),
					createdByUser: z.string().nullish(),
					customerOrderId: reference.nullish(),
					orderCreateDate: z.string().nullish(),
					processingStatus: z.string().nullish(),
					tnOptionGroups: z
						.array(
							z.looseObject({
								numberFormat: z.string().nullish(),
								rpidFormat: z.string().nullish(),
								rewriteUser: z.string().nullish(),
								callForward: z.string().nullish(),
								callingNameDisplay: z.string().nullish(),
								portOutPasscode: z.string().nullish(),
								protected: z.string().nullish(),
								sms: z.string().nullish(),
								finalDestinationUri: z.string().nullish(),
								a2pSettings: z
									.looseObject({
										campaignId: reference.nullish(),
										action: z.string().nullish(),
									})
									.nullish(),
								nnid: z.string().nullish(),
								espid: z.string().nullish(),
								originationRoutePlan: z
									.looseObject({
										id: reference.nullish(),
										routes: z.array(z.json()).nullish(),
										action: z.string().nullish(),
									})
									.nullish(),
								pindropEnabled: z.string().nullish(),
								callVerificationEnabled: z.string().nullish(),
								phoneNumbers: z.array(z.string()).nullish(),
							}),
						)
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								code: numeric.nullish(),
								description: z.string().nullish(),
								phoneNumber: z.string().nullish(),
							}),
						)
						.nullish(),
					warnings: z
						.array(
							z.looseObject({
								phoneNumber: z.string().nullish(),
								description: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
]);
const lineOptionsGetOutput = z.looseObject({
	orderId: reference.nullish(),
	accountId: reference.nullish(),
	lastModifiedDate: z.string().nullish(),
	createdByUser: z.string().nullish(),
	customerOrderId: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	processingStatus: z.string().nullish(),
	tnOptionGroups: z
		.array(
			z.looseObject({
				numberFormat: z.string().nullish(),
				rpidFormat: z.string().nullish(),
				rewriteUser: z.string().nullish(),
				callForward: z.string().nullish(),
				callingNameDisplay: z.string().nullish(),
				portOutPasscode: z.string().nullish(),
				protected: z.string().nullish(),
				sms: z.string().nullish(),
				finalDestinationUri: z.string().nullish(),
				a2pSettings: z
					.looseObject({
						campaignId: reference.nullish(),
						action: z.string().nullish(),
					})
					.nullish(),
				nnid: z.string().nullish(),
				espid: z.string().nullish(),
				originationRoutePlan: z
					.looseObject({
						id: reference.nullish(),
						routes: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									endpoint: z.string().nullish(),
									priority: numeric.nullish(),
									weight: numeric.nullish(),
									endpointType: z.string().nullish(),
								}),
							)
							.nullish(),
						action: z.string().nullish(),
					})
					.nullish(),
				pindropEnabled: z.string().nullish(),
				callVerificationEnabled: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumber: z.string().nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const lineOptionsGetHistoryOutput = z.looseObject({
	orderHistory: z
		.array(
			z.looseObject({
				orderDate: z.string().nullish(),
				note: z.string().nullish(),
				author: z.string().nullish(),
				difference: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const lineOptionsCreateOutput = z.looseObject({
	orderId: reference.nullish(),
	accountId: reference.nullish(),
	lastModifiedDate: z.string().nullish(),
	createdByUser: z.string().nullish(),
	customerOrderId: reference.nullish(),
	orderCreateDate: z.string().nullish(),
	processingStatus: z.string().nullish(),
	tnOptionGroups: z
		.array(
			z.looseObject({
				numberFormat: z.string().nullish(),
				rpidFormat: z.string().nullish(),
				rewriteUser: z.string().nullish(),
				callForward: z.string().nullish(),
				callingNameDisplay: z.string().nullish(),
				portOutPasscode: z.string().nullish(),
				protected: z.string().nullish(),
				sms: z.string().nullish(),
				finalDestinationUri: z.string().nullish(),
				a2pSettings: z
					.looseObject({
						campaignId: reference.nullish(),
						action: z.string().nullish(),
					})
					.nullish(),
				nnid: z.string().nullish(),
				espid: z.string().nullish(),
				originationRoutePlan: z
					.looseObject({
						id: reference.nullish(),
						routes: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									endpoint: z.string().nullish(),
									priority: numeric.nullish(),
									weight: numeric.nullish(),
									endpointType: z.string().nullish(),
								}),
							)
							.nullish(),
						action: z.string().nullish(),
					})
					.nullish(),
				pindropEnabled: z.string().nullish(),
				callVerificationEnabled: z.string().nullish(),
				phoneNumbers: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				code: numeric.nullish(),
				description: z.string().nullish(),
				phoneNumber: z.string().nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const insightsListCallsOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullable(),
	data: z
		.looseObject({
			totalCount: numeric.nullish(),
			calls: z
				.array(
					z.looseObject({
						accountId: reference.nullish(),
						callId: reference.nullish(),
						sipCallId: reference.nullish(),
						programmableCallId: reference.nullish(),
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
						duration: numeric.nullish(),
						callingNumber: z.string().nullish(),
						calledNumber: z.string().nullish(),
						callDirection: z.string().nullish(),
						callType: z.string().nullish(),
						callResult: z.string().nullish(),
						sipResponseCode: numeric.nullish(),
						sipResponseDescription: z.string().nullish(),
						cost: numeric.nullish(),
						subAccount: z.string().nullish(),
						subAccountName: z.string().nullish(),
						locationId: reference.nullish(),
						locationName: z.string().nullish(),
						sourceCountryCodeA3: z.string().nullish(),
						destinationCountryCodeA3: z.string().nullish(),
						sourceIp: z.string().nullish(),
						destinationIp: z.string().nullish(),
						customerJitter: numeric.nullish(),
						customerLatency: numeric.nullish(),
						customerPacketLossPercentage: numeric.nullish(),
						carrierJitter: numeric.nullish(),
						carrierLatency: numeric.nullish(),
						carrierPacketLossPercentage: numeric.nullish(),
						attestationIndicator: z.string().nullish(),
						x5u: z.string().nullish(),
						hangUpSource: z.string().nullish(),
						postDialDelay: numeric.nullish(),
						packetsSent: numeric.nullish(),
						packetsReceived: numeric.nullish(),
						customerSbcCustomerSendMos: numeric.nullish(),
						customerSbcCustomerReceiveMos: numeric.nullish(),
						customerSbcCarrierSendMos: numeric.nullish(),
						customerSbcCarrierReceiveMos: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const insightsGetCallOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			accountId: reference.nullish(),
			callId: reference.nullish(),
			sipCallId: reference.nullish(),
			programmableCallId: reference.nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			duration: numeric.nullish(),
			callingNumber: z.string().nullish(),
			calledNumber: z.string().nullish(),
			callDirection: z.string().nullish(),
			callType: z.string().nullish(),
			callResult: z.string().nullish(),
			sipResponseCode: numeric.nullish(),
			sipResponseDescription: z.string().nullish(),
			cost: numeric.nullish(),
			subAccount: z.string().nullish(),
			subAccountName: z.string().nullish(),
			locationId: reference.nullish(),
			locationName: z.string().nullish(),
			sourceCountryCodeA3: z.string().nullish(),
			destinationCountryCodeA3: z.string().nullish(),
			sourceIp: z.string().nullish(),
			destinationIp: z.string().nullish(),
			customerJitter: numeric.nullish(),
			customerLatency: numeric.nullish(),
			customerPacketLossPercentage: numeric.nullish(),
			carrierJitter: numeric.nullish(),
			carrierLatency: numeric.nullish(),
			carrierPacketLossPercentage: numeric.nullish(),
			attestationIndicator: z.string().nullish(),
			x5u: z.string().nullish(),
			hangUpSource: z.string().nullish(),
			postDialDelay: numeric.nullish(),
			packetsSent: numeric.nullish(),
			packetsReceived: numeric.nullish(),
			customerSbcCustomerSendMos: numeric.nullish(),
			customerSbcCustomerReceiveMos: numeric.nullish(),
			customerSbcCarrierSendMos: numeric.nullish(),
			customerSbcCarrierReceiveMos: numeric.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetCallCountsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z.looseObject({ callCount: numeric.nullish() }).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetMinutesOfUseOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z.looseObject({ minutesOfUse: numeric.nullish() }).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetConnectionRatesOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({ connectionRate: numeric.nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetCompletedCallsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								connectedCallCount: numeric.nullish(),
								hangupSource: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetFailedCallsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								failedCallCount: numeric.nullish(),
								callRelease: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetErrorRatesOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								errorFourXPercentage: numeric.nullish(),
								errorFiveXPercentage: numeric.nullish(),
								errorSixXPercentage: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetAverageDurationsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({ averageDuration: numeric.nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetShortCallsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								callsLessThanOrEqualTo6Seconds: numeric.nullish(),
								callsLessThanOrEqualTo60Seconds: numeric.nullish(),
								callPercentageLessThanOrEqualTo6Seconds: numeric.nullish(),
								callPercentageLessThanOrEqualTo60Seconds: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetNetworkEfficiencyOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({ networkEfficiencyRatio: numeric.nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetCallsPerSecondOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								outboundCallCount: numeric.nullish(),
								inboundCallCount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const insightsGetConcurrentCallsOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			granularity: z.string().nullish(),
			slices: z
				.array(
					z.looseObject({
						timestamp: z.string().nullish(),
						data: z
							.looseObject({
								outboundCallCount: numeric.nullish(),
								inboundCallCount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const reportsListOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			totalCount: numeric.nullish(),
			reports: z
				.array(
					z.looseObject({
						reportId: reference.nullish(),
						requestedAt: z.string().nullish(),
						completedAt: z.string().nullish(),
						user: z.string().nullish(),
						report: z
							.looseObject({
								category: z.string().nullish(),
								domain: z.string().nullish(),
								reportName: z.string().nullish(),
								accountIds: z.array(z.string()).nullish(),
								filters: z.record(z.string(), z.array(z.string())).nullish(),
								region: z.string().nullish(),
								breakdown: z.string().nullish(),
								useNotifications: z.boolean().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						fileName: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const reportsGetOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			reportId: reference.nullish(),
			requestedAt: z.string().nullish(),
			completedAt: z.string().nullish(),
			user: z.string().nullish(),
			report: z
				.looseObject({
					category: z.string().nullish(),
					domain: z.string().nullish(),
					reportName: z.string().nullish(),
					accountIds: z.array(z.string()).nullish(),
					filters: z.record(z.string(), z.array(z.string())).nullish(),
					region: z.string().nullish(),
					breakdown: z.string().nullish(),
					useNotifications: z.boolean().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			fileName: z.string().nullish(),
		})
		.nullish(),
	errors: z.array(
		z.looseObject({
			type: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
});
const reportsDownloadOutput = FileOutputSchema;
const reportsListDefinitionsOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullable(),
	data: z
		.looseObject({
			reportDefinitions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						category: z.string().nullish(),
						domain: z.string().nullish(),
						reportName: z.string().nullish(),
						description: z.string().nullish(),
						regions: z.array(z.string()).nullish(),
						maxMonthsBack: numeric.nullish(),
						filters: z
							.array(
								z.union([
									z.looseObject({
										filterName: z.string().nullish(),
										allowedValues: z.array(z.json()).nullish(),
										operator: z.string().nullish(),
										required: z.boolean().nullish(),
									}),
									z.looseObject({
										filterName: z.string().nullish(),
										validationType: z.string().nullish(),
										validationRegex: z.string().nullish(),
										operator: z.string().nullish(),
										required: z.boolean().nullish(),
									}),
								]),
							)
							.nullish(),
						outputFields: z
							.array(
								z.looseObject({
									fieldName: z.string().nullish(),
									fieldType: z.string().nullish(),
								}),
							)
							.nullish(),
						supportedModes: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsGetDefinitionOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullable(),
	data: z
		.looseObject({
			id: reference.nullish(),
			category: z.string().nullish(),
			domain: z.string().nullish(),
			reportName: z.string().nullish(),
			description: z.string().nullish(),
			regions: z.array(z.string()).nullish(),
			maxMonthsBack: numeric.nullish(),
			filters: z
				.array(
					z.union([
						z.looseObject({
							filterName: z.string().nullish(),
							allowedValues: z.array(z.string()).nullish(),
							operator: z.string().nullish(),
							required: z.boolean().nullish(),
						}),
						z.looseObject({
							filterName: z.string().nullish(),
							validationType: z.string().nullish(),
							validationRegex: z.string().nullish(),
							operator: z.string().nullish(),
							required: z.boolean().nullish(),
						}),
					]),
				)
				.nullish(),
			outputFields: z
				.array(
					z.looseObject({
						fieldName: z.string().nullish(),
						fieldType: z.string().nullish(),
					}),
				)
				.nullish(),
			supportedModes: z.array(z.string()).nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsRunOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullable(),
	data: z
		.looseObject({ results: z.array(z.record(z.string(), z.json())).nullish() })
		.nullish(),
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsCreateOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				href: z.string().nullish(),
				rel: z.string().nullish(),
				method: z.string().nullish(),
			}),
		)
		.nullable(),
	data: z
		.looseObject({
			reportId: reference.nullish(),
			requestedAt: z.string().nullish(),
			completedAt: z.string().nullish(),
			user: z.string().nullish(),
			report: z
				.looseObject({
					category: z.string().nullish(),
					domain: z.string().nullish(),
					reportName: z.string().nullish(),
					accountIds: z.array(z.string()).nullish(),
					filters: z.record(z.string(), z.array(z.string())).nullish(),
					region: z.string().nullish(),
					breakdown: z.string().nullish(),
					useNotifications: z.boolean().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			fileName: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsListSchedulesOutput = z.looseObject({
	page: z
		.looseObject({
			pageSize: numeric.nullish(),
			totalElements: numeric.nullish(),
			totalPages: numeric.nullish(),
			pageNumber: numeric.nullish(),
		})
		.nullish(),
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.array(
			z
				.looseObject({
					id: reference.nullish(),
					ownerAccountId: reference.nullish(),
					scheduleName: z.string().nullish(),
					category: z.string().nullish(),
					domain: z.string().nullish(),
					reportName: z.string().nullish(),
					accountIds: z.array(z.string()).nullish(),
					filters: z.record(z.string(), z.array(z.string())).nullish(),
					region: z.string().nullish(),
					cronExpression: z.string().nullish(),
					startsAt: z.string().nullish(),
					endsAt: z.string().nullish(),
					enabled: z.boolean().nullish(),
					useNotifications: z.boolean().nullish(),
					breakdown: z.string().nullish(),
					status: z.string().nullish(),
					nextRunAt: z.string().nullish(),
					latestRunAt: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					user: z.string().nullish(),
				})
				.nullable(),
		)
		.nullable(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsGetScheduleOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			id: reference.nullish(),
			ownerAccountId: reference.nullish(),
			scheduleName: z.string().nullish(),
			category: z.string().nullish(),
			domain: z.string().nullish(),
			reportName: z.string().nullish(),
			accountIds: z.array(z.string()).nullish(),
			filters: z.record(z.string(), z.array(z.string())).nullish(),
			region: z.string().nullish(),
			cronExpression: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			enabled: z.boolean().nullish(),
			useNotifications: z.boolean().nullish(),
			breakdown: z.string().nullish(),
			status: z.string().nullish(),
			nextRunAt: z.string().nullish(),
			latestRunAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			user: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsCreateScheduleOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			id: reference.nullish(),
			ownerAccountId: reference.nullish(),
			scheduleName: z.string().nullish(),
			category: z.string().nullish(),
			domain: z.string().nullish(),
			reportName: z.string().nullish(),
			accountIds: z.array(z.string()).nullish(),
			filters: z.record(z.string(), z.array(z.string())).nullish(),
			region: z.string().nullish(),
			cronExpression: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			enabled: z.boolean().nullish(),
			useNotifications: z.boolean().nullish(),
			breakdown: z.string().nullish(),
			status: z.string().nullish(),
			nextRunAt: z.string().nullish(),
			latestRunAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			user: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsUpdateScheduleOutput = z.looseObject({
	links: z.array(
		z.looseObject({
			href: z.string().nullish(),
			rel: z.string().nullish(),
			method: z.string().nullish(),
		}),
	),
	data: z
		.looseObject({
			id: reference.nullish(),
			ownerAccountId: reference.nullish(),
			scheduleName: z.string().nullish(),
			category: z.string().nullish(),
			domain: z.string().nullish(),
			reportName: z.string().nullish(),
			accountIds: z.array(z.string()).nullish(),
			filters: z.record(z.string(), z.array(z.string())).nullish(),
			region: z.string().nullish(),
			cronExpression: z.string().nullish(),
			startsAt: z.string().nullish(),
			endsAt: z.string().nullish(),
			enabled: z.boolean().nullish(),
			useNotifications: z.boolean().nullish(),
			breakdown: z.string().nullish(),
			status: z.string().nullish(),
			nextRunAt: z.string().nullish(),
			latestRunAt: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			user: z.string().nullish(),
		})
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullable(),
});
const reportsDeleteScheduleOutput = z.null();
export const bandwidthEndpointOutputSchemas: {
	'calls.list': typeof callsListOutput;
	'calls.get': typeof callsGetOutput;
	'calls.create': typeof callsCreateOutput;
	'calls.update': typeof callsUpdateOutput;
	'calls.runBxml': typeof callsRunBxmlOutput;
	'account.getCallQueue': typeof accountGetCallQueueOutput;
	'conferences.list': typeof conferencesListOutput;
	'conferences.get': typeof conferencesGetOutput;
	'conferences.update': typeof conferencesUpdateOutput;
	'conferences.runBxml': typeof conferencesRunBxmlOutput;
	'conferences.getMember': typeof conferencesGetMemberOutput;
	'conferences.updateMember': typeof conferencesUpdateMemberOutput;
	'conferences.listRecordings': typeof conferencesListRecordingsOutput;
	'conferences.getRecording': typeof conferencesGetRecordingOutput;
	'conferences.downloadRecording': typeof conferencesDownloadRecordingOutput;
	'recordings.list': typeof recordingsListOutput;
	'recordings.listByCall': typeof recordingsListByCallOutput;
	'recordings.get': typeof recordingsGetOutput;
	'recordings.download': typeof recordingsDownloadOutput;
	'recordings.setState': typeof recordingsSetStateOutput;
	'recordings.delete': typeof recordingsDeleteOutput;
	'recordings.deleteMedia': typeof recordingsDeleteMediaOutput;
	'recordings.getTranscription': typeof recordingsGetTranscriptionOutput;
	'recordings.transcribe': typeof recordingsTranscribeOutput;
	'recordings.deleteTranscription': typeof recordingsDeleteTranscriptionOutput;
	'transcriptions.list': typeof transcriptionsListOutput;
	'transcriptions.get': typeof transcriptionsGetOutput;
	'transcriptions.delete': typeof transcriptionsDeleteOutput;
	'messages.list': typeof messagesListOutput;
	'messages.send': typeof messagesSendOutput;
	'messages.sendMultiChannel': typeof messagesSendMultiChannelOutput;
	'media.list': typeof mediaListOutput;
	'media.download': typeof mediaDownloadOutput;
	'media.upload': typeof mediaUploadOutput;
	'media.delete': typeof mediaDeleteOutput;
	'lookups.lookUp': typeof lookupsLookUpOutput;
	'lookups.startBulk': typeof lookupsStartBulkOutput;
	'lookups.getBulk': typeof lookupsGetBulkOutput;
	'lookups.getCallerName': typeof lookupsGetCallerNameOutput;
	'codes.sendByCall': typeof codesSendByCallOutput;
	'codes.sendByText': typeof codesSendByTextOutput;
	'codes.verify': typeof codesVerifyOutput;
	'phoneNumbers.search': typeof phoneNumbersSearchOutput;
	'phoneNumbers.count': typeof phoneNumbersCountOutput;
	'phoneNumbers.listInService': typeof phoneNumbersListInServiceOutput;
	'phoneNumbers.countInService': typeof phoneNumbersCountInServiceOutput;
	'phoneNumbers.listDisconnected': typeof phoneNumbersListDisconnectedOutput;
	'phoneNumbers.countDisconnected': typeof phoneNumbersCountDisconnectedOutput;
	'phoneNumbers.get': typeof phoneNumbersGetOutput;
	'phoneNumbers.getDetails': typeof phoneNumbersGetDetailsOutput;
	'phoneNumbers.getEmergencyAddress': typeof phoneNumbersGetEmergencyAddressOutput;
	'phoneNumbers.getRateCenter': typeof phoneNumbersGetRateCenterOutput;
	'phoneNumbers.getLata': typeof phoneNumbersGetLataOutput;
	'phoneNumbers.getLocalCallingArea': typeof phoneNumbersGetLocalCallingAreaOutput;
	'phoneNumbers.getLocation': typeof phoneNumbersGetLocationOutput;
	'phoneNumbers.getSubAccount': typeof phoneNumbersGetSubAccountOutput;
	'phoneNumbers.listMessagingRoutes': typeof phoneNumbersListMessagingRoutesOutput;
	'availableNumbers.search': typeof availableNumbersSearchOutput;
	'availableNumbers.listExchanges': typeof availableNumbersListExchangesOutput;
	'reservations.create': typeof reservationsCreateOutput;
	'reservations.get': typeof reservationsGetOutput;
	'reservations.delete': typeof reservationsDeleteOutput;
	'numberOrders.list': typeof numberOrdersListOutput;
	'numberOrders.get': typeof numberOrdersGetOutput;
	'numberOrders.getHistory': typeof numberOrdersGetHistoryOutput;
	'numberOrders.listNumbers': typeof numberOrdersListNumbersOutput;
	'numberOrders.create': typeof numberOrdersCreateOutput;
	'numberOrders.update': typeof numberOrdersUpdateOutput;
	'disconnects.list': typeof disconnectsListOutput;
	'disconnects.get': typeof disconnectsGetOutput;
	'disconnects.create': typeof disconnectsCreateOutput;
	'coverage.listCountries': typeof coverageListCountriesOutput;
	'coverage.listCities': typeof coverageListCitiesOutput;
	'coverage.listRateCenters': typeof coverageListRateCentersOutput;
	'coverage.listCoveredRateCenters': typeof coverageListCoveredRateCentersOutput;
	'coverage.getRateCenter': typeof coverageGetRateCenterOutput;
	'tags.list': typeof tagsListOutput;
	'tags.update': typeof tagsUpdateOutput;
	'tags.delete': typeof tagsDeleteOutput;
	'moves.list': typeof movesListOutput;
	'moves.get': typeof movesGetOutput;
	'moves.getHistory': typeof movesGetHistoryOutput;
	'moves.check': typeof movesCheckOutput;
	'moves.create': typeof movesCreateOutput;
	'activation.check': typeof activationCheckOutput;
	'activation.listOrders': typeof activationListOrdersOutput;
	'activation.getOrder': typeof activationGetOrderOutput;
	'activation.createOrder': typeof activationCreateOrderOutput;
	'assignments.list': typeof assignmentsListOutput;
	'assignments.get': typeof assignmentsGetOutput;
	'assignments.create': typeof assignmentsCreateOutput;
	'reputation.getAccount': typeof reputationGetAccountOutput;
	'reputation.listNumbers': typeof reputationListNumbersOutput;
	'reputation.getStats': typeof reputationGetStatsOutput;
	'reputation.getHistory': typeof reputationGetHistoryOutput;
	'reputation.listGroups': typeof reputationListGroupsOutput;
	'reputation.getGroup': typeof reputationGetGroupOutput;
	'reputation.createGroup': typeof reputationCreateGroupOutput;
	'reputation.updateGroup': typeof reputationUpdateGroupOutput;
	'reputation.deleteGroup': typeof reputationDeleteGroupOutput;
	'reputation.setNumbers': typeof reputationSetNumbersOutput;
	'account.get': typeof accountGetOutput;
	'account.countSeats': typeof accountCountSeatsOutput;
	'subAccounts.list': typeof subAccountsListOutput;
	'subAccounts.get': typeof subAccountsGetOutput;
	'subAccounts.create': typeof subAccountsCreateOutput;
	'subAccounts.delete': typeof subAccountsDeleteOutput;
	'subAccounts.countNumbers': typeof subAccountsCountNumbersOutput;
	'locations.list': typeof locationsListOutput;
	'locations.get': typeof locationsGetOutput;
	'locations.listNumbers': typeof locationsListNumbersOutput;
	'locations.countNumbers': typeof locationsCountNumbersOutput;
	'locations.getNumber': typeof locationsGetNumberOutput;
	'locations.updateNumber': typeof locationsUpdateNumberOutput;
	'applications.list': typeof applicationsListOutput;
	'applications.get': typeof applicationsGetOutput;
	'applications.listLocations': typeof applicationsListLocationsOutput;
	'applications.create': typeof applicationsCreateOutput;
	'applications.update': typeof applicationsUpdateOutput;
	'applications.delete': typeof applicationsDeleteOutput;
	'campaigns.list': typeof campaignsListOutput;
	'campaigns.get': typeof campaignsGetOutput;
	'campaigns.getHistory': typeof campaignsGetHistoryOutput;
	'campaigns.listNumbers': typeof campaignsListNumbersOutput;
	'campaigns.deactivate': typeof campaignsDeactivateOutput;
	'campaigns.nudge': typeof campaignsNudgeOutput;
	'brands.list': typeof brandsListOutput;
	'brands.get': typeof brandsGetOutput;
	'brands.listVettings': typeof brandsListVettingsOutput;
	'campaigns.listAllNumbers': typeof campaignsListAllNumbersOutput;
	'campaigns.getNumber': typeof campaignsGetNumberOutput;
	'campaigns.getNumberHistory': typeof campaignsGetNumberHistoryOutput;
	'tollFree.getVerification': typeof tollFreeGetVerificationOutput;
	'tollFree.listUseCases': typeof tollFreeListUseCasesOutput;
	'tollFree.requestVerification': typeof tollFreeRequestVerificationOutput;
	'tollFree.updateVerification': typeof tollFreeUpdateVerificationOutput;
	'tollFree.deleteVerification': typeof tollFreeDeleteVerificationOutput;
	'shortCodes.list': typeof shortCodesListOutput;
	'shortCodes.get': typeof shortCodesGetOutput;
	'shortCodes.getHistory': typeof shortCodesGetHistoryOutput;
	'shortCodes.listCampaigns': typeof shortCodesListCampaignsOutput;
	'shortCodes.getCampaign': typeof shortCodesGetCampaignOutput;
	'shortCodes.getCampaignHistory': typeof shortCodesGetCampaignHistoryOutput;
	'whatsapp.listNumbers': typeof whatsappListNumbersOutput;
	'whatsapp.getNumber': typeof whatsappGetNumberOutput;
	'whatsapp.getNumberHistory': typeof whatsappGetNumberHistoryOutput;
	'whatsapp.listAccounts': typeof whatsappListAccountsOutput;
	'whatsapp.getAccount': typeof whatsappGetAccountOutput;
	'whatsapp.listPortfolios': typeof whatsappListPortfoliosOutput;
	'whatsapp.getPortfolio': typeof whatsappGetPortfolioOutput;
	'portIns.checkNumbers': typeof portInsCheckNumbersOutput;
	'portIns.listLeadTimes': typeof portInsListLeadTimesOutput;
	'portIns.listCarriers': typeof portInsListCarriersOutput;
	'portIns.listNeededDocuments': typeof portInsListNeededDocumentsOutput;
	'portIns.list': typeof portInsListOutput;
	'portIns.get': typeof portInsGetOutput;
	'portIns.getStatistics': typeof portInsGetStatisticsOutput;
	'portIns.getStatusHistory': typeof portInsGetStatusHistoryOutput;
	'portIns.listNumbers': typeof portInsListNumbersOutput;
	'portIns.listDates': typeof portInsListDatesOutput;
	'portIns.getActivation': typeof portInsGetActivationOutput;
	'portIns.activate': typeof portInsActivateOutput;
	'portIns.cancel': typeof portInsCancelOutput;
	'portIns.listNotes': typeof portInsListNotesOutput;
	'portIns.listDocuments': typeof portInsListDocumentsOutput;
	'portIns.getDocument': typeof portInsGetDocumentOutput;
	'portIns.downloadDocument': typeof portInsDownloadDocumentOutput;
	'portIns.deleteDocument': typeof portInsDeleteDocumentOutput;
	'portOuts.list': typeof portOutsListOutput;
	'portOuts.get': typeof portOutsGetOutput;
	'portOuts.listNotes': typeof portOutsListNotesOutput;
	'lineOptions.list': typeof lineOptionsListOutput;
	'lineOptions.get': typeof lineOptionsGetOutput;
	'lineOptions.getHistory': typeof lineOptionsGetHistoryOutput;
	'lineOptions.create': typeof lineOptionsCreateOutput;
	'insights.listCalls': typeof insightsListCallsOutput;
	'insights.getCall': typeof insightsGetCallOutput;
	'insights.getCallCounts': typeof insightsGetCallCountsOutput;
	'insights.getMinutesOfUse': typeof insightsGetMinutesOfUseOutput;
	'insights.getConnectionRates': typeof insightsGetConnectionRatesOutput;
	'insights.getCompletedCalls': typeof insightsGetCompletedCallsOutput;
	'insights.getFailedCalls': typeof insightsGetFailedCallsOutput;
	'insights.getErrorRates': typeof insightsGetErrorRatesOutput;
	'insights.getAverageDurations': typeof insightsGetAverageDurationsOutput;
	'insights.getShortCalls': typeof insightsGetShortCallsOutput;
	'insights.getNetworkEfficiency': typeof insightsGetNetworkEfficiencyOutput;
	'insights.getCallsPerSecond': typeof insightsGetCallsPerSecondOutput;
	'insights.getConcurrentCalls': typeof insightsGetConcurrentCallsOutput;
	'reports.list': typeof reportsListOutput;
	'reports.get': typeof reportsGetOutput;
	'reports.download': typeof reportsDownloadOutput;
	'reports.listDefinitions': typeof reportsListDefinitionsOutput;
	'reports.getDefinition': typeof reportsGetDefinitionOutput;
	'reports.run': typeof reportsRunOutput;
	'reports.create': typeof reportsCreateOutput;
	'reports.listSchedules': typeof reportsListSchedulesOutput;
	'reports.getSchedule': typeof reportsGetScheduleOutput;
	'reports.createSchedule': typeof reportsCreateScheduleOutput;
	'reports.updateSchedule': typeof reportsUpdateScheduleOutput;
	'reports.deleteSchedule': typeof reportsDeleteScheduleOutput;
} = {
	'calls.list': callsListOutput,
	'calls.get': callsGetOutput,
	'calls.create': callsCreateOutput,
	'calls.update': callsUpdateOutput,
	'calls.runBxml': callsRunBxmlOutput,
	'account.getCallQueue': accountGetCallQueueOutput,
	'conferences.list': conferencesListOutput,
	'conferences.get': conferencesGetOutput,
	'conferences.update': conferencesUpdateOutput,
	'conferences.runBxml': conferencesRunBxmlOutput,
	'conferences.getMember': conferencesGetMemberOutput,
	'conferences.updateMember': conferencesUpdateMemberOutput,
	'conferences.listRecordings': conferencesListRecordingsOutput,
	'conferences.getRecording': conferencesGetRecordingOutput,
	'conferences.downloadRecording': conferencesDownloadRecordingOutput,
	'recordings.list': recordingsListOutput,
	'recordings.listByCall': recordingsListByCallOutput,
	'recordings.get': recordingsGetOutput,
	'recordings.download': recordingsDownloadOutput,
	'recordings.setState': recordingsSetStateOutput,
	'recordings.delete': recordingsDeleteOutput,
	'recordings.deleteMedia': recordingsDeleteMediaOutput,
	'recordings.getTranscription': recordingsGetTranscriptionOutput,
	'recordings.transcribe': recordingsTranscribeOutput,
	'recordings.deleteTranscription': recordingsDeleteTranscriptionOutput,
	'transcriptions.list': transcriptionsListOutput,
	'transcriptions.get': transcriptionsGetOutput,
	'transcriptions.delete': transcriptionsDeleteOutput,
	'messages.list': messagesListOutput,
	'messages.send': messagesSendOutput,
	'messages.sendMultiChannel': messagesSendMultiChannelOutput,
	'media.list': mediaListOutput,
	'media.download': mediaDownloadOutput,
	'media.upload': mediaUploadOutput,
	'media.delete': mediaDeleteOutput,
	'lookups.lookUp': lookupsLookUpOutput,
	'lookups.startBulk': lookupsStartBulkOutput,
	'lookups.getBulk': lookupsGetBulkOutput,
	'lookups.getCallerName': lookupsGetCallerNameOutput,
	'codes.sendByCall': codesSendByCallOutput,
	'codes.sendByText': codesSendByTextOutput,
	'codes.verify': codesVerifyOutput,
	'phoneNumbers.search': phoneNumbersSearchOutput,
	'phoneNumbers.count': phoneNumbersCountOutput,
	'phoneNumbers.listInService': phoneNumbersListInServiceOutput,
	'phoneNumbers.countInService': phoneNumbersCountInServiceOutput,
	'phoneNumbers.listDisconnected': phoneNumbersListDisconnectedOutput,
	'phoneNumbers.countDisconnected': phoneNumbersCountDisconnectedOutput,
	'phoneNumbers.get': phoneNumbersGetOutput,
	'phoneNumbers.getDetails': phoneNumbersGetDetailsOutput,
	'phoneNumbers.getEmergencyAddress': phoneNumbersGetEmergencyAddressOutput,
	'phoneNumbers.getRateCenter': phoneNumbersGetRateCenterOutput,
	'phoneNumbers.getLata': phoneNumbersGetLataOutput,
	'phoneNumbers.getLocalCallingArea': phoneNumbersGetLocalCallingAreaOutput,
	'phoneNumbers.getLocation': phoneNumbersGetLocationOutput,
	'phoneNumbers.getSubAccount': phoneNumbersGetSubAccountOutput,
	'phoneNumbers.listMessagingRoutes': phoneNumbersListMessagingRoutesOutput,
	'availableNumbers.search': availableNumbersSearchOutput,
	'availableNumbers.listExchanges': availableNumbersListExchangesOutput,
	'reservations.create': reservationsCreateOutput,
	'reservations.get': reservationsGetOutput,
	'reservations.delete': reservationsDeleteOutput,
	'numberOrders.list': numberOrdersListOutput,
	'numberOrders.get': numberOrdersGetOutput,
	'numberOrders.getHistory': numberOrdersGetHistoryOutput,
	'numberOrders.listNumbers': numberOrdersListNumbersOutput,
	'numberOrders.create': numberOrdersCreateOutput,
	'numberOrders.update': numberOrdersUpdateOutput,
	'disconnects.list': disconnectsListOutput,
	'disconnects.get': disconnectsGetOutput,
	'disconnects.create': disconnectsCreateOutput,
	'coverage.listCountries': coverageListCountriesOutput,
	'coverage.listCities': coverageListCitiesOutput,
	'coverage.listRateCenters': coverageListRateCentersOutput,
	'coverage.listCoveredRateCenters': coverageListCoveredRateCentersOutput,
	'coverage.getRateCenter': coverageGetRateCenterOutput,
	'tags.list': tagsListOutput,
	'tags.update': tagsUpdateOutput,
	'tags.delete': tagsDeleteOutput,
	'moves.list': movesListOutput,
	'moves.get': movesGetOutput,
	'moves.getHistory': movesGetHistoryOutput,
	'moves.check': movesCheckOutput,
	'moves.create': movesCreateOutput,
	'activation.check': activationCheckOutput,
	'activation.listOrders': activationListOrdersOutput,
	'activation.getOrder': activationGetOrderOutput,
	'activation.createOrder': activationCreateOrderOutput,
	'assignments.list': assignmentsListOutput,
	'assignments.get': assignmentsGetOutput,
	'assignments.create': assignmentsCreateOutput,
	'reputation.getAccount': reputationGetAccountOutput,
	'reputation.listNumbers': reputationListNumbersOutput,
	'reputation.getStats': reputationGetStatsOutput,
	'reputation.getHistory': reputationGetHistoryOutput,
	'reputation.listGroups': reputationListGroupsOutput,
	'reputation.getGroup': reputationGetGroupOutput,
	'reputation.createGroup': reputationCreateGroupOutput,
	'reputation.updateGroup': reputationUpdateGroupOutput,
	'reputation.deleteGroup': reputationDeleteGroupOutput,
	'reputation.setNumbers': reputationSetNumbersOutput,
	'account.get': accountGetOutput,
	'account.countSeats': accountCountSeatsOutput,
	'subAccounts.list': subAccountsListOutput,
	'subAccounts.get': subAccountsGetOutput,
	'subAccounts.create': subAccountsCreateOutput,
	'subAccounts.delete': subAccountsDeleteOutput,
	'subAccounts.countNumbers': subAccountsCountNumbersOutput,
	'locations.list': locationsListOutput,
	'locations.get': locationsGetOutput,
	'locations.listNumbers': locationsListNumbersOutput,
	'locations.countNumbers': locationsCountNumbersOutput,
	'locations.getNumber': locationsGetNumberOutput,
	'locations.updateNumber': locationsUpdateNumberOutput,
	'applications.list': applicationsListOutput,
	'applications.get': applicationsGetOutput,
	'applications.listLocations': applicationsListLocationsOutput,
	'applications.create': applicationsCreateOutput,
	'applications.update': applicationsUpdateOutput,
	'applications.delete': applicationsDeleteOutput,
	'campaigns.list': campaignsListOutput,
	'campaigns.get': campaignsGetOutput,
	'campaigns.getHistory': campaignsGetHistoryOutput,
	'campaigns.listNumbers': campaignsListNumbersOutput,
	'campaigns.deactivate': campaignsDeactivateOutput,
	'campaigns.nudge': campaignsNudgeOutput,
	'brands.list': brandsListOutput,
	'brands.get': brandsGetOutput,
	'brands.listVettings': brandsListVettingsOutput,
	'campaigns.listAllNumbers': campaignsListAllNumbersOutput,
	'campaigns.getNumber': campaignsGetNumberOutput,
	'campaigns.getNumberHistory': campaignsGetNumberHistoryOutput,
	'tollFree.getVerification': tollFreeGetVerificationOutput,
	'tollFree.listUseCases': tollFreeListUseCasesOutput,
	'tollFree.requestVerification': tollFreeRequestVerificationOutput,
	'tollFree.updateVerification': tollFreeUpdateVerificationOutput,
	'tollFree.deleteVerification': tollFreeDeleteVerificationOutput,
	'shortCodes.list': shortCodesListOutput,
	'shortCodes.get': shortCodesGetOutput,
	'shortCodes.getHistory': shortCodesGetHistoryOutput,
	'shortCodes.listCampaigns': shortCodesListCampaignsOutput,
	'shortCodes.getCampaign': shortCodesGetCampaignOutput,
	'shortCodes.getCampaignHistory': shortCodesGetCampaignHistoryOutput,
	'whatsapp.listNumbers': whatsappListNumbersOutput,
	'whatsapp.getNumber': whatsappGetNumberOutput,
	'whatsapp.getNumberHistory': whatsappGetNumberHistoryOutput,
	'whatsapp.listAccounts': whatsappListAccountsOutput,
	'whatsapp.getAccount': whatsappGetAccountOutput,
	'whatsapp.listPortfolios': whatsappListPortfoliosOutput,
	'whatsapp.getPortfolio': whatsappGetPortfolioOutput,
	'portIns.checkNumbers': portInsCheckNumbersOutput,
	'portIns.listLeadTimes': portInsListLeadTimesOutput,
	'portIns.listCarriers': portInsListCarriersOutput,
	'portIns.listNeededDocuments': portInsListNeededDocumentsOutput,
	'portIns.list': portInsListOutput,
	'portIns.get': portInsGetOutput,
	'portIns.getStatistics': portInsGetStatisticsOutput,
	'portIns.getStatusHistory': portInsGetStatusHistoryOutput,
	'portIns.listNumbers': portInsListNumbersOutput,
	'portIns.listDates': portInsListDatesOutput,
	'portIns.getActivation': portInsGetActivationOutput,
	'portIns.activate': portInsActivateOutput,
	'portIns.cancel': portInsCancelOutput,
	'portIns.listNotes': portInsListNotesOutput,
	'portIns.listDocuments': portInsListDocumentsOutput,
	'portIns.getDocument': portInsGetDocumentOutput,
	'portIns.downloadDocument': portInsDownloadDocumentOutput,
	'portIns.deleteDocument': portInsDeleteDocumentOutput,
	'portOuts.list': portOutsListOutput,
	'portOuts.get': portOutsGetOutput,
	'portOuts.listNotes': portOutsListNotesOutput,
	'lineOptions.list': lineOptionsListOutput,
	'lineOptions.get': lineOptionsGetOutput,
	'lineOptions.getHistory': lineOptionsGetHistoryOutput,
	'lineOptions.create': lineOptionsCreateOutput,
	'insights.listCalls': insightsListCallsOutput,
	'insights.getCall': insightsGetCallOutput,
	'insights.getCallCounts': insightsGetCallCountsOutput,
	'insights.getMinutesOfUse': insightsGetMinutesOfUseOutput,
	'insights.getConnectionRates': insightsGetConnectionRatesOutput,
	'insights.getCompletedCalls': insightsGetCompletedCallsOutput,
	'insights.getFailedCalls': insightsGetFailedCallsOutput,
	'insights.getErrorRates': insightsGetErrorRatesOutput,
	'insights.getAverageDurations': insightsGetAverageDurationsOutput,
	'insights.getShortCalls': insightsGetShortCallsOutput,
	'insights.getNetworkEfficiency': insightsGetNetworkEfficiencyOutput,
	'insights.getCallsPerSecond': insightsGetCallsPerSecondOutput,
	'insights.getConcurrentCalls': insightsGetConcurrentCallsOutput,
	'reports.list': reportsListOutput,
	'reports.get': reportsGetOutput,
	'reports.download': reportsDownloadOutput,
	'reports.listDefinitions': reportsListDefinitionsOutput,
	'reports.getDefinition': reportsGetDefinitionOutput,
	'reports.run': reportsRunOutput,
	'reports.create': reportsCreateOutput,
	'reports.listSchedules': reportsListSchedulesOutput,
	'reports.getSchedule': reportsGetScheduleOutput,
	'reports.createSchedule': reportsCreateScheduleOutput,
	'reports.updateSchedule': reportsUpdateScheduleOutput,
	'reports.deleteSchedule': reportsDeleteScheduleOutput,
};
