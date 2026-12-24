import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);

export const zeffyEndpointInputSchemas = {
	'payments.list': z.strictObject({
		currency: z.enum(['cad', 'usd']).optional().describe('Filter by currency'),
		contact: z.string().optional().describe('Filter by contact ID (UUID)'),
		campaign: z.string().optional().describe('Filter by campaign ID (UUID)'),
		type: z
			.enum(['online', 'manual', 'imported'])
			.optional()
			.describe('Filter by payment type'),
		status: z
			.enum(['succeeded', 'failed', 'pending'])
			.optional()
			.describe('Filter by payment status'),
		created: z
			.strictObject({
				lte: z
					.number()
					.optional()
					.describe('Filter: created at or before (unix timestamp)'),
				lt: z
					.number()
					.optional()
					.describe('Filter: created before (unix timestamp)'),
				gte: z
					.number()
					.optional()
					.describe('Filter: created at or after (unix timestamp)'),
				gt: z
					.number()
					.optional()
					.describe('Filter: created after (unix timestamp)'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		ending_before: z
			.string()
			.optional()
			.describe('Cursor: payment ID to end before'),
		starting_after: z
			.string()
			.optional()
			.describe('Cursor: payment ID to start after'),
		limit: z
			.number()
			.optional()
			.describe('Number of results (1-100, default 10)'),
	}),
	'payments.get': z.strictObject({ id: segment.describe('Payment ID (UUID)') }),
	'payments.create': z.strictObject({
		body: z.strictObject({
			campaign_id: identifier.describe(
				'Campaign ID (donation form or ticketing)',
			),
			amount: z
				.number()
				.optional()
				.describe(
					'Amount in cents. Required for donation form campaigns, not allowed for ticketing campaigns.',
				),
			tickets: z
				.array(
					z.strictObject({
						rate_id: identifier.describe('Rate ID from GET /campaigns/:id'),
						quantity: z.number(),
						amount: z
							.number()
							.optional()
							.describe(
								'Per-unit amount in cents; required for pay-what-you-can rates, not allowed otherwise',
							),
						attendees: z
							.array(
								z.strictObject({
									answers: z.array(
										z.strictObject({
											question_id: identifier.describe(
												'Question ID from GET /campaigns/:id',
											),
											answer: z
												.string()
												.optional()
												.describe(
													'Text answer. A `name` question takes the first and last name separated by a space; a `checkbox` question takes `true`.',
												),
											choice_ids: z
												.array(z.json())
												.optional()
												.describe(
													'Selected choice IDs for `single_select` and `multi_select` questions',
												),
										}),
									),
								}),
							)
							.optional()
							.describe(
								"One entry per ticket (as many as quantity) with its answers to the questions of this rate (questions[].scope `per_ticket` in GET /campaigns/:id). Required when the rate has required questions, such as a membership's member name and email.",
							),
					}),
				)
				.optional()
				.describe(
					'Ticket lines. Required for ticketing campaigns, not allowed for donation form campaigns.',
				),
			occurrence_id: identifier
				.optional()
				.describe(
					'Occurrence to attach the order to; required when the ticketing campaign has several occurrences',
				),
			extra_donation: z
				.number()
				.optional()
				.describe('Extra donation in cents (ticketing campaigns only)'),
			answers: z
				.array(
					z.strictObject({
						question_id: identifier.describe(
							'Question ID from GET /campaigns/:id',
						),
						answer: z
							.string()
							.optional()
							.describe(
								'Text answer. A `name` question takes the first and last name separated by a space; a `checkbox` question takes `true`.',
							),
						choice_ids: z
							.array(z.string())
							.optional()
							.describe(
								'Selected choice IDs for `single_select` and `multi_select` questions',
							),
					}),
				)
				.optional()
				.describe(
					"Answers to the campaign's buyer questions (questions[].scope `buyer` in GET /campaigns/:id). Required questions must be answered.",
				),
			payment_method: z.enum(['cash', 'cheque', 'in_kind', 'other']).optional(),
			email: z
				.string()
				.optional()
				.describe('Finds or creates the contact by email'),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			generate_tax_receipt: z
				.boolean()
				.optional()
				.describe('Generate (and email) the tax receipt'),
			send_confirmation_email: z
				.boolean()
				.optional()
				.describe(
					'Send the buyer the same confirmation email as the dashboard manual flow',
				),
			payment_date: z
				.string()
				.optional()
				.describe(
					'Valid ISO 8601 calendar date or datetime; backdates the payment (defaults to now)',
				),
		}),
	}),
	'payments.remove': z.strictObject({
		id: segment.describe('Payment ID (UUID)'),
	}),
	'contacts.list': z.strictObject({
		email: z
			.string()
			.optional()
			.describe(
				"Filter: exact match on the contact's primary or secondary email address",
			),
		updated: z
			.strictObject({
				lte: z
					.number()
					.optional()
					.describe('Filter: updated at or before (unix timestamp)'),
				lt: z
					.number()
					.optional()
					.describe('Filter: updated before (unix timestamp)'),
				gte: z
					.number()
					.optional()
					.describe('Filter: updated at or after (unix timestamp)'),
				gt: z
					.number()
					.optional()
					.describe('Filter: updated after (unix timestamp)'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		created: z
			.strictObject({
				lte: z
					.number()
					.optional()
					.describe('Filter: created at or before (unix timestamp)'),
				lt: z
					.number()
					.optional()
					.describe('Filter: created before (unix timestamp)'),
				gte: z
					.number()
					.optional()
					.describe('Filter: created at or after (unix timestamp)'),
				gt: z
					.number()
					.optional()
					.describe('Filter: created after (unix timestamp)'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		ending_before: z
			.string()
			.optional()
			.describe('Cursor: contact ID to end before'),
		starting_after: z
			.string()
			.optional()
			.describe('Cursor: contact ID to start after'),
		limit: z
			.number()
			.optional()
			.describe('Number of results (1-100, default 10)'),
	}),
	'contacts.get': z.strictObject({ id: segment.describe('Contact ID (UUID)') }),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.optional()
				.describe('Required unless both names are provided'),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			phone_number: z.string().nullable().optional(),
			address: z
				.strictObject({
					line1: z.string().describe('Street address'),
					city: z.string().nullable(),
					state: z.string().nullable().describe('State or province code'),
					postal_code: z.string().nullable(),
					country: z
						.string()
						.nullable()
						.describe('Two-letter ISO country code'),
				})
				.nullable()
				.optional(),
		}),
	}),
	'contacts.upsert': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe('Match key: the contact is found or created by this email'),
			first_name: z.string().nullable().optional(),
			last_name: z.string().nullable().optional(),
			phone_number: z.string().nullable().optional(),
			address: z
				.strictObject({
					line1: z.string().describe('Street address'),
					city: z.string().nullable(),
					state: z.string().nullable().describe('State or province code'),
					postal_code: z.string().nullable(),
					country: z
						.string()
						.nullable()
						.describe('Two-letter ISO country code'),
				})
				.nullable()
				.optional()
				.describe(
					'The whole address: line1, city, state, postal_code and country are all needed. Null clears it.',
				),
		}),
	}),
	'contacts.update': z.strictObject({
		id: segment.describe('Contact ID (UUID)'),
		body: z.strictObject({
			email: z.string().nullable().optional().describe('Null clears the email'),
			first_name: z.string().nullable().optional(),
			last_name: z.string().nullable().optional(),
			phone_number: z.string().nullable().optional(),
			address: z
				.strictObject({
					line1: z.string().describe('Street address'),
					city: z.string().nullable(),
					state: z.string().nullable().describe('State or province code'),
					postal_code: z.string().nullable(),
					country: z
						.string()
						.nullable()
						.describe('Two-letter ISO country code'),
				})
				.nullable()
				.optional()
				.describe(
					'The whole address: line1, city, state, postal_code and country are all needed. Null clears it.',
				),
		}),
	}),
	'contacts.remove': z.strictObject({
		id: segment.describe('Contact ID (UUID)'),
	}),
	'campaigns.list': z.strictObject({
		creator_user_id: identifier
			.optional()
			.describe('Filter: campaigns created by this user (UUID)'),
		created: z
			.strictObject({
				lte: z
					.number()
					.optional()
					.describe('Filter: created at or before (unix timestamp)'),
				lt: z
					.number()
					.optional()
					.describe('Filter: created before (unix timestamp)'),
				gte: z
					.number()
					.optional()
					.describe('Filter: created at or after (unix timestamp)'),
				gt: z
					.number()
					.optional()
					.describe('Filter: created after (unix timestamp)'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		ending_before: z
			.string()
			.optional()
			.describe('Cursor: campaign ID to end before'),
		starting_after: z
			.string()
			.optional()
			.describe('Cursor: campaign ID to start after'),
		limit: z
			.number()
			.optional()
			.describe('Number of results (1-100, default 10)'),
	}),
	'campaigns.get': z.strictObject({
		id: segment.describe('Campaign ID (UUID)'),
	}),
	'users.list': z.strictObject({
		status: z
			.enum(['active', 'removed'])
			.optional()
			.describe('Filter: `active` (default) or `removed` users'),
		created: z
			.strictObject({
				lte: z
					.number()
					.optional()
					.describe(
						'Filter: joined the organization at or before (unix timestamp)',
					),
				lt: z
					.number()
					.optional()
					.describe('Filter: joined the organization before (unix timestamp)'),
				gte: z
					.number()
					.optional()
					.describe(
						'Filter: joined the organization at or after (unix timestamp)',
					),
				gt: z
					.number()
					.optional()
					.describe('Filter: joined the organization after (unix timestamp)'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		ending_before: z
			.string()
			.optional()
			.describe('Cursor: user ID to end before'),
		starting_after: z
			.string()
			.optional()
			.describe('Cursor: user ID to start after'),
		limit: z
			.number()
			.optional()
			.describe('Number of results (1-100, default 10)'),
	}),
	'users.get': z.strictObject({ id: segment.describe('User ID (UUID)') }),
};
export const zeffyEndpointOutputSchemas = {
	'payments.list': z.looseObject({
		object: z.string().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				eligible_amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				refund_status: z.string().nullish(),
				refunds: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							object: z.string().nullish(),
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
							status: z.string().nullish(),
							created: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				dispute: z
					.looseObject({
						id: identifier.nullish(),
						object: z.string().nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
						currency: z.string().nullish(),
						status: z.string().nullish(),
						reason: z.string().nullish(),
						created: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				contact: z.string().nullish(),
				payment_method: z
					.looseObject({
						type: z.string().nullish(),
						brand: z.string().nullish(),
						last4: z.string().nullish(),
					})
					.nullish(),
				buyer: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						is_corporate: z.boolean().nullish(),
						company_name: z.string().nullish(),
						address: z
							.looseObject({
								line1: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								postal_code: z.string().nullish(),
								country: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				discount: z
					.looseObject({
						code: z.string().nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				campaign_type: z.string().nullish(),
				campaign_id: identifier.nullish(),
				campaign_category: z.string().nullish(),
				parent_campaign_id: identifier.nullish(),
				team_id: identifier.nullish(),
				buyer_questions: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							type: z.string().nullish(),
							answer: z
								.union([
									z.string(),
									z.array(z.string().nullable()),
									z.boolean(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				items: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							object: z.string().nullish(),
							type: z.string().nullish(),
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
							recurrence_interval: z.string().nullish(),
							rate_id: identifier.nullish(),
							rate_title: z.string().nullish(),
							parent_rate_id: identifier.nullish(),
							parent_rate_title: z.string().nullish(),
							contact_id: identifier.nullish(),
							questions: z
								.array(
									z.looseObject({
										question: z.string().nullish(),
										type: z.string().nullish(),
										answer: z.json().nullish(),
									}),
								)
								.nullish(),
							tribute: z
								.looseObject({
									type: z.string().nullish(),
									honouree_name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				occurrence_id: identifier.nullish(),
				receipt_url: z.string().nullish(),
				recurring: z
					.looseObject({
						is_recurring: z.boolean().nullish(),
						status: z.string().nullish(),
						interval: z.string().nullish(),
						subscription_id: identifier.nullish(),
						current_period_start: z.union([z.number(), z.string()]).nullish(),
						current_period_end: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						object: z.string().nullish(),
						code: z.string().nullish(),
						name: z.record(z.string(), z.string()).nullish(),
					})
					.nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	}),
	'payments.get': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		eligible_amount: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		refund_status: z.string().nullish(),
		refunds: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					currency: z.string().nullish(),
					status: z.string().nullish(),
					created: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		dispute: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		description: z.string().nullish(),
		contact: z.string().nullish(),
		payment_method: z
			.looseObject({
				type: z.string().nullish(),
				brand: z.string().nullish(),
				last4: z.string().nullish(),
			})
			.nullish(),
		buyer: z
			.looseObject({
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				is_corporate: z.boolean().nullish(),
				company_name: z.string().nullish(),
				address: z
					.looseObject({
						line1: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		discount: z
			.looseObject({
				code: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		campaign_type: z.string().nullish(),
		campaign_id: identifier.nullish(),
		campaign_category: z.string().nullish(),
		parent_campaign_id: identifier.nullish(),
		team_id: identifier.nullish(),
		buyer_questions: z
			.array(
				z.looseObject({
					question: z.string().nullish(),
					type: z.string().nullish(),
					answer: z
						.union([z.string(), z.array(z.string().nullable()), z.boolean()])
						.nullish(),
				}),
			)
			.nullish(),
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				recurrence_interval: z.string().nullish(),
				rate_id: identifier.nullish(),
				rate_title: z.string().nullish(),
				parent_rate_id: identifier.nullish(),
				parent_rate_title: z.string().nullish(),
				contact_id: identifier.nullish(),
				questions: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							type: z.string().nullish(),
							answer: z
								.union([
									z.string(),
									z.array(z.string().nullable()),
									z.boolean(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				tribute: z
					.looseObject({
						type: z.string().nullish(),
						honouree_name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		occurrence_id: identifier.nullish(),
		receipt_url: z.string().nullish(),
		recurring: z
			.looseObject({
				is_recurring: z.boolean().nullish(),
				status: z.string().nullish(),
				interval: z.string().nullish(),
				subscription_id: identifier.nullish(),
				current_period_start: z.union([z.number(), z.string()]).nullish(),
				current_period_end: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				code: z.string().nullish(),
				name: z.record(z.string(), z.string()).nullish(),
			})
			.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'payments.create': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		eligible_amount: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		refund_status: z.string().nullish(),
		refunds: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					currency: z.string().nullish(),
					status: z.string().nullish(),
					created: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		dispute: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		description: z.string().nullish(),
		contact: z.string().nullish(),
		payment_method: z
			.looseObject({
				type: z.string().nullish(),
				brand: z.string().nullish(),
				last4: z.string().nullish(),
			})
			.nullish(),
		buyer: z
			.looseObject({
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				is_corporate: z.boolean().nullish(),
				company_name: z.string().nullish(),
				address: z
					.looseObject({
						line1: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		discount: z
			.looseObject({
				code: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		campaign_type: z.string().nullish(),
		campaign_id: identifier.nullish(),
		campaign_category: z.string().nullish(),
		parent_campaign_id: identifier.nullish(),
		team_id: identifier.nullish(),
		buyer_questions: z
			.array(
				z.looseObject({
					question: z.string().nullish(),
					type: z.string().nullish(),
					answer: z
						.union([z.string(), z.array(z.string().nullable()), z.boolean()])
						.nullish(),
				}),
			)
			.nullish(),
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				recurrence_interval: z.string().nullish(),
				rate_id: identifier.nullish(),
				rate_title: z.string().nullish(),
				parent_rate_id: identifier.nullish(),
				parent_rate_title: z.string().nullish(),
				contact_id: identifier.nullish(),
				questions: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							type: z.string().nullish(),
							answer: z
								.union([
									z.string(),
									z.array(z.string().nullable()),
									z.boolean(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				tribute: z
					.looseObject({
						type: z.string().nullish(),
						honouree_name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		occurrence_id: identifier.nullish(),
		receipt_url: z.string().nullish(),
		recurring: z
			.looseObject({
				is_recurring: z.boolean().nullish(),
				status: z.string().nullish(),
				interval: z.string().nullish(),
				subscription_id: identifier.nullish(),
				current_period_start: z.union([z.number(), z.string()]).nullish(),
				current_period_end: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				code: z.string().nullish(),
				name: z.record(z.string(), z.string()).nullish(),
			})
			.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'payments.remove': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		eligible_amount: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		refund_status: z.string().nullish(),
		refunds: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					currency: z.string().nullish(),
					status: z.string().nullish(),
					created: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		dispute: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				status: z.string().nullish(),
				reason: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		description: z.string().nullish(),
		contact: z.string().nullish(),
		payment_method: z
			.looseObject({
				type: z.string().nullish(),
				brand: z.string().nullish(),
				last4: z.string().nullish(),
			})
			.nullish(),
		buyer: z
			.looseObject({
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				is_corporate: z.boolean().nullish(),
				company_name: z.string().nullish(),
				address: z
					.looseObject({
						line1: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		discount: z
			.looseObject({
				code: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		campaign_type: z.string().nullish(),
		campaign_id: identifier.nullish(),
		campaign_category: z.string().nullish(),
		parent_campaign_id: identifier.nullish(),
		team_id: identifier.nullish(),
		buyer_questions: z
			.array(
				z.looseObject({
					question: z.string().nullish(),
					type: z.string().nullish(),
					answer: z
						.union([z.string(), z.array(z.string().nullable()), z.boolean()])
						.nullish(),
				}),
			)
			.nullish(),
		items: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				type: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				recurrence_interval: z.string().nullish(),
				rate_id: identifier.nullish(),
				rate_title: z.string().nullish(),
				parent_rate_id: identifier.nullish(),
				parent_rate_title: z.string().nullish(),
				contact_id: identifier.nullish(),
				questions: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							type: z.string().nullish(),
							answer: z
								.union([
									z.string(),
									z.array(z.string().nullable()),
									z.boolean(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				tribute: z
					.looseObject({
						type: z.string().nullish(),
						honouree_name: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		occurrence_id: identifier.nullish(),
		receipt_url: z.string().nullish(),
		recurring: z
			.looseObject({
				is_recurring: z.boolean().nullish(),
				status: z.string().nullish(),
				interval: z.string().nullish(),
				subscription_id: identifier.nullish(),
				current_period_start: z.union([z.number(), z.string()]).nullish(),
				current_period_end: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				code: z.string().nullish(),
				name: z.record(z.string(), z.string()).nullish(),
			})
			.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'contacts.list': z.looseObject({
		object: z.string().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
				updated: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				address: z
					.looseObject({
						line1: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
					})
					.nullish(),
				donor_type: z.string().nullish(),
				total_contribution: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				locale: z.string().nullish(),
				donation_count: z.union([z.number(), z.string()]).nullish(),
				first_donation_date: z.union([z.number(), z.string()]).nullish(),
				last_donation_date: z.union([z.number(), z.string()]).nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	}),
	'contacts.get': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		phone_number: z.string().nullish(),
		address: z
			.looseObject({
				line1: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		donor_type: z.string().nullish(),
		total_contribution: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		locale: z.string().nullish(),
		donation_count: z.union([z.number(), z.string()]).nullish(),
		first_donation_date: z.union([z.number(), z.string()]).nullish(),
		last_donation_date: z.union([z.number(), z.string()]).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'contacts.create': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		phone_number: z.string().nullish(),
		address: z
			.looseObject({
				line1: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		donor_type: z.string().nullish(),
		total_contribution: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		locale: z.string().nullish(),
		donation_count: z.union([z.number(), z.string()]).nullish(),
		first_donation_date: z.union([z.number(), z.string()]).nullish(),
		last_donation_date: z.union([z.number(), z.string()]).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'contacts.upsert': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		phone_number: z.string().nullish(),
		address: z
			.looseObject({
				line1: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		donor_type: z.string().nullish(),
		total_contribution: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		locale: z.string().nullish(),
		donation_count: z.union([z.number(), z.string()]).nullish(),
		first_donation_date: z.union([z.number(), z.string()]).nullish(),
		last_donation_date: z.union([z.number(), z.string()]).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'contacts.update': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		phone_number: z.string().nullish(),
		address: z
			.looseObject({
				line1: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		donor_type: z.string().nullish(),
		total_contribution: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		locale: z.string().nullish(),
		donation_count: z.union([z.number(), z.string()]).nullish(),
		first_donation_date: z.union([z.number(), z.string()]).nullish(),
		last_donation_date: z.union([z.number(), z.string()]).nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'contacts.remove': z.null(),
	'campaigns.list': z.looseObject({
		object: z.string().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
				updated: z.union([z.number(), z.string()]).nullish(),
				deleted_at: z.union([z.number(), z.string()]).nullish(),
				type: z.string().nullish(),
				category: z.string().nullish(),
				status: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				locale: z.string().nullish(),
				url: z.string().nullish(),
				banner_url: z.string().nullish(),
				logo_url: z.string().nullish(),
				target: z.union([z.number(), z.string()]).nullish(),
				goal_amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				volume: z.union([z.number(), z.string()]).nullish(),
				is_archived: z.boolean().nullish(),
				creator_user_id: identifier.nullish(),
				start_date: z.union([z.number(), z.string()]).nullish(),
				end_date: z.union([z.number(), z.string()]).nullish(),
				occurrences: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							object: z.string().nullish(),
							start: z.union([z.number(), z.string()]).nullish(),
							end: z.union([z.number(), z.string()]).nullish(),
							start_date: z.union([z.number(), z.string()]).nullish(),
							end_date: z.union([z.number(), z.string()]).nullish(),
							is_archived: z.boolean().nullish(),
						}),
					)
					.nullish(),
				questions: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							object: z.string().nullish(),
							label: z.string().nullish(),
							type: z.string().nullish(),
							required: z.boolean().nullish(),
							scope: z.string().nullish(),
							rate_ids: z.array(z.string().nullable()).nullish(),
							choices: z
								.array(
									z.looseObject({
										id: identifier.nullish(),
										label: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				rates: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							object: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
							eligible_amount: z.union([z.number(), z.string()]).nullish(),
							is_pay_what_you_can: z.boolean().nullish(),
							pay_what_you_can_minimum_amount: z
								.union([z.number(), z.string()])
								.nullish(),
							is_add_on: z.boolean().nullish(),
							parent_rate_id: identifier.nullish(),
							seats: z.union([z.number(), z.string()]).nullish(),
							minimum_to_buy: z.union([z.number(), z.string()]).nullish(),
							maximum_to_buy: z.union([z.number(), z.string()]).nullish(),
							early_bird_close_date: z
								.union([z.number(), z.string()])
								.nullish(),
						}),
					)
					.nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	}),
	'campaigns.get': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
		deleted_at: z.union([z.number(), z.string()]).nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		status: z.string().nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		locale: z.string().nullish(),
		url: z.string().nullish(),
		banner_url: z.string().nullish(),
		logo_url: z.string().nullish(),
		target: z.union([z.number(), z.string()]).nullish(),
		goal_amount: z.union([z.number(), z.string()]).nullish(),
		currency: z.string().nullish(),
		volume: z.union([z.number(), z.string()]).nullish(),
		is_archived: z.boolean().nullish(),
		creator_user_id: identifier.nullish(),
		start_date: z.union([z.number(), z.string()]).nullish(),
		end_date: z.union([z.number(), z.string()]).nullish(),
		occurrences: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					start: z.union([z.number(), z.string()]).nullish(),
					end: z.union([z.number(), z.string()]).nullish(),
					start_date: z.union([z.number(), z.string()]).nullish(),
					end_date: z.union([z.number(), z.string()]).nullish(),
					is_archived: z.boolean().nullish(),
				}),
			)
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					label: z.string().nullish(),
					type: z.string().nullish(),
					required: z.boolean().nullish(),
					scope: z.string().nullish(),
					rate_ids: z.array(z.string().nullable()).nullish(),
					choices: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								label: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		rates: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.string().nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					currency: z.string().nullish(),
					eligible_amount: z.union([z.number(), z.string()]).nullish(),
					is_pay_what_you_can: z.boolean().nullish(),
					pay_what_you_can_minimum_amount: z
						.union([z.number(), z.string()])
						.nullish(),
					is_add_on: z.boolean().nullish(),
					parent_rate_id: identifier.nullish(),
					seats: z.union([z.number(), z.string()]).nullish(),
					minimum_to_buy: z.union([z.number(), z.string()]).nullish(),
					maximum_to_buy: z.union([z.number(), z.string()]).nullish(),
					early_bird_close_date: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
	}),
	'users.list': z.looseObject({
		object: z.string().nullish(),
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				object: z.string().nullish(),
				created: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				role: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		has_more: z.boolean().nullish(),
		next_cursor: z.string().nullish(),
	}),
	'users.get': z.looseObject({
		id: identifier,
		object: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		role: z.string().nullish(),
		status: z.string().nullish(),
	}),
};
