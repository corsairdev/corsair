import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Swoogo documents these by example only: custom fields, choices and parts that depend on the type.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z
	.union([z.record(z.string(), z.json()), z.array(z.json()), z.literal(true)])
	.refine(
		(reply) =>
			!/^(reject|refus|den(y|ied)|invalid)/i.test(String(Object(reply).status)),
		'Its status says no',
	);
// Custom fields by their key, such as c_1001.
const map = z.record(z.string(), z.json());

/** A calendar day, such as 2027-06-01. */
const day = z.iso.date();
/** A time of day, such as 16:04:40. */
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, 'Use a time such as 16:04:40');
/** A day and time, such as 2027-06-01 16:04:40. */
const stamp = z
	.string()
	.refine(
		(value) =>
			/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(value) &&
			z.iso.datetime().safeParse(`${value.replace(' ', 'T')}Z`).success,
		'Use a day and time such as 2027-06-01 16:04:40',
	);
/** A color, such as #2f80ed. */
const color = z
	.string()
	.regex(/^#?[0-9a-fA-F]{6}$/, 'Use a color such as #2f80ed');
/** Fields an account made itself. Other names are refused, so a call cannot change what has its own operation. */
const custom = z.record(
	z.string().regex(/^c_\d+$/, 'Custom fields are named c_ and a number'),
	z
		.json()
		.refine(
			(value) => value !== null && !(Array.isArray(value) && !value.length),
			'null and an empty list are not sent. Give a value',
		),
);
/** Swoogo documents no reply for these reads. Its other replies are records, and this takes any of them. */
const reply = z.record(z.string(), z.json());
/** A saved record names itself. The pages of some calls show only its times, its name or its price. A bare status or message is no record. */
const saved = (record: object) =>
	[
		'id',
		'created_at',
		'updated_at',
		'success',
		'attribute',
		'name',
		'price',
		'package_id',
		'session_id',
		'conditional_prices',
	].some((name) => Object.hasOwn(record, name));

const contactAddedResponseReply = z.looseObject({
	event_id: text.nullish(),
	list_id: text.nullish(),
	contact_id: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	created_by: count.nullish(),
});
const contactRemovedResponseReply = z.looseObject({
	message: text.nullish(),
	success: flag.nullish(),
});
const paginationLinksReply = z.looseObject({
	self: z.looseObject({ href: text.nullish() }).nullish(),
	first: z.looseObject({ href: text.nullish() }).nullish(),
	last: z.looseObject({ href: text.nullish() }).nullish(),
});
const paginationMetaReply = z.looseObject({
	totalCount: count.nullish(),
	pageCount: count.nullish(),
	currentPage: count.nullish(),
	perPage: count.nullish(),
});
const surveyQuestionReplySchema = z.looseObject({
	id: text.nullish(),
	survey_id: text.nullish(),
	type: text.nullish(),
	label: text.nullish(),
	help_text: text.nullish(),
	admin_short_name: text.nullish(),
	placeholder: text.nullish(),
	required: flag.nullish(),
	sort: count.nullish(),
	has_conditions: flag.nullish(),
	choices: z
		.array(z.looseObject({ value: text.nullish(), label: text.nullish() }))
		.nullish(),
	rating_points: count.nullish(),
	rating_labels: z.record(z.string(), text).nullish(),
	number_settings: z
		.looseObject({
			min: count.nullish(),
			max: count.nullish(),
			allow_decimals: flag.nullish(),
		})
		.nullish(),
	text_settings: z
		.looseObject({
			min: count.nullish(),
			max: count.nullish(),
			unit: text.nullish(),
		})
		.nullish(),
	date_settings: z
		.looseObject({ min: text.nullish(), max: text.nullish() })
		.nullish(),
	selection_settings: z
		.looseObject({ min: count.nullish(), max: count.nullish() })
		.nullish(),
});
export interface SurveyQuestionReply
	extends z.infer<typeof surveyQuestionReplySchema> {}
const surveyQuestionReply: z.ZodType<SurveyQuestionReply> =
	surveyQuestionReplySchema;
const surveyResponseReplySchema = z.looseObject({
	id: text.nullish(),
	survey_id: text.nullish(),
	event_id: text.nullish(),
	session_id: text.nullish(),
	contact_id: text.nullish(),
	registrant_id: text.nullish(),
	anonymous: flag.nullish(),
	submitted_at: text.nullish(),
	source: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	hidden_question_ids: z.array(text).nullish(),
	answers: z
		.array(
			z.looseObject({
				question_id: text.nullish(),
				type: text.nullish(),
				label: text.nullish(),
				value: z
					.union([
						text,
						count,
						z.array(text),
						z.looseObject({ start: text.nullish(), end: text.nullish() }),
					])
					.nullish(),
				choice_key: z.union([text, z.array(text)]).nullish(),
			}),
		)
		.nullish(),
	registrant: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
	contact: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
	session: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
});
export interface SurveyResponseReply
	extends z.infer<typeof surveyResponseReplySchema> {}
const surveyResponseReply: z.ZodType<SurveyResponseReply> =
	surveyResponseReplySchema;
const surveyEventScheduleReplySchema = z.looseObject({
	id: text.nullish(),
	survey_id: text.nullish(),
	event_id: text.nullish(),
	status: text.nullish(),
	open_date: text.nullish(),
	open_time: text.nullish(),
	close_date: text.nullish(),
	close_time: text.nullish(),
	opens_at: text.nullish(),
	closes_at: text.nullish(),
	accepting_responses: flag.nullish(),
	url: text.nullish(),
});
export interface SurveyEventScheduleReply
	extends z.infer<typeof surveyEventScheduleReplySchema> {}
const surveyEventScheduleReply: z.ZodType<SurveyEventScheduleReply> =
	surveyEventScheduleReplySchema;
const surveySessionScheduleReplySchema = z.looseObject({
	id: text.nullish(),
	survey_id: text.nullish(),
	session_id: text.nullish(),
	status: text.nullish(),
	open_date: text.nullish(),
	open_time: text.nullish(),
	close_date: text.nullish(),
	close_time: text.nullish(),
	opens_at: text.nullish(),
	closes_at: text.nullish(),
	accepting_responses: flag.nullish(),
	url: text.nullish(),
});
export interface SurveySessionScheduleReply
	extends z.infer<typeof surveySessionScheduleReplySchema> {}
const surveySessionScheduleReply: z.ZodType<SurveySessionScheduleReply> =
	surveySessionScheduleReplySchema;
const surveyReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	level: text.nullish(),
	target: text.nullish(),
	status: text.nullish(),
	event_id: text.nullish(),
	account_id: text.nullish(),
	open_date: text.nullish(),
	open_time: text.nullish(),
	close_date: text.nullish(),
	close_time: text.nullish(),
	opens_at: text.nullish(),
	closes_at: text.nullish(),
	accepting_responses: flag.nullish(),
	one_response_per_respondent: flag.nullish(),
	allow_edit: flag.nullish(),
	anonymous_responses: text.nullish(),
	thank_you_message: text.nullish(),
	not_open_message: text.nullish(),
	closed_message: text.nullish(),
	url: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	questions: z.array(surveyQuestionReply).nullish(),
	schedules: z.array(surveyEventScheduleReply).nullish(),
	session_schedules: z.array(surveySessionScheduleReply).nullish(),
});
export interface SurveyReply extends z.infer<typeof surveyReplySchema> {}
const surveyReply: z.ZodType<SurveyReply> = surveyReplySchema;
const surveyQuestionResultReplySchema = z.looseObject({
	question_id: text.nullish(),
	type: text.nullish(),
	label: text.nullish(),
	aggregate_type: text.nullish(),
	shown: count.nullish(),
	respondents: count.nullish(),
	breakdown: z
		.array(
			z.looseObject({
				value: text.nullish(),
				label: text.nullish(),
				count: count.nullish(),
				pct: count.nullish(),
			}),
		)
		.nullish(),
	count: count.nullish(),
	avg: count.nullish(),
	min: text.nullish(),
	max: text.nullish(),
	distribution: z
		.array(z.looseObject({ value: text.nullish(), count: count.nullish() }))
		.nullish(),
	score: count.nullish(),
	promoters: count.nullish(),
	passives: count.nullish(),
	detractors: count.nullish(),
	promoters_pct: count.nullish(),
	passives_pct: count.nullish(),
	detractors_pct: count.nullish(),
	samples: z.array(text).nullish(),
});
export interface SurveyQuestionResultReply
	extends z.infer<typeof surveyQuestionResultReplySchema> {}
const surveyQuestionResultReply: z.ZodType<SurveyQuestionResultReply> =
	surveyQuestionResultReplySchema;
const surveyResultsReply = z.looseObject({
	survey_id: text.nullish(),
	event_id: text.nullish(),
	session_id: text.nullish(),
	response_count: count.nullish(),
	questions: z.array(surveyQuestionResultReply).nullish(),
});
const surveySessionComparisonReplySchema = z.looseObject({
	survey_id: text.nullish(),
	event_id: text.nullish(),
	sessions: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				date: text.nullish(),
				response_count: count.nullish(),
			}),
		)
		.nullish(),
	questions: z
		.array(
			z.looseObject({
				question_id: text.nullish(),
				type: text.nullish(),
				label: text.nullish(),
				metrics: z
					.array(
						z.looseObject({
							session_id: text.nullish(),
							kind: text.nullish(),
							value: z.union([count, text]).nullish(),
							choice_key: text.nullish(),
							pct: count.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export interface SurveySessionComparisonReply
	extends z.infer<typeof surveySessionComparisonReplySchema> {}
const surveySessionComparisonReply: z.ZodType<SurveySessionComparisonReply> =
	surveySessionComparisonReplySchema;
const transactionMoneybirdInvoiceReply = z.looseObject({
	id: text.nullish(),
	invoice_number: text.nullish(),
	status: text.nullish(),
	type: text.nullish(),
	credited_invoice_id: text.nullish(),
});
const webhookGroupFieldsReply = z.looseObject({
	name: text.nullish(),
	headers: z
		.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
		.nullish(),
	notification_emails: z.array(text).nullish(),
});
const webhookFieldsReplySchema = z.looseObject({
	name: text.nullish(),
	url: text.nullish(),
	trigger_object: text.nullish(),
	group_id: text.nullish(),
	headers: z
		.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
		.nullish(),
	trigger_on_insert: flag.nullish(),
	trigger_on_update: flag.nullish(),
	trigger_on_delete: flag.nullish(),
	public_user: flag.nullish(),
	admin_user: flag.nullish(),
	api_call: flag.nullish(),
	all_fields: flag.nullish(),
	any_event: flag.nullish(),
	use_default_fields: flag.nullish(),
	enabled: flag.nullish(),
	event_ids: z.array(text).nullish(),
	fields: z.array(open).nullish(),
	content_type: text.nullish(),
	notes: text.nullish(),
	post_field_data: z.array(text).nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				key: text.nullish(),
				type: text.nullish(),
				value: text.nullish(),
			}),
		)
		.nullish(),
});
export interface WebhookFieldsReply
	extends z.infer<typeof webhookFieldsReplySchema> {}
const webhookFieldsReply: z.ZodType<WebhookFieldsReply> =
	webhookFieldsReplySchema;

export const swoogoEndpointInputSchemas = {
	'registrants.approve': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant to approve'),
	}),
	'registrants.deny': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant to deny'),
	}),
	'speakerApplicants.create': z.strictObject({
		company: z.string().optional(),
		email: z.string(),
		event_id: id,
		first_name: z.string().optional(),
		job_title: z.string().optional(),
		last_name: z.string().optional(),
	}),
	'speakerApplicants.delete': z.strictObject({
		contact_id: segment.describe('The ID of the contact you want to delete'),
	}),
	'speakerApplicants.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve contacts for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'speakerApplicants.get': z.strictObject({
		contact_id: segment.describe('The ID of the contact you want to retrieve'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as event.',
			),
	}),
	'speakerApplicants.update': z
		.strictObject({
			contact_id: segment.describe('The ID of the contact you want to update'),
			reviewer: z
				.boolean()
				.optional()
				.describe('Whether they may review submissions.'),
			submitter: z
				.boolean()
				.optional()
				.describe('Whether they may submit sessions.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'submissionReviews.create': z.strictObject({
		event_id: id,
		notes: z.string().optional(),
		rating: z.number().optional().describe('The score.'),
		reviewer_id: id,
		submission_id: id,
	}),
	'submissionReviews.delete': z.strictObject({
		review_id: segment.describe('The ID of the review you want to delete'),
	}),
	'submissionReviews.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve submissions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'submissionReviews.get': z.strictObject({
		review_id: segment.describe('The ID of the review you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'submissionReviews.update': z
		.strictObject({
			review_id: segment.describe('The review to change.'),
			notes: z.string().optional(),
			rating: z.number().optional().describe('The score.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'submissions.create': z.strictObject({
		event_id: id,
		submitter_id: id.optional(),
		date: day.optional(),
		end_time: clock.optional(),
		name: z.string(),
		start_time: clock.optional(),
	}),
	'submissions.delete': z.strictObject({
		submission_id: segment.describe(
			'The ID of the submission you want to delete',
		),
	}),
	'submissions.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve submissions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as location.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'submissions.get': z.strictObject({
		submission_id: segment.describe('The ID of the submission you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: speakers, location, track, translations',
			),
	}),
	'submissions.update': z
		.strictObject({
			submission_id: segment.describe(
				'The ID of the submission you want to update',
			),
			date: day.optional(),
			name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'contactFields.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: choices (only returned for dropDownList, radioList, and checkboxList field types), translations',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'contactFields.get': z.strictObject({
		field_id: segment.describe('The ID of the field you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: choices (only returned for dropDownList, radioList, and checkboxList field types), translations',
			),
	}),
	'contacts.create': z.strictObject({
		email: z.string(),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		prefix: z.string().optional().describe('Title, such as Dr.'),
		middle_name: z.string().optional(),
		suffix: z.string().optional(),
		company: z.string().optional(),
		job_title: z.string().optional(),
		work_phone: z
			.string()
			.optional()
			.describe('With the country code, such as +14155550100.'),
		mobile_phone: z
			.string()
			.optional()
			.describe('With the country code, such as +14155550100.'),
		bio: z.string().optional().describe('Biography.'),
		custom_fields: custom
			.optional()
			.describe('Custom fields by their key, such as c_12345.'),
	}),
	'contacts.forget': z.strictObject({
		contact_id: segment.describe('The ID of the contact you want to forget'),
		deleteCreditCardName: z
			.boolean()
			.describe('Whether to erase the name on saved credit cards too.'),
		registrantIds: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('Registrations whose personal data goes too.'),
	}),
	'contacts.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as homeAddress,workAddress,billingAddress.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'contacts.get': z.strictObject({
		contact_id: segment.describe('The ID of the contact you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: workAddress, homeAddress, billingAddress, registrants, unsubscribedEvents, invitationLists',
			),
	}),
	'contacts.update': z
		.strictObject({
			contact_id: segment.describe('The ID of the contact you want to update'),
			email: z.string().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			prefix: z.string().optional().describe('Title, such as Dr.'),
			middle_name: z.string().optional(),
			suffix: z.string().optional(),
			company: z.string().optional(),
			job_title: z.string().optional(),
			work_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			mobile_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			bio: z.string().optional().describe('Biography.'),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_12345.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'dataListItems.create': z.strictObject({
		data_list_id: id,
		name: z.string(),
	}),
	'dataListItems.delete': z.strictObject({
		data_list_item_id: segment.describe(
			'The ID of the item you want to delete',
		),
	}),
	'dataListItems.list': z.strictObject({
		data_list_id: id
			.optional()
			.describe('The ID of the list you want to retrieve items for'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'dataListItems.get': z.strictObject({
		data_list_item_id: segment.describe('The ID of the item you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'dataListItems.update': z
		.strictObject({
			data_list_item_id: segment.describe(
				'The ID of the item you want to update',
			),
			name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'dataLists.create': z.strictObject({
		name: z.string(),
		notes: z.string().optional(),
	}),
	'dataLists.delete': z.strictObject({
		data_list_id: segment.describe('The ID of the list you want to delete'),
	}),
	'dataLists.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'dataLists.get': z.strictObject({
		data_list_id: segment.describe('The ID of the list you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'dataLists.update': z
		.strictObject({
			data_list_id: segment.describe('The ID of the list you want to update'),
			name: z.string().optional(),
			notes: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'discounts.clone': z.strictObject({
		discount_id: segment.describe(
			'The ID of the discount code you want to clone',
		),
		code: z.string().describe('The new code.'),
	}),
	'discounts.create': z
		.strictObject({
			event_id: id.describe(
				'ID of the event to which this discount is associated.',
			),
			parent_id: id
				.optional()
				.describe(
					'Creates this code as an alternate (child) of the given primary code. The parent must be an existing, non-deleted, top-level code in the same event; otherwise the request is rejected with 422.',
				),
			code: z
				.string()
				.describe(
					'Unique code for the discount within the event. May not contain <, >, \\, or ".',
				),
			type: z
				.enum(['percentage', 'absolute', 'specific'])
				.describe(
					'The type of discount being applied. - percentage, percentage_discount is required. - absolute, absolute_discount is required. - specific, line-item-specific fees are supplied via custom_fees_update.',
				),
			percentage_discount: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Percentage value of the discount. Required when type is percentage.',
				),
			absolute_discount: z
				.number()
				.optional()
				.describe(
					'Absolute monetary value of the discount. Required when type is absolute.',
				),
			apply_to_all: z
				.boolean()
				.optional()
				.describe(
					'true takes the discount off every item, false only off those in applicable_line_items. Swoogo uses true when it is left out, so this has to be given, except with parent_id.',
				),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Maximum number of times this discount can be used. Omit (or 0) for unlimited.',
				),
			min_group_size: z
				.number()
				.int()
				.min(2)
				.optional()
				.describe('Minimum group size required to use this discount.'),
			registrants_per_use: z
				.number()
				.int()
				.min(2)
				.optional()
				.describe(
					'Maximum number of times the code can be used per group of N registrants. e.g. set to 2 to allow 1 use in a group of 2, 2 uses in a group of 4, etc.',
				),
			all_registrants_in_group: z
				.boolean()
				.optional()
				.describe(
					'Whether all registrants in a group must use the same discount.',
				),
			applicable_line_items: z
				.array(z.string())
				.optional()
				.describe(
					'Line items the discount applies to when apply_to_all is false. Standard values are reg_type, package, and session. Custom-question line items use the form c_ (e.g. c_438).',
				),
			custom_fees_update: z
				.record(z.string(), z.record(z.string(), z.string()))
				.optional()
				.describe(
					'For specific discounts: maps each line-item type to a map of line-item IDs and the replacement fee (as a string). On save, these entries are merged into the persisted custom_fees object. Returned only via the custom_fees field on read responses.',
				),
			autopopulate_attributes: z
				.array(
					z.looseObject({
						attribute: z.string().optional(),
						value: open
							.optional()
							.describe(
								'A valid choice ID (integer or string), a list of valid choice IDs for a checkbox question, or null to clear the answer.',
							),
					}),
				)
				.optional()
				.describe(
					"Answers to populate when the discount is applied. Each attribute must be an eligible choice question placed on the event's form. Use c_ for custom questions.",
				),
			notes: z
				.string()
				.optional()
				.describe('Free-form notes or comments about the discount.'),
			sold_out_message: z
				.string()
				.optional()
				.describe(
					'Custom message shown when the discount is sold out. Defaults to a generic message when not set.',
				),
		})
		.refine(
			(value) =>
				value.parent_id !== undefined || value.apply_to_all !== undefined,
			'Give apply_to_all: without it the discount goes for every item',
		)
		.refine(
			(value) =>
				value.parent_id !== undefined ||
				((value.type !== 'percentage' ||
					value.percentage_discount !== undefined) &&
					(value.type !== 'absolute' || value.absolute_discount !== undefined)),
			'percentage needs percentage_discount, and absolute needs absolute_discount',
		),
	'discounts.delete': z.strictObject({
		discount_id: segment.describe(
			'The ID of the discount code you want to delete',
		),
	}),
	'discounts.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve discount codes for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of expandable objects to include. Valid values: alternates, autopopulate, registrantCount, reservedCount.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'discounts.get': z.strictObject({
		discount_id: segment.describe('The ID of the discount you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of expandable objects to include. Valid values: alternates, autopopulate, registrantCount, reservedCount.',
			),
	}),
	'discounts.update': z
		.strictObject({
			discount_id: segment.describe(
				'The ID of the Discount Code you want to update',
			),
			code: z
				.string()
				.optional()
				.describe(
					'Unique code for the discount within the event. May not contain <, >, \\, or ".',
				),
			type: z
				.enum(['percentage', 'absolute', 'specific'])
				.optional()
				.describe('The type of discount being applied.'),
			percentage_discount: z.number().min(0).max(100).optional(),
			absolute_discount: z.number().optional(),
			apply_to_all: z
				.boolean()
				.optional()
				.describe(
					'true takes the discount off every item, false only off those in applicable_line_items.',
				),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How often the code can be used. 0 means no limit.'),
			min_group_size: z.number().int().min(2).optional(),
			registrants_per_use: z.number().int().min(2).optional(),
			all_registrants_in_group: z.boolean().optional(),
			applicable_line_items: z.array(z.string()).optional(),
			custom_fees_update: z
				.record(z.string(), z.record(z.string(), z.string()))
				.optional()
				.describe(
					'New entries to merge into the stored custom_fees. See discountCreateRequest for shape.',
				),
			autopopulate_attributes: z
				.array(
					z.looseObject({
						attribute: z.string().optional(),
						value: open.optional(),
					}),
				)
				.optional()
				.describe(
					'Answers to populate when the discount is applied. See discountCreateRequest for eligible questions and values.',
				),
			notes: z.string().optional(),
			sold_out_message: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'badges.list': z.strictObject({
		event_id: id.optional().describe('Get the badges for a specific event ID'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'badges.get': z.strictObject({
		badge_id: segment.describe('The ID of the badge you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'eventFields.create': z.strictObject({
		allow_html: z.boolean().optional(),
		choices: z.string().optional(),
		name: z.string(),
		required: z.boolean().optional(),
		s_button_text: z.string().optional(),
		s_link_collection_fields: z.string().optional(),
		s_max_links: z.number().int().min(0).optional(),
		s_url_display_format: z.string().optional(),
		s_url_image_id: id.optional(),
		sort: z.number().int().min(0).optional(),
		type: z.string(),
		visible: z.boolean().optional(),
	}),
	'eventFields.get': z.strictObject({
		field_id: segment.describe('The ID of the field you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'eventFields.update': z
		.strictObject({
			field_id: segment.describe('The ID of the field you want to update'),
			allow_html: z.boolean().optional(),
			choices: z.string().optional(),
			name: z.string().optional(),
			required: z.boolean().optional(),
			s_button_text: z.string().optional(),
			s_link_collection_fields: z.string().optional(),
			s_max_links: z.number().int().min(0).optional(),
			s_url_display_format: z.string().optional(),
			s_url_image_id: id.optional(),
			sort: z.number().int().min(0).optional(),
			type: z.string().optional(),
			visible: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'eventFields.delete': z.strictObject({
		field_id: segment.describe('The ID of the field you want to delete'),
	}),
	'eventFields.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported value: translations',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'folders.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'folders.get': z.strictObject({
		folder_id: segment.describe('The ID of the folder you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'questions.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve questions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as choices.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'questions.get': z.strictObject({
		question_id: segment.describe('The ID of the question you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as choices.',
			),
	}),
	'websites.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve websites for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'websites.get': z.strictObject({
		website_id: segment.describe('The ID of the website you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'events.clone': z.strictObject({
		event_id: segment.describe('The ID of the event you want to clone'),
		close_date: day.optional(),
		close_time: clock.optional(),
		display_url: z.string().optional(),
		end_date: day.optional(),
		end_time: clock.optional(),
		folder_id: id.optional(),
		name: z.string().optional(),
		start_date: day.optional(),
		start_time: clock.optional(),
		timezone: z
			.string()
			.optional()
			.describe('Such as US/Eastern. The one of the source when left out.'),
		clone_options: z
			.strictObject({
				questions: z.boolean().optional(),
				reg_types: z.boolean().optional(),
				payment_methods: z.boolean().optional(),
				discounts: z.boolean().optional(),
				sessions: z.boolean().optional(),
				event_surveys: z.boolean().optional(),
				session_surveys: z.boolean().optional(),
				speakers: z.boolean().optional(),
				sponsors: z.boolean().optional(),
				hotels: z.boolean().optional(),
				meetings: z.boolean().optional(),
				website_pages: z.boolean().optional(),
				registration_pages: z.boolean().optional(),
				page_widgets: z.boolean().optional(),
				js_snippets: z.boolean().optional(),
				emails: z.boolean().optional(),
				invitation_lists: z.boolean().optional(),
				reports: z.boolean().optional(),
				badges: z.boolean().optional(),
				translations: z.boolean().optional(),
				automation: z.boolean().optional(),
			})
			.refine(
				(value) =>
					!(value.sessions === false && value.session_surveys === true),
				'session_surveys brings the sessions along, so it cannot go with sessions false',
			)
			.optional()
			.describe(
				'What to leave out of the copy, each with false, such as automation or emails. Everything that is not named is copied. session_surveys needs sessions.',
			),
	}),
	'events.create': z.strictObject({
		close_date: day.optional(),
		close_time: clock.optional(),
		display_url: z
			.string()
			.optional()
			.describe('The last part of the web address of the event.'),
		end_date: day,
		end_time: clock,
		folder_id: id.optional().describe('From folders.list.'),
		name: z.string(),
		start_date: day,
		start_time: clock,
		timezone: z
			.string()
			.describe(
				'Such as US/Eastern or Europe/London. America/New_York and EST are not accepted.',
			),
		custom_fields: custom
			.optional()
			.describe('Custom fields by their key, such as c_12345.'),
	}),
	'events.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include. Valid values: folder, location, sessions, sponsors, speakers, translations, capacityRemaining',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'events.get': z.strictObject({
		event_id: segment.describe('The ID of the event you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include. Valid values: folder, location, sessions, sponsors, speakers, translations, capacityRemaining',
			),
	}),
	'events.update': z
		.strictObject({
			event_id: segment.describe('The event to change.'),
			folder_id: id.optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_12345.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'events.setDates': z
		.strictObject({
			event_id: segment.describe('The event to change.'),
			end_date: day.optional(),
			end_time: clock.optional(),
			start_date: day.optional(),
			start_time: clock.optional(),
			close_date: day.optional().describe('Last day of registration.'),
			close_time: clock.optional(),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many people can register. 0 means no limit.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'images.getUrl': z.strictObject({
		image_type: z
			.enum(['registrant', 'contact', 'sponsor'])
			.describe('What the image belongs to.'),
		image_id: segment.describe(
			'The id of that registrant, contact or sponsor.',
		),
		field_id: segment.describe(
			'The image field, such as profile_picture or c_12345.',
		),
	}),
	'images.upload': z.strictObject({
		image_type: z
			.enum(['registrant', 'contact', 'sponsor'])
			.describe('What the image belongs to.'),
		image_id: segment.describe(
			'The id of that registrant, contact or sponsor.',
		),
		field_id: segment.describe(
			'The image field, such as profile_picture or c_12345.',
		),
		file: FileInputSchema.describe(
			"Image file no larger than 5MB in size and has one of these valid extensions 'jpg', 'jpeg', 'gif', 'png', 'webp', 'svg'",
		),
	}),
	'images.delete': z.strictObject({
		image_type: z
			.enum(['registrant', 'contact', 'sponsor'])
			.describe('What the image belongs to.'),
		image_id: segment.describe(
			'The id of that registrant, contact or sponsor.',
		),
		field_id: segment.describe(
			'The image field, such as profile_picture or c_12345.',
		),
	}),
	'invitationLists.addContact': z.strictObject({
		invitation_list_id: segment.describe('The ID of the invitation list'),
		contact_id: segment.describe('The ID of the contact'),
	}),
	'invitationLists.removeContact': z.strictObject({
		invitation_list_id: segment.describe('The ID of the invitation list'),
		contact_id: segment.describe('The ID of the contact'),
	}),
	'invitationLists.create': z.strictObject({
		event_id: id.describe(
			'The ID of the event this invitation list belongs to',
		),
		name: z.string().describe('The name of the invitation list'),
		notes: z
			.string()
			.optional()
			.describe('Optional notes for the invitation list'),
	}),
	'invitationLists.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records per page, at most 1000. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		event_id: id.optional().describe('Filter invitation lists by event ID'),
	}),
	'invitationLists.listContacts': z.strictObject({
		invitation_list_id: segment.describe('The ID of the invitation list'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records per page, at most 1000. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of related objects to embed. Allowed value: contact (includes the full contact record).',
			),
	}),
	'invitationLists.get': z.strictObject({
		invitation_list_id: segment.describe('The ID of the invitation list'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'invitationLists.update': z.strictObject({
		invitation_list_id: segment.describe('The ID of the invitation list'),
		name: z.string().describe('The name of the invitation list'),
		notes: z
			.string()
			.optional()
			.describe('Optional notes for the invitation list'),
	}),
	'packages.getFee': z.strictObject({
		package_id: segment.describe('The unique identifier of the package'),
	}),
	'packages.setFee': z
		.strictObject({
			package_id: segment.describe('The unique identifier of the package'),
			price: z
				.string()
				.optional()
				.describe('The base price for the session/package'),
			conditional_prices: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Conditional pricing based on registration field selections. Only existing keys can be updated.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'packages.removeFee': z.strictObject({
		package_id: segment.describe('The unique identifier of the package'),
	}),
	'packages.create': z.strictObject({
		admin_short_name: z.string().optional(),
		capacity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many people fit.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
			),
		event_id: id,
		name: z.string(),
		public_short_name: z.string().optional(),
	}),
	'packages.delete': z.strictObject({
		package_id: segment.describe('The ID of the package you want to delete'),
	}),
	'packages.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve packages for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to embed in each item. Supported values are fees, earlyBirds, and translations.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		search_condition: z
			.enum(['and', 'or'])
			.optional()
			.describe(
				'Logical operator used to combine multiple search conditions. Defaults to and (all conditions must match). Set to or for any-match behavior.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 25.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'packages.get': z.strictObject({
		package_id: segment.describe('The ID of the package you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe('Related records to include, with commas between them.'),
	}),
	'packages.update': z
		.strictObject({
			package_id: segment.describe('The ID of the package you want to update'),
			admin_short_name: z.string().optional(),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'How many people fit.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
				),
			name: z.string().optional(),
			public_short_name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'pages.list': z.strictObject({
		event_id: id.describe('The ID of the event you want to retrieve pages for'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: eventQuestions, translations',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'pages.get': z.strictObject({
		page_id: segment.describe('The ID of the page you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: eventQuestions, translations',
			),
	}),
	'registrants.addToGroup': z.strictObject({
		registrant_id: segment.describe(
			'The ID of the registrant to be added to the group',
		),
		group_id: segment.describe('The ID of the group to add the registrant to'),
	}),
	'registrants.removeFromGroup': z.strictObject({
		registrant_id: segment.describe(
			'The ID of the registrant to remove from their current group',
		),
	}),
	'lineItems.listChanges': z.strictObject({
		event_id: id.describe('The ID of the event the registrant is in'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'lineItems.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve line items for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'registrants.addToWaitlist': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
	}),
	'registrants.removeFromWaitlist': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
	}),
	'registrants.checkSession': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
	}),
	'registrants.addSession': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
		override_capacity_errors: z
			.boolean()
			.optional()
			.describe(
				'true goes on when something is full. Otherwise the call fails.',
			),
		send_email: z
			.boolean()
			.describe('Whether Swoogo emails the registrant a confirmation.'),
	}),
	'registrants.removeSession': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
	}),
	'registrationTypes.create': z.strictObject({
		capacity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many people fit.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
			),
		event_id: id,
		exclude_from_event_capacity: z
			.boolean()
			.optional()
			.describe(
				'true when people of this type do not count for the capacity of the event, such as staff.',
			),
		name: z.string(),
	}),
	'registrationTypes.delete': z.strictObject({
		registrant_type_id: segment.describe(
			'The ID of the registrant type you want to delete',
		),
	}),
	'registrationTypes.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve reg types for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'registrationTypes.get': z.strictObject({
		registrant_type_id: segment.describe(
			'The ID of the registrant type you want to get',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe('Related records to include, with commas between them.'),
	}),
	'registrationTypes.update': z
		.strictObject({
			registrant_type_id: segment.describe(
				'The ID of the registrant type you want to update',
			),
			admin_short_name: z.string().optional(),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'How many people fit.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
				),
			exclude_from_event_capacity: z
				.boolean()
				.optional()
				.describe(
					'true when people of this type do not count for the capacity of the event, such as staff.',
				),
			name: z.string().optional(),
			public_short_name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'registrants.checkIn': z.strictObject({
		id: id.describe('The id of the registrant.'),
		status: z
			.enum(['attended', 'confirmed', 'no_show'])
			.describe(
				'The attendance status to set. Use attended for check-in, confirmed to revert, or no_show to mark as absent.',
			),
	}),
	'registrants.createPrefilledLink': z.strictObject({
		event_id: id.describe('The event.'),
		fields: z
			.looseObject({
				email: z.string().optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				package_id: id.optional(),
				reg_type_id: id.optional(),
			})
			.describe('Details to fill in.'),
	}),
	'registrants.create': z
		.strictObject({
			override_capacity_errors: z
				.boolean()
				.optional()
				.describe(
					'true goes on when something is full. Otherwise the call fails.',
				),
			discount_code: z.string().optional(),
			email: z.string(),
			event_id: id,
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			payment_method: z.string().optional(),
			po_number: z.string().optional().describe('Purchase order number.'),
			registration_status: z
				.string()
				.optional()
				.describe(
					'confirmed when you leave it out. Others are pending, incomplete, in_progress and cancelled (with two l).',
				),
			send_email: z
				.boolean()
				.describe('Whether Swoogo emails the registrant the confirmation.'),
			prefix: z.string().optional().describe('Title, such as Dr.'),
			middle_name: z.string().optional(),
			suffix: z.string().optional(),
			company: z.string().optional(),
			job_title: z.string().optional(),
			work_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			mobile_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			bio: z.string().optional().describe('Biography.'),
			package_id: id.optional().describe('From packages.list.'),
			reg_type_id: id.optional().describe('From registrationTypes.list.'),
			session_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('The whole list of sessions.'),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_12345.'),
		})
		.refine(
			(value) => value.registration_status !== 'canceled',
			'Swoogo writes cancelled with two l',
		),
	'registrants.sendEmail': z.strictObject({
		registrant_id: segment.describe(
			'The ID of the registrant to send the email to.',
		),
		email_type: z
			.enum([
				'registration_created',
				'registration_abandoned',
				'registration_modified',
				'registration_cancelled',
			])
			.describe(
				'The type of email to trigger. Must be one of: registration_created (confirmation), registration_abandoned (reminder to complete), registration_modified (update notice), registration_cancelled (cancellation notice).',
			),
	}),
	'registrants.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve registrants for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as homeAddress,workAddress,billingAddress.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'registrants.get': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as homeAddress,workAddress,billingAddress.',
			),
	}),
	'registrants.update': z
		.strictObject({
			registrant_id: segment.describe(
				'The ID of the registrant you want to update',
			),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			prefix: z.string().optional().describe('Title, such as Dr.'),
			middle_name: z.string().optional(),
			suffix: z.string().optional(),
			company: z.string().optional(),
			job_title: z.string().optional(),
			work_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			mobile_phone: z
				.string()
				.optional()
				.describe('With the country code, such as +14155550100.'),
			bio: z.string().optional().describe('Biography.'),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_12345.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'registrants.setRegistration': z
		.strictObject({
			registrant_id: segment.describe(
				'The ID of the registrant you want to update',
			),
			override_capacity_errors: z
				.boolean()
				.optional()
				.describe(
					'true goes on when something is full. Otherwise the call fails.',
				),
			email: z.string().optional(),
			registration_status: z
				.string()
				.optional()
				.describe(
					'confirmed, attended, pending, cancelled (with two l), incomplete, in_progress, no_show or api_created.',
				),
			package_id: id.optional().describe('From packages.list.'),
			reg_type_id: id.optional().describe('From registrationTypes.list.'),
			session_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'The whole list of sessions, at least one. To take sessions away one by one, use registrants.removeSession.',
				),
			discount_code: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) => value.registration_status !== 'canceled',
			'Swoogo writes cancelled with two l',
		),
	'audits.listRegistrantSessions': z.strictObject({
		id: segment.describe(
			'The registrant ID to retrieve session audit records for',
		),
		event_id: id.describe(
			'The ID of the event you want to retrieve audit records for',
		),
		start_time: stamp.describe(
			'Returns records updated at or after this timestamp.',
		),
		end_time: stamp
			.optional()
			.describe('Returns records updated before this timestamp.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records per page, at most 1000. Default: 20.'),
	}),
	'audits.listSessions': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve audit records for',
		),
		start_time: stamp.describe(
			'Returns records updated at or after this timestamp.',
		),
		end_time: stamp
			.optional()
			.describe('Returns records updated before this timestamp.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records per page, at most 1000. Default: 20.'),
	}),
	'audits.listRegistrations': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve audit records for',
		),
		start_time: stamp.describe(
			'Returns records updated at or after this timestamp. Must be provided to prevent unbounded queries.',
		),
		end_time: stamp
			.optional()
			.describe('Returns records updated before this timestamp.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		status_mode: z
			.enum(['current', 'combined'])
			.optional()
			.describe(
				"Controls what registration status data is returned. 'current' returns the present-day status snapshot; 'combined' merges audit and current status. Defaults to audit mode when omitted.",
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records per page, at most 1000. Default: 20.'),
	}),
	'attendance.create': z.strictObject({
		session_id: id,
		registrant_id: id,
		waiting_room_date: stamp.optional(),
		check_in_date: stamp.optional(),
		check_out_date: stamp.optional(),
		on_demand_date: stamp.optional(),
	}),
	'attendance.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve attendance for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as session,registrant.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'attendance.get': z.strictObject({
		session_attendance_id: segment.describe(
			'The ID of the session attendance record you want to get',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include. Supported values: registrant, session',
			),
	}),
	'attendance.update': z
		.strictObject({
			session_attendance_id: segment.describe(
				'The ID of the object you want to update',
			),
			waiting_room_date: stamp.optional(),
			check_in_date: stamp.optional(),
			check_out_date: stamp.optional(),
			on_demand_date: stamp.optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'sessions.getFee': z.strictObject({
		session_id: segment.describe('The unique identifier of the session'),
	}),
	'sessions.setFee': z
		.strictObject({
			session_id: segment.describe('The unique identifier of the session'),
			price: z
				.string()
				.optional()
				.describe('The base price for the session/package'),
			conditional_prices: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Conditional pricing based on registration field selections. Only existing keys can be updated.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'sessions.removeFee': z.strictObject({
		session_id: segment.describe('The unique identifier of the session'),
	}),
	'sessionFields.create': z.strictObject({
		choices: z.array(z.string()).optional(),
		name: z.string(),
		type: z.string(),
	}),
	'sessionFields.get': z.strictObject({
		field_id: segment.describe('The ID of the field you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'sessionFields.update': z
		.strictObject({
			field_id: segment.describe('The ID of the field you want to update'),
			choices: z
				.array(
					z.looseObject({
						delete: z.boolean().optional(),
						id: id.optional(),
						name: z.string().optional(),
					}),
				)
				.optional(),
			name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'sessionFields.delete': z.strictObject({
		field_id: segment.describe('The ID of the field you want to delete'),
	}),
	'sessionFields.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported value: translations',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sessionLocations.create': z.strictObject({
		event_id: id.describe('ID of the event this location belongs to.'),
		name: z.string().describe('Display name of the location.'),
		capacity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Maximum number of attendees the location can hold.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
			),
		color: color
			.optional()
			.describe(
				'Hex colour code (including the leading #) used when rendering sessions assigned to this location.',
			),
		use_event_address: z
			.boolean()
			.optional()
			.describe('true when the location has the address of the event.'),
	}),
	'sessionLocations.delete': z.strictObject({
		location_id: segment.describe('The ID of the location you want to delete'),
	}),
	'sessionLocations.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve locations for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported value: address',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sessionLocations.get': z.strictObject({
		location_id: segment.describe('The ID of the location you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported value: address',
			),
	}),
	'sessionLocations.update': z
		.strictObject({
			location_id: segment.describe(
				'The ID of the location you want to update',
			),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'How many people fit.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
				),
			color: color.optional(),
			name: z.string().optional(),
			use_event_address: z
				.boolean()
				.optional()
				.describe('true when the location has the address of the event.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'scans.create': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
		event_id: id.optional(),
		prevent_check_in: z
			.boolean()
			.optional()
			.describe(
				'Optional boolean parameter to prevent the registrant\'s overall registration status from changing to "attended" during session check-in. When true, the registrant will be checked into the session but their overall registration status will remain unchanged. When false or omitted, the registrant\'s status will be updated to "attended" as usual.',
			),
	}),
	'scans.delete': z.strictObject({
		registrant_id: segment.describe('The ID of the registrant you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
		event_id: id.describe('The event of the session.'),
	}),
	'scans.list': z.strictObject({
		event_id: id.describe('The ID of the event you want to retrieve scans for'),
		session_id: id
			.optional()
			.describe('Optionally see only the scans for one session'),
		registrant_id: id
			.optional()
			.describe('The ID of the registrant the scan is associated with'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sessions.create': z.strictObject({
		event_id: id.describe('ID of the event associated with this session.'),
		name: z.string().describe('Title or name of the session.'),
		admin_short_name: z
			.string()
			.optional()
			.describe('Admin-specific short name for internal usage.'),
		badge_name: z
			.string()
			.optional()
			.describe('Display name on attendee badges.'),
		description: z
			.string()
			.optional()
			.describe('Detailed description of the session.'),
		date: day.describe('The date when the session will take place.'),
		start_time: clock.optional().describe('Start time of the session.'),
		end_time: clock.optional().describe('End time of the session.'),
		use_event_timezone: z
			.boolean()
			.optional()
			.describe(
				"Whether the event's default timezone is applied to the session.",
			),
		timezone: z
			.string()
			.optional()
			.describe(
				'Timezone for the session. For a list of TZ check TZ Identifier column in this page.',
			),
		capacity: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Maximum number of attendees allowed.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
			),
		location_id: id.optional().describe('Identifier for the location.'),
		track_id: id.optional().describe("Identifier for the session's track."),
		webinar_url: z
			.string()
			.optional()
			.describe('URL for the webinar if the session is virtual.'),
		sold_out_message: z
			.string()
			.optional()
			.describe('Custom message displayed when the session is sold out.'),
		session_status: z
			.enum(['submitted', 'approved', 'rejected', 'converted', 'live'])
			.optional()
			.describe('live when you leave it out.'),
		locked_when_saved: z
			.boolean()
			.optional()
			.describe('Whether the session is locked after being saved.'),
		selection_control: z
			.enum(['optional', 'included'])
			.optional()
			.describe(
				"Specifies whether the session is optional or included by default, setting the value 'session_included'.",
			),
		selected_by_default: z
			.boolean()
			.optional()
			.describe(
				'Indicates if the session is selected by default for attendees.',
			),
		prevent_session_conflicts: z
			.boolean()
			.optional()
			.describe(
				'Whether when selecting this session should prevent conflicts with other sessions.',
			),
		custom_fields: custom
			.optional()
			.describe('Custom fields by their key, such as c_1001.'),
	}),
	'sessions.delete': z.strictObject({
		session_id: segment.describe('The ID of the session you want to delete'),
	}),
	'sessions.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve sessions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as track.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sessions.get': z.strictObject({
		session_id: segment.describe('The ID of the session you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as track.',
			),
	}),
	'sessions.update': z
		.strictObject({
			session_id: segment.describe('The ID of the session you want to update'),
			name: z.string().optional().describe('Title or name of the session.'),
			admin_short_name: z
				.string()
				.optional()
				.describe('Admin-specific short name for internal usage.'),
			badge_name: z
				.string()
				.optional()
				.describe('Display name on attendee badges.'),
			description: z
				.string()
				.optional()
				.describe('Detailed description of the session.'),
			sold_out_message: z
				.string()
				.optional()
				.describe('Custom message displayed when the session is sold out.'),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_1001.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'sessions.setSchedule': z
		.strictObject({
			session_id: segment.describe('The ID of the session you want to update'),
			date: day
				.optional()
				.describe('The date when the session will take place.'),
			start_time: clock.optional().describe('Start time of the session.'),
			end_time: clock.optional().describe('End time of the session.'),
			use_event_timezone: z
				.boolean()
				.optional()
				.describe(
					"Whether the event's default timezone is applied to the session.",
				),
			timezone: z
				.string()
				.optional()
				.describe(
					'Timezone for the session. For a list of TZ check TZ Identifier column in this page.',
				),
			capacity: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Maximum number of attendees allowed.. Swoogo does not say what 0 means here: for events and discounts it is no limit.',
				),
			location_id: id.optional().describe('Identifier for the location.'),
			track_id: id.optional().describe("Identifier for the session's track."),
			webinar_url: z
				.string()
				.optional()
				.describe('URL for the webinar if the session is virtual.'),
			session_status: z
				.enum(['submitted', 'approved', 'rejected', 'converted', 'live'])
				.optional()
				.describe('Current status of the session.'),
			locked_when_saved: z
				.boolean()
				.optional()
				.describe('Whether the session is locked after being saved.'),
			selection_control: z
				.enum(['optional', 'included'])
				.optional()
				.describe(
					"Specifies whether the session is optional or included by default, setting the value 'session_included'.",
				),
			selected_by_default: z
				.boolean()
				.optional()
				.describe(
					'Indicates if the session is selected by default for attendees.',
				),
			prevent_session_conflicts: z
				.boolean()
				.optional()
				.describe(
					'Whether when selecting this session should prevent conflicts with other sessions.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'speakers.addSessions': z.strictObject({
		speaker_id: segment.describe(
			'The ID of the speaker you want to associate sessions with',
		),
		session_ids: z.array(id).min(1).describe('The sessions to add.'),
	}),
	'speakers.removeSession': z.strictObject({
		speaker_id: segment.describe('The ID of the speaker you want to use'),
		session_id: segment.describe('The ID of the session you want to use'),
	}),
	'speakers.create': z.strictObject({ contact_id: id, event_id: id }),
	'speakers.delete': z.strictObject({
		speaker_id: segment.describe('The ID of the speaker you want to use'),
	}),
	'speakers.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve speakers for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe('Related records to include, with commas between them.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'speakers.get': z.strictObject({
		speaker_id: segment.describe('The ID of the speaker you want to use'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Related records to include, with commas between them, such as sessions.',
			),
	}),
	'sponsorVisits.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve attendance for',
		),
		fields: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: registrant, sponsor',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sponsorVisits.get': z.strictObject({
		sponsor_attendance_id: segment.describe(
			'The ID of the sponsor attendance record you want to get',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include. Supported values: registrant, sponsor',
			),
	}),
	'sponsorFields.create': z.strictObject({
		allow_html: z.boolean().optional(),
		choices: z.string().optional(),
		name: z.string(),
		required: z.boolean().optional(),
		s_button_text: z.string().optional(),
		s_link_collection_fields: z.string().optional(),
		s_max_links: z.number().int().min(0).optional(),
		s_url_display_format: z.string().optional(),
		s_url_image_id: id.optional(),
		sort: z.number().int().min(0).optional(),
		type: z.string(),
		visible: z.boolean().optional(),
	}),
	'sponsorFields.get': z.strictObject({
		field_id: segment.describe('The ID of the field you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'sponsorFields.update': z
		.strictObject({
			field_id: segment.describe('The ID of the field you want to update'),
			choices: z
				.array(
					z.looseObject({
						delete: z.boolean().optional(),
						id: id.optional(),
						name: z.string().optional(),
					}),
				)
				.optional(),
			name: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'sponsorFields.delete': z.strictObject({
		field_id: segment.describe('The ID of the field you want to delete'),
	}),
	'sponsorFields.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: translations',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sponsors.create': z.strictObject({
		event_id: id,
		name: z.string(),
		website: z.string().optional(),
		description: z.string().optional(),
		level: z.string().optional().describe('Sponsorship level.'),
		notes: z.string().optional().describe('For the organizers only.'),
		custom_fields: custom
			.optional()
			.describe('Custom fields by their key, such as c_12345.'),
	}),
	'sponsors.delete': z.strictObject({
		sponsor_id: segment.describe('The ID of the sponsor you want to delete'),
	}),
	'sponsors.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve sponsors for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: translations, sponsorAttendance',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'sponsors.get': z.strictObject({
		sponsor_id: segment.describe('The ID of the sponsor you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: translations, sponsorAttendance',
			),
	}),
	'sponsors.update': z
		.strictObject({
			sponsor_id: segment.describe('The ID of the sponsor you want to update'),
			name: z.string().optional(),
			website: z.string().optional(),
			description: z.string().optional(),
			level: z.string().optional().describe('Sponsorship level.'),
			notes: z.string().optional().describe('For the organizers only.'),
			custom_fields: custom
				.optional()
				.describe('Custom fields by their key, such as c_12345.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'surveys.listQuestions': z.strictObject({
		survey_id: id.describe(
			'The ID of the survey you want to retrieve questions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
	}),
	'surveys.listResponses': z.strictObject({
		survey_id: id
			.optional()
			.describe('The ID of the survey you want to retrieve responses for'),
		event_id: id
			.optional()
			.describe(
				'Only responses given on this event. Without survey_id, returns the responses of every survey answered on the event',
			),
		session_id: id
			.optional()
			.describe('Only responses given for this session (session surveys)'),
		registrant_id: id
			.optional()
			.describe('Only responses given by this registrant'),
		contact_id: id.optional().describe('Only responses given by this contact'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include: answers, registrant, contact and session.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Time filters on submitted_at, created_at or updated_at with >=, <=, > or <, separated by commas.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by id, submitted_at, created_at or updated_at (add - in front for descending). Defaults to id.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
	}),
	'surveys.list': z.strictObject({
		event_id: id
			.optional()
			.describe(
				'The ID of the event to list surveys for. Omit it to list the account-level surveys.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				"Comma separated list of related objects to include: questions, schedules (the account survey's per-event schedules) and session_schedules (the session survey's per-session schedules). Using expand caps the page size at 200.",
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by id, name, created_at or updated_at (add - in front for descending). Defaults to id.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
	}),
	'surveys.get': z.strictObject({
		survey_id: segment.describe('The ID of the survey you want to get'),
		event_id: id
			.optional()
			.describe(
				'For an account survey, the event whose schedule status is returned as status.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include: questions, schedules and session_schedules.',
			),
	}),
	'surveys.getResults': z.strictObject({
		survey_id: segment.describe('The ID of the survey'),
		event_id: id
			.optional()
			.describe('Only count the responses given on this event'),
		session_id: id
			.optional()
			.describe(
				'Only count the responses given for this session. Only valid for session surveys.',
			),
	}),
	'surveys.compareSessions': z.strictObject({
		survey_id: segment.describe('The ID of the session survey'),
		event_id: id
			.optional()
			.describe(
				"The survey's event. A session survey belongs to one event, so any other event is not found.",
			),
	}),
	'tracks.create': z.strictObject({
		event_id: id,
		name: z.string(),
		color: color.optional(),
	}),
	'tracks.delete': z.strictObject({
		track_id: segment.describe('The ID of the track you want to delete'),
	}),
	'tracks.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve tracks for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'tracks.get': z.strictObject({
		track_id: segment.describe('The ID of the track you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'tracks.update': z
		.strictObject({
			track_id: segment.describe('The ID of the track you want to update'),
			name: z.string().optional(),
			color: color.optional().describe('Such as #2f80ed.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'transactions.create': z.strictObject({
		event_id: id.describe(
			'ID of the event to which this transaction is associated.',
		),
		registrant_id: id.describe(
			'ID of the registrant this transaction belongs to',
		),
		type: z
			.enum([
				'offline_credit_card_payment',
				'wire_transfer_payment',
				'check_payment',
				'cash_payment',
				'past_event_credit_payment',
				'offline_google_wallet_payment',
				'offline_paypal_payment',
				'other_payment',
				'offline_credit_card_refund',
				'wire_transfer_refund',
				'check_refund',
				'cash_refund',
				'offline_google_wallet_refund',
				'offline_paypal_refund',
				'other_refund',
			])
			.describe('A payment or refund outside Swoogo.'),
		datetime: stamp
			.optional()
			.describe('Transaction date and time (format Y-m-d H:i:s)'),
		status: z
			.enum(['confirmed', 'failed', 'pending', 'duplicate'])
			.optional()
			.describe(
				'Status of the transaction. Available values: • confirmed: Processed, • failed: Failed, • pending: Pending, • duplicate: Duplicate',
			),
		amount: z
			.number()
			.describe(
				'In the currency of the event, such as 166.00. The reference shows 166 and -166 and does not say which sign a refund takes.',
			),
		notes: z
			.string()
			.optional()
			.describe('Additional notes for the transaction'),
	}),
	'transactions.delete': z.strictObject({
		transaction_id: segment.describe(
			'The ID of the transaction you want to delete',
		),
	}),
	'transactions.list': z.strictObject({
		event_id: id.describe(
			'The ID of the event you want to retrieve transactions for',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: paymentGateway, registrant, moneybird_invoices (Moneybird invoices and credit notes covering the transaction; empty array when none)',
			),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'transactions.get': z.strictObject({
		transaction_id: segment.describe('The transaction to get.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma separated list of related objects to include inline. Supported values: paymentGateway, registrant, moneybird_invoices (Moneybird invoices and credit notes covering the transaction; empty array when none)',
			),
	}),
	'webhookGroups.create': z.strictObject({
		name: z
			.string()
			.describe('The name of the webhook group. This value must be unique.'),
		headers: z
			.array(
				z.looseObject({
					key: z.string().optional().describe('The key for the header.'),
					value: z
						.string()
						.optional()
						.describe('The value associated with the header key.'),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'A list of key-value pairs representing headers for the webhook group.',
			),
		notification_emails: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Notification email list for failure alerts.'),
	}),
	'webhookGroups.delete': z.strictObject({
		webhook_group_id: segment.describe(
			'The ID of the Webhook Group you want to delete',
		),
	}),
	'webhookGroups.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe('Related records to include, with commas between them.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'webhookGroups.get': z.strictObject({
		webhook_group_id: segment.describe(
			'The ID of the Webhook Group you want to get',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'webhookGroups.update': z
		.strictObject({
			webhook_group_id: segment.describe(
				'The ID of the Webhook Group you want to update',
			),
			name: z
				.string()
				.describe('The name of the webhook group. This value must be unique.'),
			headers: z
				.array(
					z.looseObject({
						key: z.string().optional().describe('The key for the header.'),
						value: z
							.string()
							.optional()
							.describe('The value associated with the header key.'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'A list of key-value pairs representing headers for the webhook group.',
				),
			notification_emails: z
				.array(z.string())
				.min(1)
				.optional()
				.describe('Notification email list for failure alerts.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'webhooks.create': z.strictObject({
		name: z.string().describe('The name of the webhook.'),
		url: z.url({ protocol: /^https$/ }).describe('An https address.'),
		trigger_object: z
			.enum([
				'event',
				'contact',
				'registrant',
				'speaker',
				'sponsor',
				'session',
				'session_attendance',
				'registrant_line_item',
			])
			.describe('The object that will cause the webhook to trigger.'),
		group_id: id.optional().describe('Identifier for the webhook group.'),
		headers: z
			.array(
				z.looseObject({
					key: z.string().optional().describe('Header key.'),
					value: z.string().optional().describe('Header value.'),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'Headers Swoogo sends along, such as a key your address checks.',
			),
		trigger_on_insert: z
			.boolean()
			.optional()
			.describe('Trigger the webhook when the object is inserted.'),
		trigger_on_update: z
			.boolean()
			.optional()
			.describe('Trigger the webhook when the object is updated.'),
		trigger_on_delete: z
			.boolean()
			.optional()
			.describe('Trigger the webhook when the object is deleted.'),
		public_user: z
			.boolean()
			.optional()
			.describe('Run the webhook for public users.'),
		admin_user: z
			.boolean()
			.optional()
			.describe('Run the webhook for admin users.'),
		api_call: z
			.boolean()
			.optional()
			.describe('Trigger the webhook during an API call.'),
		all_fields: z
			.boolean()
			.optional()
			.describe('Run the webhook for changes to all fields.'),
		any_event: z
			.boolean()
			.optional()
			.describe('Run the webhook for any event.'),
		use_default_fields: z
			.boolean()
			.optional()
			.describe('Use default fields for the webhook.'),
		enabled: z.boolean().describe('Whether it is on.'),
		event_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('List of event IDs to trigger the webhook.'),
		fields: z
			.array(open)
			.min(1)
			.optional()
			.describe('Array of fields to trigger the webhook when changed.'),
		content_type: z
			.enum(['json', 'post'])
			.optional()
			.describe('The content type for webhook payloads.'),
		notes: z.string().optional().describe('Additional notes for the webhook.'),
		post_field_data: z
			.array(z.enum(['id', 'value']))
			.min(1)
			.optional()
			.describe('Fields to include in the webhook POST data.'),
		custom_fields: z
			.array(
				z.looseObject({
					key: z
						.string()
						.optional()
						.describe('Key to identify value on response.'),
					type: z
						.enum([
							'event',
							'contact',
							'registrant',
							'speaker',
							'sponsor',
							'session',
							'session_attendance',
							'registrant_line_item',
						])
						.optional()
						.describe('The object that will cause the webhook to trigger.'),
					value: z.string().optional().describe('Field name.'),
				}),
			)
			.min(1)
			.optional()
			.describe('Custom fields for the webhook (type unspecified).'),
	}),
	'webhooks.delete': z.strictObject({
		webhook_id: segment.describe('The ID of the webhook you want to delete'),
	}),
	'webhooks.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
		expand: z
			.string()
			.optional()
			.describe('Related records to include, with commas between them.'),
		search: z
			.string()
			.optional()
			.describe(
				'Conditions with & between them, such as id>123&status=live. Operators: = != > < >= <=, and words that keep their asterisks: `last_name=*beginswith*Sm`, `*contains*`, `*endswith*`, and `status=*in*confirmed|attended` for one of several.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, from 1. Default: 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, at most 200. Default: 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for the other direction, such as -id.',
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Up to 100 ids with commas between them. Only these records come back.',
			),
	}),
	'webhooks.get': z.strictObject({
		webhook_id: segment.describe('The ID of the webhook you want to get'),
		fields: z
			.string()
			.optional()
			.describe(
				'Fields to return, with commas between them. All standard fields when left out. id is asked for as well.',
			),
	}),
	'webhooks.update': z
		.strictObject({
			webhook_id: segment.describe('The ID of the webhook you want to update'),
			name: z.string().describe('The name of the webhook.'),
			url: z.url({ protocol: /^https$/ }).describe('An https address.'),
			trigger_object: z
				.enum([
					'event',
					'contact',
					'registrant',
					'speaker',
					'sponsor',
					'session',
					'session_attendance',
					'registrant_line_item',
				])
				.describe('The object that will cause the webhook to trigger.'),
			group_id: id.optional().describe('Identifier for the webhook group.'),
			headers: z
				.array(
					z.looseObject({
						key: z.string().optional().describe('Header key.'),
						value: z.string().optional().describe('Header value.'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Headers Swoogo sends along, such as a key your address checks.',
				),
			trigger_on_insert: z
				.boolean()
				.optional()
				.describe('Trigger the webhook when the object is inserted.'),
			trigger_on_update: z
				.boolean()
				.optional()
				.describe('Trigger the webhook when the object is updated.'),
			trigger_on_delete: z
				.boolean()
				.optional()
				.describe('Trigger the webhook when the object is deleted.'),
			public_user: z
				.boolean()
				.optional()
				.describe('Run the webhook for public users.'),
			admin_user: z
				.boolean()
				.optional()
				.describe('Run the webhook for admin users.'),
			api_call: z
				.boolean()
				.optional()
				.describe('Trigger the webhook during an API call.'),
			all_fields: z
				.boolean()
				.optional()
				.describe('Run the webhook for changes to all fields.'),
			any_event: z
				.boolean()
				.optional()
				.describe('Run the webhook for any event.'),
			use_default_fields: z
				.boolean()
				.optional()
				.describe('Use default fields for the webhook.'),
			enabled: z.boolean().optional().describe('Whether it is on.'),
			event_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('List of event IDs to trigger the webhook.'),
			fields: z
				.array(open)
				.min(1)
				.optional()
				.describe('Array of fields to trigger the webhook when changed.'),
			content_type: z
				.enum(['json', 'post'])
				.optional()
				.describe('The content type for webhook payloads.'),
			notes: z
				.string()
				.optional()
				.describe('Additional notes for the webhook.'),
			post_field_data: z
				.array(z.enum(['id', 'value']))
				.min(1)
				.optional()
				.describe('Fields to include in the webhook POST data.'),
			custom_fields: z
				.array(
					z.looseObject({
						key: z
							.string()
							.optional()
							.describe('Key to identify value on response.'),
						type: z
							.enum([
								'event',
								'contact',
								'registrant',
								'speaker',
								'sponsor',
								'session',
								'session_attendance',
								'registrant_line_item',
							])
							.optional()
							.describe('The object that will cause the webhook to trigger.'),
						value: z.string().optional().describe('Field name.'),
					}),
				)
				.min(1)
				.optional()
				.describe('Custom fields for the webhook (type unspecified).'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
};

export const swoogoEndpointOutputSchemas = {
	'registrants.approve': z
		.looseObject({
			id: text,
			registration_status: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.deny': z
		.looseObject({
			id: text,
			registration_status: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakerApplicants.create': z
		.looseObject({
			company: text.nullish(),
			contact_id: text.nullish(),
			created_at: text.nullish(),
			email: text.nullish(),
			event_id: text.nullish(),
			first_name: text.nullish(),
			id: text,
			job_title: text.nullish(),
			last_name: text.nullish(),
			reviewer: flag.nullish(),
			reviewer_role: text.nullish(),
			submitter: flag.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakerApplicants.delete': z.null(),
	'speakerApplicants.list': z.looseObject({
		items: z.array(
			z.looseObject({
				event_id: text.nullish(),
				contact_id: text.nullish(),
				submitter: flag.nullish(),
				reviewer: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				language: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'speakerApplicants.get': z.looseObject({
		company: text.nullish(),
		contact_id: text.nullish(),
		created_at: text.nullish(),
		email: text.nullish(),
		event_id: text.nullish(),
		first_name: text.nullish(),
		id: text,
		job_title: text.nullish(),
		last_name: text.nullish(),
		prefix: text.nullish(),
		reviewer: flag.nullish(),
		reviewer_role: text.nullish(),
		submitter: flag.nullish(),
		updated_at: text.nullish(),
		language: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
	}),
	'speakerApplicants.update': z
		.looseObject({
			company: text.nullish(),
			contact_id: text.nullish(),
			created_at: text.nullish(),
			email: text.nullish(),
			event_id: text.nullish(),
			first_name: text.nullish(),
			id: text,
			job_title: text.nullish(),
			last_name: text.nullish(),
			reviewer: flag.nullish(),
			reviewer_role: text.nullish(),
			submitter: flag.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'submissionReviews.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'submissionReviews.delete': z.null(),
	'submissionReviews.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				submission_name: text.nullish(),
				reviewer_fullName: text.nullish(),
				event_id: text.nullish(),
				reviewer_id: text.nullish(),
				rating: count.nullish(),
				notes: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'submissionReviews.get': z.looseObject({
		id: text,
		submission_name: text.nullish(),
		reviewer_fullName: text.nullish(),
		event_id: text.nullish(),
		reviewer_id: text.nullish(),
		rating: count.nullish(),
		notes: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'submissionReviews.update': done.nullable(),
	'submissions.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'submissions.delete': z.null(),
	'submissions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				admin_short_name: text.nullish(),
				badge_name: text.nullish(),
				capacity: count.nullish(),
				date: text.nullish(),
				description: text.nullish(),
				end_time: text.nullish(),
				event_id: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				notes: text.nullish(),
				session_status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				start_time: text.nullish(),
				timezone: text.nullish(),
				track: open.nullish(),
				use_event_timezone: flag.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'submissions.get': z.looseObject({
		admin_short_name: text.nullish(),
		badge_name: text.nullish(),
		capacity: count.nullish(),
		created_at: text.nullish(),
		date: text.nullish(),
		description: text.nullish(),
		end_time: text.nullish(),
		event_id: text.nullish(),
		id: text,
		name: text.nullish(),
		notes: text.nullish(),
		session_status: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		start_time: text.nullish(),
		timezone: text.nullish(),
		track: open.nullish(),
		updated_at: text.nullish(),
		use_event_timezone: flag.nullish(),
	}),
	'submissions.update': done.nullable(),
	'contactFields.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				attribute: text.nullish(),
				name: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				account_id: text.nullish(),
				created_by: text.nullish(),
				deleted: flag.nullish(),
				event_id: text.nullish(),
				notes: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'contactFields.get': z.looseObject({
		id: text,
		attribute: text.nullish(),
		name: text.nullish(),
		type: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		account_id: text.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		deleted: flag.nullish(),
		event_id: text.nullish(),
		notes: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'contacts.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'contacts.forget': done.nullable(),
	'contacts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				account_id: text.nullish(),
				bio: text.nullish(),
				birth_date: text.nullish(),
				cc_email: text.nullish(),
				company: text.nullish(),
				email: text.nullish(),
				first_name: text.nullish(),
				gender: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				id: text.nullish(),
				job_title: text.nullish(),
				language: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				last_name: text.nullish(),
				middle_name: text.nullish(),
				mobile_phone: text.nullish(),
				notes: text.nullish(),
				prefix: text.nullish(),
				profile_picture: text.nullish(),
				subscribe_status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				suffix: text.nullish(),
				twitter_handle: text.nullish(),
				vat_number: text.nullish(),
				work_phone: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'contacts.get': z.looseObject({
		account_id: text.nullish(),
		bio: text.nullish(),
		birth_date: text.nullish(),
		cc_email: text.nullish(),
		company: text.nullish(),
		created_at: text.nullish(),
		email: text.nullish(),
		first_name: text.nullish(),
		gender: z
			.looseObject({ id: text.nullish(), value: text.nullish() })
			.nullish(),
		id: text,
		job_title: text.nullish(),
		language: text.nullish(),
		last_name: text.nullish(),
		middle_name: text.nullish(),
		mobile_phone: text.nullish(),
		notes: text.nullish(),
		prefix: text.nullish(),
		profile_picture: text.nullish(),
		subscribe_status: text.nullish(),
		suffix: text.nullish(),
		twitter_handle: text.nullish(),
		updated_at: text.nullish(),
		vat_number: text.nullish(),
		work_phone: text.nullish(),
	}),
	'contacts.update': done.nullable(),
	'dataListItems.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'dataListItems.delete': z.null(),
	'dataListItems.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				data_list_id: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'dataListItems.get': z.looseObject({
		account_id: text.nullish(),
		data_list_id: text.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'dataListItems.update': z
		.looseObject({
			account_id: text.nullish(),
			data_list_id: text.nullish(),
			id: text,
			name: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'dataLists.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'dataLists.delete': z.null(),
	'dataLists.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				account_id: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				notes: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'dataLists.get': z.looseObject({
		id: text,
		name: text.nullish(),
		account_id: text.nullish(),
		notes: text.nullish(),
	}),
	'dataLists.update': z
		.looseObject({
			account_id: text.nullish(),
			id: text,
			name: text.nullish(),
			notes: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'discounts.clone': z
		.looseObject({
			id: text,
			parent_id: text.nullish(),
			event_id: text.nullish(),
			code: text.nullish(),
			type: text.nullish(),
			capacity: count.nullish(),
			min_group_size: count.nullish(),
			registrants_per_use: count.nullish(),
			sold_out_message: text.nullish(),
			percentage_discount: count.nullish(),
			absolute_discount: count.nullish(),
			applicable_line_items: z.array(text).nullish(),
			apply_to_all: flag.nullish(),
			custom_fees: z.record(z.string(), z.record(z.string(), text)).nullish(),
			notes: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'discounts.create': z
		.looseObject({
			id: text,
			parent_id: text.nullish(),
			event_id: text.nullish(),
			code: text.nullish(),
			type: text.nullish(),
			capacity: count.nullish(),
			min_group_size: count.nullish(),
			registrants_per_use: count.nullish(),
			sold_out_message: text.nullish(),
			percentage_discount: count.nullish(),
			absolute_discount: count.nullish(),
			applicable_line_items: z.array(text).nullish(),
			apply_to_all: flag.nullish(),
			custom_fees: z.record(z.string(), z.record(z.string(), text)).nullish(),
			notes: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'discounts.delete': z.null(),
	'discounts.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				parent_id: text.nullish(),
				event_id: text.nullish(),
				code: text.nullish(),
				type: text.nullish(),
				capacity: count.nullish(),
				min_group_size: count.nullish(),
				registrants_per_use: count.nullish(),
				sold_out_message: text.nullish(),
				percentage_discount: count.nullish(),
				absolute_discount: count.nullish(),
				applicable_line_items: z.array(text).nullish(),
				apply_to_all: flag.nullish(),
				custom_fees: z.record(z.string(), z.record(z.string(), text)).nullish(),
				notes: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'discounts.get': z.looseObject({
		id: text,
		parent_id: text.nullish(),
		event_id: text.nullish(),
		code: text.nullish(),
		type: text.nullish(),
		capacity: count.nullish(),
		min_group_size: count.nullish(),
		registrants_per_use: count.nullish(),
		sold_out_message: text.nullish(),
		percentage_discount: count.nullish(),
		absolute_discount: count.nullish(),
		applicable_line_items: z.array(text).nullish(),
		apply_to_all: flag.nullish(),
		custom_fees: z.record(z.string(), z.record(z.string(), text)).nullish(),
		notes: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'discounts.update': z
		.looseObject({
			id: text,
			parent_id: text.nullish(),
			event_id: text.nullish(),
			code: text.nullish(),
			type: text.nullish(),
			capacity: count.nullish(),
			min_group_size: count.nullish(),
			registrants_per_use: count.nullish(),
			sold_out_message: text.nullish(),
			percentage_discount: count.nullish(),
			absolute_discount: count.nullish(),
			applicable_line_items: z.array(text).nullish(),
			apply_to_all: flag.nullish(),
			custom_fees: z.record(z.string(), z.record(z.string(), text)).nullish(),
			notes: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'badges.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				created_by: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				notes: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'badges.get': z.looseObject({
		created_at: text.nullish(),
		created_by: text.nullish(),
		id: text,
		name: text.nullish(),
		notes: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'eventFields.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'eventFields.get': z.looseObject({
		id: text,
		attribute: text.nullish(),
		name: text.nullish(),
		s_hint: text.nullish(),
		type: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		visible: flag.nullish(),
		required: flag.nullish(),
		sort: count.nullish(),
		allow_html: flag.nullish(),
		s_url_display_format: text.nullish(),
		s_button_text: text.nullish(),
		s_url_image_id: text.nullish(),
		s_max_links: count.nullish(),
		s_link_collection_fields: open.nullish(),
		choices: open.nullish(),
	}),
	'eventFields.update': done.nullable(),
	'eventFields.delete': z.null(),
	'eventFields.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				attribute: text.nullish(),
				name: text.nullish(),
				s_hint: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				visible: flag.nullish(),
				required: flag.nullish(),
				sort: count.nullish(),
				allow_html: flag.nullish(),
				s_url_display_format: text.nullish(),
				s_button_text: text.nullish(),
				s_url_image_id: text.nullish(),
				s_max_links: count.nullish(),
				s_link_collection_fields: open.nullish(),
				choices: open.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'folders.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				parent_id: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'folders.get': z.looseObject({
		id: text,
		name: text.nullish(),
		parent_id: text.nullish(),
	}),
	'questions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				event_id: text.nullish(),
				page_id: text.nullish(),
				name: text.nullish(),
				public_short_name: text.nullish(),
				admin_short_name: text.nullish(),
				hint: text.nullish(),
				attribute: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				sort: count.nullish(),
				required: flag.nullish(),
				visible: flag.nullish(),
				module: open.nullish(),
				form: open.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'questions.get': z.looseObject({
		attribute: text.nullish(),
		created_at: text.nullish(),
		event_id: text.nullish(),
		id: text,
		name: text.nullish(),
		required: flag.nullish(),
		updated_at: text.nullish(),
		visible: flag.nullish(),
		page_id: text.nullish(),
		public_short_name: text.nullish(),
		admin_short_name: text.nullish(),
		hint: text.nullish(),
		type: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		sort: count.nullish(),
	}),
	'websites.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				account_id: text.nullish(),
				event_id: text.nullish(),
				url: text.nullish(),
				module: open.nullish(),
				theme_id: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'websites.get': z.looseObject({
		account_id: text.nullish(),
		event_id: text.nullish(),
		id: text,
		url: text.nullish(),
		module: open.nullish(),
		theme_id: text.nullish(),
	}),
	'events.clone': done.nullable(),
	'events.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'events.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				capacity: count.nullish(),
				close_date: text.nullish(),
				close_time: text.nullish(),
				created_by: text.nullish(),
				description: text.nullish(),
				domain: text.nullish(),
				end_date: text.nullish(),
				end_time: text.nullish(),
				folder_id: text.nullish(),
				free_event: flag.nullish(),
				hashtag: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				organizer_id: text.nullish(),
				start_date: text.nullish(),
				start_time: text.nullish(),
				status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				target_attendance: count.nullish(),
				timezone: text.nullish(),
				type_id: text.nullish(),
				updated_by: text.nullish(),
				url: text.nullish(),
				webinar_url: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'events.get': z.looseObject({
		capacity: count.nullish(),
		close_date: text.nullish(),
		close_time: text.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		description: text.nullish(),
		domain: text.nullish(),
		end_date: text.nullish(),
		end_time: text.nullish(),
		folder_id: text.nullish(),
		free_event: flag.nullish(),
		hashtag: text.nullish(),
		id: text,
		name: text.nullish(),
		organizer_id: text.nullish(),
		start_date: text.nullish(),
		start_time: text.nullish(),
		status: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		target_attendance: count.nullish(),
		timezone: text.nullish(),
		type_id: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
		url: text.nullish(),
		webinar_url: text.nullish(),
	}),
	'events.update': done.nullable(),
	'events.setDates': done.nullable(),
	'images.getUrl': z.looseObject({
		field: text.nullish(),
		id: text,
		message: text.nullish(),
		status: count.nullish(),
		type: text.nullish(),
		url: text.nullish(),
	}),
	'images.upload': z
		.looseObject({
			message: text.nullish(),
			status: count.nullish(),
			type: text.nullish(),
			id: text,
			field: text.nullish(),
			url: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'images.delete': z.null(),
	'invitationLists.addContact': contactAddedResponseReply
		.refine(saved, 'Not a saved record')
		.nullable(),
	'invitationLists.removeContact': contactRemovedResponseReply
		.refine(saved, 'Not a saved record')
		.nullable(),
	'invitationLists.create': z
		.looseObject({
			id: text,
			name: text.nullish(),
			notes: text.nullish(),
			module: text.nullish(),
			reg_type_id: text.nullish(),
			package_id: text.nullish(),
			cfs_role_id: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'invitationLists.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				notes: text.nullish(),
				module: text.nullish(),
				reg_type_id: text.nullish(),
				package_id: text.nullish(),
				cfs_role_id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		_links: paginationLinksReply.nullish(),
		_meta: paginationMetaReply.nullish(),
	}),
	'invitationLists.listContacts': z.looseObject({
		items: z.array(
			z.looseObject({ contact_id: text.nullish(), status: text.nullish() }),
		),
		_links: paginationLinksReply.nullish(),
		_meta: paginationMetaReply.nullish(),
	}),
	'invitationLists.get': z.looseObject({
		id: text,
		name: text.nullish(),
		notes: text.nullish(),
		module: text.nullish(),
		reg_type_id: text.nullish(),
		package_id: text.nullish(),
		cfs_role_id: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'invitationLists.update': z
		.looseObject({
			id: text,
			name: text.nullish(),
			notes: text.nullish(),
			module: text.nullish(),
			reg_type_id: text.nullish(),
			package_id: text.nullish(),
			cfs_role_id: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'packages.getFee': z.looseObject({
		id: text.nullish(),
		session_id: text.nullish(),
		package_id: text.nullish(),
		price: text.nullish(),
		conditional_prices: z.record(z.string(), text).nullish(),
	}),
	'packages.setFee': z
		.looseObject({
			id: text.nullish(),
			session_id: text.nullish(),
			package_id: text.nullish(),
			price: text.nullish(),
			conditional_prices: z.record(z.string(), text).nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'packages.removeFee': z
		.looseObject({
			id: text.nullish(),
			session_id: text.nullish(),
			package_id: text.nullish(),
			price: text.nullish(),
			conditional_prices: map.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'packages.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'packages.delete': z.null(),
	'packages.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				public_short_name: text.nullish(),
				admin_short_name: text.nullish(),
				description: text.nullish(),
				capacity: count.nullish(),
				sold_out_message: text.nullish(),
				min_group_size: count.nullish(),
				max_group_size: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				fees: z
					.looseObject({
						id: text.nullish(),
						package_id: text.nullish(),
						price: count.nullish(),
						conditional_prices: map.nullish(),
					})
					.nullish(),
				earlyBirds: z
					.looseObject({
						type: text.nullish(),
						price: count.nullish(),
						registrations: count.nullish(),
						items: z
							.array(
								z.looseObject({
									price: count.nullish(),
									date: text.nullish(),
									conditional_fees: map.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				translations: z
					.record(z.string(), z.record(z.string(), text))
					.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'packages.get': z.looseObject({
		admin_short_name: text.nullish(),
		capacity: open.nullish(),
		created_at: text.nullish(),
		description: text.nullish(),
		id: text,
		max_group_size: open.nullish(),
		min_group_size: open.nullish(),
		name: text.nullish(),
		public_short_name: text.nullish(),
		sold_out_message: text.nullish(),
		updated_at: text.nullish(),
	}),
	'packages.update': z
		.looseObject({
			admin_short_name: text.nullish(),
			capacity: text.nullish(),
			created_at: text.nullish(),
			description: open.nullish(),
			id: text,
			max_group_size: open.nullish(),
			min_group_size: open.nullish(),
			name: text.nullish(),
			public_short_name: text.nullish(),
			sold_out_message: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'pages.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				parent_id: text.nullish(),
				event_id: text.nullish(),
				event_website_id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				fullUrl: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				sort: count.nullish(),
				icon: open.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'pages.get': z.looseObject({
		created_at: text.nullish(),
		event_id: text.nullish(),
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		type: text.nullish(),
		updated_at: text.nullish(),
		parent_id: text.nullish(),
		event_website_id: text.nullish(),
		fullUrl: text.nullish(),
		sort: count.nullish(),
		icon: open.nullish(),
	}),
	'registrants.addToGroup': z
		.looseObject({
			id: text,
			group_id: text.nullish(),
			event_id: text.nullish(),
			reg_type_id: z
				.looseObject({ id: text.nullish(), value: text.nullish() })
				.nullish(),
			package_id: text.nullish(),
			discount_code: text.nullish(),
			vat_number: text.nullish(),
			first_name: text.nullish(),
			email: text.nullish(),
			sq_406: z
				.array(z.looseObject({ id: text.nullish(), value: text.nullish() }))
				.nullish(),
			bio: text.nullish(),
			last_name: text.nullish(),
			company: text.nullish(),
			job_title: text.nullish(),
			mobile_phone: text.nullish(),
			profile_picture: text.nullish(),
			contact_id: text.nullish(),
			session_ids: z.array(text).nullish(),
			waitlisted_session_ids: z.array(text).nullish(),
			notes: text.nullish(),
			reference: text.nullish(),
			ip_address: text.nullish(),
			individual_net: text.nullish(),
			individual_tax: text.nullish(),
			individual_tax_2: text.nullish(),
			individual_gross: text.nullish(),
			group_net: count.nullish(),
			group_tax: count.nullish(),
			group_tax_2: count.nullish(),
			group_gross: count.nullish(),
			group_paid: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			registered_at: text.nullish(),
			cancelled_at: text.nullish(),
			checked_in_at: text.nullish(),
			ext_token: text.nullish(),
			secure_id: text.nullish(),
			timezone: text.nullish(),
			registration_status: text.nullish(),
			language: text.nullish(),
			payment_method: text.nullish(),
			po_number: text.nullish(),
			payment_status: z
				.looseObject({ id: text.nullish(), value: text.nullish() })
				.nullish(),
			group_balance_due: count.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.removeFromGroup': z
		.looseObject({
			id: text,
			group_id: text.nullish(),
			event_id: text.nullish(),
			reg_type_id: z
				.looseObject({ id: text.nullish(), value: text.nullish() })
				.nullish(),
			package_id: text.nullish(),
			discount_code: text.nullish(),
			vat_number: text.nullish(),
			first_name: text.nullish(),
			email: text.nullish(),
			sq_406: z
				.array(z.looseObject({ id: text.nullish(), value: text.nullish() }))
				.nullish(),
			bio: text.nullish(),
			last_name: text.nullish(),
			company: text.nullish(),
			job_title: text.nullish(),
			mobile_phone: text.nullish(),
			profile_picture: text.nullish(),
			contact_id: text.nullish(),
			session_ids: z.array(text).nullish(),
			waitlisted_session_ids: z.array(text).nullish(),
			notes: text.nullish(),
			reference: text.nullish(),
			ip_address: text.nullish(),
			individual_net: text.nullish(),
			individual_tax: text.nullish(),
			individual_tax_2: text.nullish(),
			individual_gross: text.nullish(),
			group_net: count.nullish(),
			group_tax: count.nullish(),
			group_tax_2: count.nullish(),
			group_gross: count.nullish(),
			group_paid: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			registered_at: text.nullish(),
			cancelled_at: text.nullish(),
			checked_in_at: text.nullish(),
			ext_token: text.nullish(),
			secure_id: text.nullish(),
			timezone: text.nullish(),
			registration_status: text.nullish(),
			language: text.nullish(),
			payment_method: text.nullish(),
			po_number: text.nullish(),
			payment_status: z
				.looseObject({ id: text.nullish(), value: text.nullish() })
				.nullish(),
			group_balance_due: count.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'lineItems.listChanges': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				registrant_id: text.nullish(),
				object: open.nullish(),
				object_id: text.nullish(),
				group_id: text.nullish(),
				net: count.nullish(),
				tax: count.nullish(),
				tax_rate: count.nullish(),
				gross: count.nullish(),
				datetime: text.nullish(),
				full_price_net: count.nullish(),
				full_price_gross: count.nullish(),
				question_id: text.nullish(),
				quantity: count.nullish(),
				status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'lineItems.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				registrant_id: text.nullish(),
				object: open.nullish(),
				object_id: text.nullish(),
				group_id: text.nullish(),
				net: count.nullish(),
				tax: count.nullish(),
				tax_rate: count.nullish(),
				gross: count.nullish(),
				datetime: text.nullish(),
				full_price_net: count.nullish(),
				full_price_gross: count.nullish(),
				question_id: text.nullish(),
				quantity: count.nullish(),
				status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'registrants.addToWaitlist': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.removeFromWaitlist': z.null(),
	'registrants.checkSession': z.looseObject({ success: flag }),
	'registrants.addSession': z
		.looseObject({ success: flag })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.removeSession': z.null(),
	'registrationTypes.create': z
		.looseObject({
			admin_short_name: open.nullish(),
			capacity: text.nullish(),
			created_at: text.nullish(),
			description: open.nullish(),
			exclude_from_event_capacity: flag.nullish(),
			id: text,
			max_group_size: open.nullish(),
			min_group_size: open.nullish(),
			name: text.nullish(),
			public_short_name: open.nullish(),
			sold_out_message: open.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrationTypes.delete': z.null(),
	'registrationTypes.list': z.looseObject({
		_links: z
			.looseObject({ self: z.looseObject({ href: text.nullish() }).nullish() })
			.nullish(),
		_meta: z
			.looseObject({
				currentPage: count.nullish(),
				pageCount: count.nullish(),
				perPage: count.nullish(),
				totalCount: count.nullish(),
			})
			.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				public_short_name: text.nullish(),
				admin_short_name: text.nullish(),
				description: text.nullish(),
				capacity: count.nullish(),
				exclude_from_event_capacity: flag.nullish(),
				sold_out_message: text.nullish(),
				min_group_size: open.nullish(),
				max_group_size: open.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'registrationTypes.get': z.looseObject({
		admin_short_name: text.nullish(),
		capacity: count.nullish(),
		exclude_from_event_capacity: flag.nullish(),
		created_at: text.nullish(),
		description: text.nullish(),
		id: text,
		max_group_size: open.nullish(),
		min_group_size: open.nullish(),
		name: text.nullish(),
		public_short_name: text.nullish(),
		sold_out_message: text.nullish(),
		updated_at: text.nullish(),
	}),
	'registrationTypes.update': z
		.looseObject({
			admin_short_name: text.nullish(),
			capacity: text.nullish(),
			created_at: text.nullish(),
			description: open.nullish(),
			exclude_from_event_capacity: flag.nullish(),
			id: text,
			max_group_size: open.nullish(),
			min_group_size: open.nullish(),
			name: text.nullish(),
			public_short_name: text.nullish(),
			sold_out_message: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.checkIn': z
		.looseObject({
			id: text,
			status: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.createPrefilledLink': z
		.looseObject({
			event_id: text.nullish(),
			id: text,
			token: text.nullish(),
			url: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.sendEmail': done.nullable(),
	'registrants.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				event_id: text.nullish(),
				group_id: text.nullish(),
				reg_type_id: text.nullish(),
				package_id: text.nullish(),
				discount_code: text.nullish(),
				email: text.nullish(),
				prefix: text.nullish(),
				first_name: text.nullish(),
				middle_name: text.nullish(),
				last_name: text.nullish(),
				suffix: text.nullish(),
				company: text.nullish(),
				job_title: text.nullish(),
				work_phone: text.nullish(),
				mobile_phone: text.nullish(),
				profile_picture: text.nullish(),
				twitter_handle: text.nullish(),
				gender: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				birth_date: text.nullish(),
				cc_email: text.nullish(),
				bio: text.nullish(),
				vat_number: text.nullish(),
				contact_id: text.nullish(),
				session_ids: open.nullish(),
				waitlisted_session_ids: open.nullish(),
				notes: text.nullish(),
				reference: text.nullish(),
				ip_address: text.nullish(),
				individual_net: count.nullish(),
				individual_tax: count.nullish(),
				individual_gross: count.nullish(),
				group_net: count.nullish(),
				group_tax: count.nullish(),
				group_gross: count.nullish(),
				group_paid: count.nullish(),
				registered_at: text.nullish(),
				cancelled_at: text.nullish(),
				checked_in_at: text.nullish(),
				timezone: text.nullish(),
				registration_status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				language: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				payment_method: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				po_number: text.nullish(),
				group_balance_due: count.nullish(),
				payment_status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'registrants.get': z.looseObject({
		bio: text.nullish(),
		birth_date: text.nullish(),
		cc_email: text.nullish(),
		company: text.nullish(),
		created_at: text.nullish(),
		email: text.nullish(),
		event_id: text.nullish(),
		first_name: text.nullish(),
		gender: z
			.looseObject({ id: text.nullish(), value: text.nullish() })
			.nullish(),
		id: text,
		job_title: text.nullish(),
		last_name: text.nullish(),
		middle_name: text.nullish(),
		mobile_phone: text.nullish(),
		prefix: text.nullish(),
		profile_picture: text.nullish(),
		suffix: text.nullish(),
		twitter_handle: text.nullish(),
		updated_at: text.nullish(),
		work_phone: text.nullish(),
		group_id: text.nullish(),
		reg_type_id: text.nullish(),
		package_id: text.nullish(),
		discount_code: text.nullish(),
		vat_number: text.nullish(),
		contact_id: text.nullish(),
		session_ids: open.nullish(),
		waitlisted_session_ids: open.nullish(),
		notes: text.nullish(),
		reference: text.nullish(),
		ip_address: text.nullish(),
		individual_net: count.nullish(),
		individual_tax: count.nullish(),
		individual_gross: count.nullish(),
		group_net: count.nullish(),
		group_tax: count.nullish(),
		group_gross: count.nullish(),
		group_paid: count.nullish(),
		registered_at: text.nullish(),
		cancelled_at: text.nullish(),
		checked_in_at: text.nullish(),
		timezone: text.nullish(),
		registration_status: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		language: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		payment_method: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
		po_number: text.nullish(),
		group_balance_due: count.nullish(),
		payment_status: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), value: text.nullish() }),
			])
			.nullish(),
	}),
	'registrants.update': z
		.looseObject({
			bio: text.nullish(),
			birth_date: text.nullish(),
			cancelled_at: open.nullish(),
			cc_email: text.nullish(),
			checked_in_at: open.nullish(),
			company: text.nullish(),
			created_at: text.nullish(),
			email: text.nullish(),
			event_id: text.nullish(),
			ext_token: text.nullish(),
			first_name: text.nullish(),
			gender: z
				.looseObject({ id: open.nullish(), value: open.nullish() })
				.nullish(),
			group_balance_due: count.nullish(),
			group_gross: text.nullish(),
			group_id: text.nullish(),
			group_net: text.nullish(),
			group_paid: text.nullish(),
			group_tax: text.nullish(),
			h_check_out: text.nullish(),
			id: text,
			individual_gross: text.nullish(),
			individual_net: text.nullish(),
			individual_tax: text.nullish(),
			ip_address: text.nullish(),
			job_title: text.nullish(),
			last_name: text.nullish(),
			middle_name: text.nullish(),
			mobile_phone: text.nullish(),
			notes: open.nullish(),
			prefix: text.nullish(),
			profile_picture: text.nullish(),
			reference: open.nullish(),
			registration_status: text.nullish(),
			session_ids: z.array(text).nullish(),
			suffix: text.nullish(),
			twitter_handle: text.nullish(),
			updated_at: text.nullish(),
			work_phone: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'registrants.setRegistration': z
		.looseObject({
			bio: text.nullish(),
			birth_date: text.nullish(),
			cancelled_at: open.nullish(),
			cc_email: text.nullish(),
			checked_in_at: open.nullish(),
			company: text.nullish(),
			created_at: text.nullish(),
			email: text.nullish(),
			event_id: text.nullish(),
			ext_token: text.nullish(),
			first_name: text.nullish(),
			gender: z
				.looseObject({ id: open.nullish(), value: open.nullish() })
				.nullish(),
			group_balance_due: count.nullish(),
			group_gross: text.nullish(),
			group_id: text.nullish(),
			group_net: text.nullish(),
			group_paid: text.nullish(),
			group_tax: text.nullish(),
			h_check_out: text.nullish(),
			id: text,
			individual_gross: text.nullish(),
			individual_net: text.nullish(),
			individual_tax: text.nullish(),
			ip_address: text.nullish(),
			job_title: text.nullish(),
			last_name: text.nullish(),
			middle_name: text.nullish(),
			mobile_phone: text.nullish(),
			notes: open.nullish(),
			prefix: text.nullish(),
			profile_picture: text.nullish(),
			reference: open.nullish(),
			registration_status: text.nullish(),
			session_ids: z.array(text).nullish(),
			suffix: text.nullish(),
			twitter_handle: text.nullish(),
			updated_at: text.nullish(),
			work_phone: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'audits.listRegistrantSessions': z.looseObject({
		items: z.array(
			z.looseObject({
				registrant_id: text.nullish(),
				group_id: text.nullish(),
				full_name: text.nullish(),
				email: text.nullish(),
				type: text.nullish(),
				session_ids: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'audits.listSessions': z.looseObject({
		items: z.array(
			z.looseObject({
				registrant_id: text.nullish(),
				group_id: text.nullish(),
				full_name: text.nullish(),
				email: text.nullish(),
				type: text.nullish(),
				session_ids: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'audits.listRegistrations': z.looseObject({
		items: z.array(
			z.looseObject({
				registrant_id: text.nullish(),
				group_id: text.nullish(),
				full_name: text.nullish(),
				email: text.nullish(),
				registration_status: text.nullish(),
				session_ids: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'attendance.create': z
		.looseObject({
			id: text,
			session_id: text.nullish(),
			registrant_id: text.nullish(),
			waiting_room_date: text.nullish(),
			check_in_date: text.nullish(),
			check_out_date: text.nullish(),
			duration: text.nullish(),
			on_demand_date: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'attendance.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				session_id: text.nullish(),
				registrant_id: text.nullish(),
				waiting_room_date: text.nullish(),
				check_in_date: text.nullish(),
				check_out_date: text.nullish(),
				duration: count.nullish(),
				on_demand_date: text.nullish(),
				physical_arrived_at: text.nullish(),
				virtual_arrived_at: text.nullish(),
				virtual_departed_at: text.nullish(),
				virtual_duration: count.nullish(),
				has_physical_checkin: flag.nullish(),
				has_virtual_checkin: flag.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'attendance.get': z.looseObject({
		id: text,
		session_id: text.nullish(),
		registrant_id: text.nullish(),
		waiting_room_date: text.nullish(),
		check_in_date: text.nullish(),
		check_out_date: text.nullish(),
		duration: count.nullish(),
		on_demand_date: text.nullish(),
		physical_arrived_at: text.nullish(),
		virtual_arrived_at: text.nullish(),
		virtual_departed_at: text.nullish(),
		virtual_duration: count.nullish(),
		has_physical_checkin: flag.nullish(),
		has_virtual_checkin: flag.nullish(),
	}),
	'attendance.update': z
		.looseObject({
			id: text,
			session_id: text.nullish(),
			registrant_id: text.nullish(),
			waiting_room_date: text.nullish(),
			check_in_date: text.nullish(),
			check_out_date: text.nullish(),
			duration: text.nullish(),
			on_demand_date: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessions.getFee': z.looseObject({
		id: text.nullish(),
		session_id: text.nullish(),
		package_id: text.nullish(),
		price: text.nullish(),
		conditional_prices: z.record(z.string(), text).nullish(),
	}),
	'sessions.setFee': z
		.looseObject({
			id: text.nullish(),
			session_id: text.nullish(),
			package_id: text.nullish(),
			price: text.nullish(),
			conditional_prices: z.record(z.string(), text).nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessions.removeFee': z
		.looseObject({
			id: text.nullish(),
			session_id: text.nullish(),
			package_id: text.nullish(),
			price: text.nullish(),
			conditional_prices: map.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessionFields.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessionFields.get': z.looseObject({
		allow_html: flag.nullish(),
		attribute: text.nullish(),
		choices: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					sort: count.nullish(),
				}),
			)
			.nullish(),
		id: text,
		name: text.nullish(),
		required: flag.nullish(),
		settings: open.nullish(),
		sort: count.nullish(),
		type: text.nullish(),
		visible: flag.nullish(),
		s_hint: text.nullish(),
		s_url_display_format: text.nullish(),
		s_button_text: text.nullish(),
		s_url_image_id: text.nullish(),
		s_max_links: count.nullish(),
		s_link_collection_fields: open.nullish(),
	}),
	'sessionFields.update': z
		.looseObject({
			allow_html: flag.nullish(),
			attribute: text.nullish(),
			choices: z
				.array(
					z.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						sort: count.nullish(),
					}),
				)
				.nullish(),
			id: text,
			name: text.nullish(),
			required: flag.nullish(),
			settings: open.nullish(),
			sort: count.nullish(),
			type: text.nullish(),
			visible: flag.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessionFields.delete': z.null(),
	'sessionFields.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				attribute: text.nullish(),
				name: text.nullish(),
				s_hint: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				visible: flag.nullish(),
				required: flag.nullish(),
				sort: count.nullish(),
				allow_html: flag.nullish(),
				s_url_display_format: text.nullish(),
				s_button_text: text.nullish(),
				s_url_image_id: text.nullish(),
				s_max_links: count.nullish(),
				s_link_collection_fields: open.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sessionLocations.create': z
		.looseObject({
			id: text,
			name: text.nullish(),
			capacity: count.nullish(),
			color: text.nullish(),
			use_event_address: flag.nullish(),
			created_by: count.nullish(),
			created_at: text.nullish(),
			updated_by: count.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessionLocations.delete': z.null(),
	'sessionLocations.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				capacity: count.nullish(),
				color: text.nullish(),
				use_event_address: flag.nullish(),
				created_by: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sessionLocations.get': z.looseObject({
		id: text,
		name: text.nullish(),
		capacity: count.nullish(),
		color: text.nullish(),
		use_event_address: flag.nullish(),
		created_by: text.nullish(),
		created_at: text.nullish(),
		updated_by: text.nullish(),
		updated_at: text.nullish(),
	}),
	'sessionLocations.update': done.nullable(),
	'scans.create': z
		.looseObject({
			id: text,
			event_id: text.nullish(),
			registrant_id: text.nullish(),
			type: text.nullish(),
			created_by: count.nullish(),
			created_at: text.nullish(),
			scan_id: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'scans.delete': z.null(),
	'scans.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				event_id: text.nullish(),
				registrant_id: text.nullish(),
				scan_id: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sessions.create': z
		.looseObject({
			id: text,
			event_id: text.nullish(),
			name: text.nullish(),
			admin_short_name: text.nullish(),
			badge_name: text.nullish(),
			description: text.nullish(),
			date: text.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			use_event_timezone: flag.nullish(),
			timezone: text.nullish(),
			capacity: count.nullish(),
			location_id: text.nullish(),
			track_id: text.nullish(),
			webinar_url: text.nullish(),
			sold_out_message: text.nullish(),
			secure_id: text.nullish(),
			session_status: text.nullish(),
			locked_when_saved: flag.nullish(),
			selection_control: text.nullish(),
			selected_by_default: flag.nullish(),
			prevent_session_conflicts: flag.nullish(),
			custom_fields: map.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessions.delete': z.null(),
	'sessions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				event_id: text.nullish(),
				name: text.nullish(),
				admin_short_name: text.nullish(),
				badge_name: text.nullish(),
				description: text.nullish(),
				date: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				times_with_timezone: text.nullish(),
				use_event_timezone: flag.nullish(),
				timezone: text.nullish(),
				capacity: count.nullish(),
				notes: open.nullish(),
				location: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), name: text.nullish() }),
					])
					.nullish(),
				location_id: text.nullish(),
				track: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), name: text.nullish() }),
					])
					.nullish(),
				track_id: text.nullish(),
				session_included: flag.nullish(),
				locked_when_saved: flag.nullish(),
				selected_by_default: flag.nullish(),
				prevent_session_conflicts: flag.nullish(),
				session_status: text.nullish(),
				webinar_url: text.nullish(),
				direct_link: text.nullish(),
				virtual_link: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				type_id: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sessions.get': z.looseObject({
		id: text,
		event_id: text.nullish(),
		name: text.nullish(),
		admin_short_name: text.nullish(),
		badge_name: text.nullish(),
		description: text.nullish(),
		date: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		use_event_timezone: flag.nullish(),
		timezone: text.nullish(),
		capacity: count.nullish(),
		location_id: text.nullish(),
		track_id: text.nullish(),
		webinar_url: text.nullish(),
		sold_out_message: text.nullish(),
		secure_id: text.nullish(),
		session_status: text.nullish(),
		locked_when_saved: flag.nullish(),
		selection_control: text.nullish(),
		selected_by_default: flag.nullish(),
		prevent_session_conflicts: flag.nullish(),
		custom_fields: map.nullish(),
		times_with_timezone: text.nullish(),
		notes: open.nullish(),
		location: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), name: text.nullish() }),
			])
			.nullish(),
		track: z
			.union([
				text,
				z.looseObject({ id: text.nullish(), name: text.nullish() }),
			])
			.nullish(),
		session_included: flag.nullish(),
		type_id: text.nullish(),
		direct_link: text.nullish(),
		virtual_link: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'sessions.update': z
		.looseObject({
			id: text,
			event_id: text.nullish(),
			name: text.nullish(),
			admin_short_name: text.nullish(),
			badge_name: text.nullish(),
			description: text.nullish(),
			date: text.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			use_event_timezone: flag.nullish(),
			timezone: text.nullish(),
			capacity: count.nullish(),
			location_id: text.nullish(),
			track_id: text.nullish(),
			webinar_url: text.nullish(),
			sold_out_message: text.nullish(),
			secure_id: text.nullish(),
			session_status: text.nullish(),
			locked_when_saved: flag.nullish(),
			selection_control: text.nullish(),
			selected_by_default: flag.nullish(),
			prevent_session_conflicts: flag.nullish(),
			custom_fields: map.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sessions.setSchedule': z
		.looseObject({
			id: text,
			event_id: text.nullish(),
			name: text.nullish(),
			admin_short_name: text.nullish(),
			badge_name: text.nullish(),
			description: text.nullish(),
			date: text.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			use_event_timezone: flag.nullish(),
			timezone: text.nullish(),
			capacity: count.nullish(),
			location_id: text.nullish(),
			track_id: text.nullish(),
			webinar_url: text.nullish(),
			sold_out_message: text.nullish(),
			secure_id: text.nullish(),
			session_status: text.nullish(),
			locked_when_saved: flag.nullish(),
			selection_control: text.nullish(),
			selected_by_default: flag.nullish(),
			prevent_session_conflicts: flag.nullish(),
			custom_fields: map.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakers.addSessions': z
		.looseObject({
			id: text,
			event_id: text.nullish(),
			contact_id: text.nullish(),
			cfs_speaker: flag.nullish(),
			email: text.nullish(),
			bio: text.nullish(),
			first_name: text.nullish(),
			prefix: text.nullish(),
			last_name: text.nullish(),
			company: text.nullish(),
			middle_name: text.nullish(),
			job_title: text.nullish(),
			work_phone: text.nullish(),
			mobile_phone: text.nullish(),
			suffix: text.nullish(),
			profile_picture: text.nullish(),
			twitter_handle: text.nullish(),
			gender: z
				.looseObject({ id: text.nullish(), value: text.nullish() })
				.nullish(),
			birth_date: text.nullish(),
			cc_email: text.nullish(),
			vat_number: text.nullish(),
			created_at: text.nullish(),
			direct_link: text.nullish(),
			updated_at: text.nullish(),
			event_sort: count.nullish(),
			sessions: z
				.array(
					z.looseObject({
						id: text.nullish(),
						event_id: text.nullish(),
						name: text.nullish(),
						admin_short_name: text.nullish(),
						badge_name: text.nullish(),
						description: text.nullish(),
						date: text.nullish(),
						start_time: text.nullish(),
						end_time: text.nullish(),
						times_with_timezone: text.nullish(),
						use_event_timezone: flag.nullish(),
						timezone: text.nullish(),
						capacity: count.nullish(),
						notes: text.nullish(),
						location: text.nullish(),
						location_id: text.nullish(),
						track: text.nullish(),
						track_id: text.nullish(),
						session_included: flag.nullish(),
						locked_when_saved: flag.nullish(),
						selected_by_default: flag.nullish(),
						prevent_session_conflicts: flag.nullish(),
						session_status: text.nullish(),
						type_id: text.nullish(),
						webinar_url: text.nullish(),
						direct_link: text.nullish(),
						virtual_link: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					}),
				)
				.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakers.removeSession': z
		.looseObject({
			bio: text.nullish(),
			birth_date: text.nullish(),
			c_127: z
				.looseObject({ id: text.nullish(), value: open.nullish() })
				.nullish(),
			c_142: text.nullish(),
			c_148: z
				.array(z.looseObject({ id: text.nullish(), value: text.nullish() }))
				.nullish(),
			c_158: text.nullish(),
			c_197: text.nullish(),
			c_209: z.array(open).nullish(),
			c_693: text.nullish(),
			c_694: text.nullish(),
			c_696: text.nullish(),
			c_699: text.nullish(),
			cc_email: text.nullish(),
			company: text.nullish(),
			created_at: text.nullish(),
			direct_link: text.nullish(),
			email: text.nullish(),
			event_id: text.nullish(),
			first_name: text.nullish(),
			gender: z
				.looseObject({ id: open.nullish(), value: open.nullish() })
				.nullish(),
			id: text,
			job_title: text.nullish(),
			last_name: text.nullish(),
			middle_name: text.nullish(),
			mobile_phone: text.nullish(),
			prefix: text.nullish(),
			profile_picture: text.nullish(),
			sessions: z
				.array(
					z.looseObject({
						badge_name: text.nullish(),
						c_22: text.nullish(),
						c_38: text.nullish(),
						c_39: text.nullish(),
						c_40: text.nullish(),
						c_44: z
							.array(
								z.looseObject({ id: text.nullish(), value: text.nullish() }),
							)
							.nullish(),
						c_49: text.nullish(),
						c_53: text.nullish(),
						c_54: text.nullish(),
						c_55: text.nullish(),
						c_56: text.nullish(),
						c_57: z
							.looseObject({ id: text.nullish(), value: open.nullish() })
							.nullish(),
						capacity: count.nullish(),
						created_at: text.nullish(),
						date: text.nullish(),
						description: text.nullish(),
						direct_link: text.nullish(),
						end_time: text.nullish(),
						event_id: text.nullish(),
						id: text.nullish(),
						location: text.nullish(),
						name: text.nullish(),
						notes: open.nullish(),
						session_included: flag.nullish(),
						start_time: text.nullish(),
						timezone: text.nullish(),
						track: text.nullish(),
						type_id: z
							.looseObject({ id: text.nullish(), value: text.nullish() })
							.nullish(),
						updated_at: text.nullish(),
						use_event_timezone: flag.nullish(),
						webinar_url: open.nullish(),
					}),
				)
				.nullish(),
			suffix: text.nullish(),
			twitter_handle: text.nullish(),
			updated_at: text.nullish(),
			work_phone: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakers.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'speakers.delete': z.null(),
	'speakers.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				company: text.nullish(),
				bio: open.nullish(),
				email: text.nullish(),
				event_id: text.nullish(),
				job_title: open.nullish(),
				profile_picture: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'speakers.get': z.looseObject({
		bio: open.nullish(),
		company: text.nullish(),
		created_at: text.nullish(),
		email: text.nullish(),
		event_id: text.nullish(),
		first_name: text.nullish(),
		id: text,
		job_title: open.nullish(),
		last_name: text.nullish(),
		profile_picture: text.nullish(),
		updated_at: text.nullish(),
	}),
	'sponsorVisits.list': z.looseObject({
		items: z.array(
			z.looseObject({ created_at: text.nullish(), updated_at: text.nullish() }),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sponsorVisits.get': z.looseObject({
		sponsor_id: text.nullish(),
		registrant_id: text.nullish(),
		waiting_room_date: text.nullish(),
		check_in_date: text.nullish(),
		check_out_date: text.nullish(),
		duration: count.nullish(),
		on_demand_date: text.nullish(),
	}),
	'sponsorFields.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sponsorFields.get': z.looseObject({
		allow_html: flag.nullish(),
		attribute: text.nullish(),
		choices: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					sort: count.nullish(),
				}),
			)
			.nullish(),
		id: text,
		name: text.nullish(),
		required: flag.nullish(),
		settings: open.nullish(),
		sort: count.nullish(),
		type: text.nullish(),
		visible: flag.nullish(),
		s_hint: text.nullish(),
		s_url_display_format: text.nullish(),
		s_button_text: text.nullish(),
		s_url_image_id: text.nullish(),
		s_max_links: count.nullish(),
		s_link_collection_fields: open.nullish(),
	}),
	'sponsorFields.update': z
		.looseObject({
			allow_html: flag.nullish(),
			attribute: text.nullish(),
			choices: z
				.array(
					z.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						sort: count.nullish(),
					}),
				)
				.nullish(),
			id: text,
			name: text.nullish(),
			required: flag.nullish(),
			settings: open.nullish(),
			sort: count.nullish(),
			type: text.nullish(),
			visible: flag.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sponsorFields.delete': z.null(),
	'sponsorFields.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				attribute: text.nullish(),
				name: text.nullish(),
				s_hint: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				visible: flag.nullish(),
				required: flag.nullish(),
				sort: count.nullish(),
				allow_html: flag.nullish(),
				s_url_display_format: text.nullish(),
				s_button_text: text.nullish(),
				s_url_image_id: text.nullish(),
				s_max_links: count.nullish(),
				s_link_collection_fields: open.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sponsors.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'sponsors.delete': z.null(),
	'sponsors.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				event_id: text.nullish(),
				name: text.nullish(),
				website: open.nullish(),
				description: text.nullish(),
				logo_id: open.nullish(),
				level: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				webinar_url: text.nullish(),
				video_url: text.nullish(),
				notes: open.nullish(),
				direct_link: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'sponsors.get': z.looseObject({
		created_at: text.nullish(),
		description: text.nullish(),
		event_id: text.nullish(),
		id: text,
		level: z
			.looseObject({ id: text.nullish(), value: text.nullish() })
			.nullish(),
		logo_id: open.nullish(),
		name: text.nullish(),
		notes: open.nullish(),
		updated_at: text.nullish(),
		website: open.nullish(),
		webinar_url: text.nullish(),
		video_url: text.nullish(),
		direct_link: text.nullish(),
	}),
	'sponsors.update': z
		.looseObject({
			created_at: text.nullish(),
			description: open.nullish(),
			direct_link: text.nullish(),
			event_id: text.nullish(),
			id: text,
			level: z
				.looseObject({ id: open.nullish(), value: open.nullish() })
				.nullish(),
			logo_id: text.nullish(),
			name: text.nullish(),
			notes: open.nullish(),
			updated_at: text.nullish(),
			webinar_url: open.nullish(),
			website: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'surveys.listQuestions': z.looseObject({
		items: z.array(surveyQuestionReply),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'surveys.listResponses': z.looseObject({
		items: z.array(surveyResponseReply),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'surveys.list': z.looseObject({
		items: z.array(surveyReply),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'surveys.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		level: text.nullish(),
		target: text.nullish(),
		status: text.nullish(),
		event_id: text.nullish(),
		account_id: text.nullish(),
		open_date: text.nullish(),
		open_time: text.nullish(),
		close_date: text.nullish(),
		close_time: text.nullish(),
		opens_at: text.nullish(),
		closes_at: text.nullish(),
		accepting_responses: flag.nullish(),
		one_response_per_respondent: flag.nullish(),
		allow_edit: flag.nullish(),
		anonymous_responses: text.nullish(),
		thank_you_message: text.nullish(),
		not_open_message: text.nullish(),
		closed_message: text.nullish(),
		url: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		questions: z.array(surveyQuestionReply).nullish(),
		schedules: z.array(surveyEventScheduleReply).nullish(),
		session_schedules: z.array(surveySessionScheduleReply).nullish(),
	}),
	'surveys.getResults': surveyResultsReply,
	'surveys.compareSessions': surveySessionComparisonReply,
	'tracks.create': z
		.looseObject({ created_at: text.nullish(), updated_at: text.nullish() })
		.refine(saved, 'Not a saved record')
		.nullable(),
	'tracks.delete': z.null(),
	'tracks.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				color: text.nullish(),
				created_by: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'tracks.get': z.looseObject({
		id: text,
		name: text.nullish(),
		color: text.nullish(),
		created_by: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'tracks.update': done.nullable(),
	'transactions.create': z
		.looseObject({
			registrant_id: text.nullish(),
			type: text.nullish(),
			datetime: text.nullish(),
			status: text.nullish(),
			amount: count.nullish(),
			notes: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.refine(saved, 'Not a saved record')
		.nullable(),
	'transactions.delete': z.null(),
	'transactions.list': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: text.nullish(),
				updated_at: text.nullish(),
				moneybird_invoices: z.array(transactionMoneybirdInvoiceReply).nullish(),
				id: text.nullish(),
				registrant_id: text.nullish(),
				type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				datetime: text.nullish(),
				status: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				amount: text.nullish(),
				created_by: count.nullish(),
				updated_by: count.nullish(),
				card_type: z
					.union([
						text,
						z.looseObject({ id: text.nullish(), value: text.nullish() }),
					])
					.nullish(),
				name_on_card: text.nullish(),
				notes: text.nullish(),
				gateway_id: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'transactions.get': z.looseObject({
		amount: text.nullish(),
		card_number_last_4: count.nullish(),
		card_type: text.nullish(),
		created_at: text.nullish(),
		created_by: count.nullish(),
		datetime: text.nullish(),
		gateway_id: text.nullish(),
		id: text,
		name_on_card: text.nullish(),
		notes: text.nullish(),
		registrant_id: text.nullish(),
		paymentGateway: z.looseObject({ name: text.nullish() }).nullish(),
		moneybird_invoices: z.array(transactionMoneybirdInvoiceReply).nullish(),
		registrant: z
			.looseObject({
				group_id: text.nullish(),
				id: text.nullish(),
				po_number: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		type: text.nullish(),
		updated_at: text.nullish(),
		updated_by: count.nullish(),
	}),
	'webhookGroups.create': webhookGroupFieldsReply
		.refine(saved, 'Not a saved record')
		.nullable(),
	'webhookGroups.delete': z.null(),
	'webhookGroups.list': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				headers: z
					.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
					.nullish(),
				notification_emails: z.array(text).nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				id: text.nullish(),
				created_by: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'webhookGroups.get': z.looseObject({
		name: text.nullish(),
		headers: z
			.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
			.nullish(),
		notification_emails: z.array(text).nullish(),
		id: text,
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'webhookGroups.update': webhookGroupFieldsReply
		.refine(saved, 'Not a saved record')
		.nullable(),
	'webhooks.create': webhookFieldsReply
		.refine(saved, 'Not a saved record')
		.nullable(),
	'webhooks.delete': z.null(),
	'webhooks.list': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				url: text.nullish(),
				trigger_object: text.nullish(),
				group_id: text.nullish(),
				headers: z
					.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
					.nullish(),
				trigger_on_insert: flag.nullish(),
				trigger_on_update: flag.nullish(),
				trigger_on_delete: flag.nullish(),
				public_user: flag.nullish(),
				admin_user: flag.nullish(),
				api_call: flag.nullish(),
				all_fields: flag.nullish(),
				any_event: flag.nullish(),
				use_default_fields: flag.nullish(),
				enabled: flag.nullish(),
				event_ids: z.array(text).nullish(),
				fields: z.array(open).nullish(),
				content_type: text.nullish(),
				notes: text.nullish(),
				post_field_data: z.array(text).nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							key: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
						}),
					)
					.nullish(),
				id: text.nullish(),
				created_at: text.nullish(),
				created_by: text.nullish(),
				updated_at: text.nullish(),
				updated_by: text.nullish(),
			}),
		),
		_links: z
			.looseObject({
				self: z.looseObject({ href: text.nullish() }).nullish(),
				first: z.looseObject({ href: text.nullish() }).nullish(),
				last: z.looseObject({ href: text.nullish() }).nullish(),
			})
			.nullish(),
		_meta: z
			.looseObject({
				totalCount: count.nullish(),
				pageCount: count.nullish(),
				currentPage: count.nullish(),
				perPage: count.nullish(),
			})
			.nullish(),
	}),
	'webhooks.get': z.looseObject({
		name: text.nullish(),
		url: text.nullish(),
		trigger_object: text.nullish(),
		group_id: text.nullish(),
		headers: z
			.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
			.nullish(),
		trigger_on_insert: flag.nullish(),
		trigger_on_update: flag.nullish(),
		trigger_on_delete: flag.nullish(),
		public_user: flag.nullish(),
		admin_user: flag.nullish(),
		api_call: flag.nullish(),
		all_fields: flag.nullish(),
		any_event: flag.nullish(),
		use_default_fields: flag.nullish(),
		enabled: flag.nullish(),
		event_ids: z.array(text).nullish(),
		fields: z.array(open).nullish(),
		content_type: text.nullish(),
		notes: text.nullish(),
		post_field_data: z.array(text).nullish(),
		custom_fields: z
			.array(
				z.looseObject({
					key: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
				}),
			)
			.nullish(),
		id: text,
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'webhooks.update': webhookFieldsReply
		.refine(saved, 'Not a saved record')
		.nullable(),
};
