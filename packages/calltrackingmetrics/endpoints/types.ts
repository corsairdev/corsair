import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
const phone = z
	.string()
	.regex(
		/^\+\d{6,15}$/,
		'Use a plus and the country code, such as +14105551212',
	);
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/, 'Use YYYY-MM-DD')
	.refine(
		(v) => new Date(v + 'T00:00:00Z').toJSON()?.slice(0, 10) === v,
		'Not a date on the calendar',
	);
const minutes = z
	.string()
	.regex(/^\d{1,4}$/)
	.refine((v) => Number(v) <= 1440, 'Use minutes after midnight, up to 1440')
	.describe('Minutes after midnight, such as 540 for 9:00.');
const webAddress = z
	.string()
	.regex(/^https?:\/\/[^\s/]+/, 'Use a whole web address');
const filled = z
	.record(z.string().min(1), z.json())
	.refine((v) => Object.keys(v).length > 0, 'Send at least one field');
const formFields = [
	'phone_number',
	'country_code',
	'caller_name',
	'email',
	'visitor_sid',
	'callback_number',
	'receiving_number',
	'delay_calling_by',
];
// The reference shows no reply for these operations, so only an empty record is refused.
const reply = z.union([
	z
		.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
		.refine((v) => Object.keys(v).length > 0),
	z.array(z.json()),
]);
const done = z
	.union([
		z.looseObject({
			id: replyId.nullish(),
			status: z.union([z.string(), z.boolean()]).nullish(),
		}),
		z.array(z.json()),
	])
	.nullable();
export const calltrackingmetricsEndpointInputSchemas = {
	'accounts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		status: z.enum(['active', 'canceled', 'paused']).optional(),
	}),
	'accounts.listNames': z.strictObject({}),
	'accounts.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'accounts.getStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'accounts.create': z.strictObject({
		body: z.strictObject({
			account: z.strictObject({
				name: z.string().min(1),
				timezone_hint: z
					.string()
					.min(1)
					.optional()
					.describe('Such as America/New_York.'),
				website_url: webAddress.optional(),
				contact_number: phone.optional(),
			}),
			billing_type: z.literal('existing'),
			external_billing: z
				.strictObject({
					type: z.literal('stripe'),
					price_schedule_id: identifier,
					stripe_customer_id: z.string().min(1),
				})
				.optional(),
		}),
	}),
	'accounts.cancel': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
	}),
	'accounts.update': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
		body: z
			.strictObject({
				account: z
					.strictObject({
						name: z.string().min(1).optional(),
						timezone_hint: z
							.string()
							.min(1)
							.optional()
							.describe('Such as America/New_York.'),
						website: webAddress.optional(),
						contact_number: phone.optional(),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accounts.start': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
	}),
	'accounts.stop': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
	}),
	'accounts.pause': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
	}),
	'accounts.resume': z.strictObject({
		account_id: segment.describe('The account to change, always named here.'),
	}),
	'accounts.enableAutoRedaction': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			retention_period: z
				.union([z.literal(0), z.literal(30), z.literal(60), z.literal(90)])
				.describe('Days to keep the details.'),
			I_Understand_That_This_Has_Permanent_Data_Retention_Implications: z
				.literal(1)
				.describe('1 to confirm.'),
		}),
	}),
	'accounts.disableAutoRedaction': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			I_Understand_That_This_Has_Permanent_Data_Retention_Implications: z
				.literal(1)
				.describe('1 to confirm.'),
		}),
	}),
	'agency.get': z.strictObject({}),
	'trackingScript.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'trackingScript.getSettings': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'trackingScript.updateSettings': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				tracking_code_setting: z
					.strictObject({
						cookie_duration: z
							.number()
							.optional()
							.describe(
								'Days a visitor keeps their first source. 0 turns cookies off.',
							),
						use_third_party_cookies: z
							.union([z.literal(0), z.literal(1)])
							.optional(),
						score_default_threshold: z.number().int().min(1).max(99).optional(),
						custom_code: z.string().optional().describe('JavaScript.'),
					})
					.optional(),
				blockips: z
					.array(z.string().min(1))
					.optional()
					.describe('IP addresses to leave out.'),
				exclusion_rules: z
					.array(
						z.strictObject({
							field: z.string().min(1),
							match: z.string().min(1),
							rule: z.string().min(1).describe('Such as contains.'),
						}),
					)
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accessGroups.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'accessGroups.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		access_group_id: segment,
	}),
	'accessGroups.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			tracking_numbers: z
				.array(z.string().min(1))
				.optional()
				.describe('Phone numbers or TPN IDs.'),
			users: z
				.array(z.string().min(1))
				.optional()
				.describe('Email addresses or USR IDs.'),
		}),
	}),
	'accessGroups.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		access_group_id: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				tracking_numbers: z
					.array(z.string().min(1))
					.optional()
					.describe('Phone numbers or TPN IDs.'),
				users: z
					.array(z.string().min(1))
					.optional()
					.describe('Email addresses or USR IDs.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'accessGroups.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		access_group_id: segment,
	}),
	'agents.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'agents.getStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agent_id: segment.describe('USR ID.'),
	}),
	'agents.listByStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		status: z
			.string()
			.min(1)
			.optional()
			.describe('Statuses with a comma between them.'),
	}),
	'agents.setStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agent_id: segment.describe('USR ID.'),
		body: z.strictObject({
			status: z
				.string()
				.describe(
					'online, offline or a status of the account. Empty means offline.',
				),
		}),
	}),
	'agents.getUtilization': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		start_time: z.number().int().min(0).describe('Unix time in seconds.'),
		end_time: z.number().int().min(0).describe('Unix time in seconds.'),
	}),
	'agents.listEvents': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		start_time: z.number().int().min(0).describe('Unix time in seconds.'),
		end_time: z.number().int().min(0).describe('Unix time in seconds.'),
	}),
	'agents.assignCall': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agent_id: segment.describe('USR ID.'),
		call_id: identifier,
	}),
	'agents.unassignCall': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agent_id: segment.describe('USR ID.'),
		call_id: identifier,
	}),
	'callSettings.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'callSettings.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_setting_id: segment,
	}),
	'callSettings.getDefault': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'callSettings.listNumbers': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_setting_id: segment,
	}),
	'callSettings.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			recordings_on: z.boolean().optional(),
			outbound_recording_on: z.boolean().optional(),
		}),
	}),
	'callSettings.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_setting_id: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				recordings_on: z
					.boolean()
					.optional()
					.describe('Record incoming calls.'),
				outbound_recording_on: z
					.boolean()
					.optional()
					.describe('Record outgoing calls.'),
				play_message: z
					.string()
					.optional()
					.describe('Spoken to the caller first. Starts with say: or play:.'),
				whisper_on: z.boolean().optional(),
				receiving_whisper: z
					.string()
					.optional()
					.describe('Spoken to the person who answers.'),
				callerid_enabled: z.boolean().optional(),
				use_tracking_number_as_callerid: z.boolean().optional(),
				premium_callerid_enabled: z
					.boolean()
					.optional()
					.describe('Look up more about callers. It costs extra.'),
				transcription: z.boolean().optional(),
				transcription_offset: z.number().optional(),
				transcription_length: z.number().optional(),
				address_lookup: z.boolean().optional(),
				spam_blocking: z.boolean().optional(),
				send_sms_to_callers: z
					.boolean()
					.optional()
					.describe('Text callers by itself.'),
				sms_text: z.string().optional().describe('That text.'),
				override_number_on: z.boolean().optional(),
				override_physical_phone_number_id: identifier.optional(),
				post_back_url: webAddress
					.optional()
					.describe('Address that gets the calls.'),
				virtual_phone_number_ids: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Tracking numbers that use this setting.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'callSettings.setDefault': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_setting_id: segment,
	}),
	'callSettings.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_setting_id: segment,
	}),
	'calls.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Text to look for, or a rule such as tracking_number:"14105555555".',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		start_date: day.optional(),
		end_date: day.optional(),
		time_duration: z
			.string()
			.min(1)
			.optional()
			.describe(
				'A period in place of dates, such as today, last7days or lastmonth.',
			),
		start_day: z
			.string()
			.min(1)
			.optional()
			.describe('First day of the week, such as Sunday. Monday without it.'),
		direction: z
			.array(
				z.enum(['inbound', 'outbound', 'msg_inbound', 'msg_outbound', 'form']),
			)
			.min(1)
			.optional()
			.describe('Kinds to return.'),
		limit_fields: z
			.array(z.string().min(1))
			.optional()
			.describe('Only return these fields, such as id and audio.'),
		all: z.literal(1).optional().describe('1 for the whole agency.'),
		stats: z.literal('on').optional().describe('on adds totals and averages.'),
		contact_number: z
			.string()
			.min(1)
			.optional()
			.describe('Start of the phone number of the contact.'),
		order: z
			.enum(['metrics', 'caller', 'source'])
			.optional()
			.describe('Sort by time, caller name or source.'),
		after: z
			.string()
			.min(1)
			.optional()
			.describe('The after value of the last reply.'),
	}),
	'calls.search': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				filter: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Text to look for, or a rule such as tracking_number:"14105555555".',
					),
				per_page: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe('Records on a page. 10 without it, 100 at most.'),
				start_date: day.optional(),
				end_date: day.optional(),
				time_duration: z
					.string()
					.min(1)
					.optional()
					.describe(
						'A period in place of dates, such as today, last7days or lastmonth.',
					),
				start_day: z
					.string()
					.min(1)
					.optional()
					.describe(
						'First day of the week, such as Sunday. Monday without it.',
					),
				direction: z
					.array(
						z.enum([
							'inbound',
							'outbound',
							'msg_inbound',
							'msg_outbound',
							'form',
						]),
					)
					.min(1)
					.optional()
					.describe('Kinds to return.'),
				limit_fields: z
					.array(z.string().min(1))
					.optional()
					.describe('Only return these fields, such as id and audio.'),
				all: z.literal(1).optional().describe('1 for the whole agency.'),
				stats: z
					.literal('on')
					.optional()
					.describe('on adds totals and averages.'),
				contact_number: z
					.string()
					.min(1)
					.optional()
					.describe('Start of the phone number of the contact.'),
				order: z
					.enum(['metrics', 'caller', 'source'])
					.optional()
					.describe('Sort by time, caller name or source.'),
				page: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Page number, from 1.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'calls.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.getTranscript': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.getMapping': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'calls.getSchema': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'calls.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				alternative_number: phone.optional(),
				street: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				state: z.string().min(1).optional(),
				country: z.string().min(1).optional(),
				postal_code: z.string().min(1).optional(),
				custom_fields: filled
					.optional()
					.describe('API names and values, as customFields.list returns them.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'calls.updateAndTrigger': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				alternative_number: phone.optional(),
				street: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				state: z.string().min(1).optional(),
				country: z.string().min(1).optional(),
				postal_code: z.string().min(1).optional(),
				custom_fields: filled
					.optional()
					.describe('API names and values, as customFields.list returns them.'),
				tag_list: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Tags with a comma between them. They can replace the ones that are there.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'calls.addComment': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			note: z.string().min(1),
			user: z
				.string()
				.min(1)
				.optional()
				.describe('Who the comment is from: an email address or USR ID.'),
		}),
	}),
	'calls.updateComment': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			note_id: identifier,
			note: z.string().min(1),
			user: z
				.string()
				.min(1)
				.optional()
				.describe('An email address or USR ID.'),
		}),
	}),
	'calls.removeComment': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({ note_id: identifier }),
	}),
	'calls.addTag': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		tag: z.string().min(1),
	}),
	'calls.removeTag': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		tag: z.string().min(1),
	}),
	'calls.getSale': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.setSale': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z
			.strictObject({
				name: z
					.string()
					.min(1)
					.optional()
					.describe('Reporting tag, such as a product or sales person.'),
				score: z.number().int().min(1).max(5).optional(),
				conversion: z
					.union([z.literal(0), z.literal(1)])
					.optional()
					.describe('1 if the call led to a sale.'),
				value: z.number().optional().describe('Worth in dollars.'),
				sale_date: day.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'calls.removeSale': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.markSpam': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.unmarkSpam': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.redact': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({ redact_related: z.boolean().optional() }).optional(),
	}),
	'calls.removeRecording': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			I_Understand_That_This_Can_Not_Be_Reversed: z
				.literal('1')
				.describe('"1" to confirm.'),
			remove_transcriptions: z
				.literal('1')
				.optional()
				.describe('"1" to delete the transcripts too.'),
		}),
	}),
	'calls.removeTranscript': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			I_Understand_That_This_Can_Not_Be_Reversed: z
				.literal('1')
				.describe('"1" to confirm.'),
		}),
	}),
	'calls.start': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			call_number: phone.describe('Number to phone.'),
			from_number: z
				.string()
				.min(1)
				.describe(
					'Tracking number to connect it to: a TPN ID or phone number.',
				),
			to_agent: identifier
				.optional()
				.describe('Phone this agent first, then connect them.'),
			to_queue: identifier
				.optional()
				.describe('Phone the agents of this queue first, then connect one.'),
			agent_prompt_message: z
				.string()
				.min(1)
				.max(128)
				.optional()
				.describe('Spoken to the agent, 128 characters at most.'),
			agent_prompt_option: z
				.string()
				.min(1)
				.optional()
				.describe('Key the agent presses to accept: 1 or any.'),
			route: z
				.string()
				.min(1)
				.optional()
				.describe('Other route in place of the one of the tracking number.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the person you phone.'),
			user_id: identifier.optional().describe('User who makes the call.'),
			send_digits: z
				.string()
				.min(1)
				.optional()
				.describe('Keys to press, where w waits a second, such as w1234.'),
			callerid: phone.optional().describe('Verified number to show.'),
			call_setting: z
				.string()
				.min(1)
				.optional()
				.describe('Call setting to use for the greeting and recording.'),
			from_outbound_campaign: z
				.string()
				.min(1)
				.optional()
				.describe('Outbound campaign that picks the nearest tracking number.'),
			autodial: z
				.literal('browser')
				.optional()
				.describe('browser makes the softphone of the agent dial.'),
		}),
	}),
	'calls.end': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.startRecording': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.stopRecording': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'calls.transferToNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			to_number: phone,
			message: z
				.string()
				.min(1)
				.optional()
				.describe('Spoken to the person who answers.'),
			sync: z
				.literal(1)
				.optional()
				.describe('1 to wait for the transfer and get its ID.'),
		}),
	}),
	'calls.transferToAgent': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z.strictObject({
			agent_id: identifier,
			message: z.string().min(1).optional().describe('Spoken to the agent.'),
			sync: z
				.literal(1)
				.optional()
				.describe('1 to wait for the transfer and get its ID.'),
		}),
	}),
	'calls.blockCaller': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z
			.strictObject({
				agency: z.literal(1).optional().describe('1 for the whole agency.'),
				cnam: z
					.literal(1)
					.optional()
					.describe(
						'1 to block everyone with the same caller name. A name such as Wireless Caller matches very many people.',
					),
				exclude: z
					.literal(1)
					.optional()
					.describe('1 to leave their calls out of the log and reports.'),
			})
			.optional(),
	}),
	'calls.unblockCaller': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
	}),
	'blockedNumbers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agency: z
			.literal(1)
			.optional()
			.describe('1 for the whole agency. Needs agency keys.'),
	}),
	'blockedNumbers.add': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({ number: phone }),
	}),
	'blockedNumbers.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({ number: phone }),
	}),
	'doNotCall.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		agency: z
			.literal(1)
			.optional()
			.describe('1 for the whole agency. Needs agency keys.'),
	}),
	'doNotCall.add': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			number: phone,
			agency: z
				.literal(1)
				.optional()
				.describe('1 for the whole agency. Needs agency keys.'),
		}),
	}),
	'doNotCall.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		do_not_call_number: segment.describe(
			'Digits with the country code, such as 14105554444.',
		),
		agency: z
			.literal(1)
			.optional()
			.describe('1 for the whole agency. Needs agency keys.'),
	}),
	'contactLists.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'contactLists.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
	}),
	'contactLists.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				contact_list: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'contactLists.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
		body: z
			.strictObject({
				contact_list: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'contactLists.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
	}),
	'contactLists.listContacts': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'contactLists.contains': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
		phone_number: phone,
	}),
	'contactLists.addContact': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
		body: z
			.strictObject({
				contact: z
					.strictObject({
						number: phone,
						first_name: z.string().optional(),
						last_name: z.string().optional(),
						email: z.string().optional(),
						street: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
						country: z.string().optional(),
						postal_code: z.string().optional(),
					})
					.catchall(z.union([z.string(), z.number(), z.boolean()]))
					.describe('Contact fields. Add custom fields by API name.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'contactLists.removeContacts': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
		body: z.strictObject({ contacts_list: z.array(phone).min(1) }),
	}),
	'contactLists.clear': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		contact_list_id: segment,
	}),
	'customFields.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'customFields.listByType': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'customFields.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		custom_field_id: segment,
	}),
	'customFields.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				custom_field: z.strictObject({
					name: z.string().min(1),
					api_name: z
						.string()
						.regex(/^[a-z0-9_]+$/)
						.describe('Lower case letters, digits and underscores.'),
					field_type: z.enum([
						'number',
						'float',
						'text',
						'date',
						'email',
						'url',
						'phone',
						'picker',
						'bool',
						'rating',
						'duration',
						'country',
						'region',
						'textarea',
						'geo',
					]),
					object_type: z
						.enum(['Call', 'Contact', 'TrackingNumber'])
						.describe(
							'Whether each call, contact or tracking number has its own value.',
						),
					required: z.boolean().optional(),
					log_visible: z
						.boolean()
						.optional()
						.describe('Show it in the call log.'),
					multipicker: z
						.boolean()
						.optional()
						.describe('Allow several choices.'),
					dependent_field_id: identifier.optional(),
					lambda_action_id: identifier.optional(),
					panel: z.string().min(1).optional().describe('contact or score.'),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customFields.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		custom_field_id: segment,
		body: z
			.strictObject({
				custom_field: z
					.strictObject({
						name: z.string().min(1).optional(),
						api_name: z
							.string()
							.regex(/^[a-z0-9_]+$/)
							.optional()
							.describe('Lower case letters, digits and underscores.'),
						field_type: z
							.enum([
								'number',
								'float',
								'text',
								'date',
								'email',
								'url',
								'phone',
								'picker',
								'bool',
								'rating',
								'duration',
								'country',
								'region',
								'textarea',
								'geo',
							])
							.optional(),
						object_type: z
							.enum(['Call', 'Contact', 'TrackingNumber'])
							.optional()
							.describe(
								'Whether each call, contact or tracking number has its own value.',
							),
						required: z.boolean().optional(),
						log_visible: z
							.boolean()
							.optional()
							.describe('Show it in the call log.'),
						multipicker: z
							.boolean()
							.optional()
							.describe('Allow several choices.'),
						dependent_field_id: identifier.optional(),
						lambda_action_id: identifier.optional(),
						panel: z.string().min(1).optional().describe('contact or score.'),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customFields.setOptions': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		custom_field_id: segment,
		body: z.strictObject({
			options: z
				.string()
				.min(1)
				.describe(
					'One choice on each line. Write label:value for a different saved value.',
				),
		}),
	}),
	'customFields.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		custom_field_id: segment,
	}),
	'customPanels.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'customPanels.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		custom_panel_id: segment,
	}),
	'customPanels.save': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				panels: z
					.array(
						z.strictObject({
							id: z
								.string()
								.min(1)
								.describe('_0, _1 and so on for a new panel.'),
							name: z.string().min(1),
							icon: z.string().min(1).optional(),
							description: z.string().optional(),
							log_type: z.string().min(1).optional(),
						}),
					)
					.min(1),
				fields: z
					.array(
						z.strictObject({
							id: identifier.optional(),
							name: z.string().min(1),
							api_name: z.string().regex(/^[a-z0-9_]+$/),
							field_type: z.enum([
								'number',
								'float',
								'text',
								'date',
								'email',
								'url',
								'phone',
								'picker',
								'bool',
								'rating',
								'duration',
								'country',
								'region',
								'textarea',
								'geo',
							]),
							object_type: z.string().min(1),
							panel: z
								.string()
								.min(1)
								.optional()
								.describe('ID of its panel, or contact.'),
							released: z.boolean().optional(),
						}),
					)
					.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'dialers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		filter: z.string().min(1).optional().describe('Name or description.'),
	}),
	'dialers.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
	}),
	'dialers.getStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
	}),
	'dialers.listNumbers': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'dialers.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				dialer_mode: z
					.enum(['progressive', 'predictive'])
					.describe('progressive needs call_queue_id.'),
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				min_required_agents: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Agents who must be online. 1 without it.'),
				call_queue_id: identifier.optional(),
				contact_list_id: identifier
					.optional()
					.describe('Contact list to fill it with.'),
			})
			.refine(
				(v) => v.dialer_mode !== 'progressive' || v.call_queue_id !== undefined,
				'A progressive dialer needs call_queue_id',
			),
	}),
	'dialers.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		body: z.strictObject({
			dialer_mode: z.enum(['progressive', 'predictive']),
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			min_required_agents: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			call_queue_id: identifier.optional(),
			contact_list_id: identifier.optional().describe('Contact list to add.'),
		}),
	}),
	'dialers.start': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		body: z.strictObject({
			I_Accept_Outbound_Call_and_Text_Compliance: z
				.literal(true)
				.describe(
					'true confirms that these calls follow the law. Ask the user first.',
				),
		}),
	}),
	'dialers.stop': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
	}),
	'dialers.addNumbers': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		body: z.strictObject({
			numbers_list: z.array(phone).min(1),
			new_only: z
				.literal(1)
				.optional()
				.describe('1 keeps the counts of numbers that are already there.'),
			I_Accept_Outbound_Call_and_Text_Compliance: z
				.literal(true)
				.describe(
					'true confirms that these calls follow the law. Ask the user first.',
				),
		}),
	}),
	'dialers.importContactList': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		body: z.strictObject({
			contact_list_id: identifier,
			I_Accept_Outbound_Call_and_Text_Compliance: z
				.literal(true)
				.describe(
					'true confirms that these calls follow the law. Ask the user first.',
				),
		}),
	}),
	'dialers.removeNumbers': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
		body: z.strictObject({ numbers_list: z.array(phone).min(1) }),
	}),
	'dialers.clear': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		dialer_id: segment,
	}),
	'dialers.removeFromAll': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		number: phone,
	}),
	'divisions.list': z.strictObject({}),
	'divisions.listAccounts': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		division_id: segment,
	}),
	'divisions.listUsers': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		division_id: segment,
	}),
	'divisions.listAdmins': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		division_id: segment,
	}),
	'formReactors.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'formReactors.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		form_reactor_id: segment,
	}),
	'formReactors.submit': z.strictObject({
		unique_form_id: segment.describe('Your own ID for the form.'),
		body: z
			.strictObject({
				phone_number: z
					.string()
					.min(1)
					.describe('Phone number without the country code.'),
				country_code: z
					.string()
					.min(1)
					.optional()
					.describe('Digits, such as 1.'),
				caller_name: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				visitor_sid: z.string().min(1).optional(),
				callback_number: z
					.string()
					.min(1)
					.optional()
					.describe('Tracking number to show as the caller.'),
				receiving_number: phone
					.optional()
					.describe(
						'Receiving number to phone first, in place of the one of the form.',
					),
				delay_calling_by: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Minutes to wait, 60 days at most.'),
			})
			.catchall(z.json())
			.superRefine((v, ctx) => {
				for (const k of Object.keys(v))
					if (!formFields.includes(k) && !/^custom_\w+$/.test(k))
						ctx.addIssue({
							code: 'custom',
							path: [k],
							message: 'A custom field starts with custom_',
						});
			})
			.describe(
				'Add your own fields as custom_ and their name, such as custom_color.',
			),
	}),
	'formReactors.lookup': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			ref_ids: z
				.array(identifier)
				.min(1)
				.describe('IDs that formReactors.submit returned.'),
		}),
	}),
	'formReactors.grantConsent': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1).describe('Email address of the agency owner.'),
		}),
	}),
	'geoRouters.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		filter: z.string().min(1).optional().describe('Name.'),
	}),
	'geoRouters.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		geo_router_id: segment,
	}),
	'geoRouters.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			play_message: z.string().min(1).describe('Starts with say: or play:.'),
			route_by: z.enum(['zipcode', 'areacode']),
			default_state: z
				.enum(['prompt', 'number', 'always'])
				.describe(
					'prompt asks only when the place is unknown, always asks everyone and number asks nobody.',
				),
			retry_prompt_count: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			input_verify: z.boolean().optional(),
			default_route_to: z
				.enum(['hangup', 'receiving_number', 'voice_menu'])
				.optional(),
			voice_menu_id: identifier.optional(),
			default_number_id: identifier.optional(),
			multi_route_preference: z
				.enum(['simultaneous', 'round robin', 'sequential'])
				.optional(),
			default_match_radius: z
				.number()
				.optional()
				.describe('Miles. 100 without it.'),
		}),
	}),
	'geoRouters.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		geo_router_id: segment,
		body: z.strictObject({
			name: z.string().min(1),
			play_message: z.string().min(1).describe('Starts with say: or play:.'),
			route_by: z.enum(['zipcode', 'areacode']),
			default_state: z.enum(['prompt', 'number', 'always']).optional(),
			retry_prompt_count: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			input_verify: z.boolean().optional(),
			default_route_to: z
				.enum(['hangup', 'receiving_number', 'voice_menu'])
				.optional(),
			voice_menu_id: identifier.optional(),
			default_number_id: identifier.optional(),
			multi_route_preference: z
				.enum(['simultaneous', 'round robin', 'sequential'])
				.optional(),
			default_match_radius: z.number().optional(),
		}),
	}),
	'geoRouters.runCommands': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		geo_router_id: segment,
		global: z
			.literal(1)
			.optional()
			.describe('1 to treat numbers as shared by the whole account.'),
		create: z
			.literal(1)
			.optional()
			.describe('1 to always make new receiving numbers.'),
		post_back_url: webAddress
			.optional()
			.describe('Address that gets the result.'),
		post_back_email: z
			.string()
			.min(1)
			.optional()
			.describe('Email address that gets the result.'),
		body: z
			.string()
			.min(1)
			.describe(
				'One command on each line: create, update, addzip, delzip, clearzips, remove, mark or purge, then the phone number and its values. Example: addzip +15555553232 21146 21144.',
			),
	}),
	'geoRouters.pauseNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		geo_router_id: segment,
		ppn_id: identifier.describe('ID of the receiving number.'),
	}),
	'geoRouters.resumeNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		geo_router_id: segment,
		ppn_id: identifier.describe('ID of the receiving number.'),
	}),
	'googleAnalytics.getLink': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'googleAnalytics.listLinks': z.strictObject({}),
	'googleAnalytics.sendEvent': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_id: segment.describe('ID of the call, text, chat or form.'),
		body: z
			.strictObject({
				ga_category: z.string().min(1).optional(),
				ga_action: z.string().min(1).optional(),
				ga_label: z.string().min(1).optional(),
				ga_value: z.string().min(1).optional(),
				uacode: z.string().min(1).optional().describe('Tracking ID.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'numbers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		number: z.string().min(1).optional().describe('Digits.'),
		name: z.string().min(1).optional().describe('Name.'),
	}),
	'numbers.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'numbers.getRoutes': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'numbers.search': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		country: z
			.string()
			.regex(/^[A-Z]{2}$/, 'Use two capital letters, such as US'),
		searchby: z
			.enum(['area', 'tollfree', 'address', 'number'])
			.optional()
			.describe('US and Canada only.'),
		areacode: z.string().min(1).optional(),
		address: z
			.string()
			.min(1)
			.optional()
			.describe('Address or zip code, for searchby address.'),
		number: z
			.string()
			.min(1)
			.optional()
			.describe('Area code and prefix such as 917563, for searchby number.'),
		pattern: z.string().min(1).optional().describe('Digits to look for.'),
		operator: z
			.enum(['start_with', 'includes'])
			.optional()
			.describe('How to match the pattern. includes is the default.'),
	}),
	'numbers.buy': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			phone_number: phone.describe('From numbers.search.'),
			test: z.boolean().optional(),
		}),
	}),
	'numbers.buyByAreaCode': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			area_code: z.string().min(1),
			test: z.boolean().optional(),
			carrier: z.string().min(1).optional(),
		}),
	}),
	'numbers.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				custom_fields: filled.optional().describe('API names and values.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'numbers.setRoute': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		body: z.union([
			z.strictObject({
				dial_route: z.literal('number'),
				numbers_id: z
					.array(identifier)
					.min(1)
					.describe('RPN IDs of receiving numbers.'),
				tracking_source_id: identifier.optional(),
				number_config_id: identifier.optional().describe('Call setting.'),
			}),
			z
				.strictObject({
					dial_route: z.literal('number'),
					numbers: z
						.array(z.string().min(1))
						.min(1)
						.describe('New receiving numbers without the country code.'),
					country_codes: z
						.array(z.string().regex(/^[A-Z]{2}$/))
						.min(1)
						.describe('Country of each number, such as US.'),
					tracking_source_id: identifier.optional(),
					number_config_id: identifier.optional().describe('Call setting.'),
				})
				.refine(
					(v) => v.numbers.length === v.country_codes.length,
					'Give one country code for each number',
				),
			z.strictObject({
				dial_route: z.literal('geo_config'),
				geo_config_id: identifier.describe('Geo router.'),
				tracking_source_id: identifier.optional(),
				number_config_id: identifier.optional().describe('Call setting.'),
			}),
		]),
	}),
	'numbers.setMenuOrAgentRoute': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		body: z
			.strictObject({
				virtual_phone_number: z.discriminatedUnion('dial_route', [
					z.strictObject({
						dial_route: z.literal('voice_menu'),
						voice_menu_id: identifier,
					}),
					z.strictObject({
						dial_route: z.literal('call_agent'),
						user_id: identifier.describe('USR ID of the agent.'),
						user_default_action_label: z
							.string()
							.min(1)
							.optional()
							.describe('Such as voicemail.'),
						user_no_answer_seconds: z
							.number()
							.int()
							.min(1)
							.optional()
							.describe('Page number, from 1.'),
					}),
				]),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'numbers.setStatus': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		body: z.strictObject({ status: z.enum(['active', 'paused', 'stopped']) }),
	}),
	'numbers.addReceivingNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		receiving_number_id: segment.describe('RPN ID.'),
	}),
	'numbers.removeReceivingNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		receiving_number_id: segment.describe('RPN ID.'),
	}),
	'numbers.enableSms': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		long_outgoing: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('1 allows long texts.'),
	}),
	'numbers.disableSms': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		long_outgoing: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('0 turns off long texts too.'),
	}),
	'numbers.release': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'numbers.getAddress': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'numbers.setAddress': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		body: z.strictObject({
			address_sid: identifier.describe('From addresses.list.'),
		}),
	}),
	'numbers.addTargetNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		target_number_id: segment,
	}),
	'numbers.removeTargetNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_number_id: segment.describe('TPN ID.'),
		target_number_id: segment,
	}),
	'addresses.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'addresses.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Business name. The agency name is used without it.'),
			street: z.string().min(1),
			city: z.string().min(1),
			region: z.string().min(1),
			postal_code: z.string().min(1),
			country: z.string().min(1).describe('Name or code.'),
		}),
	}),
	'addresses.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		address_sid: segment,
	}),
	'receivingNumbers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		number: z.string().min(1).optional().describe('Digits.'),
		name: z.string().min(1).optional().describe('Description.'),
	}),
	'receivingNumbers.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		receiving_number_id: segment.describe('RPN ID.'),
	}),
	'receivingNumbers.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({ number: phone, name: z.string().min(1).optional() }),
	}),
	'receivingNumbers.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		receiving_number_id: segment.describe('RPN ID.'),
		body: z.strictObject({
			number: phone,
			name: z.string().min(1).optional(),
			dial_extension: z.string().min(1).optional(),
			dial_extension_wait_time: z
				.number()
				.min(0)
				.max(30)
				.optional()
				.describe('Seconds, up to 30.'),
			fallback_to: z
				.enum([
					'receiving_number',
					'voice_menu',
					'call_queue',
					'conditional_router',
				])
				.optional()
				.describe('Where calls go when nobody answers.'),
			fallback_timeout: z
				.number()
				.optional()
				.describe('Seconds to ring before that.'),
			fallback_number_id: identifier.optional(),
			fallback_voice_menu_id: identifier.optional(),
			fallback_call_queue_id: identifier.optional(),
			fallback_conditional_router_id: identifier.optional(),
		}),
	}),
	'receivingNumbers.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		receiving_number_id: segment.describe('RPN ID.'),
	}),
	'targetNumbers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		number: z.string().min(1).optional().describe('Digits.'),
		name: z.string().min(1).optional().describe('Name.'),
		tracking_number_id: identifier
			.optional()
			.describe('Only those of this tracking number.'),
	}),
	'targetNumbers.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		target_number_id: segment,
	}),
	'targetNumbers.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({ number: phone, name: z.string().min(1).optional() }),
	}),
	'targetNumbers.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		target_number_id: segment,
	}),
	'lookup.find': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		object_type: z.enum([
			'call',
			'activity',
			'tracking_number',
			'target_number',
			'receiving_number',
			'tracking_source',
			'tag',
			'agent',
			'account',
			'agency',
			'schedule',
			'price_schedule',
			'call_queue',
			'geo_config',
			'voice_menu',
			'voice_mail',
			'report_filter',
			'country',
			'plan',
			'user',
			'email',
			'contact_number',
			'keypress',
			'csr',
			'form_reactor',
			'chat_widget',
			'address',
			'number_config',
			'call_setting',
			'outbound_voicemail',
			'webhook',
			'conditional_router',
			'custom_field',
			'custom_panel',
			'transfer_to',
			'transfer_from',
			'dialer',
			'call_script',
			'notification',
			'signup_page',
			'outbound_number',
			'agent_status',
			'recurring_bulk_sms',
			'automator',
			'salesforce_router',
			'lambda_action',
			'preset',
			'currency',
			'facebook_ad_accounts',
			'salesforce_object',
			'message_response',
			'microsoft_dynamics_object',
			'phone_setting',
			'outbound_campaign',
			'hubspot_object',
			'access_control_group',
			'list',
			'contact',
			'contact_list_contacts',
			'route_ids',
		]),
		search: z.string().min(1).optional(),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'paymentMethods.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
	}),
	'paymentMethods.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		payment_method_id: segment,
	}),
	'paymentMethods.setPrimary': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		payment_method_id: segment,
	}),
	'paymentMethods.toggleBackup': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		payment_method_id: segment,
	}),
	'paymentMethods.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		payment_method_id: segment,
	}),
	'priceSchedules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'priceSchedules.get': z.strictObject({ price_schedule_id: segment }),
	'priceSchedules.create': z.strictObject({
		body: z
			.strictObject({
				price_schedule: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					billing_style: z
						.enum(['usage', 'usage_plus_stripe'])
						.describe(
							'usage_plus_stripe charges through Stripe, which has no part cents.',
						),
					stripe_plan: z.string().optional(),
					signup_pages: z
						.string()
						.optional()
						.describe('IDs of signup pages with a comma between them.'),
					cost_call_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['mmp', 'cpc', 'fcm'])
								.optional()
								.describe(
									'mmp percentage, cpc price per call, fcm price per minute.',
								),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call: z.string().optional().describe('In cents.'),
							cost_per_call_length: z.string().optional().describe('In cents.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_number_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcn', 'cpn', 'nmp'])
								.optional()
								.describe('fcn or cpn price per number, nmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_sms_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['cpt', 'tmp'])
								.optional()
								.describe('cpt price per text, tmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_user_license_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['lmp'])
								.optional()
								.describe('lmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_transcription_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcm', 'mmp'])
								.optional()
								.describe('fcm price per transcript, mmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_spam_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_lookup_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'priceSchedules.update': z.strictObject({
		price_schedule_id: segment,
		body: z
			.strictObject({
				price_schedule: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					billing_style: z
						.enum(['usage', 'usage_plus_stripe'])
						.describe(
							'usage_plus_stripe charges through Stripe, which has no part cents.',
						),
					stripe_plan: z.string().optional(),
					signup_pages: z
						.string()
						.optional()
						.describe('IDs of signup pages with a comma between them.'),
					cost_call_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['mmp', 'cpc', 'fcm'])
								.optional()
								.describe(
									'mmp percentage, cpc price per call, fcm price per minute.',
								),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call: z.string().optional().describe('In cents.'),
							cost_per_call_length: z.string().optional().describe('In cents.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_number_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcn', 'cpn', 'nmp'])
								.optional()
								.describe('fcn or cpn price per number, nmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_sms_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['cpt', 'tmp'])
								.optional()
								.describe('cpt price per text, tmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_user_license_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['lmp'])
								.optional()
								.describe('lmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_transcription_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcm', 'mmp'])
								.optional()
								.describe('fcm price per transcript, mmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_spam_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_lookup_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'priceSchedules.remove': z.strictObject({ price_schedule_id: segment }),
	'priceSchedules.addAccount': z.strictObject({
		price_schedule_id: segment,
		body: z.strictObject({ account_id: identifier }),
	}),
	'priceSchedules.removeAccount': z.strictObject({
		price_schedule_id: segment,
		body: z.strictObject({
			account_id: identifier,
			remove_billing: z
				.literal(1)
				.optional()
				.describe('1 to cut the link to Stripe too.'),
		}),
	}),
	'priceSettings.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'priceSettings.get': z.strictObject({ price_setting_id: segment }),
	'priceSettings.create': z.strictObject({
		body: z
			.strictObject({
				price_setting: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					billing_style: z
						.enum(['usage', 'usage_plus_stripe'])
						.describe(
							'usage_plus_stripe charges through Stripe, which has no part cents.',
						),
					stripe_plan: z.string().optional(),
					signup_pages: z
						.string()
						.optional()
						.describe('IDs of signup pages with a comma between them.'),
					cost_call_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['mmp', 'cpc', 'fcm'])
								.optional()
								.describe(
									'mmp percentage, cpc price per call, fcm price per minute.',
								),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call: z.string().optional().describe('In cents.'),
							cost_per_call_length: z.string().optional().describe('In cents.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_number_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcn', 'cpn', 'nmp'])
								.optional()
								.describe('fcn or cpn price per number, nmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_sms_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['cpt', 'tmp'])
								.optional()
								.describe('cpt price per text, tmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_user_license_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['lmp'])
								.optional()
								.describe('lmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							cost_per_call_in_cents: z
								.string()
								.optional()
								.describe('In cents.'),
						})
						.optional(),
					cost_transcription_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fcm', 'mmp'])
								.optional()
								.describe('fcm price per transcript, mmp percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_spam_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
					cost_lookup_markup: z
						.strictObject({
							charges_enabled: z.enum(['0', '1']).describe('1 to charge it.'),
							price_type: z
								.enum(['fpl', 'ppl'])
								.optional()
								.describe('fpl price per lookup, ppl percentage.'),
							markup_percentage: z
								.string()
								.optional()
								.describe('Percent, for a price by percentage.'),
							fixed_price: z.string().optional().describe('In cents.'),
						})
						.optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'priceSettings.update': z.strictObject({
		price_setting_id: segment,
		body: z
			.strictObject({
				price_setting: z
					.strictObject({
						start_date: day.optional(),
						type: z
							.string()
							.min(1)
							.optional()
							.describe('Such as CostCallMarkup.'),
						price_type: z.string().min(1).optional(),
						markup_percentage: z.number().nullable().optional(),
						cost_per_call_in_cents: z.number().nullable().optional(),
						local_cost_per_number_in_cents: z.number().nullable().optional(),
						tollfree_cost_per_number_in_cents: z.number().nullable().optional(),
						cost_per_text_in_cents: z.number().nullable().optional(),
						accounts: z.array(identifier).optional(),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'priceSettings.remove': z.strictObject({ price_setting_id: segment }),
	'queues.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		name: z.string().min(1).optional().describe('Name.'),
	}),
	'queues.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		name: z.string().min(1),
		description: z.string().min(1),
		routing: z.enum(['simultaneously', 'roundrobin', 'longwait']),
		seconds_to_answer: z
			.number()
			.int()
			.min(1)
			.describe(
				'Seconds to hold a caller before the call counts as not answered.',
			),
		seconds_per_agent: z
			.number()
			.int()
			.min(1)
			.describe('Seconds to ring each agent.'),
		fifo_order: z
			.boolean()
			.optional()
			.describe(
				'true answers in order of arrival. Agents may then not see the right caller number.',
			),
		sticky: z
			.number()
			.int()
			.min(0)
			.max(4)
			.optional()
			.describe(
				'0 any agent, 1 same agent first, 2 new agent, 3 same agent only.',
			),
		missed_caller_message: z.string().min(1).optional(),
		caller_hungup_message: z.string().min(1).optional(),
		allow_transfers: z.boolean().optional(),
		detect_voicemail: z.boolean().optional(),
		tag_list: z.string().min(1).optional().describe('Tags for its calls.'),
		agent_key_press: z
			.string()
			.min(1)
			.optional()
			.describe('Key an agent presses to take the call, or any.'),
		agent_key_press_message: z.string().min(1).optional(),
		auto_assign_single_agent_calls: z.boolean().optional(),
		schedule_id: identifier.optional(),
		beep_for_agent: z.boolean().optional(),
		beep_for_caller: z.boolean().optional(),
		fast_no_answer: z
			.boolean()
			.optional()
			.describe('true skips the wait when no agent is available.'),
		keep_ringing_until_answer: z.boolean().optional(),
	}),
	'queues.addAgent': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_queue_id: segment.describe('CQ ID.'),
		agent_id: segment.describe('USR ID.'),
	}),
	'queues.removeAgent': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		call_queue_id: segment.describe('CQ ID.'),
		agent_id: segment.describe('USR ID.'),
	}),
	'reports.getSeries': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		start_date: day,
		end_date: day,
		by: z
			.string()
			.min(1)
			.describe(
				'Such as source, medium, status, tracking_number, receiving_number, agent, tag, device, adcampaign, hour, day or accounts.',
			),
		direction: z
			.enum(['inbound', 'outbound', 'msg_inbound', 'msg_outbound', 'form'])
			.optional(),
		multi_receiving_numbers_operator: z
			.enum(['includes', 'excludes'])
			.optional(),
		multi_receiving_numbers: z
			.string()
			.min(1)
			.optional()
			.describe('filter_id of receiving numbers.'),
		multi_tracking_numbers_operator: z
			.enum(['includes', 'excludes'])
			.optional(),
		multi_tracking_numbers: z
			.string()
			.min(1)
			.optional()
			.describe('filter_id of tracking numbers.'),
		multi_tags_operator: z.enum(['includes', 'excludes']).optional(),
		multi_tags: z.string().min(1).optional().describe('Tag names.'),
		ring_time_operator: z
			.enum([
				'less_than',
				'less_than_equal',
				'greater_than',
				'greater_than_equal',
				'equal',
			])
			.optional(),
		ring_time: z.number().optional().describe('Seconds.'),
		talk_time_operator: z
			.enum([
				'less_than',
				'less_than_equal',
				'greater_than',
				'greater_than_equal',
				'equal',
			])
			.optional(),
		talk_time: z.number().optional().describe('Seconds.'),
		duration_operator: z
			.enum([
				'less_than',
				'less_than_equal',
				'greater_than',
				'greater_than_equal',
				'equal',
			])
			.optional(),
		duration: z.number().optional().describe('Seconds.'),
	}),
	'reports.getUsage': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		start_date: day,
		end_date: day,
		group: z
			.string()
			.min(1)
			.optional()
			.describe('What to group by, such as number.'),
		filter: z.string().min(1).optional().describe('Account, number or source.'),
		account: z.literal(1).optional().describe('1 with a key of one account.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'sms.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		filter: z.string().min(1).optional().describe('Number, name or source.'),
		start_time: z.string().min(1).optional(),
		end_time: z.string().min(1).optional(),
		direction: z.enum(['inbound', 'outbound']).optional(),
	}),
	'sms.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		sms_id: segment,
	}),
	'sms.send': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			from: z.string().min(1).describe('TPN ID of the tracking number.'),
			to: phone,
			msg: z.string().min(1).max(160).describe('160 characters at most.'),
			status: webAddress
				.optional()
				.describe('Address that gets the delivery status.'),
			message_media: FileInputSchema.optional().describe(
				'Picture or contact card, 8 MB at most.',
			),
			allow_create: z
				.literal(1)
				.optional()
				.describe('1 to make a contact when there is none.'),
			fields: filled
				.optional()
				.describe('Contact fields to set first, such as name.'),
			agent_id: identifier.optional().describe('Agent to assign the text to.'),
			validity_period: z
				.number()
				.int()
				.min(10)
				.max(36000)
				.optional()
				.describe('Seconds to keep trying, 10 to 36000.'),
		}),
	}),
	'smsOptOuts.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		filter: z.string().min(1).optional().describe('Number or name.'),
		agency: z
			.literal(1)
			.optional()
			.describe('1 for the whole agency. Needs agency keys.'),
	}),
	'smsOptOuts.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		message_id: segment,
	}),
	'smsOptOuts.add': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			number: phone,
			agency: z
				.literal(1)
				.optional()
				.describe('1 for the whole agency. Needs agency keys.'),
		}),
	}),
	'smsOptOuts.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		number: segment.describe('With a plus and the country code.'),
		agency: z
			.literal(1)
			.optional()
			.describe('1 for the whole agency. Needs agency keys.'),
	}),
	'schedules.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'schedules.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		schedule_id: segment,
	}),
	'schedules.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				schedule: z.strictObject({
					name: z.string().min(1),
					timezone: z
						.string()
						.min(1)
						.describe('Such as Eastern Time (US & Canada).'),
					times: z
						.array(
							z.strictObject({
								start_time: minutes,
								end_time: minutes,
								position: z.string().optional(),
								days: z.strictObject({
									sun: z.boolean(),
									mon: z.boolean(),
									tue: z.boolean(),
									wed: z.boolean(),
									thu: z.boolean(),
									fri: z.boolean(),
									sat: z.boolean(),
								}),
							}),
						)
						.min(1),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'schedules.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		schedule_id: segment,
	}),
	'smartRouters.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'smartRouters.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		conditional_router_id: segment,
	}),
	'smartRouters.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				conditional_router: z.strictObject({
					name: z.string().min(1),
					play_message: z
						.string()
						.optional()
						.describe('Starts with say: or play:.'),
					router_default_type: z.string().optional(),
					router_default_id: z.string().optional(),
					tag_list: z
						.string()
						.optional()
						.describe('3 tags at most, with a comma between them.'),
					routing_rules: z
						.array(
							z.looseObject({
								conditions: z
									.array(
										z.looseObject({
											position: z.number().optional(),
											field_name: z.string().min(1),
											match_value: z.string().optional(),
											match_join: z.enum(['or', 'and']).optional(),
										}),
									)
									.optional(),
								route_dest_type: z.string().optional(),
								route_dest_id: z.string().optional(),
							}),
						)
						.optional()
						.describe('Rules as smartRouters.get returns them.'),
				}),
				voice: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'smartRouters.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		conditional_router_id: segment,
		body: z
			.strictObject({
				conditional_router: z.strictObject({
					name: z.string().min(1),
					play_message: z
						.string()
						.optional()
						.describe('Starts with say: or play:.'),
					router_default_type: z.string().optional(),
					router_default_id: z.string().optional(),
					tag_list: z
						.string()
						.optional()
						.describe('3 tags at most, with a comma between them.'),
					routing_rules: z
						.array(
							z.looseObject({
								conditions: z
									.array(
										z.looseObject({
											position: z.number().optional(),
											field_name: z.string().min(1),
											match_value: z.string().optional(),
											match_join: z.enum(['or', 'and']).optional(),
										}),
									)
									.optional(),
								route_dest_type: z.string().optional(),
								route_dest_id: z.string().optional(),
							}),
						)
						.optional()
						.describe('Rules as smartRouters.get returns them.'),
				}),
				voice: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				virtual_phone_number_ids: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Tracking numbers that use this router.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'smartRouters.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		conditional_router_id: segment,
	}),
	'sources.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		name: z.string().min(1).optional().describe('Name.'),
	}),
	'sources.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
	}),
	'sources.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			referring_url: z.string().optional(),
			landing_url: z
				.string()
				.optional()
				.describe('Pattern for the address where the visitor lands.'),
			position: z
				.string()
				.min(1)
				.optional()
				.describe('Order in which sources are tried.'),
			online: z.enum(['0', '1']).optional(),
			crm_tag: z.string().min(1).optional(),
		}),
	}),
	'sources.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
		body: z.strictObject({
			name: z.string().min(1),
			referring_url: z.string().optional(),
			landing_url: z
				.string()
				.optional()
				.describe('Pattern for the address where the visitor lands.'),
			position: z
				.string()
				.min(1)
				.optional()
				.describe('Order in which sources are tried.'),
			online: z.enum(['0', '1']).optional(),
			crm_tag: z.string().min(1).optional(),
		}),
	}),
	'sources.pause': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
	}),
	'sources.unpause': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
	}),
	'sources.addNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'sources.removeNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
		tracking_number_id: segment.describe('TPN ID.'),
	}),
	'sources.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		tracking_source_id: segment,
	}),
	'triggers.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'triggers.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		trigger_id: segment,
	}),
	'triggers.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				automator: z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					position: z
						.enum([
							'start',
							'answered',
							'session',
							'hangup',
							'manual_update',
							'end',
							'end_delayed',
							'sale',
							'form',
							'paid',
							'geokey',
							'keyword',
						])
						.describe('When it runs.'),
					always_run: z
						.boolean()
						.optional()
						.describe('true runs it for all calls.'),
					routing_rules: z
						.array(
							z.looseObject({
								actions: z
									.array(z.looseObject({ type: z.string().min(1) }))
									.optional(),
							}),
						)
						.optional()
						.describe('Conditions and actions, as triggers.get returns them.'),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'triggers.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		trigger_id: segment,
		body: z
			.strictObject({
				automator: z
					.strictObject({
						name: z.string().min(1).optional(),
						description: z.string().optional(),
						position: z
							.enum([
								'start',
								'answered',
								'session',
								'hangup',
								'manual_update',
								'end',
								'end_delayed',
								'sale',
								'form',
								'paid',
								'geokey',
								'keyword',
							])
							.optional()
							.describe('When it runs.'),
						always_run: z
							.boolean()
							.optional()
							.describe('true runs it for all calls.'),
						routing_rules: z
							.array(
								z.looseObject({
									actions: z
										.array(z.looseObject({ type: z.string().min(1) }))
										.optional(),
								}),
							)
							.optional()
							.describe(
								'Conditions and actions, as triggers.get returns them.',
							),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'triggers.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		trigger_id: segment,
	}),
	'users.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
		email: z.string().min(1).optional(),
		filter: z.string().min(1).optional().describe('Name.'),
	}),
	'users.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_id: segment,
	}),
	'users.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			email: z.string().min(1),
			role: z.enum([
				'admin',
				'report_manager',
				'call_manager',
				'agent',
				'billing',
			]),
			number: phone
				.optional()
				.describe('Their own phone number, not a tracking number.'),
			country_code: z
				.string()
				.min(1)
				.optional()
				.describe('Digits. Needed with number.'),
			send_instructions: z.literal(1).optional(),
		}),
	}),
	'users.setRole': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_id: segment,
		body: z.strictObject({
			role: z.enum([
				'admin',
				'report_manager',
				'call_manager',
				'agent',
				'billing',
			]),
		}),
	}),
	'users.setOutboundNumber': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_id: segment,
		body: z.strictObject({
			vid: identifier.describe('ID of the tracking number.'),
		}),
	}),
	'users.setReceivingNumber': z.strictObject({
		user_id: segment,
		body: z.strictObject({
			number: phone,
			dial_sequence: z
				.string()
				.min(1)
				.optional()
				.describe('Whether the softphone rings first or both ring.'),
		}),
	}),
	'users.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_id: segment,
	}),
	'userGroups.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'userGroups.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			user_ids: z.array(identifier).min(1),
		}),
	}),
	'userGroups.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_group_id: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				user_ids: z.array(identifier).optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'userGroups.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		user_group_id: segment,
	}),
	'voiceMenus.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'voiceMenus.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
	}),
	'voiceMenus.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z
			.strictObject({
				voice_menu: z.strictObject({
					name: z.string().min(1),
					play_message: z
						.string()
						.optional()
						.describe('Starts with say: or play:.'),
					default_number_id: z
						.string()
						.optional()
						.describe('Receiving number to call without a key.'),
					input_maxkeys: z.string().optional(),
					input_timeout: z.string().optional(),
					prompt_retries: z.string().optional(),
					schedule_id: z.string().optional(),
					after_hours_action_label: z.string().optional(),
					after_hours_action_id: z.string().optional(),
					after_hours_action_type: z.string().optional(),
					items: z
						.array(
							z.strictObject({
								id: z.string().optional(),
								keypress: z
									.string()
									.min(1)
									.optional()
									.describe('Key the caller presses. Use each key once.'),
								default_action: z
									.enum(['0', '1'])
									.optional()
									.describe('1 for what happens without a key.'),
								voice_action_type: z
									.enum([
										'call_agent',
										'dial',
										'call_queue',
										'conditional_router',
										'dialer',
										'geo',
										'menu',
										'message',
										'sms',
										'collect_input',
										'fire_pixel',
										'hangup',
										'configured',
										'conference',
										'do_not_call',
									])
									.optional(),
								play_message: z
									.string()
									.optional()
									.describe('Spoken to the caller. Starts with say: or play:.'),
								whisper_message: z
									.string()
									.optional()
									.describe('Spoken to the agent.'),
								physical_phone_number_id: z
									.string()
									.optional()
									.describe('Receiving number, for dial.'),
								dial_number_id: identifier
									.optional()
									.describe('Receiving number, RPN ID.'),
								call_agent_id: identifier.optional(),
								call_queue_id: identifier.optional(),
								dialer_id: identifier.optional(),
								geo_config_id: identifier.optional().describe('Geo router.'),
								next_voice_menu_id: identifier.optional(),
								play_beep: z.enum(['0', '1']).optional(),
								recording: z.enum(['0', '1']).optional(),
								timer: z.string().min(1).optional().describe('Seconds.'),
								transcribe: z.enum(['0', '1']).optional(),
								tag_id: z.string().optional().describe('Tag for the call.'),
								assign_agent_id: z.string().optional(),
							}),
						)
						.optional(),
				}),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'voiceMenus.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
		body: z
			.strictObject({
				voice_menu: z
					.strictObject({
						name: z.string().min(1).optional(),
						play_message: z
							.string()
							.optional()
							.describe('Starts with say: or play:.'),
						default_number_id: z
							.string()
							.optional()
							.describe('Receiving number to call without a key.'),
						input_maxkeys: z.string().optional(),
						input_timeout: z.string().optional(),
						prompt_retries: z.string().optional(),
						schedule_id: z.string().optional(),
						after_hours_action_label: z.string().optional(),
						after_hours_action_id: z.string().optional(),
						after_hours_action_type: z.string().optional(),
						items: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									keypress: z
										.string()
										.min(1)
										.optional()
										.describe('Key the caller presses. Use each key once.'),
									default_action: z
										.enum(['0', '1'])
										.optional()
										.describe('1 for what happens without a key.'),
									voice_action_type: z
										.enum([
											'call_agent',
											'dial',
											'call_queue',
											'conditional_router',
											'dialer',
											'geo',
											'menu',
											'message',
											'sms',
											'collect_input',
											'fire_pixel',
											'hangup',
											'configured',
											'conference',
											'do_not_call',
										])
										.optional(),
									play_message: z
										.string()
										.optional()
										.describe(
											'Spoken to the caller. Starts with say: or play:.',
										),
									whisper_message: z
										.string()
										.optional()
										.describe('Spoken to the agent.'),
									physical_phone_number_id: z
										.string()
										.optional()
										.describe('Receiving number, for dial.'),
									dial_number_id: identifier
										.optional()
										.describe('Receiving number, RPN ID.'),
									call_agent_id: identifier.optional(),
									call_queue_id: identifier.optional(),
									dialer_id: identifier.optional(),
									geo_config_id: identifier.optional().describe('Geo router.'),
									next_voice_menu_id: identifier.optional(),
									play_beep: z.enum(['0', '1']).optional(),
									recording: z.enum(['0', '1']).optional(),
									timer: z.string().min(1).optional().describe('Seconds.'),
									transcribe: z.enum(['0', '1']).optional(),
									tag_id: z.string().optional().describe('Tag for the call.'),
									assign_agent_id: z.string().optional(),
								}),
							)
							.optional(),
						tracking_numbers: z
							.array(identifier)
							.optional()
							.describe('Tracking numbers whose calls go here.'),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'voiceMenus.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
	}),
	'voiceMenuItems.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
	}),
	'voiceMenuItems.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
		voice_menu_item_id: segment,
	}),
	'voiceMenuItems.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
		body: z
			.strictObject({
				item: z
					.strictObject({
						keypress: z
							.string()
							.min(1)
							.optional()
							.describe('Key the caller presses. Use each key once.'),
						default_action: z
							.enum(['0', '1'])
							.optional()
							.describe('1 for what happens without a key.'),
						voice_action_type: z
							.enum([
								'call_agent',
								'dial',
								'call_queue',
								'conditional_router',
								'dialer',
								'geo',
								'menu',
								'message',
								'sms',
								'collect_input',
								'fire_pixel',
								'hangup',
								'configured',
								'conference',
								'do_not_call',
							])
							.optional(),
						play_message: z
							.string()
							.optional()
							.describe('Spoken to the caller. Starts with say: or play:.'),
						whisper_message: z
							.string()
							.optional()
							.describe('Spoken to the agent.'),
						physical_phone_number_id: z
							.string()
							.optional()
							.describe('Receiving number, for dial.'),
						dial_number_id: identifier
							.optional()
							.describe('Receiving number, RPN ID.'),
						call_agent_id: identifier.optional(),
						call_queue_id: identifier.optional(),
						dialer_id: identifier.optional(),
						geo_config_id: identifier.optional().describe('Geo router.'),
						next_voice_menu_id: identifier.optional(),
						play_beep: z.enum(['0', '1']).optional(),
						recording: z.enum(['0', '1']).optional(),
						timer: z.string().min(1).optional().describe('Seconds.'),
						transcribe: z.enum(['0', '1']).optional(),
						tag_id: z.string().optional().describe('Tag for the call.'),
						assign_agent_id: z.string().optional(),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'voiceMenuItems.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
		voice_menu_item_id: segment,
		body: z
			.strictObject({
				item: z
					.strictObject({
						keypress: z
							.string()
							.min(1)
							.optional()
							.describe('Key the caller presses. Use each key once.'),
						default_action: z
							.enum(['0', '1'])
							.optional()
							.describe('1 for what happens without a key.'),
						voice_action_type: z
							.enum([
								'call_agent',
								'dial',
								'call_queue',
								'conditional_router',
								'dialer',
								'geo',
								'menu',
								'message',
								'sms',
								'collect_input',
								'fire_pixel',
								'hangup',
								'configured',
								'conference',
								'do_not_call',
							])
							.optional(),
						play_message: z
							.string()
							.optional()
							.describe('Spoken to the caller. Starts with say: or play:.'),
						whisper_message: z
							.string()
							.optional()
							.describe('Spoken to the agent.'),
						physical_phone_number_id: z
							.string()
							.optional()
							.describe('Receiving number, for dial.'),
						dial_number_id: identifier
							.optional()
							.describe('Receiving number, RPN ID.'),
						call_agent_id: identifier.optional(),
						call_queue_id: identifier.optional(),
						dialer_id: identifier.optional(),
						geo_config_id: identifier.optional().describe('Geo router.'),
						next_voice_menu_id: identifier.optional(),
						play_beep: z.enum(['0', '1']).optional(),
						recording: z.enum(['0', '1']).optional(),
						timer: z.string().min(1).optional().describe('Seconds.'),
						transcribe: z.enum(['0', '1']).optional(),
						tag_id: z.string().optional().describe('Tag for the call.'),
						assign_agent_id: z.string().optional(),
					})
					.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'voiceMenuItems.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		voice_menu_id: segment,
		voice_menu_item_id: segment,
	}),
	'webhooks.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'webhooks.get': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		webhook_id: segment,
	}),
	'webhooks.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			weburl: webAddress,
			position: z
				.enum([
					'start',
					'start_outbound',
					'answered',
					'hangup',
					'session',
					'end_immediate',
					'end',
					'end_delayed',
					'update',
					'sale',
					'form',
					'paid',
					'geokey',
					'inbound_text',
					'outbound_text',
				])
				.optional(),
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			hooktype: z
				.enum(['call', 'ref', 'pixel'])
				.optional()
				.describe('call sends the whole record and ref a link to it.'),
			username: z.string().min(1).optional(),
			password: z
				.string()
				.min(1)
				.optional()
				.describe('For basic authentication at your address.'),
		}),
	}),
	'webhooks.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		webhook_id: segment,
		body: z.strictObject({
			weburl: webAddress,
			position: z
				.enum([
					'start',
					'start_outbound',
					'answered',
					'hangup',
					'session',
					'end_immediate',
					'end',
					'end_delayed',
					'update',
					'sale',
					'form',
					'paid',
					'geokey',
					'inbound_text',
					'outbound_text',
				])
				.optional(),
		}),
	}),
	'webhooks.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		webhook_id: segment,
	}),
	'changeNotifications.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page. 10 without it, 100 at most.'),
	}),
	'changeNotifications.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			change_notification: z.strictObject({
				name: z.string().min(1),
				delivery_type: z.literal('webhook'),
				deliver_to: webAddress,
				included_data: z
					.array(z.string().min(1))
					.min(1)
					.describe(
						'Such as VirtualPhoneNumber, PhysicalPhoneNumber or CustomField.',
					),
			}),
		}),
	}),
	'changeNotifications.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		change_notification_id: segment,
	}),
	'trustCenter.list': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		all: z.literal(1).optional().describe('1 for the whole agency.'),
	}),
	'trustCenter.listCampaigns': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		all: z.literal(1).optional().describe('1 for the whole agency.'),
	}),
	'trustCenter.listCampaignsOf': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		trust_center_id: segment,
	}),
	'trustCenter.listTollFree': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		all: z.literal(1).optional().describe('1 for the whole agency.'),
	}),
	'leadReactors.create': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			default_route_id: identifier
				.optional()
				.describe('Queue or other place to connect the lead to.'),
			source_lambda_id: identifier.optional(),
			outbound_voicemail_message: z
				.string()
				.min(1)
				.optional()
				.describe('Starts with say: or play:.'),
			virtual_phone_number_id: identifier
				.optional()
				.describe('Tracking number that calls.'),
			max_dials: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1.'),
			amd_timeout: z.number().optional(),
			amd_speech_threshold: z.number().optional(),
			amd_speech_end_threshold: z.number().optional(),
			amd_silence_timeout: z.number().optional(),
		}),
	}),
	'leadReactors.update': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		lead_reactor_id: segment,
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				default_route_id: identifier
					.optional()
					.describe('Queue or other place to connect the lead to.'),
				source_lambda_id: identifier.optional(),
				outbound_voicemail_message: z
					.string()
					.min(1)
					.optional()
					.describe('Starts with say: or play:.'),
				virtual_phone_number_id: identifier
					.optional()
					.describe('Tracking number that calls.'),
				max_dials: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Page number, from 1.'),
				amd_timeout: z.number().optional(),
				amd_speech_threshold: z.number().optional(),
				amd_speech_end_threshold: z.number().optional(),
				amd_silence_timeout: z.number().optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'leadReactors.remove': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		lead_reactor_id: segment,
	}),
	'leadReactors.addTask': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		lead_reactor_id: segment,
		body: z.strictObject({
			phone_number: phone,
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the contact or goal.'),
			contact_id: identifier.optional(),
			reason: z.string().min(1).optional(),
			position: z.number().optional(),
			status: z.string().min(1).optional().describe('Such as pending.'),
			fields: filled.optional().describe('Your custom fields.'),
		}),
	}),
	'leadReactors.updateTask': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		lead_reactor_id: segment,
		task_id: segment,
		body: z
			.strictObject({
				phone_number: phone.optional(),
				name: z
					.string()
					.min(1)
					.optional()
					.describe('Name of the contact or goal.'),
				contact_id: identifier.optional(),
				reason: z.string().min(1).optional(),
				position: z.number().optional(),
				status: z.string().min(1).optional().describe('Such as pending.'),
				fields: filled.optional().describe('Your custom fields.'),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'leadReactors.removeTask': z.strictObject({
		account_id: segment
			.optional()
			.describe('Account to use. Leave it out for the account you connected.'),
		lead_reactor_id: segment,
		task_id: segment,
	}),
};
export const calltrackingmetricsEndpointOutputSchemas = {
	'accounts.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		accounts: z.array(
			z.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				user_role: z.string().nullish(),
				status: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
				canceled: z.string().nullish(),
				voice_menus_url: z.string().nullish(),
				numbers_url: z.string().nullish(),
				user_licenses_url: z.string().nullish(),
				receiving_numbers_url: z.string().nullish(),
				sources_url: z.string().nullish(),
				users_url: z.string().nullish(),
				webhooks_url: z.string().nullish(),
				calls_url: z.string().nullish(),
				queues_url: z.string().nullish(),
				schedules_url: z.string().nullish(),
				geo_routes_url: z.string().nullish(),
				url: z.string().nullish(),
				agency_id: replyId.nullish(),
			}),
		),
	}),
	'accounts.listNames': z.looseObject({
		accounts: z.array(
			z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
		),
	}),
	'accounts.get': z.looseObject({
		id: identifier,
		agency_id: replyId.nullish(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
		canceled: z.string().nullish(),
		name: z.string().nullish(),
		user_role: z.json().nullish(),
		website: z.json().nullish(),
		phone_number: z.json().nullish(),
		status: z.string().nullish(),
		timezone: z.string().nullish(),
		stats: z
			.looseObject({
				calls: z
					.record(z.string(), z.union([z.number(), z.string()]))
					.nullish(),
				tracking_numbers: z.union([z.number(), z.string()]).nullish(),
				user_licenses: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		voice_menus_url: z.string().nullish(),
		numbers_url: z.string().nullish(),
		user_licenses_url: z.string().nullish(),
		receiving_numbers_url: z.string().nullish(),
		sources_url: z.string().nullish(),
		users_url: z.string().nullish(),
		webhooks_url: z.string().nullish(),
		calls_url: z.string().nullish(),
		queues_url: z.string().nullish(),
		schedules_url: z.string().nullish(),
		call_settings_url: z.string().nullish(),
		geo_routes_url: z.string().nullish(),
	}),
	'accounts.getStatus': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
	}),
	'accounts.create': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
	}),
	'accounts.cancel': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
	}),
	'accounts.update': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
		contact_number: z.string().nullish(),
		website: z.string().nullish(),
	}),
	'accounts.start': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
	}),
	'accounts.stop': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
	}),
	'accounts.pause': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
	}),
	'accounts.resume': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		name: z.string().nullish(),
		account_status: z.string().nullish(),
	}),
	'accounts.enableAutoRedaction': z.looseObject({ status: z.string() }),
	'accounts.disableAutoRedaction': z.looseObject({ status: z.string() }),
	'agency.get': z.looseObject({
		agency: z.looseObject({
			name: z.string().nullish(),
			id: replyId.nullish(),
		}),
	}),
	'trackingScript.get': z.looseObject({
		tracking: z.string(),
		google_adwords: z.string().nullish(),
	}),
	'trackingScript.getSettings': z.looseObject({
		id: identifier,
		tracking_code: z
			.looseObject({
				account_id: replyId.nullish(),
				cookie_duration: z.union([z.number(), z.string()]).nullish(),
				use_third_party_cookies: z.boolean().nullish(),
				score_default_threshold: z.union([z.number(), z.string()]).nullish(),
				exclusion_rules: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							rule: z.string().nullish(),
						}),
					)
					.nullish(),
				blockips: z.array(z.string().nullable()).nullish(),
				custom_code: z.string().nullish(),
			})
			.nullish(),
		warnings: z.record(z.string(), z.json()).nullish(),
	}),
	'trackingScript.updateSettings': z.looseObject({
		status: z.string().nullish(),
		id: identifier,
		tracking_code: z
			.looseObject({
				account_id: replyId.nullish(),
				cookie_duration: z.union([z.number(), z.string()]).nullish(),
				use_third_party_cookies: z.boolean().nullish(),
				score_default_threshold: z.union([z.number(), z.string()]).nullish(),
				exclusion_rules: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							rule: z.string().nullish(),
						}),
					)
					.nullish(),
				blockips: z.array(z.string().nullable()).nullish(),
				custom_code: z.string().nullish(),
			})
			.nullish(),
		warnings: z.record(z.string(), z.json()).nullish(),
	}),
	'accessGroups.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		access_groups: z.array(
			z.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				tracking_numbers: z.array(z.string().nullable()).nullish(),
				tracking_sources: z.array(z.string().nullable()).nullish(),
				schedules: z.array(z.string().nullable()).nullish(),
				users: z.array(z.string().nullable()).nullish(),
				accounts: z.array(z.string().nullable()).nullish(),
				call_log_columns: z
					.looseObject({
						caller_edit_actions_column: z.boolean().nullish(),
						caller_can_callback: z.boolean().nullish(),
						caller_cannot_see_profile: z.boolean().nullish(),
						caller_column: z.boolean().nullish(),
						caller_cannot_see_tags: z.boolean().nullish(),
						caller_cannot_write_tags: z.boolean().nullish(),
						caller_message_body: z.boolean().nullish(),
						caller_source_column: z.boolean().nullish(),
						caller_source_name_hidden: z.boolean().nullish(),
						caller_source_detail_column: z.boolean().nullish(),
						caller_csr_column: z.boolean().nullish(),
						caller_cannot_write_score: z.boolean().nullish(),
						caller_audio_column: z.boolean().nullish(),
						caller_audio_playback_visible: z.boolean().nullish(),
						caller_audio_hide_download_links: z.boolean().nullish(),
						caller_metrics_column: z.boolean().nullish(),
						caller_called_column: z.boolean().nullish(),
						caller_call_flow_column: z.boolean().nullish(),
						caller_actions_column: z.boolean().nullish(),
						caller_can_email: z.boolean().nullish(),
						caller_can_block: z.boolean().nullish(),
						caller_can_exclude: z.boolean().nullish(),
						caller_view_direction: z.boolean().nullish(),
					})
					.nullish(),
				receiving_numbers: z.array(z.string().nullable()).nullish(),
			}),
		),
	}),
	'accessGroups.get': z.looseObject({
		name: z.string().nullish(),
		id: identifier,
		tracking_numbers: z.array(z.string().nullable()).nullish(),
		tracking_sources: z.array(z.string().nullable()).nullish(),
		schedules: z.array(z.string().nullable()).nullish(),
		users: z.array(z.string().nullable()),
		accounts: z.array(z.string().nullable()),
		call_log_columns: z
			.looseObject({
				caller_edit_actions_column: z.boolean().nullish(),
				caller_can_callback: z.boolean().nullish(),
				caller_cannot_see_profile: z.boolean().nullish(),
				caller_column: z.boolean().nullish(),
				caller_cannot_see_tags: z.boolean().nullish(),
				caller_cannot_write_tags: z.boolean().nullish(),
				caller_message_body: z.boolean().nullish(),
				caller_source_column: z.boolean().nullish(),
				caller_source_name_hidden: z.boolean().nullish(),
				caller_source_detail_column: z.boolean().nullish(),
				caller_csr_column: z.boolean().nullish(),
				caller_cannot_write_score: z.boolean().nullish(),
				caller_audio_column: z.boolean().nullish(),
				caller_audio_playback_visible: z.boolean().nullish(),
				caller_audio_hide_download_links: z.boolean().nullish(),
				caller_metrics_column: z.boolean().nullish(),
				caller_called_column: z.boolean().nullish(),
				caller_call_flow_column: z.boolean().nullish(),
				caller_actions_column: z.boolean().nullish(),
				caller_can_email: z.boolean().nullish(),
				caller_can_block: z.boolean().nullish(),
				caller_can_exclude: z.boolean().nullish(),
				caller_view_direction: z.boolean().nullish(),
			})
			.nullish(),
		receiving_numbers: z.array(z.string().nullable()),
	}),
	'accessGroups.create': z.looseObject({
		status: z.string(),
		access_group: z
			.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				tracking_numbers: z.array(z.string().nullable()).nullish(),
				tracking_sources: z.array(z.string().nullable()).nullish(),
				schedules: z.array(z.string().nullable()).nullish(),
				users: z.array(z.string().nullable()).nullish(),
				accounts: z.array(z.string().nullable()).nullish(),
				call_log_columns: z
					.looseObject({
						caller_edit_actions_column: z.boolean().nullish(),
						caller_can_callback: z.boolean().nullish(),
						caller_cannot_see_profile: z.boolean().nullish(),
						caller_column: z.boolean().nullish(),
						caller_cannot_see_tags: z.boolean().nullish(),
						caller_cannot_write_tags: z.boolean().nullish(),
						caller_message_body: z.boolean().nullish(),
						caller_source_column: z.boolean().nullish(),
						caller_source_name_hidden: z.boolean().nullish(),
						caller_source_detail_column: z.boolean().nullish(),
						caller_csr_column: z.boolean().nullish(),
						caller_cannot_write_score: z.boolean().nullish(),
						caller_audio_column: z.boolean().nullish(),
						caller_audio_playback_visible: z.boolean().nullish(),
						caller_audio_hide_download_links: z.boolean().nullish(),
						caller_metrics_column: z.boolean().nullish(),
						caller_called_column: z.boolean().nullish(),
						caller_call_flow_column: z.boolean().nullish(),
						caller_actions_column: z.boolean().nullish(),
						caller_can_email: z.boolean().nullish(),
						caller_can_block: z.boolean().nullish(),
						caller_can_exclude: z.boolean().nullish(),
						caller_view_direction: z.boolean().nullish(),
					})
					.nullish(),
				receiving_numbers: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
	}),
	'accessGroups.update': z.looseObject({
		status: z.string(),
		access_group: z
			.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				tracking_numbers: z.array(z.string().nullable()).nullish(),
				tracking_sources: z.array(z.string().nullable()).nullish(),
				schedules: z.array(z.string().nullable()).nullish(),
				users: z.array(z.string().nullable()).nullish(),
				accounts: z.array(z.string().nullable()).nullish(),
				call_log_columns: z
					.looseObject({
						caller_edit_actions_column: z.boolean().nullish(),
						caller_can_callback: z.boolean().nullish(),
						caller_cannot_see_profile: z.boolean().nullish(),
						caller_column: z.boolean().nullish(),
						caller_cannot_see_tags: z.boolean().nullish(),
						caller_cannot_write_tags: z.boolean().nullish(),
						caller_message_body: z.boolean().nullish(),
						caller_source_column: z.boolean().nullish(),
						caller_source_name_hidden: z.boolean().nullish(),
						caller_source_detail_column: z.boolean().nullish(),
						caller_csr_column: z.boolean().nullish(),
						caller_cannot_write_score: z.boolean().nullish(),
						caller_audio_column: z.boolean().nullish(),
						caller_audio_playback_visible: z.boolean().nullish(),
						caller_audio_hide_download_links: z.boolean().nullish(),
						caller_metrics_column: z.boolean().nullish(),
						caller_called_column: z.boolean().nullish(),
						caller_call_flow_column: z.boolean().nullish(),
						caller_actions_column: z.boolean().nullish(),
						caller_can_email: z.boolean().nullish(),
						caller_can_block: z.boolean().nullish(),
						caller_can_exclude: z.boolean().nullish(),
						caller_view_direction: z.boolean().nullish(),
					})
					.nullish(),
				receiving_numbers: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
	}),
	'accessGroups.remove': z.looseObject({
		status: z.string(),
		access_group: z
			.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				tracking_numbers: z.array(z.string().nullable()).nullish(),
				tracking_sources: z.array(z.string().nullable()).nullish(),
				schedules: z.array(z.string().nullable()).nullish(),
				users: z.array(z.string().nullable()).nullish(),
				accounts: z.array(z.string().nullable()).nullish(),
				call_log_columns: z
					.looseObject({
						caller_edit_actions_column: z.boolean().nullish(),
						caller_can_callback: z.boolean().nullish(),
						caller_cannot_see_profile: z.boolean().nullish(),
						caller_column: z.boolean().nullish(),
						caller_cannot_see_tags: z.boolean().nullish(),
						caller_cannot_write_tags: z.boolean().nullish(),
						caller_message_body: z.boolean().nullish(),
						caller_source_column: z.boolean().nullish(),
						caller_source_name_hidden: z.boolean().nullish(),
						caller_source_detail_column: z.boolean().nullish(),
						caller_csr_column: z.boolean().nullish(),
						caller_cannot_write_score: z.boolean().nullish(),
						caller_audio_column: z.boolean().nullish(),
						caller_audio_playback_visible: z.boolean().nullish(),
						caller_audio_hide_download_links: z.boolean().nullish(),
						caller_metrics_column: z.boolean().nullish(),
						caller_called_column: z.boolean().nullish(),
						caller_call_flow_column: z.boolean().nullish(),
						caller_actions_column: z.boolean().nullish(),
						caller_can_email: z.boolean().nullish(),
						caller_can_block: z.boolean().nullish(),
						caller_can_exclude: z.boolean().nullish(),
						caller_view_direction: z.boolean().nullish(),
					})
					.nullish(),
				receiving_numbers: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
	}),
	'agents.list': reply,
	'agents.getStatus': reply,
	'agents.listByStatus': reply,
	'agents.setStatus': done,
	'agents.getUtilization': z.looseObject({
		excluded_users: z.array(z.string().nullable()).nullish(),
		included_users: z
			.array(z.union([z.number(), z.string()]).nullable())
			.nullish(),
		start_time: z.union([z.number(), z.string()]).nullish(),
		end_time: z.union([z.number(), z.string()]).nullish(),
		events: z.array(
			z.looseObject({
				event: z.string().nullish(),
				user_id: replyId.nullish(),
				count: z.union([z.number(), z.string()]).nullish(),
				average: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
				last_time: z.union([z.number(), z.string()]).nullish(),
				active_total: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		users: z
			.record(
				z.string(),
				z.union([
					z.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						pic_url: z.json().nullish(),
						initials: z.string().nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						pic_url: z.string().nullish(),
						initials: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		metrics: z
			.looseObject({
				inbound_calls: z
					.array(
						z.looseObject({
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				outbound_calls: z
					.array(
						z.looseObject({
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				chats: z
					.array(
						z.looseObject({
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				time_to_connect: z
					.array(
						z.looseObject({
							time: z.union([z.number(), z.string()]).nullish(),
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				time_to_answer: z
					.array(
						z.looseObject({
							time: z.union([z.number(), z.string()]).nullish(),
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				talk_time: z
					.array(
						z.looseObject({
							time: z.union([z.number(), z.string()]).nullish(),
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				chat_time: z
					.array(
						z.looseObject({
							time: z.union([z.number(), z.string()]).nullish(),
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				wrapup_time: z.array(z.string().nullable()).nullish(),
				handle_time: z
					.array(
						z.looseObject({
							time: z.union([z.number(), z.string()]).nullish(),
							user_id: replyId.nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'agents.listEvents': z.looseObject({
		start_time: z.union([z.number(), z.string()]).nullish(),
		result_end_time: z.union([z.number(), z.string()]).nullish(),
		end_time: z.union([z.number(), z.string()]).nullish(),
		events: z.array(
			z.looseObject({
				event: z.string().nullish(),
				time: z.union([z.number(), z.string()]).nullish(),
				what_id: replyId.nullish(),
				what_type: z.string().nullish(),
				user_id: replyId.nullish(),
				data: z.looseObject({ ip: z.string().nullish() }).nullish(),
				class: z.string().nullish(),
				icon: z.string().nullish(),
			}),
		),
	}),
	'agents.assignCall': done,
	'agents.unassignCall': done,
	'callSettings.list': z.looseObject({
		page: z.string().nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		configs: z.array(
			z.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				default: z.boolean().nullish(),
				created_at: z.string().nullish(),
				update_at: z.string().nullish(),
				play_message: z.string().nullish(),
				whisper_on: z.boolean().nullish(),
				receiving_whisper: z.string().nullish(),
				whisper_wait_delay: z.json().nullish(),
				whisper_skip_abort: z.json().nullish(),
				whisper_end_time: z.string().nullish(),
				whisper_start_time: z.string().nullish(),
				whisper_max_active_calls: z.union([z.number(), z.string()]).nullish(),
				account_id: replyId.nullish(),
				inbound_recordings_on: z.boolean().nullish(),
				post_back_url: z.json().nullish(),
				override_message_to_caller_for_geo_routes: z.boolean().nullish(),
				callerid_enabled: z.boolean().nullish(),
				use_tracking_number_as_callerid: z.boolean().nullish(),
				change_post_back_url: z.json().nullish(),
				transcription: z.boolean().nullish(),
				caller_sentiment: z.union([z.number(), z.string()]).nullish(),
				transcription_offset: z.union([z.number(), z.string()]).nullish(),
				transcription_length: z.union([z.number(), z.string()]).nullish(),
				override_physical_phone_number_id: z.json().nullish(),
				override_number_on: z.boolean().nullish(),
				send_sms_to_callers: z.boolean().nullish(),
				sms_text: z.json().nullish(),
				premium_callerid_enabled: z.boolean().nullish(),
				callerid_tracking_number_id: z.json().nullish(),
				address_lookup: z.boolean().nullish(),
				outbound_recording_on: z.boolean().nullish(),
				spam_blocking: z.boolean().nullish(),
				spam_action_label: z.string().nullish(),
				spam_action: z.json().nullish(),
			}),
		),
	}),
	'callSettings.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		default: z.boolean().nullish(),
		created_at: z.string().nullish(),
		update_at: z.string().nullish(),
		play_message: z.string().nullish(),
		whisper_on: z.boolean().nullish(),
		receiving_whisper: z.string().nullish(),
		whisper_wait_delay: z.json().nullish(),
		whisper_skip_abort: z.json().nullish(),
		whisper_end_time: z.string().nullish(),
		whisper_start_time: z.string().nullish(),
		whisper_max_active_calls: z.union([z.number(), z.string()]).nullish(),
		account_id: replyId.nullish(),
		inbound_recordings_on: z.boolean().nullish(),
		post_back_url: z.json().nullish(),
		override_message_to_caller_for_geo_routes: z.boolean().nullish(),
		callerid_enabled: z.boolean().nullish(),
		use_tracking_number_as_callerid: z.boolean().nullish(),
		change_post_back_url: z.json().nullish(),
		transcription: z.boolean().nullish(),
		caller_sentiment: z.union([z.number(), z.string()]).nullish(),
		transcription_offset: z.union([z.number(), z.string()]).nullish(),
		transcription_length: z.union([z.number(), z.string()]).nullish(),
		override_physical_phone_number_id: z.json().nullish(),
		override_number_on: z.boolean().nullish(),
		send_sms_to_callers: z.boolean().nullish(),
		sms_text: z.json().nullish(),
		premium_callerid_enabled: z.boolean().nullish(),
		callerid_tracking_number_id: z.json().nullish(),
		address_lookup: z.boolean().nullish(),
		outbound_recording_on: z.boolean().nullish(),
		spam_blocking: z.boolean().nullish(),
		spam_action_label: z.string().nullish(),
		spam_action: z.json().nullish(),
	}),
	'callSettings.getDefault': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		default: z.boolean().nullish(),
		created_at: z.string().nullish(),
		update_at: z.string().nullish(),
		play_message: z.string().nullish(),
		whisper_on: z.boolean().nullish(),
		receiving_whisper: z.string().nullish(),
		whisper_wait_delay: z.json().nullish(),
		whisper_skip_abort: z.json().nullish(),
		whisper_end_time: z.string().nullish(),
		whisper_start_time: z.string().nullish(),
		whisper_max_active_calls: z.union([z.number(), z.string()]).nullish(),
		account_id: replyId.nullish(),
		inbound_recordings_on: z.boolean().nullish(),
		post_back_url: z.json().nullish(),
		override_message_to_caller_for_geo_routes: z.boolean().nullish(),
		callerid_enabled: z.boolean().nullish(),
		use_tracking_number_as_callerid: z.boolean().nullish(),
		change_post_back_url: z.json().nullish(),
		transcription: z.boolean().nullish(),
		caller_sentiment: z.union([z.number(), z.string()]).nullish(),
		transcription_offset: z.union([z.number(), z.string()]).nullish(),
		transcription_length: z.union([z.number(), z.string()]).nullish(),
		override_physical_phone_number_id: z.json().nullish(),
		override_number_on: z.boolean().nullish(),
		send_sms_to_callers: z.boolean().nullish(),
		sms_text: z.json().nullish(),
		premium_callerid_enabled: z.boolean().nullish(),
		callerid_tracking_number_id: z.json().nullish(),
		address_lookup: z.boolean().nullish(),
		outbound_recording_on: z.boolean().nullish(),
		spam_blocking: z.boolean().nullish(),
		spam_action_label: z.string().nullish(),
		spam_action: z.json().nullish(),
	}),
	'callSettings.listNumbers': z.looseObject({
		available: z.array(z.array(z.json())).describe('Number, ID and label.'),
		assigned: z.array(replyId).nullish(),
	}),
	'callSettings.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		default: z.boolean().nullish(),
		created_at: z.string().nullish(),
		update_at: z.string().nullish(),
		play_message: z.string().nullish(),
		whisper_on: z.json().nullish(),
		receiving_whisper: z.string().nullish(),
		whisper_wait_delay: z.json().nullish(),
		whisper_skip_abort: z.json().nullish(),
		whisper_end_time: z.json().nullish(),
		whisper_start_time: z.json().nullish(),
		whisper_max_active_calls: z.union([z.number(), z.string()]).nullish(),
		account_id: replyId.nullish(),
		inbound_recordings_on: z.boolean().nullish(),
		post_back_url: z.json().nullish(),
		override_message_to_caller_for_geo_routes: z.boolean().nullish(),
		callerid_enabled: z.boolean().nullish(),
		use_tracking_number_as_callerid: z.boolean().nullish(),
		change_post_back_url: z.json().nullish(),
		transcription: z.boolean().nullish(),
		caller_sentiment: z.union([z.number(), z.string()]).nullish(),
		transcription_offset: z.union([z.number(), z.string()]).nullish(),
		transcription_length: z.union([z.number(), z.string()]).nullish(),
		override_physical_phone_number_id: z.json().nullish(),
		override_number_on: z.boolean().nullish(),
		send_sms_to_callers: z.boolean().nullish(),
		sms_text: z.json().nullish(),
		premium_callerid_enabled: z.boolean().nullish(),
		callerid_tracking_number_id: z.json().nullish(),
		address_lookup: z.boolean().nullish(),
		outbound_recording_on: z.boolean().nullish(),
		spam_blocking: z.boolean().nullish(),
		spam_action_label: z.json().nullish(),
		spam_action: z.json().nullish(),
	}),
	'callSettings.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		description: z.string().nullish(),
		play_message: z.string().nullish(),
		whisper_on: z.json().nullish(),
		receiving_whisper: z.string().nullish(),
		whisper_wait_delay: z.json().nullish(),
		whisper_skip_abort: z.json().nullish(),
		whisper_end_time: z.json().nullish(),
		whisper_start_time: z.json().nullish(),
		whisper_max_active_calls: z.union([z.number(), z.string()]).nullish(),
		account_id: replyId.nullish(),
		inbound_recordings_on: z.boolean().nullish(),
		default: z.boolean().nullish(),
		post_back_url: z.json().nullish(),
		override_message_to_caller_for_geo_routes: z.boolean().nullish(),
		callerid_enabled: z.boolean().nullish(),
		use_tracking_number_as_callerid: z.boolean().nullish(),
		change_post_back_url: z.json().nullish(),
		transcription: z.boolean().nullish(),
		caller_sentiment: z.union([z.number(), z.string()]).nullish(),
		transcription_offset: z.union([z.number(), z.string()]).nullish(),
		transcription_length: z.union([z.number(), z.string()]).nullish(),
		override_physical_phone_number_id: z.json().nullish(),
		override_number_on: z.boolean().nullish(),
		send_sms_to_callers: z.boolean().nullish(),
		sms_text: z.json().nullish(),
		premium_callerid_enabled: z.boolean().nullish(),
		callerid_tracking_number_id: z.json().nullish(),
		address_lookup: z.boolean().nullish(),
		outbound_recording_on: z.boolean().nullish(),
	}),
	'callSettings.setDefault': z.looseObject({ status: z.string() }),
	'callSettings.remove': z.looseObject({ status: z.string() }),
	'calls.list': z.looseObject({
		calls: z.array(
			z.looseObject({
				id: replyId.nullish(),
				sid: z.string().nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				cnam: z.string().nullish(),
				search: z.string().nullish(),
				referrer: z.string().nullish(),
				location: z.string().nullish(),
				source: z.string().nullish(),
				source_id: replyId.nullish(),
				source_sid: z.string().nullish(),
				tgid: z.union([z.number(), z.string()]).nullish(),
				likelihood: z.json().nullish(),
				duration: z.union([z.number(), z.string()]).nullish(),
				direction: z.string().nullish(),
				talk_time: z.union([z.number(), z.string()]).nullish(),
				ring_time: z.union([z.number(), z.string()]).nullish(),
				hold_time: z.union([z.number(), z.string()]).nullish(),
				wait_time: z.union([z.number(), z.string()]).nullish(),
				parent_id: z.json().nullish(),
				email: z.string().nullish(),
				street: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				country: z.string().nullish(),
				postal_code: z.string().nullish(),
				called_at: z.string().nullish(),
				unix_time: z.union([z.number(), z.string()]).nullish(),
				tracking_number_id: replyId.nullish(),
				tracking_number_sid: z.string().nullish(),
				tracking_number: z.string().nullish(),
				tracking_label: z.string().nullish(),
				dial_status: z.string().nullish(),
				is_new_caller: z.boolean().nullish(),
				indexed_at: z.union([z.number(), z.string()]).nullish(),
				inbound_rate_center: z
					.looseObject({
						country: z.string().nullish(),
						prefix: z.string().nullish(),
						tollfree: z.boolean().nullish(),
					})
					.nullish(),
				billed_amount: z.union([z.number(), z.string()]).nullish(),
				billed_at: z.string().nullish(),
				caller_number_split: z.array(z.string().nullable()).nullish(),
				contact_number: z.string().nullish(),
				excluded: z.boolean().nullish(),
				redacted: z.boolean().nullish(),
				tracking_number_format: z.string().nullish(),
				caller_number_format: z.string().nullish(),
				alternative_number: z.string().nullish(),
				caller_number_complete: z.string().nullish(),
				caller_number_bare: z.string().nullish(),
				tracking_number_bare: z.string().nullish(),
				caller_number: z.string().nullish(),
				visitor: z.boolean().nullish(),
				call_path: z
					.array(
						z.looseObject({
							route_name: z.string().nullish(),
							route_id: replyId.nullish(),
							route_type: z.string().nullish(),
							started_at: z.string().nullish(),
						}),
					)
					.nullish(),
				left_talk_time: z.union([z.number(), z.string()]).nullish(),
				right_talk_time: z.union([z.number(), z.string()]).nullish(),
				transfers: z.array(z.string().nullable()).nullish(),
				call_status: z.string().nullish(),
				status: z.string().nullish(),
				spotted: z.array(z.string().nullable()).nullish(),
				salesforce: z.record(z.string(), z.json()).nullish(),
				audio: z.string().nullish(),
				callbacks: z.array(z.string().nullable()).nullish(),
				emails: z.array(z.string().nullable()).nullish(),
				day: z.string().nullish(),
				month: z.string().nullish(),
				hour: z.string().nullish(),
				ga: z.looseObject({ cid: z.string().nullish() }).nullish(),
				tag_list: z.array(z.string().nullable()).nullish(),
				notes: z.string().nullish(),
				latitude: z.union([z.number(), z.string()]).nullish(),
				longitude: z.union([z.number(), z.string()]).nullish(),
				extended_lookup_on: z.boolean().nullish(),
				agent_id: replyId.nullish(),
				agent: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						id: replyId.nullish(),
					})
					.nullish(),
				legs: z
					.array(
						z.looseObject({
							started_at: z.string().nullish(),
							end_at: z.string().nullish(),
							sid: z.string().nullish(),
							to: z.string().nullish(),
							from: z.string().nullish(),
							status: z.string().nullish(),
							tags: z.string().nullish(),
							pdd_ms: z.union([z.number(), z.string()]).nullish(),
							direction: z.string().nullish(),
							disconnected_by: z.string().nullish(),
							from_carrier: z.string().nullish(),
							from_connection: z.string().nullish(),
							to_carrier: z.string().nullish(),
							to_connection: z.string().nullish(),
							duration: z.union([z.number(), z.string()]).nullish(),
							connect_duration: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		sort: z
			.array(
				z.looseObject({
					unix_time: z
						.looseObject({
							order: z.string().nullish(),
							missing: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		stats: z.record(z.string(), z.json()).nullish(),
		after: z.string().nullish(),
		next_page: z.string().nullish(),
	}),
	'calls.search': z.looseObject({
		calls: z.array(
			z.looseObject({
				id: replyId.nullish(),
				sid: z.string().nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				cnam: z.string().nullish(),
				search: z.string().nullish(),
				referrer: z.string().nullish(),
				location: z.string().nullish(),
				source: z.string().nullish(),
				source_id: replyId.nullish(),
				source_sid: z.string().nullish(),
				tgid: z.union([z.number(), z.string()]).nullish(),
				likelihood: z.json().nullish(),
				duration: z.union([z.number(), z.string()]).nullish(),
				direction: z.string().nullish(),
				talk_time: z.union([z.number(), z.string()]).nullish(),
				ring_time: z.union([z.number(), z.string()]).nullish(),
				hold_time: z.union([z.number(), z.string()]).nullish(),
				wait_time: z.union([z.number(), z.string()]).nullish(),
				parent_id: z.json().nullish(),
				email: z.string().nullish(),
				street: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				country: z.string().nullish(),
				postal_code: z.string().nullish(),
				called_at: z.string().nullish(),
				unix_time: z.union([z.number(), z.string()]).nullish(),
				tracking_number_id: replyId.nullish(),
				tracking_number_sid: z.string().nullish(),
				tracking_number: z.string().nullish(),
				tracking_label: z.string().nullish(),
				dial_status: z.string().nullish(),
				is_new_caller: z.boolean().nullish(),
				indexed_at: z.union([z.number(), z.string()]).nullish(),
				inbound_rate_center: z
					.looseObject({
						country: z.string().nullish(),
						prefix: z.string().nullish(),
						tollfree: z.boolean().nullish(),
					})
					.nullish(),
				billed_amount: z.union([z.number(), z.string()]).nullish(),
				billed_at: z.string().nullish(),
				caller_number_split: z.array(z.string().nullable()).nullish(),
				contact_number: z.string().nullish(),
				excluded: z.boolean().nullish(),
				redacted: z.boolean().nullish(),
				tracking_number_format: z.string().nullish(),
				caller_number_format: z.string().nullish(),
				alternative_number: z.string().nullish(),
				caller_number_complete: z.string().nullish(),
				caller_number_bare: z.string().nullish(),
				tracking_number_bare: z.string().nullish(),
				caller_number: z.string().nullish(),
				visitor: z.boolean().nullish(),
				call_path: z
					.array(
						z.looseObject({
							route_name: z.string().nullish(),
							route_id: replyId.nullish(),
							route_type: z.string().nullish(),
							started_at: z.string().nullish(),
						}),
					)
					.nullish(),
				left_talk_time: z.union([z.number(), z.string()]).nullish(),
				right_talk_time: z.union([z.number(), z.string()]).nullish(),
				transfers: z.array(z.string().nullable()).nullish(),
				call_status: z.string().nullish(),
				status: z.string().nullish(),
				spotted: z.array(z.string().nullable()).nullish(),
				salesforce: z.record(z.string(), z.json()).nullish(),
				audio: z.string().nullish(),
				callbacks: z.array(z.string().nullable()).nullish(),
				emails: z.array(z.string().nullable()).nullish(),
				day: z.string().nullish(),
				month: z.string().nullish(),
				hour: z.string().nullish(),
				ga: z.looseObject({ cid: z.string().nullish() }).nullish(),
				tag_list: z.array(z.string().nullable()).nullish(),
				notes: z.string().nullish(),
				latitude: z.union([z.number(), z.string()]).nullish(),
				longitude: z.union([z.number(), z.string()]).nullish(),
				extended_lookup_on: z.boolean().nullish(),
				agent_id: replyId.nullish(),
				agent: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						id: replyId.nullish(),
					})
					.nullish(),
				legs: z
					.array(
						z.looseObject({
							started_at: z.string().nullish(),
							end_at: z.string().nullish(),
							sid: z.string().nullish(),
							to: z.string().nullish(),
							from: z.string().nullish(),
							status: z.string().nullish(),
							tags: z.string().nullish(),
							pdd_ms: z.union([z.number(), z.string()]).nullish(),
							direction: z.string().nullish(),
							disconnected_by: z.string().nullish(),
							from_carrier: z.string().nullish(),
							from_connection: z.string().nullish(),
							to_carrier: z.string().nullish(),
							to_connection: z.string().nullish(),
							duration: z.union([z.number(), z.string()]).nullish(),
							connect_duration: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		page: z.union([z.number(), z.string()]).nullish(),
		sort: z
			.array(
				z.looseObject({
					unix_time: z
						.looseObject({
							order: z.string().nullish(),
							missing: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		stats: z.record(z.string(), z.json()).nullish(),
		after: z.string().nullish(),
		next_page: z.string().nullish(),
	}),
	'calls.get': z.looseObject({
		id: identifier,
		sid: z.string().nullish(),
		account_id: replyId.nullish(),
		name: z.string().nullish(),
		cnam: z.string().nullish(),
		search: z.string().nullish(),
		referrer: z.string().nullish(),
		location: z.string().nullish(),
		source: z.string().nullish(),
		source_id: replyId.nullish(),
		source_sid: z.string().nullish(),
		tgid: z.union([z.number(), z.string()]).nullish(),
		likelihood: z.json().nullish(),
		duration: z.union([z.number(), z.string()]).nullish(),
		direction: z.string().nullish(),
		talk_time: z.union([z.number(), z.string()]).nullish(),
		ring_time: z.union([z.number(), z.string()]).nullish(),
		hold_time: z.union([z.number(), z.string()]).nullish(),
		wait_time: z.union([z.number(), z.string()]).nullish(),
		parent_id: z.json().nullish(),
		email: z.string().nullish(),
		street: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		country: z.string().nullish(),
		postal_code: z.string().nullish(),
		called_at: z.string().nullish(),
		unix_time: z.union([z.number(), z.string()]).nullish(),
		tracking_number_id: replyId.nullish(),
		tracking_number_sid: z.string().nullish(),
		tracking_number: z.string().nullish(),
		tracking_label: z.string().nullish(),
		dial_status: z.string().nullish(),
		is_new_caller: z.boolean().nullish(),
		indexed_at: z.union([z.number(), z.string()]).nullish(),
		inbound_rate_center: z
			.looseObject({
				country: z.string().nullish(),
				prefix: z.string().nullish(),
				tollfree: z.boolean().nullish(),
			})
			.nullish(),
		billed_amount: z.union([z.number(), z.string()]).nullish(),
		billed_at: z.string().nullish(),
		caller_number_split: z.array(z.string().nullable()).nullish(),
		contact_number: z.string().nullish(),
		excluded: z.boolean().nullish(),
		redacted: z.boolean().nullish(),
		tracking_number_format: z.string().nullish(),
		caller_number_format: z.string().nullish(),
		alternative_number: z.string().nullish(),
		caller_number_complete: z.string().nullish(),
		caller_number_bare: z.string().nullish(),
		tracking_number_bare: z.string().nullish(),
		caller_number: z.string().nullish(),
		visitor: z.boolean().nullish(),
		call_path: z
			.array(
				z.looseObject({
					route_name: z.string().nullish(),
					route_id: replyId.nullish(),
					route_type: z.string().nullish(),
					started_at: z.string().nullish(),
				}),
			)
			.nullish(),
		left_talk_time: z.union([z.number(), z.string()]).nullish(),
		right_talk_time: z.union([z.number(), z.string()]).nullish(),
		transfers: z.array(z.string().nullable()).nullish(),
		call_status: z.string().nullish(),
		status: z.string().nullish(),
		spotted: z.array(z.string().nullable()).nullish(),
		salesforce: z.record(z.string(), z.json()).nullish(),
		audio: z.string().nullish(),
		callbacks: z.array(z.string().nullable()).nullish(),
		emails: z.array(z.string().nullable()).nullish(),
		day: z.string().nullish(),
		month: z.string().nullish(),
		hour: z.string().nullish(),
		ga: z.looseObject({ cid: z.string().nullish() }).nullish(),
		tag_list: z.array(z.string().nullable()).nullish(),
		notes: z.string().nullish(),
		latitude: z.union([z.number(), z.string()]).nullish(),
		longitude: z.union([z.number(), z.string()]).nullish(),
		extended_lookup_on: z.boolean().nullish(),
		agent_id: replyId.nullish(),
		agent: z
			.looseObject({
				name: z.string().nullish(),
				email: z.string().nullish(),
				id: replyId.nullish(),
				pic_url: z.string().nullish(),
			})
			.nullish(),
		legs: z
			.array(
				z.looseObject({
					started_at: z.string().nullish(),
					end_at: z.string().nullish(),
					sid: z.string().nullish(),
					to: z.json().nullish(),
					from: z.string().nullish(),
					status: z.string().nullish(),
					tags: z.string().nullish(),
					pdd_ms: z.union([z.number(), z.string()]).nullish(),
					direction: z.string().nullish(),
					disconnected_by: z.string().nullish(),
					from_carrier: z.json().nullish(),
					from_connection: z.string().nullish(),
					to_carrier: z.json().nullish(),
					to_connection: z.json().nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					connect_duration: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		caller: z
			.looseObject({
				uid: replyId.nullish(),
				id: replyId.nullish(),
				account_id: replyId.nullish(),
				agency_id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				number: z.string().nullish(),
				alternative_number: z.string().nullish(),
				phone_type: z.json().nullish(),
				caller_type: z.json().nullish(),
				address: z
					.looseObject({
						street: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						country: z.string().nullish(),
						postal_code: z.string().nullish(),
					})
					.nullish(),
				notes: z.array(z.string().nullable()).nullish(),
				notes_prev_offset: z.union([z.number(), z.string()]).nullish(),
				notes_next_offset: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'calls.getTranscript': z.looseObject({
		callid: z.union([z.number(), z.string()]),
		versions: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
		text: z.string().nullish(),
		sentiment: z.union([z.number(), z.string()]).nullish(),
		outline: z
			.array(
				z.looseObject({
					vendor: z.string().nullish(),
					speaker: z.string().nullish(),
					gender: z.string().nullish(),
					text: z.string().nullish(),
					offset: z.union([z.number(), z.string()]).nullish(),
					channel: z.union([z.number(), z.string()]).nullish(),
					s: z.union([z.number(), z.string()]).nullish(),
					e: z.union([z.number(), z.string()]).nullish(),
					start_fmt: z.string().nullish(),
					end_fmt: z.string().nullish(),
					confidence: z.union([z.number(), z.string()]).nullish(),
					words: z
						.array(
							z.array(z.union([z.string(), z.union([z.number(), z.string()])])),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'calls.getMapping': reply,
	'calls.getSchema': reply,
	'calls.update': z.looseObject({
		status: z.boolean(),
		call: z
			.looseObject({
				id: replyId.nullish(),
				sid: z.string().nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				cnam: z.string().nullish(),
				search: z.string().nullish(),
				referrer: z.string().nullish(),
				location: z.string().nullish(),
				source: z.string().nullish(),
				source_id: replyId.nullish(),
				source_sid: z.string().nullish(),
				tgid: z.union([z.number(), z.string()]).nullish(),
				likelihood: z.json().nullish(),
				duration: z.union([z.number(), z.string()]).nullish(),
				direction: z.string().nullish(),
				talk_time: z.union([z.number(), z.string()]).nullish(),
				ring_time: z.union([z.number(), z.string()]).nullish(),
				hold_time: z.union([z.number(), z.string()]).nullish(),
				wait_time: z.union([z.number(), z.string()]).nullish(),
				parent_id: z.json().nullish(),
				email: z.string().nullish(),
				street: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				country: z.string().nullish(),
				postal_code: z.string().nullish(),
				called_at: z.string().nullish(),
				unix_time: z.union([z.number(), z.string()]).nullish(),
				tracking_number_id: replyId.nullish(),
				tracking_number_sid: z.string().nullish(),
				tracking_number: z.string().nullish(),
				tracking_label: z.string().nullish(),
				dial_status: z.string().nullish(),
				is_new_caller: z.boolean().nullish(),
				indexed_at: z.union([z.number(), z.string()]).nullish(),
				inbound_rate_center: z
					.looseObject({
						country: z.string().nullish(),
						prefix: z.string().nullish(),
						tollfree: z.boolean().nullish(),
					})
					.nullish(),
				billed_amount: z.union([z.number(), z.string()]).nullish(),
				billed_at: z.string().nullish(),
				caller_number_split: z.array(z.string().nullable()).nullish(),
				contact_number: z.string().nullish(),
				excluded: z.boolean().nullish(),
				redacted: z.boolean().nullish(),
				tracking_number_format: z.string().nullish(),
				caller_number_format: z.string().nullish(),
				alternative_number: z.string().nullish(),
				caller_number_complete: z.string().nullish(),
				caller_number_bare: z.string().nullish(),
				tracking_number_bare: z.string().nullish(),
				caller_number: z.string().nullish(),
				visitor: z.boolean().nullish(),
				call_path: z
					.array(
						z.looseObject({
							route_name: z.string().nullish(),
							route_id: replyId.nullish(),
							route_type: z.string().nullish(),
							started_at: z.string().nullish(),
						}),
					)
					.nullish(),
				left_talk_time: z.union([z.number(), z.string()]).nullish(),
				right_talk_time: z.union([z.number(), z.string()]).nullish(),
				transfers: z.array(z.string().nullable()).nullish(),
				call_status: z.string().nullish(),
				status: z.string().nullish(),
				spotted: z.array(z.string().nullable()).nullish(),
				salesforce: z.record(z.string(), z.json()).nullish(),
				custom_fields: z
					.looseObject({ modelo: z.string().nullish() })
					.nullish(),
				audio: z.string().nullish(),
				callbacks: z.array(z.string().nullable()).nullish(),
				emails: z.array(z.string().nullable()).nullish(),
				day: z.string().nullish(),
				month: z.string().nullish(),
				hour: z.string().nullish(),
				ga: z.looseObject({ cid: z.string().nullish() }).nullish(),
				tag_list: z.array(z.string().nullable()).nullish(),
				notes: z.string().nullish(),
				latitude: z.union([z.number(), z.string()]).nullish(),
				longitude: z.union([z.number(), z.string()]).nullish(),
				extended_lookup_on: z.boolean().nullish(),
				agent_id: replyId.nullish(),
				agent: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						id: replyId.nullish(),
						pic_url: z.string().nullish(),
					})
					.nullish(),
				legs: z
					.array(
						z.looseObject({
							started_at: z.string().nullish(),
							end_at: z.string().nullish(),
							sid: z.string().nullish(),
							to: z.json().nullish(),
							from: z.string().nullish(),
							status: z.string().nullish(),
							tags: z.string().nullish(),
							pdd_ms: z.union([z.number(), z.string()]).nullish(),
							direction: z.string().nullish(),
							disconnected_by: z.string().nullish(),
							from_carrier: z.json().nullish(),
							from_connection: z.string().nullish(),
							to_carrier: z.json().nullish(),
							to_connection: z.json().nullish(),
							duration: z.union([z.number(), z.string()]).nullish(),
							connect_duration: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				caller: z
					.looseObject({
						uid: replyId.nullish(),
						id: replyId.nullish(),
						account_id: replyId.nullish(),
						agency_id: replyId.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						number: z.string().nullish(),
						alternative_number: z.string().nullish(),
						phone_type: z.json().nullish(),
						caller_type: z.json().nullish(),
						address: z
							.looseObject({
								street: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								country: z.string().nullish(),
								postal_code: z.string().nullish(),
							})
							.nullish(),
						notes: z.array(z.string().nullable()).nullish(),
						notes_prev_offset: z.union([z.number(), z.string()]).nullish(),
						notes_next_offset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'calls.updateAndTrigger': z.looseObject({
		status: z.boolean(),
		call: z
			.looseObject({
				id: replyId.nullish(),
				sid: z.string().nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				cnam: z.string().nullish(),
				search: z.string().nullish(),
				referrer: z.string().nullish(),
				location: z.string().nullish(),
				source: z.string().nullish(),
				source_id: replyId.nullish(),
				source_sid: z.string().nullish(),
				tgid: z.union([z.number(), z.string()]).nullish(),
				likelihood: z.json().nullish(),
				duration: z.union([z.number(), z.string()]).nullish(),
				direction: z.string().nullish(),
				talk_time: z.union([z.number(), z.string()]).nullish(),
				ring_time: z.union([z.number(), z.string()]).nullish(),
				hold_time: z.union([z.number(), z.string()]).nullish(),
				wait_time: z.union([z.number(), z.string()]).nullish(),
				parent_id: z.json().nullish(),
				email: z.string().nullish(),
				street: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				country: z.string().nullish(),
				postal_code: z.string().nullish(),
				called_at: z.string().nullish(),
				unix_time: z.union([z.number(), z.string()]).nullish(),
				tracking_number_id: replyId.nullish(),
				tracking_number_sid: z.string().nullish(),
				tracking_number: z.string().nullish(),
				tracking_label: z.string().nullish(),
				dial_status: z.string().nullish(),
				is_new_caller: z.boolean().nullish(),
				indexed_at: z.union([z.number(), z.string()]).nullish(),
				inbound_rate_center: z
					.looseObject({
						country: z.string().nullish(),
						prefix: z.string().nullish(),
						tollfree: z.boolean().nullish(),
					})
					.nullish(),
				billed_amount: z.union([z.number(), z.string()]).nullish(),
				billed_at: z.string().nullish(),
				caller_number_split: z.array(z.string().nullable()).nullish(),
				contact_number: z.string().nullish(),
				excluded: z.boolean().nullish(),
				redacted: z.boolean().nullish(),
				tracking_number_format: z.string().nullish(),
				caller_number_format: z.string().nullish(),
				alternative_number: z.string().nullish(),
				caller_number_complete: z.string().nullish(),
				caller_number_bare: z.string().nullish(),
				tracking_number_bare: z.string().nullish(),
				caller_number: z.string().nullish(),
				visitor: z.boolean().nullish(),
				call_path: z
					.array(
						z.looseObject({
							route_name: z.string().nullish(),
							route_id: replyId.nullish(),
							route_type: z.string().nullish(),
							started_at: z.string().nullish(),
						}),
					)
					.nullish(),
				left_talk_time: z.union([z.number(), z.string()]).nullish(),
				right_talk_time: z.union([z.number(), z.string()]).nullish(),
				transfers: z.array(z.string().nullable()).nullish(),
				call_status: z.string().nullish(),
				status: z.string().nullish(),
				spotted: z.array(z.string().nullable()).nullish(),
				salesforce: z.record(z.string(), z.json()).nullish(),
				custom_fields: z
					.looseObject({ modelo: z.string().nullish() })
					.nullish(),
				audio: z.string().nullish(),
				callbacks: z.array(z.string().nullable()).nullish(),
				emails: z.array(z.string().nullable()).nullish(),
				day: z.string().nullish(),
				month: z.string().nullish(),
				hour: z.string().nullish(),
				ga: z.looseObject({ cid: z.string().nullish() }).nullish(),
				tag_list: z.array(z.string().nullable()).nullish(),
				notes: z.string().nullish(),
				latitude: z.union([z.number(), z.string()]).nullish(),
				longitude: z.union([z.number(), z.string()]).nullish(),
				extended_lookup_on: z.boolean().nullish(),
				agent_id: replyId.nullish(),
				agent: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullish(),
						id: replyId.nullish(),
						pic_url: z.string().nullish(),
					})
					.nullish(),
				legs: z
					.array(
						z.looseObject({
							started_at: z.string().nullish(),
							end_at: z.string().nullish(),
							sid: z.string().nullish(),
							to: z.json().nullish(),
							from: z.string().nullish(),
							status: z.string().nullish(),
							tags: z.string().nullish(),
							pdd_ms: z.union([z.number(), z.string()]).nullish(),
							direction: z.string().nullish(),
							disconnected_by: z.string().nullish(),
							from_carrier: z.json().nullish(),
							from_connection: z.string().nullish(),
							to_carrier: z.json().nullish(),
							to_connection: z.json().nullish(),
							duration: z.union([z.number(), z.string()]).nullish(),
							connect_duration: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				caller: z
					.looseObject({
						uid: replyId.nullish(),
						id: replyId.nullish(),
						account_id: replyId.nullish(),
						agency_id: replyId.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						number: z.string().nullish(),
						alternative_number: z.string().nullish(),
						phone_type: z.json().nullish(),
						caller_type: z.json().nullish(),
						address: z
							.looseObject({
								street: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								country: z.string().nullish(),
								postal_code: z.string().nullish(),
							})
							.nullish(),
						notes: z.array(z.string().nullable()).nullish(),
						notes_prev_offset: z.union([z.number(), z.string()]).nullish(),
						notes_next_offset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'calls.addComment': z.looseObject({
		note: z.string().nullish(),
		id: identifier,
		call_id: replyId.nullish(),
		owner: z.boolean().nullish(),
		this_call: z.boolean().nullish(),
		agent: z
			.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				email: z.string().nullish(),
				pic: z.string().nullish(),
			})
			.nullish(),
	}),
	'calls.updateComment': z.looseObject({
		note: z.string().nullish(),
		id: identifier,
		call_id: replyId.nullish(),
		owner: z.boolean().nullish(),
		this_call: z.boolean().nullish(),
		agent: z
			.looseObject({
				name: z.string().nullish(),
				id: replyId.nullish(),
				email: z.string().nullish(),
				pic: z.string().nullish(),
			})
			.nullish(),
	}),
	'calls.removeComment': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
		id: identifier,
	}),
	'calls.addTag': done,
	'calls.removeTag': done,
	'calls.getSale': reply,
	'calls.setSale': done,
	'calls.removeSale': done,
	'calls.markSpam': done,
	'calls.unmarkSpam': done,
	'calls.redact': z.looseObject({ status: z.string() }),
	'calls.removeRecording': z.looseObject({ status: z.string() }),
	'calls.removeTranscript': z.looseObject({ status: z.string() }),
	'calls.start': done,
	'calls.end': done,
	'calls.startRecording': done,
	'calls.stopRecording': done,
	'calls.transferToNumber': done,
	'calls.transferToAgent': done,
	'calls.blockCaller': done,
	'calls.unblockCaller': done,
	'blockedNumbers.list': reply,
	'blockedNumbers.add': done,
	'blockedNumbers.remove': done,
	'doNotCall.list': reply,
	'doNotCall.add': done,
	'doNotCall.remove': done,
	'contactLists.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		contact_lists: z.array(
			z.looseObject({
				id: replyId.nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				contacts_count: z.union([z.number(), z.string()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'contactLists.get': z.looseObject({
		id: identifier,
		account_id: replyId.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		contacts_count: z.union([z.number(), z.string()]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'contactLists.create': z.looseObject({
		status: z.string(),
		description: z.string().nullish(),
		result: z
			.looseObject({
				id: replyId.nullish(),
				object: z
					.looseObject({
						id: replyId.nullish(),
						account_id: replyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						contacts_count: z.union([z.number(), z.string()]).nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'contactLists.update': z.looseObject({
		status: z.string(),
		description: z.string().nullish(),
		result: z
			.looseObject({
				id: replyId.nullish(),
				object: z
					.looseObject({
						id: replyId.nullish(),
						account_id: replyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						contacts_count: z.union([z.number(), z.string()]).nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'contactLists.remove': z.looseObject({
		status: z.string(),
		description: z.string().nullish(),
		result: z
			.looseObject({
				id: replyId.nullish(),
				object: z
					.looseObject({
						id: replyId.nullish(),
						account_id: replyId.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						contacts_count: z.union([z.number(), z.string()]).nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'contactLists.listContacts': reply,
	'contactLists.contains': z.object({ contains: z.boolean() }),
	'contactLists.addContact': done,
	'contactLists.removeContacts': done,
	'contactLists.clear': done,
	'customFields.list': reply,
	'customFields.listByType': reply,
	'customFields.get': reply,
	'customFields.create': done,
	'customFields.update': done,
	'customFields.setOptions': done,
	'customFields.remove': done,
	'customPanels.list': reply,
	'customPanels.get': reply,
	'customPanels.save': done,
	'dialers.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		dialers: z.array(
			z.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				dialer_mode: z.string().nullish(),
				min_required_agents: z.union([z.number(), z.string()]).nullish(),
				call_queue_id: z.json().nullish(),
				agent_selection_type: z.string().nullish(),
				agent_selection_id: z.json().nullish(),
				tag_list: z.string().nullish(),
				callerid_mode: z.string().nullish(),
				outbound_callerid: z.string().nullish(),
				best_match_team_id: z.json().nullish(),
				outbound_campaign_id: z.json().nullish(),
				premium_lookup: z.boolean().nullish(),
				restrict_by_time: z.boolean().nullish(),
				start_time: z.string().nullish(),
				end_time: z.string().nullish(),
				prompt_agents: z.boolean().nullish(),
				greeting_for_agent: z.string().nullish(),
				schedule_id: z.json().nullish(),
				machine_check: z.boolean().nullish(),
				machine_route_id: z.json().nullish(),
				machine_route_type: z.json().nullish(),
				post_call_confirmation: z.boolean().nullish(),
				post_call_phone_prompt: z.string().nullish(),
				post_call_phone_prompt_action: z.string().nullish(),
				post_call_phone_prompt_no_action: z.string().nullish(),
				transfer_confirmation: z.boolean().nullish(),
				call_duration_confirmation: z.boolean().nullish(),
				call_duration_threshold: z.union([z.number(), z.string()]).nullish(),
				default_action_label: z.json().nullish(),
				default_action_id: z.json().nullish(),
				default_action_type: z.string().nullish(),
				max_dial_rate: z.union([z.number(), z.string()]).nullish(),
				max_dials_to_agent: z.union([z.number(), z.string()]).nullish(),
				broadcast: z.boolean().nullish(),
				dial_order: z.string().nullish(),
				call_keypress_confirmation: z.string().nullish(),
				dialer_broad_cast_rate: z.string().nullish(),
				dialer_start_at: z.string().nullish(),
				dialer_end_at: z.string().nullish(),
				use_keypress_confirmation: z.boolean().nullish(),
				consider_outbound_a_success: z.boolean().nullish(),
				consider_callback_a_success: z.boolean().nullish(),
				consider_chat_a_success: z.boolean().nullish(),
				dial_plans: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							callback_minutes: z.union([z.number(), z.string()]).nullish(),
							is_sms: z.boolean().nullish(),
							sms_message: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'dialers.get': reply,
	'dialers.getStatus': reply,
	'dialers.listNumbers': reply,
	'dialers.create': done,
	'dialers.update': done,
	'dialers.start': done,
	'dialers.stop': done,
	'dialers.addNumbers': done,
	'dialers.importContactList': done,
	'dialers.removeNumbers': done,
	'dialers.clear': done,
	'dialers.removeFromAll': done,
	'divisions.list': reply,
	'divisions.listAccounts': reply,
	'divisions.listUsers': reply,
	'divisions.listAdmins': reply,
	'formReactors.list': reply,
	'formReactors.get': reply,
	'formReactors.submit': done,
	'formReactors.lookup': reply,
	'formReactors.grantConsent': done,
	'geoRouters.list': reply,
	'geoRouters.get': reply,
	'geoRouters.create': done,
	'geoRouters.update': done,
	'geoRouters.runCommands': done,
	'geoRouters.pauseNumber': done,
	'geoRouters.resumeNumber': done,
	'googleAnalytics.getLink': reply,
	'googleAnalytics.listLinks': reply,
	'googleAnalytics.sendEvent': done,
	'numbers.list': reply,
	'numbers.get': reply,
	'numbers.getRoutes': reply,
	'numbers.search': reply,
	'numbers.buy': done,
	'numbers.buyByAreaCode': done,
	'numbers.update': done,
	'numbers.setRoute': done,
	'numbers.setMenuOrAgentRoute': done,
	'numbers.setStatus': z.looseObject({
		status: z.string(),
		number: z.string().nullish(),
	}),
	'numbers.addReceivingNumber': done,
	'numbers.removeReceivingNumber': done,
	'numbers.enableSms': done,
	'numbers.disableSms': done,
	'numbers.release': done,
	'numbers.getAddress': reply,
	'numbers.setAddress': done,
	'numbers.addTargetNumber': done,
	'numbers.removeTargetNumber': done,
	'addresses.list': reply,
	'addresses.create': done,
	'addresses.remove': done,
	'receivingNumbers.list': z.looseObject({
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullish(),
		previous_page: z.string().nullish(),
		receiving_numbers: z.array(
			z.looseObject({
				id: replyId.nullish(),
				filter_id: replyId.nullish(),
				name: z.string().nullish(),
				number: z.string().nullish(),
				display_number: z.string().nullish(),
				account_id: replyId.nullish(),
				country_code: z.string().nullish(),
				split: z.array(z.string().nullable()).nullish(),
				formatted: z.string().nullish(),
				url: z.string().nullish(),
			}),
		),
	}),
	'receivingNumbers.get': reply,
	'receivingNumbers.create': done,
	'receivingNumbers.update': done,
	'receivingNumbers.remove': done,
	'targetNumbers.list': reply,
	'targetNumbers.get': reply,
	'targetNumbers.create': done,
	'targetNumbers.remove': done,
	'lookup.find': reply,
	'paymentMethods.list': z.looseObject({
		balance: z
			.looseObject({
				cents: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				precision: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		cards: z.array(
			z.looseObject({
				card_type: z.string().nullish(),
				id: replyId.nullish(),
				display_number: z.string().nullish(),
				expiration_date: z.string().nullish(),
				primary: z.boolean().nullish(),
				backup: z.boolean().nullish(),
			}),
		),
	}),
	'paymentMethods.get': z.looseObject({
		card_type: z.string().nullish(),
		id: identifier,
		display_number: z.string().nullish(),
		expiration_date: z.string().nullish(),
		primary: z.boolean().nullish(),
		backup: z.boolean().nullish(),
	}),
	'paymentMethods.setPrimary': z.looseObject({
		status: z.string().nullish(),
		card_type: z.string().nullish(),
		id: identifier,
		display_number: z.string().nullish(),
		expiration_date: z.string().nullish(),
		primary: z.boolean().nullish(),
		backup: z.boolean().nullish(),
	}),
	'paymentMethods.toggleBackup': z.looseObject({
		status: z.string().nullish(),
		card_type: z.string().nullish(),
		id: identifier,
		display_number: z.string().nullish(),
		expiration_date: z.string().nullish(),
		primary: z.boolean().nullish(),
		backup: z.boolean().nullish(),
	}),
	'paymentMethods.remove': z.looseObject({ status: z.string() }),
	'priceSchedules.list': reply,
	'priceSchedules.get': reply,
	'priceSchedules.create': done,
	'priceSchedules.update': done,
	'priceSchedules.remove': done,
	'priceSchedules.addAccount': done,
	'priceSchedules.removeAccount': done,
	'priceSettings.list': reply,
	'priceSettings.get': reply,
	'priceSettings.create': done,
	'priceSettings.update': done,
	'priceSettings.remove': done,
	'queues.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		queues: z.array(
			z.looseObject({
				id: replyId.nullish(),
				url: z.string().nullish(),
				name: z.string().nullish(),
				wait_music: z.string().nullish(),
				after_hours_action_label: z.json().nullish(),
				after_hours_action_id: z.json().nullish(),
				after_hours_action_type: z.json().nullish(),
				default_action_label: z.string().nullish(),
				default_action_id: replyId.nullish(),
				default_action_type: z.string().nullish(),
				post_call_action_label: z.json().nullish(),
				post_call_action_id: z.json().nullish(),
				post_call_action_type: z.json().nullish(),
				prompt_agent_to_accept: z.boolean().nullish(),
				fast_kill_agent_call: z.boolean().nullish(),
				callerid_number_id: z.json().nullish(),
				total_agents: z.union([z.number(), z.string()]).nullish(),
				total_numbers: z.union([z.number(), z.string()]).nullish(),
				schedule: z.json().nullish(),
				agents: z.string().nullish(),
				numbers: z.string().nullish(),
			}),
		),
	}),
	'queues.create': done,
	'queues.addAgent': z.looseObject({
		status: z.string(),
		url: z.string().nullish(),
	}),
	'queues.removeAgent': z.looseObject({
		status: z.string(),
		url: z.string().nullish(),
	}),
	'reports.getSeries': reply,
	'reports.getUsage': reply,
	'sms.list': reply,
	'sms.get': reply,
	'sms.send': done,
	'smsOptOuts.list': reply,
	'smsOptOuts.get': reply,
	'smsOptOuts.add': done,
	'smsOptOuts.remove': done,
	'schedules.list': reply,
	'schedules.get': reply,
	'schedules.create': done,
	'schedules.remove': done,
	'smartRouters.list': reply,
	'smartRouters.get': reply,
	'smartRouters.create': done,
	'smartRouters.update': done,
	'smartRouters.remove': done,
	'sources.list': reply,
	'sources.get': reply,
	'sources.create': done,
	'sources.update': done,
	'sources.pause': done,
	'sources.unpause': done,
	'sources.addNumber': done,
	'sources.removeNumber': done,
	'sources.remove': done,
	'triggers.list': reply,
	'triggers.get': reply,
	'triggers.create': done,
	'triggers.update': done,
	'triggers.remove': done,
	'users.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.string().nullish(),
		previous_page: z.json().nullish(),
		users: z.array(
			z.looseObject({
				id: replyId.nullish(),
				uid: replyId.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				account_id: replyId.nullish(),
				inbound_number: z.string().nullish(),
				status: z.string().nullish(),
				email: z.string().nullish(),
				pic_url: z.json().nullish(),
				role: z.string().nullish(),
				url: z.string().nullish(),
				live_calls: z.array(z.string().nullable()).nullish(),
				language: z.string().nullish(),
				desk_mode_default: z.boolean().nullish(),
				sip_phone: z.looseObject({ uri: z.string().nullish() }).nullish(),
				outbound_number: z
					.looseObject({
						id: replyId.nullish(),
						country_code: z.string().nullish(),
						base_number: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'users.get': z.looseObject({
		id: identifier,
		uid: replyId.nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		account_id: replyId.nullish(),
		inbound_number: z.json().nullish(),
		status: z.string().nullish(),
		email: z.string().nullish(),
		pic_url: z.json().nullish(),
		role: z.string().nullish(),
		url: z.string().nullish(),
		live_calls: z.array(z.string().nullable()).nullish(),
		language: z.string().nullish(),
		desk_mode_default: z.boolean().nullish(),
		sip_phone: z.looseObject({ uri: z.json().nullish() }).nullish(),
		outbound_number: z
			.looseObject({
				id: replyId.nullish(),
				country_code: z.string().nullish(),
				base_number: z.string().nullish(),
			})
			.nullish(),
	}),
	'users.create': z.looseObject({
		status: z.string(),
		user: z
			.looseObject({
				id: replyId.nullish(),
				uid: replyId.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				account_id: replyId.nullish(),
				inbound_number: z.string().nullish(),
				status: z.string().nullish(),
				email: z.string().nullish(),
				pic_url: z.json().nullish(),
				role: z.string().nullish(),
				url: z.string().nullish(),
				live_calls: z.array(z.string().nullable()).nullish(),
				language: z.string().nullish(),
				desk_mode_default: z.boolean().nullish(),
				sip_phone: z.looseObject({ uri: z.json().nullish() }).nullish(),
				outbound_number: z
					.looseObject({
						id: replyId.nullish(),
						country_code: z.string().nullish(),
						base_number: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'users.setRole': z.looseObject({
		id: identifier,
		uid: replyId.nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		account_id: replyId.nullish(),
		inbound_number: z.string().nullish(),
		status: z.string().nullish(),
		email: z.string().nullish(),
		pic_url: z.json().nullish(),
		role: z.string().nullish(),
		url: z.string().nullish(),
		live_calls: z.array(z.string().nullable()).nullish(),
		language: z.string().nullish(),
		desk_mode_default: z.boolean().nullish(),
		sip_phone: z.looseObject({ uri: z.json().nullish() }).nullish(),
		outbound_number: z
			.looseObject({
				id: replyId.nullish(),
				country_code: z.string().nullish(),
				base_number: z.string().nullish(),
			})
			.nullish(),
	}),
	'users.setOutboundNumber': z.looseObject({
		status: z.string(),
		number: z.string().nullish(),
	}),
	'users.setReceivingNumber': z.looseObject({
		status: z.string(),
		number: z.string().nullish(),
	}),
	'users.remove': z.looseObject({
		id: identifier,
		uid: replyId.nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		account_id: z.json().nullish(),
		inbound_number: z.string().nullish(),
		status: z.string().nullish(),
		email: z.string().nullish(),
		pic_url: z.json().nullish(),
		role: z.string().nullish(),
		url: z.string().nullish(),
		live_calls: z.array(z.string().nullable()).nullish(),
		language: z.string().nullish(),
		desk_mode_default: z.boolean().nullish(),
		sip_phone: z.looseObject({ uri: z.json().nullish() }).nullish(),
	}),
	'userGroups.list': z.looseObject({
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		total_entries: z.union([z.number(), z.string()]).nullish(),
		total_pages: z.union([z.number(), z.string()]).nullish(),
		next_page: z.json().nullish(),
		previous_page: z.json().nullish(),
		user_groups: z.array(
			z.looseObject({
				id: replyId.nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				user_ids: z
					.array(z.union([z.number(), z.string()]).nullable())
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'userGroups.create': z.looseObject({
		status: z.string(),
		user_group: z
			.looseObject({
				id: replyId.nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				user_ids: z
					.array(z.union([z.number(), z.string()]).nullable())
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'userGroups.update': z.looseObject({
		status: z.string(),
		user_group: z
			.looseObject({
				id: replyId.nullish(),
				account_id: replyId.nullish(),
				name: z.string().nullish(),
				user_ids: z
					.array(z.union([z.number(), z.string()]).nullable())
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'userGroups.remove': done,
	'voiceMenus.list': reply,
	'voiceMenus.get': reply,
	'voiceMenus.create': done,
	'voiceMenus.update': done,
	'voiceMenus.remove': done,
	'voiceMenuItems.list': reply,
	'voiceMenuItems.get': reply,
	'voiceMenuItems.create': done,
	'voiceMenuItems.update': done,
	'voiceMenuItems.remove': done,
	'webhooks.list': reply,
	'webhooks.get': reply,
	'webhooks.create': z.looseObject({
		status: z.string(),
		webhook: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				weburl: z.string().nullish(),
				with_resource_url: z.boolean().nullish(),
				position: z.string().nullish(),
				username: z.string().nullish(),
				client_type: z.string().nullish(),
				client_id: replyId.nullish(),
				webhook_conditions: z.array(z.string().nullable()).nullish(),
				account_id: replyId.nullish(),
			})
			.nullish(),
		warnings: z.record(z.string(), z.json()).nullish(),
	}),
	'webhooks.update': done,
	'webhooks.remove': done,
	'changeNotifications.list': z.looseObject({
		total: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
		per_page: z.union([z.number(), z.string()]).nullish(),
		change_notifications: z.array(
			z.looseObject({
				name: z.string().nullish(),
				account_id: replyId.nullish(),
				deliver_to: z.string().nullish(),
				included_data: z.array(z.string().nullable()).nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			}),
		),
	}),
	'changeNotifications.create': z.looseObject({
		action: z.string().nullish(),
		id: identifier,
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'changeNotifications.remove': z.looseObject({
		action: z.string().nullish(),
		id: identifier,
		status: z.string().nullish(),
	}),
	'trustCenter.list': reply,
	'trustCenter.listCampaigns': reply,
	'trustCenter.listCampaignsOf': reply,
	'trustCenter.listTollFree': reply,
	'leadReactors.create': done,
	'leadReactors.update': done,
	'leadReactors.remove': done,
	'leadReactors.addTask': done,
	'leadReactors.updateTask': done,
	'leadReactors.removeTask': done,
};
