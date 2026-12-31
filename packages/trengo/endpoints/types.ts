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
// Custom fields differ per account, so their values are open.
const open = z.json();
// Custom fields, by their name in the account.
const map = z.record(z.string(), z.json());

/** An exact moment with its time zone, such as 2027-06-01T00:00:00+01:00. */
const instant = z.iso.datetime({ offset: true });

export const trengoEndpointInputSchemas = {
	'reports.listAgents': z
		.strictObject({
			page: z.number().int().min(1).optional().describe('The page, from 1.'),
			start_date: instant
				.optional()
				.describe('Start of the period, with time zone. Give end_date too.'),
			end_date: instant
				.optional()
				.describe('End of the period, with time zone. Give start_date too.'),
			team_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided team ids.'),
			channel_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'You can filter the result based on the provided channel ids.',
				),
			label_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided label ids.'),
			user_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided user ids.'),
		})
		.refine(
			(v) => (v.start_date === undefined) === (v.end_date === undefined),
			{ message: 'give start and end together', path: ['start_date'] },
		),
	'tickets.assign': z
		.strictObject({
			ticket_id: segment.describe('The ticket id'),
			type: z.enum(['user', 'team']).describe('Assignment type: team or user'),
			user_id: id.optional().describe('The user id, required if type is user'),
			team_id: id.optional().describe('The team id, required if type is team'),
			note: z.string().optional().describe('Optional assignment note'),
		})
		.refine(
			(v) =>
				(v.type === 'user') === (v.user_id !== undefined) &&
				(v.type === 'team') === (v.team_id !== undefined),
			{
				message: 'give user_id for type user, or team_id for type team',
				path: ['type'],
			},
		),
	'journeys.abortRun': z.strictObject({
		journey_id: segment,
		journey_run_id: segment,
	}),
	'tickets.close': z.strictObject({
		ticket_id: segment.describe('The ticket id'),
		ticket_result_id: id.optional().describe('Apply an optional ticket result'),
	}),
	'boards.createCard': z.strictObject({
		boardId: segment.describe(
			'The board ID. You can find it in the URL while viewing the board in Trengo.',
		),
		name: z.string().describe('The name of the card'),
		description: z.string().optional().describe('The description of the card'),
		stage_id: id.describe('The stage that belongs to this card.'),
	}),
	'profiles.create': z.strictObject({
		name: z.string().describe('The profile name'),
	}),
	'tickets.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('The page, from 1.'),
		status: z
			.enum(['OPEN', 'ASSIGNED', 'CLOSED', 'INVALID'])
			.optional()
			.describe('Filter by status (OPEN, ASSIGNED,CLOSED,INVALID)'),
		contact_id: id.optional().describe('Filter by a contact id'),
		users: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('Filter by one or more user ids'),
		channels: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('Filter by one or more channels ids'),
		labels: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('Filter by one or more label ids'),
		last_message_type: z
			.enum(['INBOUND', 'OUTBOUND'])
			.optional()
			.describe('Filter by the last message type (INBOUND,OUTBOUND)'),
		sort: z
			.enum(['date', '-date'])
			.optional()
			.describe("Orders by last messages at, 'date' orders at oldest first"),
		updated_at_gt: z
			.string()
			.optional()
			.describe('Filter by updated at (greater than)'),
	}),
	'tickets.create': z.strictObject({
		channel_id: id.describe('The channel id'),
		contact_id: id.describe('The contact id'),
		subject: z.string().optional().describe('Optional subject'),
	}),
	'whatsapp.listTemplates': z.strictObject({
		channel_id: id
			.optional()
			.describe('Only the templates of this WhatsApp Business channel.'),
		status: z
			.enum(['ACCEPTED', 'PENDING', 'UNDER_REVIEW', 'DECLINED'])
			.optional()
			.describe(
				'Only the templates with this status. Only ACCEPTED templates can be sent.',
			),
		search: z
			.string()
			.optional()
			.describe('Matches the title or the body text of the template.'),
		language: z
			.string()
			.optional()
			.describe(
				'Only the templates in this language. Use the code exactly as stored, for example en or nl.',
			),
		label_id: id.optional().describe('Only the templates with this label.'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Templates per page, 1 to 2000. Without limit, one page holds 2000 templates.',
			),
		page: z.number().int().min(1).optional().describe('The page, from 1.'),
	}),
	'whatsapp.createTemplate': z
		.strictObject({
			title: z.string().describe('The name of the template in Trengo.'),
			slug: z
				.string()
				.describe(
					'The name of the template at Meta. Lowercase letters, digits and underscores only, for example order_shipped. Meta refuses a name that already exists in the same language for the same WhatsApp Business Account.',
				),
			channel_id: id.describe(
				'The ID of the WhatsApp Business channel. Required, also when you send channel_ids.',
			),
			language: z
				.string()
				.describe('The language code, for example en, nl, en_US or pt_BR.'),
			category: z
				.enum(['UTILITY', 'MARKETING', 'AUTHENTICATION'])
				.describe(
					'UTILITY for a message about an order or an account, MARKETING for promotions, AUTHENTICATION for one-time codes. Meta can change the category during review.',
				),
			message: z
				.string()
				.optional()
				.describe(
					'The body text, up to 1024 characters. Required, except for AUTHENTICATION. Use numbered placeholders {{1}}, {{2}} and so on: start at {{1}}, do not skip a number, and do not start or end the text with a placeholder. Formatting: bold, _italic_, ~strikethrough~.',
				),
			variable_examples: z
				.array(z.string())
				.optional()
				.describe(
					'One example value for each placeholder in message, in order: the first item is the example for {{1}}. Meta uses the examples to review the template. Do not use real customer data.',
				),
			button_url_examples: z
				.array(z.string())
				.optional()
				.describe(
					'One example for each URL button that ends in {{1}}, in the order of those buttons. The example replaces {{1}}, up to 200 characters.',
				),
			components: z
				.array(
					z.strictObject({
						type: z
							.enum(['HEADER', 'FOOTER', 'BUTTONS'])
							.describe('HEADER, FOOTER or BUTTONS.'),
						sub_type: z
							.string()
							.optional()
							.describe(
								'HEADER: TEXT, IMAGE, VIDEO or DOCUMENT. FOOTER: leave it out, or CODE_EXPIRATION for an AUTHENTICATION template. BUTTONS: QUICK_REPLY, URL, PHONE_NUMBER, or OTP for an AUTHENTICATION template.',
							),
						value: z
							.string()
							.describe(
								'Text header and footer: the text, up to 60 characters, without placeholders. Media header: the integer id of a file from Upload a file (JPG or PNG for IMAGE, MP4 for VIDEO, PDF for DOCUMENT). CODE_EXPIRATION footer: minutes, 1 to 90. Button: the button text, 2 to 25 characters.',
							),
						details: z
							.string()
							.optional()
							.describe(
								'URL button: the full URL, up to 2000 characters. A dynamic URL ends in {{1}}, for example https://example.com/orders/{{1}}, and needs an example in button_url_examples. PHONE_NUMBER button: the phone number with + and the country code. Leave it out for other components.',
							),
					}),
				)
				.optional()
				.describe(
					'The header, the footer and the buttons. At most 1 HEADER, 1 FOOTER, 3 QUICK_REPLY buttons, 2 URL buttons and 1 PHONE_NUMBER button. Send the URL and PHONE_NUMBER buttons before the QUICK_REPLY buttons.',
				),
			channel_ids: z
				.array(id)
				.optional()
				.describe('All WhatsApp Business channels that get the template.'),
		})
		.refine((v) => v.category === 'AUTHENTICATION' || v.message !== undefined, {
			message: 'every category but AUTHENTICATION needs a message',
			path: ['message'],
		}),
	'contacts.create': z.strictObject({
		channel_id: segment.describe('The channel ID active for this contact'),
		identifier: z
			.string()
			.describe(
				'The contact identifier (email or phone, depending on the channel)',
			),
		name: z.string().optional().describe('The full name of the contact'),
	}),
	'contacts.get': z.strictObject({
		id: segment.describe('The contact id'),
		include: z
			.enum(['notes'])
			.optional()
			.describe('Eager load relations (available: notes)'),
	}),
	'contacts.update': z
		.strictObject({
			id: segment.describe('The contact id'),
			name: z.string().optional().describe('The contact name'),
			contact_group_ids: z.array(id).optional(),
		})
		.refine(
			(v) => v.name !== undefined || v.contact_group_ids !== undefined,
			'give name or contact_group_ids',
		),
	'contacts.delete': z.strictObject({ id: segment.describe('The contact id') }),
	'messages.getEmail': z.strictObject({
		ticket_id: segment.describe('The id of the ticket.'),
		message_id: segment.describe(
			'The id of the message. The message must be an email message.',
		),
	}),
	'tickets.get': z.strictObject({
		ticket_id: segment.describe('The ticket id'),
	}),
	'journeys.run': z.strictObject({
		journey_id: segment,
		contact: z
			.strictObject({
				identifier: z
					.strictObject({
						type: z.enum(['ID', 'PHONE', 'EMAIL']),
						value: z
							.union([z.string(), z.number().int()])
							.describe(
								'When identifying the contact by email, it must be a valid email address. When identifying the contact by phone number, it must be provided in E.164 format (e.g., +316123456789). When identifying the contact by ID, it must be an existing contact ID.',
							),
					})
					.optional()
					.describe(
						'Unique identifier for the contact. You can identify the contact by ID, phone number, or email address. If you provide an ID, it must correspond to an existing contact. If a phone number or email is provided and no matching contact is found, a new contact will be created.',
					),
				attributes: z
					.strictObject({
						name: z.string().optional().describe('The contact name'),
						phone: z.string().optional().describe('The contact phone number.'),
						email: z.string().optional().describe('The contact email address.'),
						groups: z
							.array(z.number().int())
							.optional()
							.describe('The groups this contact is in'),
						custom_fields: z
							.union([
								z.array(z.strictObject({ id: id, value: z.string() })),
								z.strictObject({ id: id, value: z.string() }),
							])
							.optional()
							.describe(
								'One custom field as {id, value}, which is what the API reference shows, or a list.',
							),
					})
					.optional()
					.describe(
						'If the identifier matches an existing contact, the attributes will be used to update that contact. If no match is found, the attributes will be used to create a new contact.',
					),
			})
			.describe(
				'The contact associated with the current journey, such as the recipient of messages sent during this journey.',
			),
		variables: z
			.array(
				z.strictObject({
					key: z
						.string()
						.describe('The name of the variable. Max 75 characters.'),
					value: z
						.string()
						.describe('The value of the variable. Max 255 characters.'),
				}),
			)
			.optional()
			.describe(
				'An optional field to send custom data to your webhook, such as a status_url or order_id, with a maximum of 32 variables.',
			),
	}),
	'contacts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('The page, from 1.'),
		term: z
			.string()
			.optional()
			.describe(
				'Search term to find a contact (works on email, phone number and name)',
			),
	}),
	'messages.list': z.strictObject({
		ticket_id: segment.describe('The ticket id'),
		page: z.number().int().min(1).optional().describe('The page, from 1.'),
	}),
	'messages.send': z.strictObject({
		ticket_id: segment.describe('The ticket id'),
		message: z
			.string()
			.describe('The message. May contain HTML when sending emails.'),
		subject: z
			.string()
			.optional()
			.describe(
				'Only applicable when sending emails. The subject is prepended with Re: when replying to a ticket.',
			),
		attachment_ids: z
			.array(id)
			.optional()
			.describe(
				'Only applicable when sending emails. Check the File uploads resource for uploading files and receiving attachment_ids.',
			),
	}),
	'messages.addNote': z.strictObject({
		ticket_id: segment.describe('The ticket id'),
		message: z.string().describe('The note.'),
	}),
	'channels.listVoice': z.strictObject({}),
	'reports.getHistogram': z.strictObject({
		metric: z
			.enum([
				'average_tickets_created',
				'average_tickets_created_same_day',
				'created_tickets',
				'assigned_tickets',
				'closed_tickets',
			])
			.describe(
				"This specifies the metric that you're trying to get the histogram for. Accepted metrics are 'average_tickets_created', 'average_tickets_created_same_day', 'created_tickets', 'assigned_tickets', or 'closed_tickets'.",
			),
		interval: z
			.enum(['hour', 'day', 'week', 'month', 'year'])
			.optional()
			.describe(
				"It returns the data based on the interval you set, it could be either 'hour', 'day', 'week', 'month', or 'year'.",
			),
		start_date: instant.describe(
			'Start of the period, with time zone. Give end_date too.',
		),
		end_date: instant.describe(
			'End of the period, with time zone. Give start_date too.',
		),
		team_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('You can filter the result based on the provided team ids.'),
		channel_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('You can filter the result based on the provided channel ids.'),
		label_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('You can filter the result based on the provided label ids.'),
		direction: z
			.enum(['INBOUND', 'OUTBOUND'])
			.optional()
			.describe(
				"You can filter the result based on the provided direction which could be either 'INBOUND' or 'OUTBOUND'.",
			),
	}),
	'reports.getMetrics': z
		.strictObject({
			metric: z
				.array(
					z.enum([
						'new_tickets',
						'assigned_tickets',
						'average_total_resolution_time',
						'average_first_response_time',
						'created_tickets',
						'closed_tickets',
						'reopened_tickets',
					]),
				)
				.min(1)
				.describe(
					"The metrics that you'd like to receive in the response. The available metrics are 'new_tickets', 'assigned_tickets', 'average_total_resolution_time', 'average_first_response_time', 'created_tickets', 'closed_tickets', or 'reopened_tickets'.",
				),
			start_date: instant
				.optional()
				.describe('Start of the period, with time zone. Give end_date too.'),
			end_date: instant
				.optional()
				.describe('End of the period, with time zone. Give start_date too.'),
			team_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided team ids.'),
			channel_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'You can filter the result based on the provided channel ids.',
				),
			label_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided label ids.'),
			direction: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe(
					"You can filter the result based on the provided direction which could be either 'INBOUND' or 'OUTBOUND'.",
				),
		})
		.refine(
			(v) => (v.start_date === undefined) === (v.end_date === undefined),
			{ message: 'give start and end together', path: ['start_date'] },
		),
	'whatsapp.sendTemplate': z
		.strictObject({
			recipient_phone_number: z
				.string()
				.optional()
				.describe(
					'Only required if ticket_id is not set. This should be a valid phone number and must be a valid WhatsApp number. Example: "+31620000000',
				),
			hsm_id: id.describe(
				'The WhatsApp template ID. How to find the WhatsApp template ID; navigate to the template in the Trengo settings -> ID is in the URL',
			),
			params: z
				.array(
					z.strictObject({
						type: z
							.enum(['body', 'header', 'button', 'otp'])
							.describe(
								'What it fills: text in the body, a media header, a button address or a one-time code.',
							),
						key: z
							.union([z.string(), z.number().int()])
							.describe(
								'body: {{1}}, {{2}} and so on. header: image, video or document. button: 0 for the first button, 1 for the second. otp: {{1}}.',
							),
						value: z
							.union([z.string(), z.number().int()])
							.describe(
								'body: the text for the placeholder. header: the file ID from files.upload, or text. button: the end of the address. otp: the code.',
							),
					}),
				)
				.optional()
				.describe(
					'Message params. This is an array of parameter objects that replace placeholders in the template. Each object must contain type, key, and value.',
				),
			ticket_id: id
				.optional()
				.describe(
					'The ticket ID. Only required if recipient_phone_number is not set. The ticket must belong to your agency.',
				),
		})
		.refine(
			(v) =>
				(v.recipient_phone_number === undefined) !==
				(v.ticket_id === undefined),
			{
				message: 'give recipient_phone_number or ticket_id, not both',
				path: ['recipient_phone_number'],
			},
		),
	'reports.listTickets': z
		.strictObject({
			page: z.number().int().min(1).optional().describe('The page, from 1.'),
			sort_by: z
				.string()
				.optional()
				.describe(
					"You can sort the result based on one of the following metrics, 'first_resolution_time_opening_hours', 'first_resolution_time', 'first_response_time_opening_hours', 'first_response_time', 'total_resolution_time_opening_hours', 'total_resolution_time', 'created_at', 'assigned_at', or 'closed_at'.",
				),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					"The order of the sorting could be set by either 'asc', or 'desc'.",
				),
			team_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('You can filter the result based on the provided team ids.'),
			channel_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'You can filter the result based on the provided channel ids.',
				),
			label_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only tickets with these labels.'),
			direction: z
				.enum(['INBOUND', 'OUTBOUND'])
				.optional()
				.describe(
					"You can filter the result based on the provided direction which could be either 'INBOUND', or 'OUTBOUND'..",
				),
			statuses: z
				.array(z.enum(['OPEN', 'ASSIGNED', 'CLOSED', 'INVALID']))
				.min(1)
				.optional()
				.describe(
					"You can filter the result based on the provided statuses which could be 'OPEN', 'ASSIGNED', 'CLOSED', or 'INVALID'.",
				),
			created_start_date: instant
				.optional()
				.describe(
					'Start of the period, with time zone. Give created_end_date too.',
				),
			created_end_date: instant
				.optional()
				.describe(
					'End of the period, with time zone. Give created_start_date too.',
				),
			closed_start_date: instant
				.optional()
				.describe(
					'Start of the period, with time zone. Give closed_end_date too.',
				),
			closed_end_date: instant
				.optional()
				.describe(
					'End of the period, with time zone. Give closed_start_date too.',
				),
			assigned_start_date: instant
				.optional()
				.describe(
					'Start of the period, with time zone. Give assigned_end_date too.',
				),
			assigned_end_date: instant
				.optional()
				.describe(
					'End of the period, with time zone. Give assigned_start_date too.',
				),
			start_after_ticket_id: id
				.optional()
				.describe(
					'This parameter could be used to replace the page query param, that would solve the limitation for customers with huge amount of tickets.',
				),
		})
		.refine(
			(v) =>
				(v.created_start_date === undefined) ===
				(v.created_end_date === undefined),
			{ message: 'give start and end together', path: ['created_start_date'] },
		)
		.refine(
			(v) =>
				(v.closed_start_date === undefined) ===
				(v.closed_end_date === undefined),
			{ message: 'give start and end together', path: ['closed_start_date'] },
		)
		.refine(
			(v) =>
				(v.assigned_start_date === undefined) ===
				(v.assigned_end_date === undefined),
			{ message: 'give start and end together', path: ['assigned_start_date'] },
		),
	'boards.updateCard': z
		.strictObject({
			boardId: segment.describe(
				'The board ID. You can find it in the URL while viewing the board in Trengo.',
			),
			cardId: segment.describe('The ID of the card that should be updated.'),
			name: z.string().optional().describe('The new name ID of the card'),
			stage_id: id.optional().describe('The new stage ID of the card'),
		})
		.refine(
			(v) => v.name !== undefined || v.stage_id !== undefined,
			'give name or stage_id',
		),
	'boards.setCardPeople': z
		.strictObject({
			boardId: segment.describe(
				'The board ID. You can find it in the URL while viewing the board in Trengo.',
			),
			cardId: segment.describe('The ID of the card that should be updated.'),
			user_ids: z
				.array(id)
				.optional()
				.describe(
					'The Trengo user IDs which belong to this card (e.g. deal owners)',
				),
			contact_ids: z
				.array(id)
				.optional()
				.describe(
					'The Trengo contact IDs which belong to this card (e.g. leads)',
				),
		})
		.refine(
			(v) => v.user_ids !== undefined || v.contact_ids !== undefined,
			'give user_ids or contact_ids',
		),
	'boards.deleteCard': z.strictObject({
		boardId: segment.describe(
			'The board ID. You can find it in the URL while viewing the board in Trengo.',
		),
		cardId: segment.describe('The ID of the card which needs to be deleted.'),
	}),
	'journeys.setRunVariables': z.strictObject({
		journey_id: segment,
		journey_run_id: segment,
		variables: z
			.union([
				z.array(z.strictObject({ key: z.string(), value: z.string() })),
				z.strictObject({
					key: z
						.string()
						.describe('The name of the variable. Max 75 characters.'),
					value: z
						.string()
						.describe('The value of the variable. Max 255 characters.'),
				}),
			])
			.describe(
				'One variable as {key, value}, which is what the API reference shows, or a list of up to 32. Others keep their value.',
			),
	}),
	'files.upload': z.strictObject({
		file: FileInputSchema.describe(
			'The file to upload. Allowed formats and size limits are: - image: jpeg/png (5 MB) - video: mp4 (16 MB) - document: pdf/docx (5 MB)',
		),
	}),
	'users.list': z.strictObject({
		is_online: z
			.boolean()
			.optional()
			.describe(
				'By setting this parameter to true (or 1), the response would only include online users.',
			),
		take: z
			.number()
			.int()
			.optional()
			.describe(
				'This parameter would limit the amount of the users to whatever you set, the maximum is 25.',
			),
		random: z
			.boolean()
			.optional()
			.describe(
				"If you'd like to receive the users in random order, you can set this parameter to true (or 1).",
			),
		page: z.number().int().min(1).optional().describe('The page, from 1.'),
	}),
};

export const trengoEndpointOutputSchemas = {
	'reports.listAgents': z.looseObject({
		data: z.array(
			z.looseObject({
				agent: z
					.looseObject({
						id: text.nullish(),
						full_name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				total_outbound: count.nullish(),
				total_note: count.nullish(),
				average_total_resolution_without_business_hours: count.nullish(),
				average_first_response_without_business_hours: count.nullish(),
				total_assigned: count.nullish(),
				average_total_resolution: count.nullish(),
				total_closed: count.nullish(),
				average_first_response: count.nullish(),
				average_first_resolution: count.nullish(),
				average_first_resolution_without_business_hours: count.nullish(),
			}),
		),
		meta: z
			.looseObject({
				from: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
				per_page: count.nullish(),
				current_page: count.nullish(),
			})
			.nullish(),
	}),
	'tickets.assign': z.null(),
	'journeys.abortRun': z.looseObject({
		status: count.nullish(),
		message: text.nullish(),
	}),
	'tickets.close': z.null(),
	'boards.createCard': z.looseObject({ id: text }),
	'profiles.create': z.looseObject({ id: id.nullish(), name: text.nullish() }),
	'tickets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				subject: text.nullish(),
				closed_at: text.nullish(),
				custom_data: map.nullish(),
				assigned_at: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				signature: text.nullish(),
				user_id: text.nullish(),
				contact_id: text.nullish(),
				channel: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						title: text.nullish(),
						type: text.nullish(),
						status: text.nullish(),
						display_name: text.nullish(),
						text: text.nullish(),
					})
					.nullish(),
				latest_message: z
					.looseObject({
						id: text.nullish(),
						type: text.nullish(),
						body_type: text.nullish(),
						message: text.nullish(),
						file_name: text.nullish(),
						file_caption: text.nullish(),
						location_data: map.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
	}),
	'tickets.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		status: text.nullish(),
	}),
	'whatsapp.listTemplates': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				message: text.nullish(),
				title: text.nullish(),
				slug: text.nullish(),
				channel_id: text.nullish(),
				channels: z.array(count).nullish(),
				status: text.nullish(),
				category: text.nullish(),
				language: text.nullish(),
				labels: open.nullish(),
				components: z
					.array(
						z.looseObject({
							id: text.nullish(),
							type: text.nullish(),
							sub_type: text.nullish(),
							value: text.nullish(),
							details: text.nullish(),
						}),
					)
					.nullish(),
				is_starred: flag.nullish(),
				created_at: text.nullish(),
			}),
		),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
	}),
	'whatsapp.createTemplate': z.null(),
	'contacts.create': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		custom_field_data: map.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
	}),
	'contacts.update': z
		.union([
			z.strictObject({}),
			z.looseObject({ id: text, name: text.nullish() }),
		])
		.nullable(),
	'contacts.delete': z
		.union([
			z.strictObject({}),
			z.looseObject({ id: text, name: text.nullish() }),
		])
		.nullable(),
	'messages.getEmail': z.looseObject({
		id: text,
		message_id: text.nullish(),
		html: text.nullish(),
		to: text.nullish(),
		from: text.nullish(),
		subject: text.nullish(),
		message_identifier: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tickets.get': z.looseObject({
		id: text,
		status: text.nullish(),
		subject: text.nullish(),
		contact_id: text.nullish(),
		user_id: text.nullish(),
		team_id: text.nullish(),
		custom_field_values: z
			.array(
				z.looseObject({
					custom_field_id: text.nullish(),
					field_name: text.nullish(),
					value: text.nullish(),
				}),
			)
			.nullish(),
		created_at: text.nullish(),
		closed_at: text.nullish(),
	}),
	'journeys.run': z.looseObject({
		status: count.nullish(),
		message: text.nullish(),
		journey_id: text.nullish(),
		journey_run_id: text.nullish(),
	}),
	'contacts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				custom_field_data: map.nullish(),
				updated_at: text.nullish(),
				created_at: text.nullish(),
			}),
		),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
	}),
	'messages.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				ticket_id: text.nullish(),
				type: text.nullish(),
				body_type: text.nullish(),
				message: text.nullish(),
				file_name: text.nullish(),
				file_caption: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				contact: z
					.looseObject({
						id: text.nullish(),
						full_name: text.nullish(),
						email: text.nullish(),
						phone: text.nullish(),
					})
					.nullish(),
				agent: z
					.looseObject({
						id: text.nullish(),
						full_name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				referral: z
					.looseObject({
						source_url: text.nullish(),
						source_id: text.nullish(),
						source_type: text.nullish(),
						headline: text.nullish(),
						body: text.nullish(),
						media_type: text.nullish(),
						image_url: text.nullish(),
						ctwa_clid: text.nullish(),
					})
					.nullish(),
			}),
		),
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
			})
			.nullish(),
	}),
	'messages.send': z.looseObject({
		message: z.looseObject({
			id: text,
			message: text.nullish(),
			ticket: z.looseObject({ id: text.nullish() }).nullish(),
		}),
	}),
	'messages.addNote': z.looseObject({
		message: z.looseObject({
			id: text,
			message: text.nullish(),
			ticket: z.looseObject({ id: text.nullish() }).nullish(),
		}),
	}),
	'channels.listVoice': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				title: text.nullish(),
				phone: text.nullish(),
				password: text.nullish(),
			}),
		),
	}),
	'reports.getHistogram': z.looseObject({
		buckets: z.array(
			z.looseObject({
				timestamp: count.nullish(),
				datetime: text.nullish(),
				value: count.nullish(),
			}),
		),
	}),
	'reports.getMetrics': z.looseObject({
		aggregates: z.looseObject({
			new_tickets: count.nullish(),
			assigned_tickets: count.nullish(),
			average_first_response_time: count.nullish(),
			average_total_resolution_time: count.nullish(),
		}),
	}),
	'whatsapp.sendTemplate': z.looseObject({
		message: z.looseObject({
			id: text.nullish(),
			message: text.nullish(),
			file_name: text.nullish(),
			file_url: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			meta: z
				.looseObject({
					hsm_id: text.nullish(),
					source: text.nullish(),
					buttons: z
						.array(z.looseObject({ text: text.nullish(), url: text.nullish() }))
						.nullish(),
					footer: z.looseObject({ text: text.nullish() }).nullish(),
					header: z.looseObject({ image: text.nullish() }).nullish(),
				})
				.nullish(),
		}),
	}),
	'reports.listTickets': z.looseObject({
		data: z.array(
			z.looseObject({
				ticket_id: text.nullish(),
				assignee: open.nullish(),
				ticket_status: text.nullish(),
				attached_labels: z
					.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
					.nullish(),
				first_resolution_time_with_business_hours: open.nullish(),
				first_resolution_time_without_business_hours: open.nullish(),
				first_reply_time_with_business_hours: open.nullish(),
				first_reply_time_without_business_hours: open.nullish(),
				total_resolution_time_with_business_hours: open.nullish(),
				total_resolution_time_without_business_hours: open.nullish(),
				created_at: text.nullish(),
				assigned_at: text.nullish(),
				closed_at: text.nullish(),
				messages_sent: count.nullish(),
				channel: z
					.looseObject({
						id: text.nullish(),
						title: text.nullish(),
						type: text.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				total: count.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				from: count.nullish(),
			})
			.nullish(),
	}),
	'boards.updateCard': z.null(),
	'boards.setCardPeople': z.null(),
	'boards.deleteCard': z.null(),
	'journeys.setRunVariables': z.looseObject({
		status: count.nullish(),
		message: text.nullish(),
	}),
	'files.upload': z.looseObject({
		id: text,
		name: text.nullish(),
		url: text.nullish(),
		size: count.nullish(),
	}),
	'users.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				profile_image: text.nullish(),
				email: text.nullish(),
				voip_status: text.nullish(),
				chat_status: text.nullish(),
				is_online: flag.nullish(),
			}),
		),
		aggregates: z
			.looseObject({
				online_users: count.nullish(),
				offline_users: count.nullish(),
			})
			.nullish(),
	}),
};
