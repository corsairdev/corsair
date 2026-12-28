import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) => /^\d+$/.test(String(value)));
// Keys the customer chose, such as an email or a code. They may hold a space, but nothing that has a meaning in an address.
const ownKey = identifier.refine((value) => {
	const key = String(value);
	return (
		key === key.trim() &&
		key !== '.' &&
		key !== '..' &&
		!/[/\\%?#\x00-\x1f\x7f]/.test(key) &&
		!/[^\S ]/.test(key)
	);
});
// Variables, custom fields and logic rules hold whatever the account set up, so they are read as JSON.
const custom = z.record(z.string(), z.json());
const local = z.iso.datetime({ offset: true, local: true });
const stamp = z.union([z.iso.date(), local]);
const webhookUrl = z
	.url({ protocol: /^https$/ })
	.refine((u) => !/\*{3}|%2A%2A%2A/i.test(u), {
		message: 'Enter the real address, not the masked one.',
	});
// A share date in the past could go out at once, and one without a time zone at the wrong hour.
const later = z.iso
	.datetime({ offset: true })
	.refine((v) => Date.parse(v) > Date.now(), {
		message: 'Send a time in the future, with its time zone.',
	});
// The rules of the reference that depend on another field.
type Share = {
	type?: string;
	mode?: string;
	schedule?: object;
	relative_schedule?: object;
	contacts?: {
		email?: string;
		mobile?: string;
		uniqueId?: string | number;
		referenceId?: string | number;
	}[];
	contact_list_ids?: number[];
	reminders?: object[];
	email?: object;
	sms?: object;
	send_after_date?: string;
	send_after_days?: number;
};
function shareProblem(v: Share, create: boolean) {
	if (create && v.type !== 'EMAIL' && v.type !== 'SMS')
		return v.schedule || v.relative_schedule
			? 'Only an email or SMS channel has a schedule.'
			: undefined;
	if (!v.mode && create)
		return 'Send mode. BLAST sends the survey now, or at send_after_date.';
	// Without a mode SurveySparrow assumes BLAST. Only a link or offline channel has none, which the client checks before the change.
	if (
		!v.mode &&
		[
			v.contacts,
			v.contact_list_ids,
			v.schedule,
			v.relative_schedule,
			v.reminders,
			v.email,
			v.sms,
			v.send_after_date,
			v.send_after_days,
		].some((x) => x !== undefined)
	)
		return 'Send the mode of the channel.';
	if ((v.mode === 'RECURRING') !== Boolean(v.schedule))
		return 'schedule and the mode RECURRING go together.';
	if ((v.mode === 'RELATIVE_RECURRING') !== Boolean(v.relative_schedule))
		return 'relative_schedule and the mode RELATIVE_RECURRING go together.';
	if (create && !v.contacts?.length && !v.contact_list_ids?.length)
		return 'Name the contacts or contact lists that get the survey.';
	if (
		v.contacts?.some(
			(c) => !c.email && !c.mobile && !c.uniqueId && !c.referenceId,
		)
	)
		return 'Give each contact an email, mobile or ID.';
	return undefined;
}
type Expiry = {
	expires_at?: number | string;
	expiry_type?: string;
	contacts?: Expiry[];
};
function expiryOk(v: Expiry) {
	return [v, ...(v.contacts ?? [])].every(
		(x) =>
			x.expires_at === undefined ||
			typeof x.expires_at ===
				(v.expiry_type === 'relative' ? 'number' : 'string'),
	);
}
type Scaled = {
	type?: string;
	properties?: { data?: { rating_scale?: number } };
};
function scaleOk(q: Scaled) {
	const n = q.properties?.data?.rating_scale;
	return (
		n === undefined ||
		(q.type === 'Rating' ? n <= 5 : q.type === 'GroupRating' ? n >= 3 : true)
	);
}
const scale = {
	message:
		'rating_scale is 1 to 5 for a Rating question and 3 to 10 for a GroupRating question.',
};
const secretHeader = z.strictObject({
	key: z.string().min(1),
	value: z.string().refine((v) => v !== '***', {
		message: 'Enter the real value, not the mask.',
	}),
});
// The reference doesn't describe this reply, so any JSON is passed on.
const undocumented = z.union([
	z.record(z.string(), z.json()).refine((v) => Object.keys(v).length > 0),
	z.array(z.json()),
]);

export const surveysparrowEndpointInputSchemas = {
	'surveys.list': z.strictObject({
		survey_type: z
			.enum([
				'Conversational',
				'ClassicForm',
				'Kiosk',
				'OfflineApp',
				'NPS',
				'NPSChat',
				'CES',
				'CESChat',
				'CSAT',
				'CSATChat',
				'Employee360',
			])
			.optional()
			.describe('Type of survey'),
		archived: z.boolean().optional().describe('Is the survey archived'),
		survey_folder_id: identifier
			.optional()
			.describe('Survey folder Id of the survey'),
		'created_date.gte': stamp
			.optional()
			.describe('Survey created date greater than or equal to'),
		'created_date.lte': stamp
			.optional()
			.describe('Survey created date less than or equal to'),
		'updated_date.gte': stamp
			.optional()
			.describe('Survey updated date greater than or equal to'),
		'updated_date.lte': stamp
			.optional()
			.describe('Survey updated date less than or equal to'),
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'surveys.get': z.strictObject({ id: segment.describe('Id of Survey') }),
	'surveys.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			survey_type: z.enum([
				'ClassicForm',
				'NPS',
				'NPSChat',
				'Conversational',
				'CES',
				'CESChat',
				'CSAT',
				'CSATChat',
			]),
			survey_folder_id: identifier.optional(),
			theme_id: identifier.optional(),
			primary_language: z.string().optional(),
			welcome_screen_button_text: z.string().optional(),
			welcome_text: z.string().optional(),
			welcome_description: z.string().optional(),
			thankyou_json: z
				.array(
					z.strictObject({
						preAdded: z.boolean().optional(),
						message: z.string().optional(),
						description: z.string().optional(),
						redirect_url: z.string().optional(),
						branding: z.boolean().optional(),
					}),
				)
				.optional(),
			settings: z
				.strictObject({
					survey_randomize: z
						.boolean()
						.optional()
						.describe('Randomize questions in the survey'),
					submission_per_user: z
						.strictObject({
							active: z.boolean().describe('Enable submission per user'),
							limit: z.number().min(1).max(9999999999).optional(),
							limit_reset: z
								.strictObject({
									never: z.boolean(),
									frequency: z
										.enum(['day', 'week', 'month', 'year'])
										.optional(),
									value: z.number().min(1).max(9999999999).optional(),
								})
								.optional()
								.describe('Reset the limit after a period of time'),
						})
						.optional(),
					throttling: z
						.strictObject({
							active: z.boolean().describe('Enable throttling'),
							times: z.number().min(1).max(9999999999).optional(),
							days: z.number().min(1).max(9999999999).optional(),
						})
						.optional(),
					track_ip: z
						.boolean()
						.optional()
						.describe('To Track the IP address of the user'),
					track_location: z
						.boolean()
						.optional()
						.describe('To Track the location of the user'),
					edit_response: z
						.boolean()
						.optional()
						.describe('To allow the user to edit the response'),
					copy_of_response: z
						.boolean()
						.optional()
						.describe(
							'To allow the user to send a copy of the response to themselves',
						),
					partial_submission: z
						.boolean()
						.optional()
						.describe('To allow the user to submit partially'),
					auto_submission: z
						.boolean()
						.optional()
						.describe(
							'To allow the user to submit automatically. Only available in Chat Surveys',
						),
					response_limit: z
						.number()
						.max(1000000000)
						.optional()
						.describe('Limit the number of responses this survey can get'),
					cut_off_date: z.string().optional(),
					dynamic_cut_off: z
						.strictObject({
							enabled: z.boolean(),
							period: z
								.enum(['days', 'weeks', 'months', 'years', 'hours'])
								.optional(),
							value: z.number().min(1).max(999).optional(),
						})
						.optional(),
					enable_offline_support: z
						.boolean()
						.optional()
						.describe('This feature is available only in ClassicForm'),
					password: z.string().optional().describe('Password for the survey'),
					disable_scroll_back: z
						.boolean()
						.optional()
						.describe('To disable the scroll back option'),
					disable_contact_tracking: z
						.boolean()
						.optional()
						.describe('To disable the contact tracking'),
				})
				.optional(),
		}),
	}),
	'surveys.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				theme_id: identifier.optional(),
				welcome_text: z.string().optional(),
				thankyou_json: z
					.array(
						z.strictObject({
							preAdded: z.boolean().optional(),
							message: z.string().optional(),
							description: z.string().optional(),
							redirect_url: z.string().optional(),
							branding: z.boolean().optional(),
						}),
					)
					.optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'surveys.updateSettings': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				settings: z
					.strictObject({
						survey_randomize: z
							.boolean()
							.optional()
							.describe('Randomize questions in the survey'),
						submission_per_user: z
							.strictObject({
								active: z.boolean().describe('Enable submission per user'),
								limit: z.number().min(1).max(9999999999).optional(),
								limit_reset: z
									.strictObject({
										never: z.boolean(),
										frequency: z
											.enum(['day', 'week', 'month', 'year'])
											.optional(),
										value: z.number().min(1).max(9999999999).optional(),
									})
									.optional()
									.describe('Reset the limit after a period of time'),
							})
							.optional(),
						throttling: z
							.strictObject({
								active: z.boolean().describe('Enable throttling'),
								times: z.number().min(1).max(9999999999).optional(),
								days: z.number().min(1).max(9999999999).optional(),
							})
							.optional(),
						track_ip: z
							.boolean()
							.optional()
							.describe('To Track the IP address of the user'),
						track_location: z
							.boolean()
							.optional()
							.describe('To Track the location of the user'),
						edit_response: z
							.boolean()
							.optional()
							.describe('To allow the user to edit the response'),
						copy_of_response: z
							.boolean()
							.optional()
							.describe(
								'To allow the user to send a copy of the response to themselves',
							),
						partial_submission: z
							.boolean()
							.optional()
							.describe('To allow the user to submit partially'),
						auto_submission: z
							.boolean()
							.optional()
							.describe(
								'To allow the user to submit automatically. Only available in Chat Surveys',
							),
						response_limit: z
							.number()
							.int()
							.min(1)
							.max(1000000000)
							.optional()
							.describe('Limit the number of responses this survey can get'),
						cut_off_date: z.string().optional(),
						dynamic_cut_off: z
							.strictObject({
								enabled: z.boolean(),
								period: z
									.enum(['days', 'weeks', 'months', 'years', 'hours'])
									.optional(),
								value: z.number().min(1).max(999).optional(),
							})
							.optional(),
						enable_offline_support: z
							.boolean()
							.optional()
							.describe('This feature is available only in ClassicForm'),
						password: z.string().optional().describe('Password for the survey'),
						disable_scroll_back: z
							.boolean()
							.optional()
							.describe('To disable the scroll back option'),
						disable_contact_tracking: z
							.boolean()
							.optional()
							.describe('To disable the contact tracking'),
					})
					.optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'surveys.clone': z.strictObject({
		id: segment.describe('Id of Survey'),
		body: z.strictObject({
			survey_type: z
				.enum([
					'Conversational',
					'ClassicForm',
					'NPS',
					'NPSChat',
					'CES',
					'CESChat',
					'CSAT',
					'CSATChat',
					'Employee360',
				])
				.optional()
				.describe('Survey type to be Cloned.'),
			name: z.string().optional().describe('Name of the Cloned Survey'),
		}),
	}),
	'questions.list': z.strictObject({
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
		tag_name: z.string().optional(),
		survey_id: identifier.describe('Id of Survey'),
		language_label: z.string().optional(),
	}),
	'questions.create': z.strictObject({
		body: z
			.strictObject({
				survey_id: identifier.describe('Survey Id'),
				section_id: identifier.optional().describe('Section Id'),
				question: z.strictObject({
					text: z.string().describe('Question text'),
					description: z.string().optional().describe('Question description'),
					type: z
						.enum([
							'FileInput',
							'TextInput',
							'OpinionScale',
							'MultiChoice',
							'BipolarMatrix',
							'CameraInput',
							'Consent',
							'ConstantSum',
							'ContactForm',
							'DateTime',
							'Dropdown',
							'EmailInput',
							'GroupRating',
							'Matrix',
							'Message',
							'NumberInput',
							'PhoneNumber',
							'RankOrder',
							'Rating',
							'Signature',
							'Slider',
							'URLInput',
							'YesNo',
							'GroupRank',
							'AudioInput',
							'PaymentQuestion',
							'NPSFeedback',
							'CESFeedback',
							'CSATFeedback',
						])
						.describe('Type of question'),
					required: z
						.boolean()
						.optional()
						.describe('Is response mandatory for this question?'),
					randomized: z
						.boolean()
						.optional()
						.describe('Should the choices be randomized?'),
					tags: z.array(z.string()).optional(),
					multiple_answers: z
						.boolean()
						.optional()
						.describe('Can users select multiple answers for the question?'),
					choices: z
						.array(
							z.strictObject({
								text: z.string().describe('Choice text'),
								score: z.number().optional().describe('Choice score'),
							}),
						)
						.optional(),
					hasScore: z
						.boolean()
						.optional()
						.describe('Should be set to true if individual choices has scores'),
					other: z.boolean().optional().describe('To enable other option'),
					all_of_the_above: z
						.boolean()
						.optional()
						.describe(
							'To enable all of the above option. Works only if multipe_answers is set to true',
						),
					none_of_the_above: z
						.boolean()
						.optional()
						.describe('To enable none of the above option'),
					other_text: z
						.strictObject({
							text: z.string().optional().describe('Other option text'),
							score: z.number().optional().describe('Other option score'),
						})
						.optional(),
					all_of_the_above_text: z
						.strictObject({
							text: z.string().optional().describe('All of the above text'),
						})
						.optional(),
					none_of_the_above_text: z
						.strictObject({
							text: z
								.string()
								.optional()
								.describe('None of the above option option text'),
							score: z
								.number()
								.optional()
								.describe('None of the above option option score'),
						})
						.optional(),
					properties: z
						.strictObject({
							data: z
								.strictObject({
									min: z.string().optional().describe('label for min value'),
									max: z.string().optional().describe('label for max value'),
									mid: z.string().optional().describe('label for mid value'),
									step: z
										.union([
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
											z.literal(8),
											z.literal(9),
											z.literal(10),
											z.literal(11),
											z.literal(12),
										])
										.optional()
										.describe('Step value for opinion scale'),
									audio_transcription: z
										.boolean()
										.optional()
										.describe(
											'Respondents can answer by voice. Only for text input type questions',
										),
									analyze_sentiment: z
										.boolean()
										.optional()
										.describe(
											'To analyze the sentiment of the respondents. Only for text input type questions',
										),
									is_ranking_enabled: z
										.boolean()
										.optional()
										.describe('To enable ranking in group rank question type'),
									can_randomise_features_list: z
										.boolean()
										.optional()
										.describe('To randomize choices in group rank question'),
									can_repeat_feature: z
										.boolean()
										.optional()
										.describe(
											'To allow choices to repeat in a same group in group rank question',
										),
									wait: z
										.union([
											z.literal(0),
											z.literal(1),
											z.literal(2),
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
											z.literal(8),
											z.literal(9),
											z.literal(10),
											z.literal(11),
											z.literal(12),
											z.literal(13),
											z.literal(14),
											z.literal(15),
										])
										.optional()
										.describe('Only for message question type in chat surveys'),
									type: z
										.enum([
											'SINGLE_LINE',
											'MULTI_LINE',
											'UNLIMITED',
											'EXACT',
											'RANGE',
											'DATETIME',
											'DATE_ONLY',
											'SLIDER',
											'TEXT',
											'DROP_DOWN',
											'MULTIPLE_ANSWER',
											'RATING',
											'SINGLE_ANSWER',
											'TEXT_INPUT',
										])
										.optional()
										.describe(
											'Answer type for multiple choice, date time, constant sum and matrix questions.',
										),
									currency: z
										.enum([
											'INR',
											'USD',
											'EUR',
											'GBP',
											'AUD',
											'CAD',
											'CHF',
											'NOK',
											'SEK',
											'DKK',
											'MXN',
											'NZD',
											'BRL',
											'SGD',
											'RON',
											'CZK',
										])
										.optional()
										.describe('Currency code is needed for payment question'),
									amount: z
										.number()
										.optional()
										.describe('Amount to be paid for payment question'),
									expression_id: identifier
										.optional()
										.describe('Expression Id for payment'),
									variable_id: identifier
										.optional()
										.describe('Variable Id for payment'),
									discount: z
										.strictObject({
											active: z.boolean().optional(),
											discount_coupons: z
												.array(
													z.strictObject({
														coupon_code: z.string().describe('Coupon code'),
														discount_type: z
															.enum(['Amount', 'Percentage'])
															.describe('Discount type'),
														amount: z
															.number()
															.min(1)
															.optional()
															.describe(
																'Discount amount is required when discount_type is Amount',
															),
														percentage: z
															.number()
															.min(1)
															.max(100)
															.optional()
															.describe(
																'Discount percentage is required when discount_type is Percentage',
															),
													}),
												)
												.min(1)
												.optional(),
										})
										.optional(),
									icon_array_name: z
										.enum([
											'RATING_STAR',
											'RATING_CROWN',
											'RATING_LIGHTNING',
											'RATING_SMILEY',
											'RATING_THUMBSUP',
											'RATING_USER',
										])
										.optional()
										.describe('Icon type for rating'),
									rating_scale: z
										.number()
										.min(1)
										.max(10)
										.optional()
										.describe(
											'How many steps: 1 to 5 for a Rating question, 3 to 10 for a GroupRating question.',
										),
									slider_type: z
										.enum([
											'smileySlider',
											'lineSlider',
											'trafficLightSlider',
											'thermometerSlider',
											'gaugeSlider',
										])
										.optional()
										.describe('Only allowed for slider type question'),
									show_progress: z
										.boolean()
										.optional()
										.describe('To show slider progress value'),
									show_total: z
										.boolean()
										.optional()
										.describe('To show total for constant sum.'),
									total_sum: z
										.number()
										.optional()
										.describe(
											'Defining total sum for constant sum.(total_sum must not be greater than 1000000)',
										),
									consent_text: z
										.string()
										.optional()
										.describe('Consent text for consent question'),
									show_terms_and_condition: z
										.boolean()
										.optional()
										.describe(
											'To enable terms and conditions for consent question',
										),
									symbol: z
										.string()
										.optional()
										.describe('Symbol to be displayed for constant sum'),
									symbol_position: z
										.enum(['PREFIX', 'SUFFIX'])
										.optional()
										.describe('Position of symbol for constant sum'),
									segments: z
										.number()
										.min(0)
										.max(10)
										.optional()
										.describe(
											'Segments for slider question. Should be between 0-10 for constant sum. Should be between 0-5 for slider type question',
										),
									decimals: z
										.union([z.literal(0), z.literal(1), z.literal(2)])
										.optional()
										.describe('Decimal points for slider type question'),
									stack_fields: z
										.boolean()
										.optional()
										.describe('To stack choices/sub questions vertically'),
									maximum_number_of_files: z
										.number()
										.min(1)
										.max(5)
										.optional()
										.describe(
											'Maximum number of files allowed for file input type question',
										),
									draw_signature: z
										.boolean()
										.optional()
										.describe(
											'To enable draw option for signature type question',
										),
									type_signature: z
										.boolean()
										.optional()
										.describe(
											'To enable typing option for signature type question',
										),
									upload_signature: z
										.boolean()
										.optional()
										.describe(
											'To enable upload option for signature type question',
										),
									date_format: z
										.enum(['MMDDYYYY', 'DDMMYYYY', 'YYYYMMDD'])
										.optional()
										.describe('Date format for datetime question'),
									time_format: z
										.enum(['TWENTY_FOUR_HOUR', 'TWELVE_HOUR'])
										.optional()
										.describe('Time format for datetime question'),
									show_calendar: z
										.boolean()
										.optional()
										.describe('Should the calendar be shown?'),
									yes_text: z
										.string()
										.optional()
										.describe('Yes text for yes or no question type'),
									no_text: z
										.string()
										.optional()
										.describe('No text for yes or no question type'),
									icon_shape: z
										.enum(['YES_NO_ICON_TICK_CROSS', 'YES_NO_ICON_THUMBS'])
										.optional()
										.describe('Icon for yes or no question'),
									start: z
										.union([z.literal(0), z.literal(1)])
										.optional()
										.describe('Starting value for opinion scale'),
									reverse_scale: z
										.boolean()
										.optional()
										.describe('Reverse scale for opinion scale'),
									fileTypes: z
										.array(z.enum(['image', 'doc', 'video', 'audio']))
										.optional(),
									table_layout: z
										.enum(['CONTENT_WIDTH', 'FULL_WIDTH'])
										.optional()
										.describe('Table layout matrix and bipolar type questions'),
									minLimit: z
										.number()
										.optional()
										.describe(
											'MinLimit is required for multiple choice question with RANGE answer type. Optional for constant sum, number input, slider, group rank.',
										),
									maxLimit: z
										.number()
										.optional()
										.describe(
											'MaxLimit is required for multiple choice question with RANGE answer type. Optional for constant sum, number input, slider, group rank.',
										),
									exactChoices: z
										.number()
										.optional()
										.describe(
											'Required for multiple choice question with Exact answer type',
										),
									include_feedback_by_rating: z
										.boolean()
										.optional()
										.describe(
											'To include feedback by rating for Feedback question type',
										),
									promoter: z
										.string()
										.optional()
										.describe('Promoter text for NPS feedback question type'),
									passive: z
										.string()
										.optional()
										.describe('Passive text for NPS feedback question type'),
									detractor: z
										.string()
										.optional()
										.describe('Detractor text for NPS feedback question type'),
									low_effort: z
										.string()
										.optional()
										.describe('Low effort text for CES feedback question type'),
									neutral: z
										.string()
										.optional()
										.describe('Neutral text for CES feedback question type'),
									high_effort: z
										.string()
										.optional()
										.describe(
											'High effort text for CES feedback question type',
										),
									satisfied: z
										.string()
										.optional()
										.describe('Satisfied text for CSAT feedback question type'),
									dissatisfied: z
										.string()
										.optional()
										.describe(
											'Dissatisfied text for CSAT feedback question type',
										),
									translate_answers: z
										.boolean()
										.optional()
										.describe(
											'To translate answers for feedback question type',
										),
								})
								.optional(),
							recode: z
								.strictObject({
									enabled: z.boolean().optional(),
									value: z.string().optional(),
									label: z
										.strictObject({
											yes: z
												.strictObject({
													enabled: z.boolean().optional(),
													value: z.string().optional(),
												})
												.optional(),
											no: z
												.strictObject({
													enabled: z.boolean().optional(),
													value: z.string().optional(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
						})
						.optional(),
					column: z
						.array(
							z.strictObject({
								name: z
									.string()
									.describe('Column name for matrix, bipolar matrix'),
								choices: z
									.array(
										z.strictObject({
											text: z
												.string()
												.describe(
													'Required only for DROP_DOWN answer type in matrix question',
												),
										}),
									)
									.optional(),
							}),
						)
						.min(1)
						.optional(),
					row: z
						.array(
							z.strictObject({
								left_text: z.string().describe('Sub question or row text'),
								right_text: z
									.string()
									.optional()
									.describe(
										'Right row text. Required only for bipolar matrix.',
									),
								required: z
									.boolean()
									.optional()
									.describe(
										'Only for questions in contact form. True by default',
									),
								row_type: z
									.enum([
										'string',
										'number',
										'email',
										'date',
										'dropdown',
										'PhoneNumber',
									])
									.optional()
									.describe(
										'Sub question type for contact form. Required only for contact form.',
									),
								choices: z
									.array(
										z.strictObject({
											text: z
												.string()
												.describe(
													'Required only for DROP_DOWN answer type in contact form question.',
												),
										}),
									)
									.optional(),
							}),
						)
						.min(1)
						.optional(),
					display_logic: z
						.strictObject({
							logics: z
								.array(
									z.strictObject({
										join_condition: z.enum(['and', 'or']).optional(),
										type: z.enum(['param']).describe('Custom variable type'),
										comparator: z
											.enum([
												'isPassed',
												'isNotPassed',
												'startsWith',
												'endsWith',
												'contains',
												'equalsString',
												'doesNotContain',
												'notEqualTo',
												'lessThanForParam',
												'greaterThanForParam',
											])
											.describe('Condition type to check'),
										variable_id: identifier.optional(),
										value: z
											.string()
											.optional()
											.describe(
												'Not required for comparators isPassed and isNotPassed',
											),
									}),
								)
								.optional(),
						})
						.optional(),
				}),
			})
			.refine((v) => scaleOk(v.question), scale),
	}),
	'questions.update': z.strictObject({
		question_id: segment,
		body: z.strictObject({
			survey_id: identifier.describe('Survey Id'),
			question: z.strictObject({
				text: z.string().optional(),
				description: z.string().optional(),
				required: z.boolean().optional(),
				properties: z
					.strictObject({
						data: z
							.strictObject({
								min: z.string().optional(),
								max: z.string().optional(),
								step: z
									.union([
										z.literal(3),
										z.literal(4),
										z.literal(5),
										z.literal(6),
										z.literal(7),
										z.literal(8),
										z.literal(9),
										z.literal(10),
									])
									.optional(),
								wait: z
									.union([
										z.literal(0),
										z.literal(1),
										z.literal(2),
										z.literal(3),
										z.literal(4),
										z.literal(5),
									])
									.optional(),
								type: z.string().optional(),
								start: z.union([z.literal(0), z.literal(1)]).optional(),
								file_types: z
									.array(z.enum(['image', 'doc', 'video', 'audio']))
									.optional(),
								include_feedback_by_rating: z
									.boolean()
									.optional()
									.describe(
										'To include feedback by rating for Feedback question type',
									),
								promoter: z
									.string()
									.optional()
									.describe('Promoter text for NPS feedback question type'),
								passive: z
									.string()
									.optional()
									.describe('Passive text for NPS feedback question type'),
								detractor: z
									.string()
									.optional()
									.describe('Detractor text for NPS feedback question type'),
								low_effort: z
									.string()
									.optional()
									.describe('Low effort text for CES feedback question type'),
								neutral: z
									.string()
									.optional()
									.describe('Neutral text for CES feedback question type'),
								high_effort: z
									.string()
									.optional()
									.describe('High effort text for CES feedback question type'),
								satisfied: z
									.string()
									.optional()
									.describe('Satisfied text for CSAT feedback question type'),
								dissatisfied: z
									.string()
									.optional()
									.describe(
										'Dissatisfied text for CSAT feedback question type',
									),
								translate_answers: z
									.boolean()
									.optional()
									.describe('To translate answers for feedback question type'),
							})
							.optional(),
						recode: z
							.strictObject({
								enabled: z.boolean().optional(),
								value: z.string().optional(),
								label: z
									.strictObject({
										yes: z
											.strictObject({
												enabled: z.boolean().optional(),
												value: z.string().optional(),
											})
											.optional(),
										no: z
											.strictObject({
												enabled: z.boolean().optional(),
												value: z.string().optional(),
											})
											.optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				display_logic: z
					.strictObject({
						logics: z
							.array(
								z.strictObject({
									join_condition: z
										.enum(['and', 'or'])
										.optional()
										.describe('Logic operator of the Join condition'),
									type: z
										.enum([
											'param',
											'question',
											'contact',
											'channel',
											'expression',
											'deviceType',
										])
										.describe('Logic type'),
									comparator: z
										.enum([
											'isPassed',
											'isNotPassed',
											'startsWith',
											'endsWith',
											'contains',
											'equalsString',
											'doesNotContain',
											'notEqualTo',
											'lessThanForParam',
											'greaterThanForParam',
											'isAnswered',
											'isNotAnswered',
											'isNotSelected',
											'isSelected',
											'equalToForScale',
											'notEqualToForScale',
											'lessThanForScale',
											'greaterThanForScale',
											'equalToForRating',
											'notEqualToForRating',
											'lessThanForRating',
											'greaterThanForRating',
											'equalToForNumber',
											'notEqualToForNumber',
											'lessThanForNumber',
											'greaterThanForNumber',
											'equalToForDate',
											'notEqualToForDate',
											'equalToForYesNo',
											'notEqualToForYesNo',
											'isAContactEmail',
										])
										.optional(),
									variable_id: identifier
										.optional()
										.describe('Variable Id for the Logic'),
									question_id: identifier
										.optional()
										.describe('Question Id for the Logic'),
									contact: z
										.enum([
											'firstName',
											'lastName',
											'email',
											'phone',
											'mobile',
											'jobTitle',
											'language',
										])
										.optional()
										.describe('Contact property for the Logic'),
									channel: z
										.enum(['type', 'name'])
										.optional()
										.describe('Channel property for the Logic'),
									expression_id: identifier
										.optional()
										.describe('Expression Id for the Logic'),
									parent_question_id: identifier
										.optional()
										.describe(
											'If question is a subquestion, parent_question_id will be the Id of the parent question',
										),
									value: z.string().optional().describe('Value for the logic'),
								}),
							)
							.optional(),
					})
					.optional(),
				skip_logic: z
					.strictObject({
						logics: z
							.array(
								z.strictObject({
									jump_to: z.string().optional(),
									redirect_url: z.string().optional(),
									logics: z
										.array(
											z.strictObject({
												join_condition: z
													.enum(['and', 'or'])
													.optional()
													.describe('Logic operator of the Join condition'),
												type: z
													.enum([
														'param',
														'question',
														'contact',
														'channel',
														'expression',
														'deviceType',
													])
													.describe('Logic type'),
												comparator: z
													.enum([
														'isPassed',
														'isNotPassed',
														'startsWith',
														'endsWith',
														'contains',
														'equalsString',
														'doesNotContain',
														'notEqualTo',
														'lessThanForParam',
														'greaterThanForParam',
														'isAnswered',
														'isNotAnswered',
														'isNotSelected',
														'isSelected',
														'equalToForScale',
														'notEqualToForScale',
														'lessThanForScale',
														'greaterThanForScale',
														'equalToForRating',
														'notEqualToForRating',
														'lessThanForRating',
														'greaterThanForRating',
														'equalToForNumber',
														'notEqualToForNumber',
														'lessThanForNumber',
														'greaterThanForNumber',
														'equalToForDate',
														'notEqualToForDate',
														'equalToForYesNo',
														'notEqualToForYesNo',
														'isAContactEmail',
													])
													.optional(),
												variable_id: identifier
													.optional()
													.describe('Variable Id for the Logic'),
												question_id: identifier
													.optional()
													.describe('Question Id for the Logic'),
												contact: z
													.enum([
														'firstName',
														'lastName',
														'email',
														'phone',
														'mobile',
														'jobTitle',
														'language',
													])
													.optional()
													.describe('Contact property for the Logic'),
												channel: z
													.enum(['type', 'name'])
													.optional()
													.describe('Channel property for the Logic'),
												expression_id: identifier
													.optional()
													.describe('Expression Id for the Logic'),
												parent_question_id: identifier
													.optional()
													.describe(
														'If question is a subquestion, parent_question_id will be the Id of the parent question',
													),
												value: z
													.string()
													.optional()
													.describe('Value for the logic'),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'questions.remove': z.strictObject({ question_id: segment }),
	'sections.create': z.strictObject({
		body: z
			.strictObject({
				survey_id: identifier.describe('Id of Survey'),
				sections: z
					.array(
						z.strictObject({
							name: z.string().optional().describe('Name of the section'),
							description: z
								.string()
								.optional()
								.describe('Description of the section'),
							position: z
								.number()
								.int()
								.min(0)
								.optional()
								.describe('Position of the section'),
							properties: z
								.strictObject({
									label: z
										.string()
										.optional()
										.describe('Label for the section button'),
									section_randomise: z
										.boolean()
										.optional()
										.describe('Randomise the questions in the section'),
									single_page_view: z
										.boolean()
										.optional()
										.describe(
											'Show all questions in the section in a single page',
										),
									skip_section: z
										.boolean()
										.optional()
										.describe('Skip the section'),
									section_intro: z
										.enum(['same', 'separate'])
										.optional()
										.describe(
											'Introduction text of the section in the same page? or in a seperate page?',
										),
									required: z
										.boolean()
										.optional()
										.describe(
											'Is the section required?. Only in case of single page view',
										),
								})
								.optional(),
							display_logic: z
								.strictObject({
									logics: z
										.array(
											z.strictObject({
												join_condition: z
													.enum(['and', 'or'])
													.optional()
													.describe('Logic operator of the Join condition'),
												type: z.enum(['param']).describe('Logic type'),
												comparator: z
													.enum([
														'isPassed',
														'isNotPassed',
														'startsWith',
														'endsWith',
														'contains',
														'equalsString',
														'doesNotContain',
														'notEqualTo',
														'lessThanForParam',
														'greaterThanForParam',
													])
													.describe('Comparator for the logic type'),
												variable_id: identifier
													.optional()
													.describe('Variable Id for the Logic'),
												value: z
													.string()
													.optional()
													.describe('Value for the logic'),
											}),
										)
										.optional(),
								})
								.optional(),
							questions: z
								.array(
									z.strictObject({
										text: z.string().describe('Question text'),
										description: z
											.string()
											.optional()
											.describe('Question description'),
										type: z
											.enum([
												'FileInput',
												'TextInput',
												'OpinionScale',
												'MultiChoice',
												'BipolarMatrix',
												'CameraInput',
												'Consent',
												'ConstantSum',
												'ContactForm',
												'DateTime',
												'Dropdown',
												'EmailInput',
												'GroupRating',
												'Matrix',
												'Message',
												'NumberInput',
												'PhoneNumber',
												'RankOrder',
												'Rating',
												'Signature',
												'Slider',
												'URLInput',
												'YesNo',
												'GroupRank',
												'AudioInput',
												'PaymentQuestion',
												'NPSFeedback',
												'CESFeedback',
												'CSATFeedback',
											])
											.describe('Type of question'),
										required: z
											.boolean()
											.optional()
											.describe('Is response mandatory for this question?'),
										randomized: z
											.boolean()
											.optional()
											.describe('Should the choices be randomized?'),
										tags: z.array(z.string()).optional(),
										multiple_answers: z
											.boolean()
											.optional()
											.describe(
												'Can users select multiple answers for the question?',
											),
										choices: z
											.array(
												z.strictObject({
													text: z.string().describe('Choice text'),
													score: z.number().optional().describe('Choice score'),
												}),
											)
											.optional(),
										hasScore: z
											.boolean()
											.optional()
											.describe(
												'Should be set to true if individual choices has scores',
											),
										other: z
											.boolean()
											.optional()
											.describe('To enable other option'),
										all_of_the_above: z
											.boolean()
											.optional()
											.describe(
												'To enable all of the above option. Works only if multipe_answers is set to true',
											),
										none_of_the_above: z
											.boolean()
											.optional()
											.describe('To enable none of the above option'),
										other_text: z
											.strictObject({
												text: z
													.string()
													.optional()
													.describe('Other option text'),
												score: z
													.number()
													.optional()
													.describe('Other option score'),
											})
											.optional(),
										all_of_the_above_text: z
											.strictObject({
												text: z
													.string()
													.optional()
													.describe('All of the above text'),
											})
											.optional(),
										none_of_the_above_text: z
											.strictObject({
												text: z
													.string()
													.optional()
													.describe('None of the above option option text'),
												score: z
													.number()
													.optional()
													.describe('None of the above option option score'),
											})
											.optional(),
										properties: z
											.strictObject({
												data: z
													.strictObject({
														min: z
															.string()
															.optional()
															.describe('label for min value'),
														max: z
															.string()
															.optional()
															.describe('label for max value'),
														mid: z
															.string()
															.optional()
															.describe('label for mid value'),
														step: z
															.union([
																z.literal(3),
																z.literal(4),
																z.literal(5),
																z.literal(6),
																z.literal(7),
																z.literal(8),
																z.literal(9),
																z.literal(10),
																z.literal(11),
																z.literal(12),
															])
															.optional()
															.describe('Step value for opinion scale'),
														audio_transcription: z
															.boolean()
															.optional()
															.describe(
																'Respondents can answer by voice. Only for text input type questions',
															),
														analyze_sentiment: z
															.boolean()
															.optional()
															.describe(
																'To analyze the sentiment of the respondents. Only for text input type questions',
															),
														is_ranking_enabled: z
															.boolean()
															.optional()
															.describe(
																'To enable ranking in group rank question type',
															),
														can_randomise_features_list: z
															.boolean()
															.optional()
															.describe(
																'To randomize choices in group rank question',
															),
														can_repeat_feature: z
															.boolean()
															.optional()
															.describe(
																'To allow choices to repeat in a same group in group rank question',
															),
														wait: z
															.union([
																z.literal(0),
																z.literal(1),
																z.literal(2),
																z.literal(3),
																z.literal(4),
																z.literal(5),
																z.literal(6),
																z.literal(7),
																z.literal(8),
																z.literal(9),
																z.literal(10),
																z.literal(11),
																z.literal(12),
																z.literal(13),
																z.literal(14),
																z.literal(15),
															])
															.optional()
															.describe(
																'Only for message question type in chat surveys',
															),
														type: z
															.enum([
																'SINGLE_LINE',
																'MULTI_LINE',
																'UNLIMITED',
																'EXACT',
																'RANGE',
																'DATETIME',
																'DATE_ONLY',
																'SLIDER',
																'TEXT',
																'DROP_DOWN',
																'MULTIPLE_ANSWER',
																'RATING',
																'SINGLE_ANSWER',
																'TEXT_INPUT',
															])
															.optional()
															.describe(
																'Answer type for multiple choice, date time, constant sum and matrix questions.',
															),
														currency: z
															.enum([
																'INR',
																'USD',
																'EUR',
																'GBP',
																'AUD',
																'CAD',
																'CHF',
																'NOK',
																'SEK',
																'DKK',
																'MXN',
																'NZD',
																'BRL',
																'SGD',
																'RON',
																'CZK',
															])
															.optional()
															.describe(
																'Currency code is needed for payment question',
															),
														amount: z
															.number()
															.optional()
															.describe(
																'Amount to be paid for payment question',
															),
														expression_id: identifier
															.optional()
															.describe('Expression Id for payment'),
														variable_id: identifier
															.optional()
															.describe('Variable Id for payment'),
														discount: z
															.strictObject({
																active: z.json().optional(),
																discount_coupons: z.json().optional(),
															})
															.optional(),
														icon_array_name: z
															.enum([
																'RATING_STAR',
																'RATING_CROWN',
																'RATING_LIGHTNING',
																'RATING_SMILEY',
																'RATING_THUMBSUP',
																'RATING_USER',
															])
															.optional()
															.describe('Icon type for rating'),
														rating_scale: z
															.number()
															.min(1)
															.max(10)
															.optional()
															.describe(
																'How many steps: 1 to 5 for a Rating question, 3 to 10 for a GroupRating question.',
															),
														slider_type: z
															.enum([
																'smileySlider',
																'lineSlider',
																'trafficLightSlider',
																'thermometerSlider',
																'gaugeSlider',
															])
															.optional()
															.describe(
																'Only allowed for slider type question',
															),
														show_progress: z
															.boolean()
															.optional()
															.describe('To show slider progress value'),
														show_total: z
															.boolean()
															.optional()
															.describe('To show total for constant sum.'),
														total_sum: z
															.number()
															.optional()
															.describe(
																'Defining total sum for constant sum.(total_sum must not be greater than 1000000)',
															),
														consent_text: z
															.string()
															.optional()
															.describe('Consent text for consent question'),
														show_terms_and_condition: z
															.boolean()
															.optional()
															.describe(
																'To enable terms and conditions for consent question',
															),
														symbol: z
															.string()
															.optional()
															.describe(
																'Symbol to be displayed for constant sum',
															),
														symbol_position: z
															.enum(['PREFIX', 'SUFFIX'])
															.optional()
															.describe('Position of symbol for constant sum'),
														segments: z
															.number()
															.min(0)
															.max(10)
															.optional()
															.describe(
																'Segments for slider question. Should be between 0-10 for constant sum. Should be between 0-5 for slider type question',
															),
														decimals: z
															.union([z.literal(0), z.literal(1), z.literal(2)])
															.optional()
															.describe(
																'Decimal points for slider type question',
															),
														stack_fields: z
															.boolean()
															.optional()
															.describe(
																'To stack choices/sub questions vertically',
															),
														maximum_number_of_files: z
															.number()
															.min(1)
															.max(5)
															.optional()
															.describe(
																'Maximum number of files allowed for file input type question',
															),
														draw_signature: z
															.boolean()
															.optional()
															.describe(
																'To enable draw option for signature type question',
															),
														type_signature: z
															.boolean()
															.optional()
															.describe(
																'To enable typing option for signature type question',
															),
														upload_signature: z
															.boolean()
															.optional()
															.describe(
																'To enable upload option for signature type question',
															),
														date_format: z
															.enum(['MMDDYYYY', 'DDMMYYYY', 'YYYYMMDD'])
															.optional()
															.describe('Date format for datetime question'),
														time_format: z
															.enum(['TWENTY_FOUR_HOUR', 'TWELVE_HOUR'])
															.optional()
															.describe('Time format for datetime question'),
														show_calendar: z
															.boolean()
															.optional()
															.describe('Should the calendar be shown?'),
														yes_text: z
															.string()
															.optional()
															.describe('Yes text for yes or no question type'),
														no_text: z
															.string()
															.optional()
															.describe('No text for yes or no question type'),
														icon_shape: z
															.enum([
																'YES_NO_ICON_TICK_CROSS',
																'YES_NO_ICON_THUMBS',
															])
															.optional()
															.describe('Icon for yes or no question'),
														start: z
															.union([z.literal(0), z.literal(1)])
															.optional()
															.describe('Starting value for opinion scale'),
														reverse_scale: z
															.boolean()
															.optional()
															.describe('Reverse scale for opinion scale'),
														fileTypes: z.array(z.json()).optional(),
														table_layout: z
															.enum(['CONTENT_WIDTH', 'FULL_WIDTH'])
															.optional()
															.describe(
																'Table layout matrix and bipolar type questions',
															),
														minLimit: z
															.number()
															.optional()
															.describe(
																'MinLimit is required for multiple choice question with RANGE answer type. Optional for constant sum, number input, slider, group rank.',
															),
														maxLimit: z
															.number()
															.optional()
															.describe(
																'MaxLimit is required for multiple choice question with RANGE answer type. Optional for constant sum, number input, slider, group rank.',
															),
														exactChoices: z
															.number()
															.optional()
															.describe(
																'Required for multiple choice question with Exact answer type',
															),
														include_feedback_by_rating: z
															.boolean()
															.optional()
															.describe(
																'To include feedback by rating for Feedback question type',
															),
														promoter: z
															.string()
															.optional()
															.describe(
																'Promoter text for NPS feedback question type',
															),
														passive: z
															.string()
															.optional()
															.describe(
																'Passive text for NPS feedback question type',
															),
														detractor: z
															.string()
															.optional()
															.describe(
																'Detractor text for NPS feedback question type',
															),
														low_effort: z
															.string()
															.optional()
															.describe(
																'Low effort text for CES feedback question type',
															),
														neutral: z
															.string()
															.optional()
															.describe(
																'Neutral text for CES feedback question type',
															),
														high_effort: z
															.string()
															.optional()
															.describe(
																'High effort text for CES feedback question type',
															),
														satisfied: z
															.string()
															.optional()
															.describe(
																'Satisfied text for CSAT feedback question type',
															),
														dissatisfied: z
															.string()
															.optional()
															.describe(
																'Dissatisfied text for CSAT feedback question type',
															),
														translate_answers: z
															.boolean()
															.optional()
															.describe(
																'To translate answers for feedback question type',
															),
													})
													.optional(),
												recode: z
													.strictObject({
														enabled: z.boolean().optional(),
														value: z.string().optional(),
														label: z
															.strictObject({
																yes: z.json().optional(),
																no: z.json().optional(),
															})
															.optional(),
													})
													.optional(),
											})
											.optional(),
										column: z
											.array(
												z.strictObject({
													name: z
														.string()
														.describe('Column name for matrix, bipolar matrix'),
													choices: z.array(z.json()).optional(),
												}),
											)
											.min(1)
											.optional(),
										row: z
											.array(
												z.strictObject({
													left_text: z
														.string()
														.describe('Sub question or row text'),
													right_text: z
														.string()
														.optional()
														.describe(
															'Right row text. Required only for bipolar matrix.',
														),
													required: z
														.boolean()
														.optional()
														.describe(
															'Only for questions in contact form. True by default',
														),
													row_type: z
														.enum([
															'string',
															'number',
															'email',
															'date',
															'dropdown',
															'PhoneNumber',
														])
														.optional()
														.describe(
															'Sub question type for contact form. Required only for contact form.',
														),
													choices: z.array(z.json()).optional(),
												}),
											)
											.min(1)
											.optional(),
										display_logic: z
											.strictObject({
												logics: z
													.array(
														z.strictObject({
															join_condition: z.json().optional(),
															type: z.json().describe('Custom variable type'),
															comparator: z
																.json()
																.describe('Condition type to check'),
															variable_id: z.json().optional(),
															value: z
																.json()
																.optional()
																.describe(
																	'Not required for comparators isPassed and isNotPassed',
																),
														}),
													)
													.optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						}),
					)
					.min(1)
					.max(20)
					.describe('Array of sections'),
			})
			.refine(
				(v) => v.sections.every((x) => (x.questions ?? []).every(scaleOk)),
				scale,
			),
	}),
	'sections.update': z.strictObject({
		section_id: segment.describe('Id of Section'),
		body: z.strictObject({
			survey_id: identifier.describe('Id of Survey'),
			section: z
				.strictObject({
					name: z.string().optional().describe('Name of the section'),
					description: z
						.string()
						.optional()
						.describe('Description of the section'),
					position: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Position of the section'),
					properties: z
						.strictObject({
							label: z
								.string()
								.optional()
								.describe('Label for the section button'),
							section_randomise: z
								.boolean()
								.optional()
								.describe('Randomise the questions in the section'),
							single_page_view: z
								.boolean()
								.optional()
								.describe('Show all questions in the section in a single page'),
							skip_section: z.boolean().optional().describe('Skip the section'),
							section_intro: z
								.enum(['same', 'separate'])
								.optional()
								.describe(
									'Introduction text of the section in the same page? or in a seperate page?',
								),
							required: z
								.boolean()
								.optional()
								.describe(
									'Is the section required?. Only in case of single page view',
								),
						})
						.optional(),
					display_logic: z
						.strictObject({
							logics: z
								.array(
									z.strictObject({
										join_condition: z
											.enum(['and', 'or'])
											.optional()
											.describe('Logic operator of the Join condition'),
										type: z.enum(['param']).describe('Logic type'),
										comparator: z
											.enum([
												'isPassed',
												'isNotPassed',
												'startsWith',
												'endsWith',
												'contains',
												'equalsString',
												'doesNotContain',
												'notEqualTo',
												'lessThanForParam',
												'greaterThanForParam',
											])
											.describe('Comparator for the logic type'),
										variable_id: identifier
											.optional()
											.describe('Variable Id for the Logic'),
										value: z
											.string()
											.optional()
											.describe('Value for the logic'),
									}),
								)
								.optional(),
						})
						.optional(),
				})
				.describe('Section object is required'),
		}),
	}),
	'sections.remove': z.strictObject({
		section_id: segment.describe('Id of Section'),
		body: z.strictObject({ survey_id: identifier.describe('Id of Survey') }),
	}),
	'variables.list': z.strictObject({
		survey_id: identifier.describe('Id of Survey'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().int().min(1).optional().describe('Page of results'),
	}),
	'variables.create': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('Id of Survey'),
			label: z.string(),
			name: z.string(),
			description: z.string().optional(),
			type: z.enum(['STRING', 'NUMBER', 'DATE']),
		}),
	}),
	'variables.createMany': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('Id of Survey'),
			variables: z
				.array(
					z.strictObject({
						label: z.string(),
						name: z.string(),
						description: z.string().optional(),
						type: z.enum(['STRING', 'NUMBER', 'DATE']),
					}),
				)
				.min(1)
				.max(50),
		}),
	}),
	'variables.remove': z.strictObject({ variable_id: segment }),
	'expressions.list': z.strictObject({
		survey_id: identifier.describe('Id of Survey'),
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Record limit per request; default is 50, maximum is 100.'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'languages.list': z.strictObject({}),
	'languages.create': z.strictObject({
		body: z.strictObject({
			language_name: z
				.string()
				.describe(
					'The language name must be 3 to 50 characters long: words of letters (A-Z, a-z) joined by a single space or hyphen. Outer spaces are trimmed.',
				),
			language_code: z
				.string()
				.describe(
					'The language code must be exactly 3 lowercase letters (a-z)',
				),
		}),
	}),
	'translations.create': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('Survey ID'),
			language_codes: z.array(z.string()).describe('Array of language codes'),
			google_translate: z
				.boolean()
				.optional()
				.describe('Translate using Google Translate'),
		}),
	}),
	'translations.export': z.strictObject({
		survey_id: identifier.describe('Survey ID'),
		language_code: z.string().describe('Language code'),
		include_labels: z
			.boolean()
			.optional()
			.describe('Include labels in the file'),
	}),
	'translations.remove': z.strictObject({
		body: z.strictObject({
			language_code: z.string().describe('Language code'),
			survey_id: identifier.describe('Survey ID'),
		}),
	}),
	'translations.update': z
		.strictObject({
			survey_id: z.number().int(),
			language_code: z.string().min(1),
			google_translate: z.boolean().optional(),
			file: FileInputSchema.optional().describe('Excel file with the texts.'),
		})
		.refine((v) => Boolean(v.file) !== (v.google_translate === true), {
			message: 'Send a file, or google_translate true.',
		}),
	'folders.list': z.strictObject({
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
		enable_subfolders: z
			.boolean()
			.optional()
			.describe(
				'Pass true to get the survey folder with its subfolders, surveys, and echoes',
			),
	}),
	'folders.get': z.strictObject({
		id: segment,
		enable_subfolders: z
			.boolean()
			.optional()
			.describe(
				'Pass true to get the survey folder with its subfolders, surveys, and echoes',
			),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			parent_survey_folder_id: identifier.optional(),
		}),
	}),
	'folders.rename': z.strictObject({
		id: segment,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'folders.share': z.strictObject({
		id: segment,
		body: z.strictObject({
			visibility: z.enum(['ALL', 'PRIVATE']),
			teams: z
				.array(z.number().int())
				.optional()
				.describe('Team IDs, from teams.list.'),
			users: z
				.array(z.number().int())
				.optional()
				.describe('User IDs, from users.list.'),
		}),
	}),
	'folders.remove': z.strictObject({ id: segment }),
	'contacts.list': z.strictObject({
		contact_list_id: identifier.optional().describe('Contact List Id'),
		type: z
			.enum(['unsubscribed', 'active', 'bounced'])
			.optional()
			.describe('Filters type of contact'),
		search: z
			.string()
			.optional()
			.describe(
				'Search string which will search all the properties of a contact for a matching value',
			),
		limit: z
			.number()
			.min(1)
			.max(50)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
		contact_type: z
			.enum(['contact', 'employee'])
			.optional()
			.describe('Type of contact'),
		'created_date.gte': stamp
			.optional()
			.describe('Filter contacts created after the given date'),
		'created_date.lte': stamp
			.optional()
			.describe('Filter contacts created before the given date'),
	}),
	'contacts.get': z.strictObject({
		id: segment.describe('contact id of a particular contact'),
	}),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			full_name: z.string().optional().describe('Full Name of contact'),
			email: z
				.string()
				.optional()
				.describe(
					'Email of contact. Can be optional only if anonymous contact feature is enabled.',
				),
			phone: z.string().optional().describe('Phone number of the contact'),
			mobile: z.string().optional().describe('Mobile number of the contact'),
			job_title: z.string().optional().describe('Job Title of the contact'),
			contact_type: z
				.enum(['contact', 'employee'])
				.optional()
				.describe('Type of contact'),
			referenceId: identifier
				.optional()
				.describe('Reference ID of the anonymous contact'),
			unique_id: identifier
				.optional()
				.describe(
					'Unique ID of the contact (1-255 characters, no leading/trailing spaces)',
				),
			unsubscribed: z
				.literal(true)
				.optional()
				.describe('Send true if the contact does not want email.'),
			unsubscribe_text: z
				.string()
				.optional()
				.describe('Reason for unsubscribing'),
		}),
	}),
	'contacts.createMany': z.strictObject({
		body: z
			.array(
				z.strictObject({
					full_name: z.string().optional().describe('Full Name of contact'),
					email: z
						.string()
						.optional()
						.describe(
							'Email of contact. Can be optional only if anonymous contact feature is enabled.',
						),
					phone: z.string().optional().describe('Phone number of the contact'),
					mobile: z
						.string()
						.optional()
						.describe('Mobile number of the contact'),
					job_title: z.string().optional().describe('Job Title of the contact'),
					contact_type: z
						.enum(['contact', 'employee'])
						.optional()
						.describe('Type of contact'),
					contact_list_ids: z
						.array(z.number())
						.min(1)
						.max(100)
						.optional()
						.describe('List ids to which the contact should be added'),
					referenceId: identifier
						.optional()
						.describe('Reference ID of the anonymous contact'),
					unique_id: identifier
						.optional()
						.describe(
							'Unique ID of the contact (1-255 characters, no leading/trailing spaces)',
						),
					unsubscribed: z
						.literal(true)
						.optional()
						.describe('Send true if the contact does not want email.'),
					unsubscribe_text: z
						.string()
						.optional()
						.describe('Reason for unsubscribing'),
				}),
			)
			.min(1)
			.max(100)
			.min(1),
	}),
	'contacts.getBatch': z.strictObject({
		token: ownKey.describe('Token to get the batch contact creation status'),
	}),
	'contacts.update': z.strictObject({
		id: segment.describe('ID of the contact to be updated'),
		body: z
			.strictObject({
				full_name: z.string().optional().describe('Full Name of contact'),
				email: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Email of contact. Can be optional only if anonymous contact feature is enabled.',
					),
				phone: z
					.string()
					.min(1)
					.optional()
					.describe('Phone number of the contact'),
				mobile: z
					.string()
					.min(1)
					.optional()
					.describe('Mobile number of the contact'),
				job_title: z.string().optional().describe('Job Title of the contact'),
				referenceId: identifier
					.optional()
					.describe('Reference ID of the anonymous contact'),
				unique_id: identifier
					.optional()
					.describe(
						'Unique ID of the contact (1-255 characters, no leading/trailing spaces)',
					),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'contacts.setSubscription': z.strictObject({
		id: segment.describe('ID of the contact to be updated'),
		body: z.strictObject({
			unsubscribed: z
				.boolean()
				.describe('true unsubscribes, false subscribes again.'),
			unsubscribe_text: z
				.string()
				.optional()
				.describe('Reason for unsubscribing.'),
		}),
	}),
	'contacts.remove': z.strictObject({
		id: segment.describe('ID of the contact to be deleted'),
	}),
	'contacts.listRecentlySurveyed': z.strictObject({
		body: z.strictObject({
			days: z
				.number()
				.int()
				.min(1)
				.max(365)
				.describe('Look-back window in days (1-365)'),
			survey_id: identifier
				.optional()
				.describe(
					'Count only shares of this survey; omit to count shares of every survey',
				),
			channel_id: identifier
				.optional()
				.describe('Count only shares of this share channel; needs survey_id'),
			contacts: z
				.array(
					z.strictObject({
						email: z.string().optional().describe('Email of the recipient'),
						mobile: z
							.string()
							.optional()
							.describe(
								'Mobile number of the recipient, exactly as stored on the contact',
							),
					}),
				)
				.min(1)
				.max(500)
				.describe('Recipients to check (1-500), one email or mobile per item'),
		}),
	}),
	'contactLists.list': z.strictObject({}),
	'contactLists.get': z.strictObject({ id: segment }),
	'contactLists.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
		}),
	}),
	'contactLists.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'contactLists.remove': z.strictObject({ id: segment }),
	'contactProperties.list': z.strictObject({}),
	'contactProperties.create': z.strictObject({
		body: z.strictObject({
			type: z.enum([
				'NUMBER',
				'EMAIL',
				'SINGLE_LINE_TEXT',
				'MULTI_LINE_TEXT',
				'DATE',
				'URL',
				'DROPDOWN',
				'MULTI_SELECT',
			]),
			label: z.string(),
			description: z.string().optional(),
			contact_property_group_id: identifier.optional(),
		}),
	}),
	'contactProperties.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				label: z.string().optional(),
				description: z.string().optional(),
				contact_property_group_id: identifier.optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'contactProperties.remove': z.strictObject({ id: segment }),
	'channels.list': z.strictObject({
		survey_id: identifier,
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
		type: z
			.enum([
				'EMAIL',
				'LINK',
				'EMBED',
				'QR_CODE',
				'SMS',
				'WHATSAPP',
				'KIOSK',
				'SOCIAL_GOOGLE',
				'SOCIAL_TWITTER',
				'SOCIAL_FACEBOOK',
				'OFFLINE',
				'EMAIL_EMBED',
				'INAPP',
				'MOBILE_SDK',
				'SYSTEM',
				'TEST_EMAIL',
				'TEST_SMS',
				'SLACK',
				'TEAMS',
				'INTERCOM',
				'PORTAL',
				'SPOTCHECK',
				'SMART_REACH',
				'SFTP',
				'ECHO_PHONE_INBOUND',
				'ECHO_PHONE_OUTBOUND',
			])
			.optional(),
	}),
	'channels.get': z.strictObject({
		id: segment.describe('Id of the channel'),
		survey_id: identifier,
	}),
	'channels.create': z.strictObject({
		body: z
			.strictObject({
				type: z
					.enum(['EMAIL', 'SMS', 'LINK', 'OFFLINE'])
					.describe('Type of the channel'),
				mode: z
					.enum(['BLAST', 'RECURRING', 'RELATIVE_RECURRING'])
					.optional()
					.describe(
						'Mode of the channel, not required when type is LINK and OFFLINE',
					),
				contacts: z
					.array(
						z.strictObject({
							email: z
								.string()
								.optional()
								.describe(
									'Email of contact. Required based on account primary identifier / channel type.',
								),
							mobile: z
								.string()
								.optional()
								.describe(
									'Mobile number in E.164 format. Required based on account primary identifier / channel type.',
								),
							uniqueId: identifier
								.optional()
								.describe(
									'Unique identifier of the contact. Required based on account primary identifier.',
								),
							referenceId: identifier
								.optional()
								.describe('Reference ID of the anonymous contact'),
							variables: z.record(z.string(), z.json()).optional(),
						}),
					)
					.min(1)
					.max(20000)
					.optional(),
				contact_list_ids: z.array(z.number()).min(1).max(20).optional(),
				variables: z.record(z.string(), z.json()).optional(),
				survey_id: identifier.describe('Id of the survey'),
				name: z.string().describe('Name of the channel'),
				send_after_date: later
					.optional()
					.describe('Timestamp at which survey should be sent'),
				send_after_days: z
					.number()
					.min(1)
					.optional()
					.describe('Number of days after which survey should be shared'),
				schedule: z
					.strictObject({
						frequency: z.enum(['WEEKLY', 'MONTHLY', 'YEARLY']).optional(),
						config: z
							.strictObject({
								h: z.array(z.number().min(0).max(23)).min(1),
								m: z.array(z.number().min(0).max(60)).min(1),
								d: z
									.array(
										z.union([
											z.literal(0),
											z.literal(1),
											z.literal(2),
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
										]),
									)
									.min(1),
							})
							.optional(),
					})
					.optional(),
				relative_schedule: z
					.strictObject({
						first_nps: z
							.strictObject({
								delay: z
									.number()
									.min(1)
									.describe('Delay after which first survey to be shared'),
								unit: z
									.enum(['Days', 'Months', 'Hours'])
									.describe('Unit of the delay'),
								contact_property_id: identifier.describe(
									'Id of the contact property, only DATE type contact properties are allowed',
								),
							})
							.optional(),
						after_first_nps_schedule: z
							.enum([
								'NONE',
								'EVERY_45_DAYS',
								'EVERY_3_MONTHS',
								'EVERY_6_MONTHS',
								'EVERY_1_YEAR',
							])
							.optional()
							.describe('Repetition of survey sharing after first share'),
					})
					.optional(),
				reminders: z
					.array(
						z.strictObject({
							subject: z
								.string()
								.optional()
								.describe(
									'Subject of the reminder, both {company_name} and {survey_link} variables are required when channel type is SMS',
								),
							body: z
								.string()
								.optional()
								.describe(
									'Body of the reminder. Not required for SMS channel type. Note:Placeholders are supported for Customer Experience (CX) surveys only.',
								),
							type: z
								.enum(['NOT_RESPONDED', 'PARTIALLY_RESPONDED'])
								.describe('Type of the responders'),
							frequency: z
								.enum(['Days', 'Weeks', 'Months'])
								.describe('Unit of the delay'),
							interval: z
								.number()
								.int()
								.min(1)
								.max(365)
								.optional()
								.describe(
									'Delay after which reminder to be sent. The delay cannot be more than 365 days, 52 weeks or 12 months.',
								),
							properties: z
								.strictObject({
									embed_first_question: z.boolean(),
									custom_footer: z.boolean(),
									custom_footer_value: z.string().optional(),
									preview_text: z
										.string()
										.optional()
										.describe('Pre-header of the Email'),
								})
								.optional()
								.describe('Properties of the reminder'),
						}),
					)
					.optional()
					.describe('Array of reminders'),
				sms: z
					.strictObject({
						message: z
							.string()
							.optional()
							.describe(
								'Message of sms, both {company_name} and {survey_link} variables are required.',
							),
						twilio_consent_agreed: z
							.boolean()
							.optional()
							.describe(
								'For using SurveySparrow message service you need to agree the consent',
							),
						target_id: identifier
							.optional()
							.describe(
								'Id of the custom target, default target will be taken if not given',
							),
					})
					.optional()
					.describe('Only required when type is SMS'),
				email: z
					.strictObject({
						subject: z.string().optional().describe('Subject of the email'),
						properties: z
							.strictObject({
								body: z.string().optional().describe('Body of the email'),
								from_address: z
									.string()
									.optional()
									.describe('From address of the email'),
								embed_first_question: z.boolean(),
								custom_footer: z.boolean().optional(),
								custom_footer_value: z
									.string()
									.optional()
									.describe('Custom footer value'),
								show_surveysparrow_branding: z
									.boolean()
									.describe('Set true to show SurveySparrow branding on email'),
								reply_to: z
									.string()
									.optional()
									.describe('Reply to address of the email'),
								preview_text: z
									.string()
									.optional()
									.describe('Pre-header of the Email'),
							})
							.optional(),
						theme_id: identifier.optional().describe('Id of the email theme'),
					})
					.optional(),
				link: z
					.strictObject({
						title: z
							.string()
							.optional()
							.describe('Title of the weblink channel'),
						description: z
							.string()
							.optional()
							.describe('Description of the web link channel'),
						image_link: z
							.string()
							.optional()
							.describe(
								'Image link of the weblink channel, provide link for a JPEG or PNG image. Get best results when the image is 1200 x 630 pixels',
							),
					})
					.optional(),
				offline: z
					.strictObject({
						animation_direction: z
							.enum(['Horizontal', 'Vertical'])
							.optional()
							.describe('Animation Direction of the offline channel'),
					})
					.optional(),
				ignore_throttled_contacts: z
					.boolean()
					.default(false)
					.describe(
						'true also surveys people who have reached the limit on how often one person is surveyed. This plugin sends false unless you choose true.',
					),
				accept_anonymous_response: z
					.boolean()
					.optional()
					.describe('Only applicable for CX survey types'),
			})
			.superRefine((v, c) => {
				const m = shareProblem(v, true);
				if (m)
					c.addIssue({
						code: 'custom',
						message: m,
						path: [v.mode ? 'schedule' : 'mode'],
					});
			}),
	}),
	'channels.update': z.strictObject({
		id: segment.describe('Id of the channel'),
		body: z
			.strictObject({
				name: z.string().optional().describe('Name of the channel'),
				mode: z
					.enum(['BLAST', 'RECURRING', 'RELATIVE_RECURRING'])
					.optional()
					.describe('Mode of the channel, not required when type is LINK'),
				survey_id: identifier.describe('Id of the survey'),
				contacts: z
					.array(
						z.strictObject({
							email: z
								.string()
								.optional()
								.describe(
									'Email ID of the contact. Required based on account primary identifier / channel type.',
								),
							mobile: z
								.string()
								.optional()
								.describe(
									'Mobile number in E.164 format. Required based on account primary identifier / channel type.',
								),
							uniqueId: identifier
								.optional()
								.describe(
									'Unique identifier of the contact. Required based on account primary identifier.',
								),
							referenceId: identifier
								.optional()
								.describe('Reference ID of the anonymous contact'),
							variables: z.record(z.string(), z.json()).optional(),
						}),
					)
					.min(1)
					.max(20000)
					.optional(),
				contact_list_ids: z
					.array(z.number())
					.max(20)
					.optional()
					.describe("Id's of Contact Lists"),
				variables: z.record(z.string(), z.json()).optional(),
				send_after_date: later
					.optional()
					.describe('Timestamp at which survey should be sent'),
				send_after_days: z
					.number()
					.min(1)
					.optional()
					.describe('Number of days after which survey should be shared'),
				schedule: z
					.strictObject({
						frequency: z.enum(['WEEKLY', 'MONTHLY', 'YEARLY']).optional(),
						config: z
							.strictObject({
								h: z.array(z.number().min(0).max(23)).min(1),
								m: z.array(z.number().min(0).max(60)).min(1),
								d: z
									.array(
										z.union([
											z.literal(0),
											z.literal(1),
											z.literal(2),
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
										]),
									)
									.min(1),
							})
							.optional(),
					})
					.optional(),
				relative_schedule: z
					.strictObject({
						first_nps: z
							.strictObject({
								delay: z
									.number()
									.min(1)
									.describe('Delay after which first survey to be shared'),
								unit: z
									.enum(['Days', 'Months', 'Hours'])
									.describe('Unit of the delay'),
								contact_property_id: identifier.describe(
									'Id of the contact property, only DATE type contact properties are allowed',
								),
							})
							.optional(),
						after_first_nps_schedule: z
							.enum([
								'NONE',
								'EVERY_45_DAYS',
								'EVERY_3_MONTHS',
								'EVERY_6_MONTHS',
								'EVERY_1_YEAR',
							])
							.optional()
							.describe('Repetition of survey sharing after first share'),
					})
					.optional(),
				reminders: z
					.array(
						z.strictObject({
							subject: z
								.string()
								.optional()
								.describe(
									'Subject of the reminder, both {company_name} and {survey_link} variables are required when channel type is SMS',
								),
							body: z
								.string()
								.optional()
								.describe(
									'Body of the reminder. Not required for SMS channel type. Note:Placeholders are supported for Customer Experience (CX) surveys only.',
								),
							type: z
								.enum(['NOT_RESPONDED', 'PARTIALLY_RESPONDED'])
								.describe('Type of the responders'),
							frequency: z
								.enum(['Days', 'Weeks', 'Months'])
								.describe('Unit of the delay'),
							interval: z
								.number()
								.min(1)
								.max(365)
								.optional()
								.describe(
									'Delay after which reminder to be sent. The delay cannot be more than 365 days, 52 weeks or 12 months.',
								),
							properties: z
								.strictObject({
									embed_first_question: z.boolean(),
									custom_footer: z.boolean(),
									custom_footer_value: z.string().optional(),
									preview_text: z.string().optional(),
								})
								.optional()
								.describe(
									'Properties of the reminder will be applicable for email reminders only.',
								),
						}),
					)
					.optional()
					.describe('Array of reminders'),
				sms: z
					.strictObject({
						message: z
							.string()
							.optional()
							.describe(
								'Message of sms, both {company_name} and {survey_link} variables are required.',
							),
						twilio_consent_agreed: z
							.boolean()
							.optional()
							.describe(
								'For using SurveySparrow message service you need to agree the consent',
							),
						target_id: identifier
							.optional()
							.describe(
								'Id of the custom target, default target will be taken if not given',
							),
						triggerLanguage: z
							.string()
							.optional()
							.describe('Language of a specific Update API trigger'),
					})
					.optional(),
				email: z
					.strictObject({
						subject: z.string().optional().describe('Subject of the email'),
						properties: z
							.strictObject({
								from_address: z
									.string()
									.optional()
									.describe('From address of the email'),
								embed_first_question: z
									.boolean()
									.optional()
									.describe(
										'Set true to embed the first question in the email',
									),
								custom_footer: z
									.boolean()
									.optional()
									.describe('Set true to show the custom footer in the email'),
								custom_footer_value: z
									.string()
									.optional()
									.describe('Custom footer value'),
								show_surveysparrow_branding: z
									.boolean()
									.optional()
									.describe('Set true to show SurveySparrow branding on email'),
								reply_to: z
									.string()
									.optional()
									.describe('Reply to address of the email'),
								language: z
									.string()
									.optional()
									.describe(
										'Deprecated, use triggerLanguage. Saves the language of an email channel. On update, returns 400 when sent with is_default false or with a different triggerLanguage',
									),
								triggerLanguage: z
									.string()
									.optional()
									.describe(
										"Language to send this update's survey in: a language code, or recipient_language to send each contact the survey in their own contact language (email channels only; needs the Share Surveys in Contact Language feature). Not validated on create. On update, returns 400 when the survey, the email or an existing reminder is not translated to the language.",
									),
								is_default: z
									.boolean()
									.optional()
									.describe(
										"Email channels only, needs triggerLanguage. true (default): triggerLanguage becomes the channel's language for later updates that do not send one. false: it applies to this update only",
									),
								preview_text: z
									.string()
									.optional()
									.describe('Pre-header of the Email'),
							})
							.optional(),
						theme_id: identifier.optional().describe('Id of the email theme'),
					})
					.optional(),
				link: z
					.strictObject({
						title: z
							.string()
							.optional()
							.describe('Title of the weblink channel'),
						description: z
							.string()
							.optional()
							.describe('Description of the web link channel'),
						image_link: z
							.string()
							.optional()
							.describe(
								'Image link of the weblink channel, provide link for a JPEG or PNG image. Get best results when the image is 1200 x 630 pixels',
							),
					})
					.optional(),
				ignore_throttled_contacts: z
					.boolean()
					.default(false)
					.describe(
						'true also surveys people who have reached the limit on how often one person is surveyed. This plugin sends false unless you choose true.',
					),
				accept_anonymous_response: z
					.boolean()
					.optional()
					.describe('Only applicable for CX survey types'),
				active: z
					.boolean()
					.optional()
					.describe(
						'Set True for Activating the channel, Set False for Pausing the channel',
					),
			})
			.superRefine((v, c) => {
				const m = shareProblem(v, false);
				if (m)
					c.addIssue({
						code: 'custom',
						message: m,
						path: [v.mode ? 'schedule' : 'mode'],
					});
			}),
	}),
	'channels.clone': z.strictObject({
		id: segment.describe('Id of the channel'),
		body: z.strictObject({
			survey_id: identifier.describe('Id of the survey'),
		}),
	}),
	'channels.remove': z.strictObject({
		id: segment.describe('Id of the channel'),
		survey_id: identifier.describe('Id of the survey'),
	}),
	'channels.getSummary': z.strictObject({
		id: segment.describe('Id of the channel'),
		body: z.strictObject({
			survey_id: identifier.describe('Id of the survey'),
		}),
	}),
	'channels.createUniqueLinks': z.strictObject({
		body: z
			.strictObject({
				survey_id: identifier.describe('Id of Survey'),
				channel_id: identifier.describe('Id of Channel'),
				contact_ids: z
					.array(z.number())
					.max(100)
					.optional()
					.describe("Id's of Contact"),
				contacts: z
					.array(
						z.strictObject({
							full_name: z.string().optional().describe('Full Name of contact'),
							email: z.string().optional().describe('Email of contact'),
							phone: z
								.string()
								.optional()
								.describe('Phone number of the contact'),
							mobile: z
								.string()
								.optional()
								.describe('Mobile number of the contact'),
							uniqueId: identifier
								.optional()
								.describe('Unique identifier of the contact'),
							job_title: z
								.string()
								.optional()
								.describe('Job Title of the contact'),
							contact_type: z
								.enum(['contact', 'employee'])
								.optional()
								.describe('Type of the contact'),
							variables: z.record(z.string(), z.json()).optional(),
							expires_at: z
								.union([
									z.number().int().min(1).max(365),
									z.iso.date(),
									z.iso.datetime({ offset: true }),
								])
								.optional(),
						}),
					)
					.min(1)
					.max(100)
					.optional()
					.describe('Array of contact objects'),
				contact_list_ids: z
					.array(z.number())
					.max(100)
					.optional()
					.describe("Id's of Contact Lists"),
				short_url: z
					.boolean()
					.optional()
					.describe('Create short link for the survey'),
				expiry_type: z
					.enum(['absolute', 'relative'])
					.optional()
					.describe(
						"How every expires_at in the request is read: absolute (a date, the default when not sent) or relative (a number of days after the link is created). A contact's own expires_at overrides the top-level one",
					),
				expires_at: z
					.union([
						z.number().int().min(1).max(365),
						z.iso.date(),
						z.iso.datetime({ offset: true }),
					])
					.optional(),
				variables: z.record(z.string(), z.json()).optional(),
			})
			.refine(expiryOk, {
				message:
					'expires_at is a date, or a number of days with expiry_type relative.',
				path: ['expires_at'],
			}),
	}),
	'reminders.list': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
		channel_id: identifier.describe('Id of the channel'),
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
	}),
	'reminders.get': z.strictObject({
		id: segment.describe('Reminder ID, from reminders.list.'),
		survey_id: identifier.describe('Id of the survey'),
		channel_id: identifier.describe('Id of the channel'),
	}),
	'reminders.create': z.strictObject({
		body: z.strictObject({
			channel_id: identifier.describe('Id of the channel'),
			survey_id: identifier.describe('Id of Survey'),
			body: z.string().optional(),
			subject: z.string().optional(),
			frequency: z.enum(['Days', 'Weeks', 'Months', 'Years']),
			type: z.enum(['NOT_RESPONDED', 'PARTIALLY_RESPONDED']),
			interval: z
				.number()
				.int()
				.min(1)
				.max(365)
				.optional()
				.describe(
					'Delay after which reminder to be sent. The delay cannot be more than 365 days, 52 weeks, 12 months or 1 year.',
				),
			properties: z
				.strictObject({
					embed_first_question: z.boolean(),
					custom_footer: z.boolean(),
					custom_footer_value: z.string().optional(),
				})
				.optional()
				.describe('Properties of the reminder'),
			preview_text: z.string().optional(),
		}),
	}),
	'reminders.remove': z.strictObject({
		id: segment.describe('Reminder ID, from reminders.list.'),
		survey_id: identifier.describe('Id of the survey'),
		channel_id: identifier.describe('Id of the channel'),
	}),
	'emailThemes.list': z.strictObject({}),
	'targets.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(200)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'responses.list': z.strictObject({
		limit: z.number().min(1).max(200).optional(),
		survey_id: identifier,
		contact_id: identifier.optional(),
		page: z.number().min(1).optional(),
		'date.gte': stamp.optional(),
		'date.lte': stamp.optional(),
		'created_date.gte': stamp.optional(),
		'created_date.lte': stamp.optional(),
		state: z.enum(['started', 'completed', 'all']).optional(),
		order_by: z.enum(['startTime', 'id', 'completedTime']).optional(),
		order: z.enum(['ASC', 'DESC']).optional(),
		preserve_format: z.boolean().optional(),
		response_url: z.boolean().optional(),
	}),
	'responses.get': z.strictObject({
		id: segment.describe('Id of response'),
		survey_id: identifier,
		preserve_format: z.boolean().optional(),
		response_url: z.boolean().optional(),
	}),
	'responses.listProperties': z.strictObject({}),
	'responses.create': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			contact_id: identifier.optional().describe('ID of the contact'),
			channel_id: identifier.optional().describe('ID of the channel'),
			variables: z.record(z.string(), z.json()).optional(),
			meta_data: z
				.strictObject({
					os: z.string().optional().describe('OS of the response'),
					browser: z.string().optional().describe('Browser of response'),
					time_zone: z.string().optional().describe('Time Zone of response'),
					browser_language: z
						.string()
						.optional()
						.describe('Browser Language of the response'),
					date_time: z
						.string()
						.optional()
						.describe(
							'Date and Time of submission. Should be in the ISO format',
						),
					tags: z.array(z.string()).optional().describe('Tags of response'),
					ip: z.string().optional().describe('Tags of response'),
					device_type: z
						.string()
						.optional()
						.describe('Device Type of response'),
					language: z.string().optional().describe('Language of response'),
				})
				.optional(),
			answers: z
				.array(
					z.strictObject({
						question_id: identifier.describe('ID of the question'),
						parent_question_id: identifier
							.optional()
							.describe('ID of the parent question'),
						answer: z.string().describe('Answer of question'),
						other_txt: z.string().optional().describe('Other Text Answer'),
						matrix_txt: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Text Input'),
						matrix_int: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Rating'),
						region_code: z
							.string()
							.optional()
							.describe('Region code of Answer'),
						time: z.string().optional().describe('Time of Answer'),
						time_zone: z.string().optional().describe('TimeZone of Answer'),
					}),
				)
				.min(1),
		}),
	}),
	'responses.submit': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			contact_id: identifier.optional().describe('ID of the contact'),
			channel_id: identifier.optional().describe('ID of the channel'),
			variables: z.record(z.string(), z.json()).optional(),
			meta_data: z
				.strictObject({
					os: z.string().optional().describe('OS of the response'),
					browser: z.string().optional().describe('Browser of response'),
					time_zone: z.string().optional().describe('Time Zone of response'),
					browser_language: z
						.string()
						.optional()
						.describe('Browser Language of the response'),
					date_time: z
						.string()
						.optional()
						.describe(
							'Date and Time of submission. Should be in the ISO format',
						),
					tags: z.array(z.string()).optional().describe('Tags of response'),
					ip: z.string().optional().describe('Tags of response'),
					device_type: z
						.string()
						.optional()
						.describe('Device Type of response'),
					language: z.string().optional().describe('Language of response'),
				})
				.optional(),
			answers: z
				.array(
					z.strictObject({
						question_id: identifier.describe('ID of the question'),
						parent_question_id: identifier
							.optional()
							.describe('ID of the parent question'),
						answer: z.string().describe('Answer of question'),
						other_txt: z.string().optional().describe('Other Text Answer'),
						matrix_txt: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Text Input'),
						matrix_int: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Rating'),
						region_code: z
							.string()
							.optional()
							.describe('Region code of Answer'),
						time: z.string().optional().describe('Time of Answer'),
						time_zone: z.string().optional().describe('TimeZone of Answer'),
					}),
				)
				.min(1),
		}),
	}),
	'responses.importMany': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			responses: z
				.array(
					z.strictObject({
						contact_id: identifier.optional().describe('ID of the contact'),
						contact: z
							.strictObject({
								full_name: z
									.string()
									.optional()
									.describe('Full Name of contact'),
								email: z
									.string()
									.optional()
									.describe(
										'Email of contact. Can be optional only if anonymous contact feature is enabled.',
									),
								phone: z
									.string()
									.optional()
									.describe('Phone number of the contact'),
								mobile: z
									.string()
									.optional()
									.describe('Mobile number of the contact'),
								job_title: z
									.string()
									.optional()
									.describe('Job Title of the contact'),
								contact_type: z
									.enum(['contact', 'employee'])
									.optional()
									.describe('Type of contact'),
								referenceId: identifier
									.optional()
									.describe('Reference ID of the anonymous contact'),
							})
							.optional()
							.describe('Contact of the submission'),
						variables: z.record(z.string(), z.json()).optional(),
						channel_id: identifier.optional().describe('ID of the channel'),
						meta_data: z
							.strictObject({
								os: z.string().optional().describe('OS of the response'),
								browser: z.string().optional().describe('Browser of response'),
								time_zone: z
									.string()
									.optional()
									.describe('Time Zone of response'),
								browser_language: z
									.string()
									.optional()
									.describe('Browser Language of the response'),
								date_time: z
									.string()
									.optional()
									.describe(
										'Date and Time of submission. Should be in the ISO format',
									),
								tags: z
									.array(z.string())
									.optional()
									.describe('Tags of response'),
								ip: z.string().optional().describe('Tags of response'),
								device_type: z
									.string()
									.optional()
									.describe('Device Type of response'),
								language: z
									.string()
									.optional()
									.describe('Language of response'),
							})
							.optional(),
						answers: z
							.array(
								z.strictObject({
									question_id: identifier.describe('ID of the question'),
									parent_question_id: identifier
										.optional()
										.describe('ID of the parent question'),
									answer: z.string().describe('Answer of question'),
									other_txt: z
										.string()
										.optional()
										.describe('Other Text Answer'),
									matrix_txt: z
										.array(z.string())
										.optional()
										.describe('Matrix Answer for Text Input'),
									matrix_int: z
										.array(z.string())
										.optional()
										.describe('Matrix Answer for Rating'),
									region_code: z
										.string()
										.optional()
										.describe('Region code of Answer'),
									time: z.string().optional().describe('Time of Answer'),
									time_zone: z
										.string()
										.optional()
										.describe('TimeZone of Answer'),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(400),
		}),
	}),
	'responses.getBatch': z.strictObject({
		token: ownKey.describe('The unique identifier of the job'),
	}),
	'responses.start': z.strictObject({
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			contact_id: identifier.optional().describe('ID of the contact'),
			channel_id: identifier.optional().describe('ID of the channel'),
			meta_data: z
				.strictObject({
					os: z.string().optional().describe('OS of the response'),
					browser: z.string().optional().describe('Browser of response'),
					time_zone: z.string().optional().describe('Time Zone of response'),
					browser_language: z
						.string()
						.optional()
						.describe('Browser Language of the response'),
					date_time: z
						.string()
						.optional()
						.describe(
							'Date and Time of submission. Should be in the ISO format',
						),
				})
				.optional(),
		}),
	}),
	'responses.addAnswers': z.strictObject({
		response_id: segment.describe('ID of the response'),
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			answers: z
				.array(
					z.strictObject({
						question_id: identifier.describe('ID of the question'),
						parent_question_id: identifier
							.optional()
							.describe('ID of the parent question'),
						answer: z.string().describe('Answer of question'),
						other_txt: z.string().optional().describe('Other Text Answer'),
						matrix_txt: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Text Input'),
						matrix_int: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Rating'),
						region_code: z
							.string()
							.optional()
							.describe('Region code of Answer'),
						time: z.string().optional().describe('Time of Answer'),
						time_zone: z.string().optional().describe('TimeZone of Answer'),
					}),
				)
				.min(1),
			variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'responses.complete': z.strictObject({
		response_id: segment.describe('ID of the response'),
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
		}),
	}),
	'responses.update': z.strictObject({
		id: segment.describe('ID of the response'),
		body: z.strictObject({
			survey_id: identifier.describe('ID of the survey'),
			contact_id: identifier.optional().describe('ID of the contact'),
			answers: z
				.array(
					z.strictObject({
						question_id: identifier.describe('ID of the question'),
						parent_question_id: identifier
							.optional()
							.describe('ID of the parent question'),
						answer: z.string().describe('Answer of question'),
						other_txt: z.string().optional().describe('Other Text Answer'),
						matrix_txt: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Text Input'),
						matrix_int: z
							.array(z.string())
							.optional()
							.describe('Matrix Answer for Rating'),
						region_code: z
							.string()
							.optional()
							.describe('Region code of Answer'),
						time: z.string().optional().describe('Time of Answer'),
						time_zone: z.string().optional().describe('TimeZone of Answer'),
					}),
				)
				.min(1),
			variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'responses.remove': z.strictObject({
		id: segment,
		survey_id: identifier,
		delete_quota: z.boolean().optional(),
	}),
	'metrics.get': z.strictObject({
		type: z.enum(['CES', 'CSAT', 'NPS']).describe('Value should be one of NPS'),
		survey_id: identifier
			.optional()
			.describe(
				'If survey_id is not passed, metrics for all CX surveys in the account will be fetched',
			),
		'date.gte': stamp.optional(),
		'date.lte': stamp.optional(),
	}),
	'metrics.listResponses': z.strictObject({
		'date.gte': stamp.optional(),
		'date.lte': stamp.optional(),
		limit: z.number().optional().describe('Maximum results a page can have'),
		page: z.number().optional().describe('Page Number'),
		survey_id: identifier.describe('Id of the Survey'),
		type: z
			.enum(['CES', 'CSAT', 'NPS'])
			.describe('Value should be one of CX metric type'),
		category: z
			.enum(['Promoters', 'Passives', 'Detractors'])
			.optional()
			.describe(
				'Only these answers of an NPS survey. SurveySparrow lists no values for CSAT and CES, so leave it out there.',
			),
	}),
	'reports.getQuestion': z.strictObject({
		survey_id: identifier.describe('ID of the survey'),
		question_id: identifier.describe('ID of the question'),
		start_date: stamp.optional().describe('Start date of the date range'),
		end_date: stamp.optional().describe('End date of the date range'),
	}),
	'reports.getPublicLink': z.strictObject({
		survey_id: identifier.describe('ID of the survey'),
	}),
	'tickets.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Record limit per request; default is 50, maximum is 100.'),
		page: z
			.number()
			.int()
			.min(1)
			.max(9007199254740991)
			.optional()
			.describe('Page of results'),
		requester_id: identifier
			.optional()
			.describe("Ticket requester's contact id"),
		assignee_id: identifier.optional().describe("Ticket agent's user id"),
		team_id: identifier.optional().describe("Ticket team's id"),
		priority: z.number().int().optional().describe('Ticket priority'),
		status: z.number().int().optional().describe('Ticket status'),
		'created_date.gte': stamp
			.optional()
			.describe(
				'Ticket created date greater than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'created_date.lte': stamp
			.optional()
			.describe(
				'Ticket created date less than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'updated_date.gte': stamp
			.optional()
			.describe(
				'Ticket updated date greater than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'updated_date.lte': stamp
			.optional()
			.describe(
				'Ticket updated date less than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		trash: z
			.enum(['true', 'false', 'null'])
			.optional()
			.describe(
				"Filter tickets based on trash status. 'true' returns only trashed tickets; 'false', 'null', or an empty value returns only active tickets.",
			),
	}),
	'tickets.get': z.strictObject({ id: segment.describe('Ticket ID') }),
	'tickets.create': z.strictObject({
		requester_id: z
			.number()
			.optional()
			.describe("Ticket requester's contact id"),
		email: z.string().optional().describe("Ticket requester's contact email"),
		phone: z.string().optional().describe("Ticket requester's contact phone"),
		mobile: z.string().optional().describe("Ticket requester's contact mobile"),
		unique_id: z
			.string()
			.optional()
			.describe(
				"Ticket requester's contact unique id. Used to map the requester when the account keys contacts by unique id.",
			),
		subject: z.string().min(1).describe('Ticket subject'),
		description: z
			.string()
			.optional()
			.describe(
				'Ticket description. Supports mentioning contacts using @email format.',
			),
		priority: z.number().describe('Ticket priority'),
		status: z.number().describe('Ticket status'),
		template_id: z.number().optional().describe('Ticket template id'),
		parent_ticket_id: z
			.number()
			.optional()
			.describe('The ID of the parent ticket to which this ticket is related'),
		child_ticket_ids: z
			.array(z.number())
			.optional()
			.describe(
				'An array of ticket IDs representing the child tickets associated with this ticket',
			),
		source: z.number().optional().describe('Ticket source'),
		submission_id: z.number().optional().describe('Response ID'),
		nps_submission_id: z.number().optional().describe('NPS Response ID'),
		assignee_id: z.number().optional().describe("Ticket agent's user id"),
		team_id: z.number().optional().describe("Ticket team's id"),
		custom_fields: custom.optional(),
		attachments: z
			.array(FileInputSchema)
			.max(5)
			.optional()
			.describe('Files for the ticket, up to 5 of 15 MB.'),
	}),
	'tickets.createMany': z.strictObject({
		body: z
			.array(
				z.strictObject({
					requester_id: identifier
						.optional()
						.describe("Ticket requester's contact id"),
					email: z
						.string()
						.optional()
						.describe("Ticket requester's contact email"),
					phone: z
						.string()
						.optional()
						.describe("Ticket requester's contact phone"),
					mobile: z
						.string()
						.optional()
						.describe("Ticket requester's contact mobile"),
					unique_id: identifier
						.optional()
						.describe(
							"Ticket requester's contact unique id. Used to map the requester when the account keys contacts by unique id.",
						),
					subject: z.string().describe('Ticket subject'),
					description: z.string().optional().describe('Ticket description'),
					priority: z.number().describe('Ticket priority'),
					status: z.number().describe('Ticket status'),
					source: z.number().optional().describe('Ticket source'),
					submission_id: identifier.optional().describe('Response ID'),
					nps_submission_id: identifier.optional().describe('NPS Response ID'),
					assignee_id: identifier.optional().describe("Ticket agent's user id"),
					team_id: identifier.optional().describe("Ticket team's id"),
					custom_fields: z.record(z.string(), z.json()).optional(),
				}),
			)
			.min(1)
			.max(100)
			.min(1),
	}),
	'tickets.getBatch': z.strictObject({
		token: ownKey.describe('Token to get the batch ticket creation status'),
	}),
	'tickets.update': z.strictObject({
		id: segment.describe('Ticket ID'),
		body: z
			.strictObject({
				priority: z.number().optional().describe('Ticket priority'),
				status: z.number().optional().describe('Ticket status'),
				assignee_id: identifier.optional().describe("Ticket agent's user id"),
				team_id: identifier.optional().describe("Ticket team's id"),
				parent_ticket_id: identifier
					.nullable()
					.optional()
					.describe(
						'Links the current ticket to a parent ticket when a valid ticket ID is provided. Removes the parent-child relationship if null is provided.',
					),
				child_ticket_ids: z
					.array(z.number())
					.optional()
					.describe(
						'Replaces all existing child tickets with the provided IDs, if an empty array ([]) is provided, all child associations will be removed.',
					),
				custom_fields: z.record(z.string(), z.json()).optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'tickets.changeRequester': z.strictObject({
		id: segment.describe('Ticket ID'),
		body: z
			.strictObject({
				requester_id: identifier
					.optional()
					.describe("Ticket requester's contact id"),
				email: z
					.string()
					.optional()
					.describe("Ticket requester's contact email"),
				phone: z
					.string()
					.optional()
					.describe("Ticket requester's contact phone"),
				mobile: z
					.string()
					.optional()
					.describe("Ticket requester's contact mobile"),
				unique_id: identifier
					.optional()
					.describe(
						"Ticket requester's contact unique id. Used to map the requester when the account keys contacts by unique id.",
					),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'tickets.remove': z.strictObject({ id: segment.describe('Ticket ID') }),
	'tickets.listComments': z.strictObject({
		id: segment.describe('Ticket ID'),
		private: z
			.boolean()
			.optional()
			.describe(
				'Comment visibility; true for private, false for public visibility.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Record limit per request; default is 50, maximum is 100.'),
		page: z.number().int().min(1).optional().describe('Page of results'),
		'created_date.gte': stamp
			.optional()
			.describe(
				'Comment created date greater than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'created_date.lte': stamp
			.optional()
			.describe(
				'Comment created date less than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
	}),
	'tickets.addNote': z.strictObject({
		id: segment.describe('Ticket ID.'),
		body: z
			.string()
			.min(1)
			.refine((v) => !/@[^\s@<>]+@[^\s@<>]+/.test(v), {
				message: 'A private note can not mention a contact.',
			})
			.describe('Text of the note. It may hold b, i, u, a and br tags.'),
		attachments: z
			.array(FileInputSchema)
			.max(10)
			.optional()
			.describe('Files: pdf, png, jpeg, mp3, csv or wav, up to 15 MB.'),
	}),
	'tickets.reply': z.strictObject({
		id: segment.describe('Ticket ID.'),
		body: z
			.string()
			.min(1)
			.describe(
				'Text of the comment. It may hold b, i, u, a and br tags. An @email mentions that contact.',
			),
		attachments: z
			.array(FileInputSchema)
			.max(10)
			.optional()
			.describe('Files: pdf, png, jpeg, mp3, csv or wav, up to 15 MB.'),
	}),
	'ticketFields.list': z.strictObject({
		'created_date.gte': stamp
			.optional()
			.describe(
				'Ticket field created date greater than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'created_date.lte': stamp
			.optional()
			.describe(
				'Ticket field created date less than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'updated_date.gte': stamp
			.optional()
			.describe(
				'Ticket field updated date greater than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		'updated_date.lte': stamp
			.optional()
			.describe(
				'Ticket field updated date less than or equal to. Should be in the format YYYY-MM-DDTHH:MM:SS',
			),
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Record limit per request; default is 50, maximum is 100.'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'ticketFields.get': z.strictObject({
		id: segment.describe('Ticket field ID'),
	}),
	'ticketTemplates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page of results'),
	}),
	'reviews.listPlatforms': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'reviews.getPlatform': z.strictObject({
		id: segment.describe('Id of Platform'),
	}),
	'reviews.listLocations': z.strictObject({
		page: z.number().min(1).optional().describe('Page of results'),
		limit: z
			.number()
			.min(1)
			.max(50)
			.optional()
			.describe('Number of records you would like in a request'),
	}),
	'reviews.getLocation': z.strictObject({
		id: segment.describe('Id of AppPlatform'),
	}),
	'reviews.list': z.strictObject({
		app_platform_id: identifier.describe('Id of AppPlatform'),
		'rating.lte': z
			.number()
			.min(1)
			.max(5)
			.optional()
			.describe('Rating greater than filer is optional'),
		'rating.gte': z
			.number()
			.min(1)
			.max(5)
			.optional()
			.describe('Rating less than filter is optional'),
		'review_date.lte': stamp
			.optional()
			.describe('less than filter is optional'),
		'review_date.gte': stamp
			.optional()
			.describe('greater than filer is optional'),
		limit: z
			.number()
			.min(1)
			.max(50)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'reviews.get': z.strictObject({
		id: segment.describe('Id of Review'),
		app_platform_id: identifier,
	}),
	'employee360.listSubjects': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
		email: z.string().optional(),
	}),
	'employee360.listEvaluators': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
		subject_id: identifier.describe('Id of the subject'),
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
	}),
	'employee360.listApprovers': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
		limit: z.number().min(1).max(100).optional(),
		page: z.number().min(1).optional(),
	}),
	'employee360.listRelations': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
	}),
	'employee360.getReport': z.strictObject({
		survey_id: identifier.describe('Id of the survey'),
		subject_id: identifier.describe('Id of the subject'),
	}),
	'employee360.invite': z.strictObject({
		survey_id: identifier,
		body: z
			.strictObject({
				subject: z.strictObject({ full_name: z.string(), email: z.string() }),
				evaluators: z.array(
					z.strictObject({
						full_name: z.string(),
						email: z.string(),
						relation: z.string(),
					}),
				),
				approver: z.strictObject({ full_name: z.string(), email: z.string() }),
				properties: z.strictObject({
					require_approval: z.boolean(),
					self_evaluation: z.boolean(),
					self_nomination: z.boolean(),
				}),
				invite_now: z.boolean().optional(),
				schedule: later.optional(),
			})
			.refine((v) => (v.invite_now === true) !== (v.schedule !== undefined), {
				message: 'Send invite_now true, or a schedule.',
				path: ['schedule'],
			}),
	}),
	'employee360.updateEvaluators': z.strictObject({
		survey_id: identifier,
		subject_id: identifier,
		body: z.strictObject({
			evaluators: z
				.array(
					z.strictObject({
						full_name: z.string(),
						email: z.string(),
						relation: z.string(),
					}),
				)
				.min(1),
		}),
	}),
	'users.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(50)
			.optional()
			.describe('number of records to be fetched'),
		page: z.number().min(1).optional().describe('Page of the contacts'),
	}),
	'users.get': z.strictObject({ id: segment }),
	'users.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			email: z.string(),
			role_id: identifier,
		}),
	}),
	'users.rename': z.strictObject({
		id: segment,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'users.changeRole': z.strictObject({
		id: segment,
		body: z.strictObject({
			role_id: z.number().int().describe('Role ID, from roles.list.'),
		}),
	}),
	'users.remove': z.strictObject({ id: segment }),
	'roles.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
	}),
	'teams.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of records you would like in a request'),
		page: z.number().min(1).optional().describe('Page of results'),
		type: z.enum(['SURVEY', 'TICKET']).optional().describe('Type of team'),
	}),
	'teams.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('Team name'),
			type: z
				.enum(['SURVEY', 'TICKET'])
				.optional()
				.describe('Team type, if not provided will be "SURVEY" by default'),
			user_id: z
				.array(identifier)
				.max(100)
				.optional()
				.describe('Id of users who should be added to the team'),
			enable_round_robin: z
				.boolean()
				.optional()
				.describe('Enable round robin for the team'),
		}),
	}),
	'webhooks.list': z.strictObject({
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe('Maximum results per page'),
		page: z.number().min(1).optional().describe('Page number in pagination'),
		survey_id: identifier.optional().describe('Id of Survey'),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			survey_id: z.number().int(),
			name: z.string().optional(),
			description: z.string().optional(),
			url: webhookUrl,
			http_method: z.enum(['POST', 'GET', 'PATCH', 'PUT', 'DELETE']),
			headers: z
				.array(secretHeader)
				.optional()
				.describe('Headers to send. The list replaces the old one.'),
			payload: custom.optional().describe('Body to send.'),
			include_partial_submission: z
				.boolean()
				.optional()
				.describe('Also send unfinished responses.'),
			event_type: z
				.string()
				.optional()
				.describe('Such as submission_completed.'),
			object_type: z.string().optional().describe('Such as survey.'),
		}),
	}),
	'webhooks.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				url: webhookUrl.optional(),
				http_method: z
					.enum(['POST', 'GET', 'PATCH', 'PUT', 'DELETE'])
					.optional(),
				headers: z
					.array(secretHeader)
					.optional()
					.describe('Headers to send. The list replaces the old one.'),
				payload: custom.optional().describe('Body to send.'),
				include_partial_submission: z
					.boolean()
					.optional()
					.describe('Also send unfinished responses.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'webhooks.remove': z.strictObject({ id: segment }),
	'auditLogs.list': z.strictObject({
		event_type: z
			.enum([
				'SURVEY_CREATED',
				'SURVEY_EDITED',
				'SURVEY_DELETED',
				'THEME_ADDED',
				'THEME_EDITED',
				'THEME_DELETED',
				'USER_CREATED',
				'USER_DELETED',
				'USER_EDITED',
				'CONTACT_CREATED',
				'CONTACT_UPDATED',
				'CONTACT_DELETED',
				'CONTACT_PROPERTY_CREATED',
				'CONTACT_PROPERTY_EDITED',
				'CONTACT_PROPERTY_DELETED',
				'WORKSPACE_CREATED',
				'WORKSPACE_DELETED',
				'WORKSPACE_EDITED',
				'SYNC_DEVICES',
				'SURVEY_RESPONSE_IMPORT',
				'SURVEY_RESPONSE_DELETION',
				'SURVEY_CLOSED',
				'SURVEY_RESTORED',
				'SURVEY_OWNERSHIP_TRANSFER',
				'FOLDER_USER_ACCESS_GRANT',
				'FOLDER_USER_ACCESS_REMOVE',
				'FOLDER_TEAM_ACCESS_GRANT',
				'FOLDER_TEAM_ACCESS_REMOVE',
				'SURVEY_MOVED',
				'SURVEY_PASSWORD_CREATED',
				'SURVEY_PASSWORD_DELETED',
				'SURVEY_PASSWORD_EDITED',
				'QUESTION_CATALOG_CREATED',
				'QUESTION_CATALOG_DELETED',
				'LOGIN',
				'LOGOUT',
				'TICKET_TEMPLATE_CREATED',
				'TICKET_TEMPLATE_UPDATED',
				'TICKET_TEMPLATE_DELETED',
				'SANDBOX_SURVEY_CLONED_TO_SANDBOX',
				'SANDBOX_SURVEY_CLONED_TO_MAIN',
				'SANDBOX_BULK_CLONE_TO_SANDBOX',
				'SANDBOX_ACCOUNT_CREATED',
				'SANDBOX_USERS_ADDED',
				'SANDBOX_SURVEY_SYNCED',
				'SANDBOX_CLONE_WITHIN_SANDBOX',
				'SANDBOX_BULK_CLONE_WITHIN_SANDBOX',
				'SANDBOX_SURVEY_CLONED_IMPORT',
				'SANDBOX_BULK_CLONED_IMPORT',
				'SANDBOX_MIGRATE_FROM_LABS',
				'FIREWALL_RULE_CREATED',
				'FIREWALL_RULE_UPDATED',
				'FIREWALL_RULE_DELETED',
				'CUSTOM_RESPONSE_RATE_SWITCHED',
				'CUSTOM_METRIC_CREATED',
				'CUSTOM_METRIC_UPDATED',
				'CUSTOM_METRIC_DELETED',
				'SURVEY_FOLDER_MOVED',
				'PRIMARY_ID_CONTACT_CREATED',
				'PRIMARY_ID_CONTACT_UPDATED',
				'PRIMARY_ID_CONTACT_MIGRATION_STARTED',
				'PRIMARY_ID_CONTACT_RESOLUTION_SUBMITTED',
				'PRIMARY_ID_CONTACT_MIGRATION_REVERTED',
				'PRIMARY_ID_CONTACT_BACKUP_INITIATED',
				'TARGET_ADDED',
				'TARGET_EDITED',
				'TARGET_DELETED',
			])
			.optional()
			.describe('type of audit logs'),
		page: z
			.number()
			.min(1)
			.optional()
			.describe(
				'The page number to start searching audit logs. Default page number is 1',
			),
		limit: z
			.number()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'The maximum number of audit logs response per page. Defaults is 100 if not provided. Maximum allowed value is 500.',
			),
		start_date: stamp.optional().describe('Start date of data range'),
		end_date: stamp.optional().describe('End date of data range'),
	}),
	'auditLogs.get': z.strictObject({ id: segment.describe('Id of audit log') }),
	'auditLogs.listSubscriptions': z.strictObject({
		event_type: z
			.enum([
				'SURVEY_CREATED',
				'SURVEY_EDITED',
				'SURVEY_DELETED',
				'THEME_ADDED',
				'THEME_EDITED',
				'THEME_DELETED',
				'USER_CREATED',
				'USER_DELETED',
				'USER_EDITED',
				'CONTACT_CREATED',
				'CONTACT_UPDATED',
				'CONTACT_DELETED',
				'CONTACT_PROPERTY_CREATED',
				'CONTACT_PROPERTY_EDITED',
				'CONTACT_PROPERTY_DELETED',
				'WORKSPACE_CREATED',
				'WORKSPACE_DELETED',
				'WORKSPACE_EDITED',
				'SYNC_DEVICES',
				'SURVEY_RESPONSE_IMPORT',
				'SURVEY_RESPONSE_DELETION',
				'SURVEY_CLOSED',
				'SURVEY_RESTORED',
				'SURVEY_OWNERSHIP_TRANSFER',
				'FOLDER_USER_ACCESS_GRANT',
				'FOLDER_USER_ACCESS_REMOVE',
				'FOLDER_TEAM_ACCESS_GRANT',
				'FOLDER_TEAM_ACCESS_REMOVE',
				'SURVEY_MOVED',
				'SURVEY_PASSWORD_CREATED',
				'SURVEY_PASSWORD_DELETED',
				'SURVEY_PASSWORD_EDITED',
				'QUESTION_CATALOG_CREATED',
				'QUESTION_CATALOG_DELETED',
				'LOGIN',
				'LOGOUT',
				'TICKET_TEMPLATE_CREATED',
				'TICKET_TEMPLATE_UPDATED',
				'TICKET_TEMPLATE_DELETED',
				'SANDBOX_SURVEY_CLONED_TO_SANDBOX',
				'SANDBOX_SURVEY_CLONED_TO_MAIN',
				'SANDBOX_BULK_CLONE_TO_SANDBOX',
				'SANDBOX_ACCOUNT_CREATED',
				'SANDBOX_USERS_ADDED',
				'SANDBOX_SURVEY_SYNCED',
				'SANDBOX_CLONE_WITHIN_SANDBOX',
				'SANDBOX_BULK_CLONE_WITHIN_SANDBOX',
				'SANDBOX_SURVEY_CLONED_IMPORT',
				'SANDBOX_BULK_CLONED_IMPORT',
				'SANDBOX_MIGRATE_FROM_LABS',
				'FIREWALL_RULE_CREATED',
				'FIREWALL_RULE_UPDATED',
				'FIREWALL_RULE_DELETED',
				'CUSTOM_RESPONSE_RATE_SWITCHED',
				'CUSTOM_METRIC_CREATED',
				'CUSTOM_METRIC_UPDATED',
				'CUSTOM_METRIC_DELETED',
				'SURVEY_FOLDER_MOVED',
				'PRIMARY_ID_CONTACT_CREATED',
				'PRIMARY_ID_CONTACT_UPDATED',
				'PRIMARY_ID_CONTACT_MIGRATION_STARTED',
				'PRIMARY_ID_CONTACT_RESOLUTION_SUBMITTED',
				'PRIMARY_ID_CONTACT_MIGRATION_REVERTED',
				'PRIMARY_ID_CONTACT_BACKUP_INITIATED',
				'TARGET_ADDED',
				'TARGET_EDITED',
				'TARGET_DELETED',
			])
			.optional()
			.describe('Type of the event'),
		page: z
			.number()
			.min(1)
			.optional()
			.describe(
				'The page number to start searching audit log event. Default page number is 1',
			),
		limit: z
			.number()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The maximum number of audit log event response per page. Defaults is 50 if not provided. Maximum allowed value is 100.',
			),
	}),
	'auditLogs.subscribe': z.strictObject({
		body: z.strictObject({
			events: z
				.array(
					z.strictObject({
						name: z.enum([
							'SURVEY_CREATED',
							'SURVEY_EDITED',
							'SURVEY_DELETED',
							'THEME_ADDED',
							'THEME_EDITED',
							'THEME_DELETED',
							'USER_CREATED',
							'USER_DELETED',
							'USER_EDITED',
							'CONTACT_CREATED',
							'CONTACT_UPDATED',
							'CONTACT_DELETED',
							'CONTACT_PROPERTY_CREATED',
							'CONTACT_PROPERTY_EDITED',
							'CONTACT_PROPERTY_DELETED',
							'WORKSPACE_CREATED',
							'WORKSPACE_DELETED',
							'WORKSPACE_EDITED',
							'SYNC_DEVICES',
							'SURVEY_RESPONSE_IMPORT',
							'SURVEY_RESPONSE_DELETION',
							'SURVEY_CLOSED',
							'SURVEY_RESTORED',
							'SURVEY_OWNERSHIP_TRANSFER',
							'FOLDER_USER_ACCESS_GRANT',
							'FOLDER_USER_ACCESS_REMOVE',
							'FOLDER_TEAM_ACCESS_GRANT',
							'FOLDER_TEAM_ACCESS_REMOVE',
							'SURVEY_MOVED',
							'SURVEY_PASSWORD_CREATED',
							'SURVEY_PASSWORD_DELETED',
							'SURVEY_PASSWORD_EDITED',
							'QUESTION_CATALOG_CREATED',
							'QUESTION_CATALOG_DELETED',
							'LOGIN',
							'LOGOUT',
							'TICKET_TEMPLATE_CREATED',
							'TICKET_TEMPLATE_UPDATED',
							'TICKET_TEMPLATE_DELETED',
							'SANDBOX_SURVEY_CLONED_TO_SANDBOX',
							'SANDBOX_SURVEY_CLONED_TO_MAIN',
							'SANDBOX_BULK_CLONE_TO_SANDBOX',
							'SANDBOX_ACCOUNT_CREATED',
							'SANDBOX_USERS_ADDED',
							'SANDBOX_SURVEY_SYNCED',
							'SANDBOX_CLONE_WITHIN_SANDBOX',
							'SANDBOX_BULK_CLONE_WITHIN_SANDBOX',
							'SANDBOX_SURVEY_CLONED_IMPORT',
							'SANDBOX_BULK_CLONED_IMPORT',
							'SANDBOX_MIGRATE_FROM_LABS',
							'FIREWALL_RULE_CREATED',
							'FIREWALL_RULE_UPDATED',
							'FIREWALL_RULE_DELETED',
							'CUSTOM_RESPONSE_RATE_SWITCHED',
							'CUSTOM_METRIC_CREATED',
							'CUSTOM_METRIC_UPDATED',
							'CUSTOM_METRIC_DELETED',
							'SURVEY_FOLDER_MOVED',
							'PRIMARY_ID_CONTACT_CREATED',
							'PRIMARY_ID_CONTACT_UPDATED',
							'PRIMARY_ID_CONTACT_MIGRATION_STARTED',
							'PRIMARY_ID_CONTACT_RESOLUTION_SUBMITTED',
							'PRIMARY_ID_CONTACT_MIGRATION_REVERTED',
							'PRIMARY_ID_CONTACT_BACKUP_INITIATED',
							'TARGET_ADDED',
							'TARGET_EDITED',
							'TARGET_DELETED',
						]),
					}),
				)
				.min(1),
			http_method: z.enum(['GET', 'PUT', 'POST', 'DELETE']),
			url: webhookUrl,
			headers: z
				.record(
					z.string(),
					z.string().refine((v) => v !== '***', {
						message: 'Enter the real value, not the mask.',
					}),
				)
				.optional()
				.describe('Headers to send.'),
		}),
	}),
	'auditLogs.unsubscribe': z.strictObject({
		id: segment.describe('Id of event to be deleted'),
	}),
};
export const surveysparrowEndpointOutputSchemas = {
	'surveys.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				archived: z.boolean().nullish(),
				survey_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_folder_id: identifier.nullish(),
				survey_folder_name: z.string().nullish(),
			}),
		),
	}),
	'surveys.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			archived: z.boolean().nullish(),
			survey_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			survey_folder_id: identifier.nullish(),
			survey_folder_name: z.string().nullish(),
		}),
	}),
	'surveys.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				archived: z.boolean().nullish(),
				survey_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_folder_id: identifier.nullish(),
				survey_folder_name: z.string().nullish(),
			})
			.nullish(),
	}),
	'surveys.update': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				archived: z.boolean().nullish(),
				survey_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_folder_id: identifier.nullish(),
				survey_folder_name: z.string().nullish(),
			}),
		),
	}),
	'surveys.updateSettings': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				archived: z.boolean().nullish(),
				survey_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_folder_id: identifier.nullish(),
				survey_folder_name: z.string().nullish(),
			}),
		),
	}),
	'surveys.clone': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				archived: z.boolean().nullish(),
				survey_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_folder_id: identifier.nullish(),
				survey_folder_name: z.string().nullish(),
			})
			.nullish(),
	}),
	'questions.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				position: z.string().nullish(),
				hasDisplayLogic: z.boolean().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				survey_id: identifier.nullish(),
				section_id: identifier.nullish(),
				account_id: identifier.nullish(),
				parent_question_id: identifier.nullish(),
			}),
		),
	}),
	'questions.create': undocumented.nullable(),
	'questions.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				type: z.string().nullish(),
				position: z.string().nullish(),
				hasDisplayLogic: z.boolean().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				survey_id: identifier.nullish(),
				section_id: identifier.nullish(),
				account_id: identifier.nullish(),
				parent_question_id: identifier.nullish(),
			})
			.nullish(),
	}),
	'questions.remove': z.record(z.string(), z.json()),
	'sections.create': undocumented.nullable(),
	'sections.update': undocumented.nullable(),
	'sections.remove': z.null(),
	'variables.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				label: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'variables.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				label: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
	}),
	'variables.createMany': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				label: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'variables.remove': z.null(),
	'expressions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				representation: z.array(z.string().nullable()).nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'languages.list': z.looseObject({
		data: z.looseObject({
			standardLanguages: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						name: z.string().nullish(),
						label: z.string().nullish(),
						flag: z.string().nullish(),
					}),
				)
				.nullish(),
			customLanguages: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						name: z.string().nullish(),
						label: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'languages.create': z.looseObject({
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'translations.create': z.looseObject({
		data: z
			.looseObject({
				languageCreated: z
					.array(
						z.looseObject({
							translateByGoogle: z.boolean().nullish(),
							isCustomLanguage: z.boolean().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
				languageSkipped: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'translations.export': z.looseObject({
		data: z.looseObject({ translationFile: z.string().nullish() }),
	}),
	'translations.remove': z.looseObject({
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'translations.update': z.looseObject({
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'folders.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				auto_created: z.boolean().nullish(),
				visibility: z.string().nullish(),
				teams: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				surveys: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							surveType: z.string().nullish(),
						}),
					)
					.nullish(),
				parent_survey_folder_id: identifier.nullish(),
				users: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				subfolders: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				echoes: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'folders.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			auto_created: z.boolean().nullish(),
			visibility: z.string().nullish(),
			teams: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
			surveys: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						surveType: z.string().nullish(),
					}),
				)
				.nullish(),
			parent_survey_folder_id: identifier.nullish(),
			users: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
			subfolders: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			echoes: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'folders.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				auto_created: z.boolean().nullish(),
				visibility: z.string().nullish(),
				teams: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				surveys: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							surveType: z.string().nullish(),
						}),
					)
					.nullish(),
				parent_survey_folder_id: identifier.nullish(),
				users: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				subfolders: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				echoes: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'folders.rename': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				auto_created: z.boolean().nullish(),
				visibility: z.string().nullish(),
				teams: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				surveys: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							surveType: z.string().nullish(),
						}),
					)
					.nullish(),
				parent_survey_folder_id: identifier.nullish(),
				users: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				subfolders: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				echoes: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'folders.share': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				auto_created: z.boolean().nullish(),
				visibility: z.string().nullish(),
				teams: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				surveys: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							surveType: z.string().nullish(),
						}),
					)
					.nullish(),
				parent_survey_folder_id: identifier.nullish(),
				users: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
				subfolders: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				echoes: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'folders.remove': z.record(z.string(), z.json()),
	'contacts.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(z.string().nullable()),
	}),
	'contacts.get': undocumented,
	'contacts.create': z.looseObject({
		data: z
			.looseObject({
				full_name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				mobile: z.string().nullish(),
				job_title: z.string().nullish(),
				contact_type: z.string().nullish(),
				referenceId: identifier.nullish(),
				unique_id: identifier.nullish(),
				unsubscribed: z.boolean().nullish(),
				unsubscribe_text: z.string().nullish(),
			})
			.nullish(),
	}),
	'contacts.createMany': z.looseObject({
		message: z.string().nullish(),
		token: z.string().nullish(),
	}),
	'contacts.getBatch': undocumented,
	'contacts.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				active: z.boolean().nullish(),
				unsubscribed: z.boolean().nullish(),
				unsubscribed_at: z.string().nullish(),
				phone: z.string().nullish(),
				mobile: z.string().nullish(),
				jobTitle: z.string().nullish(),
				contactLists: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'contacts.setSubscription': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				active: z.boolean().nullish(),
				unsubscribed: z.boolean().nullish(),
				unsubscribed_at: z.string().nullish(),
				phone: z.string().nullish(),
				mobile: z.string().nullish(),
				jobTitle: z.string().nullish(),
				contactLists: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'contacts.remove': z.null(),
	'contacts.listRecentlySurveyed': z.looseObject({
		data: z.array(
			z.looseObject({
				email: z.string().nullish(),
				mobile: z.string().nullish(),
				last_shared_at: z.string().nullish(),
			}),
		),
		errors: z
			.array(
				z.looseObject({
					email: z.string().nullish(),
					mobile: z.string().nullish(),
					message: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contactLists.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
			}),
		),
	}),
	'contactLists.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	}),
	'contactLists.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
	}),
	'contactLists.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
	}),
	'contactLists.remove': z.null(),
	'contactProperties.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				contact_property_group_id: identifier.nullish(),
				group: z.string().nullish(),
			}),
		),
	}),
	'contactProperties.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				contact_property_group_id: identifier.nullish(),
				group: z.string().nullish(),
			})
			.nullish(),
	}),
	'contactProperties.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				contact_property_group_id: identifier.nullish(),
				group: z.string().nullish(),
			})
			.nullish(),
	}),
	'contactProperties.remove': z.record(z.string(), z.json()),
	'channels.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
			}),
		),
	}),
	'channels.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			properties: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'channels.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	'channels.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		warning: z
			.looseObject({
				code: z.string().nullish(),
				message: z.string().nullish(),
				fallback_language: z.string().nullish(),
				unsupported_language_contact_count: z
					.union([z.number(), z.string()])
					.nullish(),
				unsupported_language_contacts: z.array(z.string().nullable()).nullish(),
				unsupported_language_contacts_truncated: z.boolean().nullish(),
				contact_lists_evaluated_at_send: z.boolean().nullish(),
				evaluated_at: z.string().nullish(),
				may_change_before_send: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'channels.clone': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	'channels.remove': z.null(),
	'channels.getSummary': undocumented,
	'channels.createUniqueLinks': z.looseObject({
		data: z.array(
			z.looseObject({
				contact_id: identifier.nullish(),
				survey_link: z.string().nullish(),
				short_url: z.string().nullish(),
				variables: z.record(z.string(), z.json()).nullish(),
				expires_at: z.string().nullish(),
			}),
		),
	}),
	'reminders.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				subject: z.string().nullish(),
				frequency: z.string().nullish(),
				type: z.string().nullish(),
				after_days: z.union([z.number(), z.string()]).nullish(),
				sent_count: z.union([z.number(), z.string()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_id: identifier.nullish(),
				account_id: identifier.nullish(),
				message: z.string().nullish(),
			}),
		),
	}),
	'reminders.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			subject: z.string().nullish(),
			frequency: z.string().nullish(),
			type: z.string().nullish(),
			after_days: z.union([z.number(), z.string()]).nullish(),
			sent_count: z.union([z.number(), z.string()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			survey_id: identifier.nullish(),
			account_id: identifier.nullish(),
			message: z.string().nullish(),
		}),
	}),
	'reminders.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				subject: z.string().nullish(),
				frequency: z.string().nullish(),
				type: z.string().nullish(),
				after_days: z.union([z.number(), z.string()]).nullish(),
				sent_count: z.union([z.number(), z.string()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				survey_id: identifier.nullish(),
				account_id: identifier.nullish(),
				message: z.string().nullish(),
			})
			.nullish(),
	}),
	'reminders.remove': z.null(),
	'emailThemes.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				is_public: z.boolean().nullish(),
			}),
		),
	}),
	'targets.list': z.looseObject({
		data: z.looseObject({
			targets: z.array(z.string().nullable()).nullish(),
			page: z.union([z.number(), z.string()]).nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			has_next_page: z.boolean().nullish(),
		}),
	}),
	'responses.list': z.looseObject({
		total_count: z.union([z.number(), z.string()]).nullish(),
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				survey_id: identifier.nullish(),
				contact_id: identifier.nullish(),
				completed: z.string().nullish(),
				channel_id: identifier.nullish(),
				language: z.string().nullish(),
				completed_time: z.string().nullish(),
				answers: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							question_tags: z.array(z.string().nullable()).nullish(),
							question_id: identifier.nullish(),
							skipped: z.boolean().nullish(),
							sentiment_value: z.union([z.number(), z.string()]).nullish(),
							sentiment_label: z.string().nullish(),
							enrich_type: z.string().nullish(),
							output_datatype: z.string().nullish(),
							error: z.boolean().nullish(),
							error_reason: z.string().nullish(),
							credit_exhausted: z.boolean().nullish(),
						}),
					)
					.nullish(),
				channel: z
					.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'responses.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			survey_id: identifier.nullish(),
			contact_id: identifier.nullish(),
			completed: z.string().nullish(),
			channel_id: identifier.nullish(),
			language: z.string().nullish(),
			completed_time: z.string().nullish(),
			answers: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						question_tags: z.array(z.string().nullable()).nullish(),
						question_id: identifier.nullish(),
						skipped: z.boolean().nullish(),
						sentiment_value: z.union([z.number(), z.string()]).nullish(),
						sentiment_label: z.string().nullish(),
						enrich_type: z.string().nullish(),
						output_datatype: z.string().nullish(),
						error: z.boolean().nullish(),
						error_reason: z.string().nullish(),
						credit_exhausted: z.boolean().nullish(),
					}),
				)
				.nullish(),
			channel: z
				.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'responses.listProperties': undocumented,
	'responses.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				state: z.string().nullish(),
				time_taken: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'responses.submit': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				state: z.string().nullish(),
				time_taken: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'responses.importMany': z.looseObject({
		token: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'responses.getBatch': z.looseObject({
		status: z.string().nullish(),
		data: z.string(),
	}),
	'responses.start': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				state: z.string().nullish(),
				start_time: z.string().nullish(),
			})
			.nullish(),
	}),
	'responses.addAnswers': undocumented.nullable(),
	'responses.complete': z.looseObject({
		data: z
			.looseObject({
				state: z.string().nullish(),
				time_taken: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'responses.update': undocumented.nullable(),
	'responses.remove': z.null(),
	'metrics.get': undocumented,
	'metrics.listResponses': undocumented,
	'reports.getQuestion': undocumented,
	'reports.getPublicLink': undocumented,
	'tickets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				requester: z.record(z.string(), z.json()).nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				description_html: z.string().nullish(),
				priority: z.record(z.string(), z.json()).nullish(),
				status: z.record(z.string(), z.json()).nullish(),
				template_id: identifier.nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				source: z.record(z.string(), z.json()).nullish(),
				agent: z.record(z.string(), z.json()).nullish(),
				team: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				first_response_due: z.string().nullish(),
				resolution_due: z.string().nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'tickets.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			requester: z.record(z.string(), z.json()).nullish(),
			subject: z.string().nullish(),
			description: z.string().nullish(),
			description_html: z.string().nullish(),
			priority: z.record(z.string(), z.json()).nullish(),
			status: z.record(z.string(), z.json()).nullish(),
			template_id: identifier.nullish(),
			custom_fields: z.record(z.string(), z.json()).nullish(),
			source: z.record(z.string(), z.json()).nullish(),
			agent: z.record(z.string(), z.json()).nullish(),
			team: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			first_response_due: z.string().nullish(),
			resolution_due: z.string().nullish(),
		}),
	}),
	'tickets.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				requester: z.record(z.string(), z.json()).nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				description_html: z.string().nullish(),
				priority: z.record(z.string(), z.json()).nullish(),
				status: z.record(z.string(), z.json()).nullish(),
				template_id: identifier.nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				source: z.record(z.string(), z.json()).nullish(),
				agent: z.record(z.string(), z.json()).nullish(),
				team: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				first_response_due: z.string().nullish(),
				resolution_due: z.string().nullish(),
			})
			.nullish(),
	}),
	'tickets.createMany': z.looseObject({
		message: z.string().nullish(),
		token: z.string().nullish(),
	}),
	'tickets.getBatch': z.looseObject({
		status: z.string().nullish(),
		data: z.array(
			z.looseObject({
				status: z.string().nullish(),
				result: z.record(z.string(), z.json()).nullish(),
				message: z.string().nullish(),
			}),
		),
	}),
	'tickets.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				requester: z.record(z.string(), z.json()).nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				description_html: z.string().nullish(),
				priority: z.record(z.string(), z.json()).nullish(),
				status: z.record(z.string(), z.json()).nullish(),
				template_id: identifier.nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				source: z.record(z.string(), z.json()).nullish(),
				agent: z.record(z.string(), z.json()).nullish(),
				team: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				first_response_due: z.string().nullish(),
				resolution_due: z.string().nullish(),
			})
			.nullish(),
	}),
	'tickets.changeRequester': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				requester: z.record(z.string(), z.json()).nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				description_html: z.string().nullish(),
				priority: z.record(z.string(), z.json()).nullish(),
				status: z.record(z.string(), z.json()).nullish(),
				template_id: identifier.nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				source: z.record(z.string(), z.json()).nullish(),
				agent: z.record(z.string(), z.json()).nullish(),
				team: z.record(z.string(), z.json()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				first_response_due: z.string().nullish(),
				resolution_due: z.string().nullish(),
			})
			.nullish(),
	}),
	'tickets.remove': z.null(),
	'tickets.listComments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				body: z.string().nullish(),
				ticket_id: identifier.nullish(),
				private: z.boolean().nullish(),
				agent_id: identifier.nullish(),
				requester_id: identifier.nullish(),
				created_at: z.string().nullish(),
				attachments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'tickets.addNote': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				body: z.string().nullish(),
				ticket_id: identifier.nullish(),
				private: z.boolean().nullish(),
				agent_id: identifier.nullish(),
				requester_id: identifier.nullish(),
				created_at: z.string().nullish(),
				attachments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'tickets.reply': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				body: z.string().nullish(),
				ticket_id: identifier.nullish(),
				private: z.boolean().nullish(),
				agent_id: identifier.nullish(),
				requester_id: identifier.nullish(),
				created_at: z.string().nullish(),
				attachments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'ticketFields.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				internal_name: z.string().nullish(),
				type: z.string().nullish(),
				is_default: z.boolean().nullish(),
				mandatory: z.boolean().nullish(),
				options: z.array(z.string().nullable()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'ticketFields.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			internal_name: z.string().nullish(),
			type: z.string().nullish(),
			is_default: z.boolean().nullish(),
			mandatory: z.boolean().nullish(),
			options: z.array(z.string().nullable()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'ticketTemplates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				fields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'reviews.listPlatforms': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				logo_url: z.string().nullish(),
			}),
		),
	}),
	'reviews.getPlatform': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			label: z.string().nullish(),
			type: z.string().nullish(),
			logo_url: z.string().nullish(),
		}),
	}),
	'reviews.listLocations': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				data_fetch_address: z.string().nullish(),
				location: z.string().nullish(),
				is_active: z.boolean().nullish(),
				platform_id: identifier.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'reviews.getLocation': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			data_fetch_address: z.string().nullish(),
			location: z.string().nullish(),
			is_active: z.boolean().nullish(),
			platform_id: identifier.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'reviews.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				rating: z.union([z.number(), z.string()]).nullish(),
				review_title: z.string().nullish(),
				review_content: z.string().nullish(),
				review_date: z.string().nullish(),
				reviewer_name: z.string().nullish(),
				reviewer_photo_url: z.string().nullish(),
				app_platform_id: identifier.nullish(),
			}),
		),
	}),
	'reviews.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			rating: z.union([z.number(), z.string()]).nullish(),
			review_title: z.string().nullish(),
			review_content: z.string().nullish(),
			review_date: z.string().nullish(),
			reviewer_name: z.string().nullish(),
			reviewer_photo_url: z.string().nullish(),
			app_platform_id: identifier.nullish(),
		}),
	}),
	'employee360.listSubjects': z.looseObject({
		data: z.looseObject({
			list: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						joined_portal: z.boolean().nullish(),
						properties: z
							.looseObject({
								self_evaluation: z.boolean().nullish(),
								self_nomination: z.boolean().nullish(),
								require_approval: z.boolean().nullish(),
							})
							.nullish(),
						approver: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								joined_portal: z.boolean().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			limit: z.union([z.number(), z.string()]).nullish(),
			page: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'employee360.listEvaluators': z.looseObject({
		data: z.looseObject({
			list: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						status: z.string().nullish(),
						joined_portal: z.boolean().nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			limit: z.union([z.number(), z.string()]).nullish(),
			page: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'employee360.listApprovers': z.looseObject({
		data: z.looseObject({
			list: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						joined_portal: z.boolean().nullish(),
						approvals: z.union([z.number(), z.string()]).nullish(),
						approved: z.union([z.number(), z.string()]).nullish(),
						declined: z.union([z.number(), z.string()]).nullish(),
						pending: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			limit: z.union([z.number(), z.string()]).nullish(),
			page: z.union([z.number(), z.string()]).nullish(),
		}),
	}),
	'employee360.listRelations': z.looseObject({
		data: z.looseObject({
			list: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						label: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'employee360.getReport': undocumented,
	'employee360.invite': undocumented.nullable(),
	'employee360.updateEvaluators': undocumented.nullable(),
	'users.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				admin: z.boolean().nullish(),
				owner: z.boolean().nullish(),
				agency_owner: z.boolean().nullish(),
				verified: z.boolean().nullish(),
				role_id: identifier.nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'users.get': z.looseObject({
		data: z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			admin: z.boolean().nullish(),
			owner: z.boolean().nullish(),
			agency_owner: z.boolean().nullish(),
			verified: z.boolean().nullish(),
			role_id: identifier.nullish(),
		}),
	}),
	'users.create': undocumented.nullable(),
	'users.rename': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				admin: z.boolean().nullish(),
				owner: z.boolean().nullish(),
				agency_owner: z.boolean().nullish(),
				verified: z.boolean().nullish(),
				role_id: identifier.nullish(),
			})
			.nullish(),
	}),
	'users.changeRole': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				admin: z.boolean().nullish(),
				owner: z.boolean().nullish(),
				agency_owner: z.boolean().nullish(),
				verified: z.boolean().nullish(),
				role_id: identifier.nullish(),
			})
			.nullish(),
	}),
	'users.remove': z.null(),
	'roles.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				account_id: identifier.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'teams.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				account_id: identifier.nullish(),
				business_hour_id: identifier.nullish(),
				round_robin_enabled: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			}),
		),
		has_next_page: z.boolean().nullish(),
	}),
	'teams.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				account_id: identifier.nullish(),
				business_hour_id: identifier.nullish(),
				round_robin_enabled: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
		has_next_page: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				eventType: z.string().nullish(),
				description: z.string().nullish(),
				objectType: z.string().nullish(),
				httpMethod: z.string().nullish(),
				headers: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				properties: z
					.looseObject({
						payload: z.string().nullish(),
						includePartialSubmission: z.boolean().nullish(),
					})
					.nullish(),
				disabled: z.boolean().nullish(),
			}),
		),
	}),
	'webhooks.create': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				eventType: z.string().nullish(),
				description: z.string().nullish(),
				objectType: z.string().nullish(),
				httpMethod: z.string().nullish(),
				headers: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				properties: z
					.looseObject({
						payload: z.string().nullish(),
						includePartialSubmission: z.boolean().nullish(),
					})
					.nullish(),
				disabled: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'webhooks.update': z.looseObject({
		data: z
			.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				eventType: z.string().nullish(),
				description: z.string().nullish(),
				objectType: z.string().nullish(),
				httpMethod: z.string().nullish(),
				headers: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
				properties: z
					.looseObject({
						payload: z.string().nullish(),
						includePartialSubmission: z.boolean().nullish(),
					})
					.nullish(),
				disabled: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'webhooks.remove': z.record(z.string(), z.json()),
	'auditLogs.list': z.looseObject({
		has_next_page: z.boolean(),
		count: z.union([z.number(), z.string()]).nullish(),
		list: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					event: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'auditLogs.get': undocumented,
	'auditLogs.listSubscriptions': z.looseObject({
		has_next_page: z.boolean().nullish(),
		count: z.union([z.number(), z.string()]).nullish(),
		events: z.array(
			z.looseObject({
				id: identifier.nullish(),
				event: z.string().nullish(),
				url: z.string().nullish(),
				http_method: z.string().nullish(),
				headers: z.record(z.string(), z.json()).nullish(),
			}),
		),
	}),
	'auditLogs.subscribe': z.looseObject({
		events: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					event: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'auditLogs.unsubscribe': z.null(),
};
