import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values Checkfront leaves open: it documents no example of these replies, and customer fields differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A real calendar date, such as 2027-02-28 or 20270228. */
const day = z
	.string()
	.refine(
		(value) =>
			/^(\d{4}-\d\d-\d\d|\d{8})$/.test(value) &&
			z.iso
				.date()
				.safeParse(value.replace(/^(\d{4})-?(\d\d)-?(\d\d)$/, '$1-$2-$3'))
				.success,
		'Use a real date, such as 2027-01-15',
	);

export const checkfrontEndpointInputSchemas = {
	'company.get': z.strictObject({}),
	'company.listStaff': z.strictObject({}),
	'bookings.list': z.strictObject({
		status_id: id.optional().describe('Status, such as PAID or PEND'),
		customer_id: id.optional().describe('Customer id'),
		customer_email: z
			.string()
			.min(1)
			.optional()
			.describe('Email of the customer'),
		start_date: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Start of the booking. A date such as 2027-01-15, a Unix time or a word such as today. Put < or > in front for before or after',
			),
		end_date: z
			.string()
			.min(1)
			.optional()
			.describe(
				'End of the booking. A date such as 2027-01-15, a Unix time or a word such as today. Put < or > in front for before or after',
			),
		created_date: z
			.string()
			.min(1)
			.optional()
			.describe(
				'When it was made. A date such as 2027-01-15, a Unix time or a word such as today. Put < or > in front for before or after',
			),
		last_modified: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Last change, for what is new since your last call. A date such as 2027-01-15, a Unix time or a word such as today. Put < or > in front for before or after',
			),
		partner_id: id
			.optional()
			.describe('Partner account the booking belongs to'),
		item_id: id.optional().describe('An item in the booking'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Bookings on a page, 100 when left out'),
		page: z.number().int().min(1).optional().describe('Page to return, from 1'),
	}),
	'bookings.get': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
	}),
	'bookings.getInvoice': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
	}),
	'bookings.checkIn': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
	}),
	'bookings.checkOut': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
	}),
	'bookings.setStatus': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
		status_id: id.describe(
			'New status. The usual ones are PEND, HOLD, PART, PAID, WAIT, STOP and VOID',
		),
		notify: z
			.boolean()
			.optional()
			.describe(
				'true sends the messages the company has set up for this change',
			),
	}),
	'bookings.markPaid': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
	}),
	'bookings.setBookmark': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
		mark: z.boolean().describe('true adds the bookmark, false removes it'),
	}),
	'bookings.addNote': z.strictObject({
		booking_id: segment.describe('Booking code, such as PVCA-050314'),
		body: z
			.string()
			.min(1)
			.max(3000)
			.describe('Text of the note, up to 3000 characters'),
	}),
	'bookings.listNotes': z.strictObject({
		date: z
			.string()
			.min(1)
			.optional()
			.describe(
				'A day such as 2027-01-15, or a month such as 2027-01. The past 30 days when left out',
			),
	}),
	'bookings.getForm': z.strictObject({}),
	'sessions.get': z.strictObject({
		session_id: id.describe('Session id, from an earlier reply'),
	}),
	'sessions.update': z
		.strictObject({
			session_id: id
				.optional()
				.describe(
					'Session to add to or change. A new one is started when left out',
				),
			slip: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Slips from items.get or items.list, called with dates. A slip stands for one item with its dates and quantities',
				),
			alter: z
				.record(z.string(), z.union([z.string(), z.number().int()]))
				.optional()
				.describe(
					'Changes by line id: a number sets the quantity, optin or optout is for package add-ons, remove takes the line out',
				),
			line_id: id.optional().describe('Line that the new slip replaces'),
		})
		.refine(
			(value) =>
				value.slip !== undefined ||
				(value.session_id !== undefined && value.alter !== undefined),
			'Give slip, or session_id with alter',
		)
		.refine(
			(value) =>
				value.line_id === undefined ||
				(value.session_id !== undefined && value.slip?.length === 1),
			'line_id needs session_id and one slip',
		),
	'sessions.clear': z.strictObject({
		session_id: id.describe('Session id, from an earlier reply'),
	}),
	'sessions.end': z.strictObject({
		session_id: id.describe('Session id, from an earlier reply'),
	}),
	'bookings.create': z
		.strictObject({
			form: z
				.record(z.string(), z.union([z.string(), z.number()]))
				.refine(
					(value) => Object.keys(value).length > 0,
					'Give the customer details',
				)
				.describe(
					'Customer details by field name, such as customer_name and customer_email. bookings.getForm lists the fields and which are required',
				),
			session_id: id.optional().describe('Session that holds the items'),
			slip: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Slips from items.get or items.list, called with dates. A slip stands for one item with its dates and quantities',
				),
		})
		.refine(
			(value) =>
				(value.slip === undefined) !== (value.session_id === undefined),
			'Give slip or session_id, not both',
		),
	'items.listCategories': z.strictObject({}),
	'customers.list': z.strictObject({
		customer_id: id.optional().describe('Customer id or code'),
		customer_email: z.string().min(1).optional().describe('Exact email'),
		customer_name: z.string().min(1).optional().describe('Exact full name'),
		customer_phone: z.string().min(1).optional().describe('Exact phone number'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to return, from 1. request.pages in the reply says how many there are',
			),
	}),
	'customers.get': z.strictObject({
		customer_id: segment.describe('Customer id or code'),
	}),
	'items.list': z.strictObject({
		category_id: id.optional().describe('Category id'),
		keyword: z.string().min(1).optional().describe('Word in the name'),
		item_id: z.array(id).min(1).optional().describe('Item ids'),
		packages: z.boolean().optional().describe('Show package options'),
		available: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Only items with at least this many left. Needs dates'),
		start_date: day.optional().describe('First day, such as 2027-01-15'),
		end_date: day.optional().describe('Last day, such as 2027-01-15'),
		date: day
			.optional()
			.describe('The day, for a booking of one day, such as 2027-01-15'),
		start_time: z
			.string()
			.min(1)
			.optional()
			.describe('Start time, for hourly items'),
		end_time: z
			.string()
			.min(1)
			.optional()
			.describe('End time, for hourly items'),
		discount_code: z
			.string()
			.min(1)
			.optional()
			.describe('Discount code for the price'),
		rules: z
			.enum(['soft', 'off'])
			.optional()
			.describe(
				'soft leaves out the errors of date rules, off leaves out all rules',
			),
		param: z
			.record(z.string(), z.number().int())
			.optional()
			.describe(
				'Quantities by the parameter ids of the company, such as adults 2 and children 1',
			),
	}),
	'items.get': z.strictObject({
		item_id: segment.describe('Item id'),
		start_date: day.optional().describe('First day, such as 2027-01-15'),
		end_date: day.optional().describe('Last day, such as 2027-01-15'),
		date: day
			.optional()
			.describe('The day, for a booking of one day, such as 2027-01-15'),
		start_time: z
			.string()
			.min(1)
			.optional()
			.describe('Start time, for hourly items'),
		end_time: z
			.string()
			.min(1)
			.optional()
			.describe('End time, for hourly items'),
		discount_code: z
			.string()
			.min(1)
			.optional()
			.describe('Discount code for the price'),
		rules: z
			.enum(['soft', 'off'])
			.optional()
			.describe(
				'soft leaves out the errors of date rules, off leaves out all rules',
			),
		param: z
			.record(z.string(), z.number().int())
			.optional()
			.describe(
				'Quantities by the parameter ids of the company, such as adults 2 and children 1',
			),
	}),
	'items.listCalendar': z.strictObject({
		item_id: z.array(id).min(1).optional().describe('Item ids'),
		category_id: id.optional().describe('Category id'),
		start_date: day.optional().describe('First day, such as 2027-01-15'),
		end_date: day.optional().describe('Last day, such as 2027-01-15'),
	}),
	'items.getCalendar': z.strictObject({
		item_id: segment.describe('Item id'),
		start_date: day.optional().describe('First day, such as 2027-01-15'),
		end_date: day.optional().describe('Last day, such as 2027-01-15'),
	}),
	'events.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to return, from 1. request.pages in the reply says how many there are',
			),
	}),
	'events.get': z.strictObject({
		id: segment.describe('Event id, the rate_id'),
	}),
};

export const checkfrontEndpointOutputSchemas = {
	'company.get': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		company: z.looseObject({
			url: text.nullish(),
			name: text.nullish(),
			plan_id: text.nullish(),
			email: text.nullish(),
			address: text.nullish(),
			city: text.nullish(),
			postal_zip: text.nullish(),
			region: text.nullish(),
			country_id: text.nullish(),
			currency_id: text.nullish(),
			timezone: text.nullish(),
			locale_id: text.nullish(),
			lang_id: text.nullish(),
			date_format: text.nullish(),
			time_format: text.nullish(),
			phone: text.nullish(),
			utc_offset: count.nullish(),
			currency: z
				.looseObject({
					symbol: text.nullish(),
					symbol_space: count.nullish(),
					symbol_precedes: count.nullish(),
					decimals: count.nullish(),
					decimal_separator: text.nullish(),
					thousands_separator: text.nullish(),
				})
				.nullish(),
		}),
		hours: flag.nullish(),
	}),
	'company.listStaff': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		account: z.array(
			z.looseObject({
				account_id: text.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				email: text.nullish(),
				mobile_phone: text.nullish(),
				nickname: text.nullish(),
				login_id: text.nullish(),
				enabled: count.nullish(),
				date_created: count.nullish(),
				date_last_login: count.nullish(),
				ip_last_login: text.nullish(),
				feed_token: text.nullish(),
				partner: count.nullish(),
			}),
		),
	}),
	'bookings.list': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				path: z.array(text).nullish(),
				id: text.nullish(),
				resource: text.nullish(),
				records: count.nullish(),
				total_records: count.nullish(),
				status: text.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		'booking/index': z.union([
			z.record(
				z.string(),
				z.looseObject({
					booking_id: text.nullish(),
					code: text.nullish(),
					status_id: text.nullish(),
					status_name: text.nullish(),
					created_date: count.nullish(),
					total: text.nullish(),
					tax_total: text.nullish(),
					paid_total: text.nullish(),
					customer_id: text.nullish(),
					customer_name: text.nullish(),
					customer_email: text.nullish(),
					summary: text.nullish(),
					date_desc: text.nullish(),
					tid: text.nullish(),
					token: text.nullish(),
				}),
			),
			z.array(open),
		]),
	}),
	'bookings.get': z.looseObject({ booking: map }),
	'bookings.getInvoice': open,
	'bookings.checkIn': open,
	'bookings.checkOut': open,
	'bookings.setStatus': open,
	'bookings.markPaid': open,
	'bookings.setBookmark': open,
	'bookings.addNote': open,
	'bookings.listNotes': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				id: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				timestamp: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		notes: z.array(
			z.looseObject({
				note_id: text.nullish(),
				account_id: text.nullish(),
				date: text.nullish(),
				body: text.nullish(),
				private: flag.nullish(),
				booking_id: text.nullish(),
			}),
		),
	}),
	'bookings.getForm': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z.looseObject({ status: text.nullish() }).nullish(),
		booking_form_ui: z.looseObject({
			msg: open.nullish(),
			errors: count.nullish(),
			mode: text.nullish(),
			_cnf: open.nullish(),
			customer_name: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							required: count.nullish(),
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			booking_policy: z
				.looseObject({
					body: text.nullish(),
					fields: z
						.looseObject({
							customer_tos_agree: z
								.looseObject({
									value: count.nullish(),
									define: z
										.looseObject({
											required: count.nullish(),
											layout: z
												.looseObject({
													staff: open.nullish(),
													customer: open.nullish(),
													lbl: open.nullish(),
													type: open.nullish(),
												})
												.nullish(),
										})
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_email: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							mask: text.nullish(),
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_phone: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							mask: text.nullish(),
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_address: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_city: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_country: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
									options: z
										.looseObject({
											AF: text.nullish(),
											AL: text.nullish(),
											DZ: text.nullish(),
											AS: text.nullish(),
											AD: text.nullish(),
											AO: text.nullish(),
											AG: text.nullish(),
											AR: text.nullish(),
											AM: text.nullish(),
											AU: text.nullish(),
											AT: text.nullish(),
											AZ: text.nullish(),
											BS: text.nullish(),
											BH: text.nullish(),
											BD: text.nullish(),
											BB: text.nullish(),
											BY: text.nullish(),
											BE: text.nullish(),
											BZ: text.nullish(),
											BJ: text.nullish(),
											BM: text.nullish(),
											BT: text.nullish(),
											BO: text.nullish(),
											BA: text.nullish(),
											BW: text.nullish(),
											BR: text.nullish(),
											BN: text.nullish(),
											BG: text.nullish(),
											BF: text.nullish(),
											BI: text.nullish(),
											KH: text.nullish(),
											CM: text.nullish(),
											CA: text.nullish(),
											CV: text.nullish(),
											KY: text.nullish(),
											CF: text.nullish(),
											TD: text.nullish(),
											CL: text.nullish(),
											CN: text.nullish(),
											CO: text.nullish(),
											KM: text.nullish(),
											CD: text.nullish(),
											CG: text.nullish(),
											CK: text.nullish(),
											CR: text.nullish(),
											HR: text.nullish(),
											CU: text.nullish(),
											CY: text.nullish(),
											CZ: text.nullish(),
											DK: text.nullish(),
											DJ: text.nullish(),
											DM: text.nullish(),
											DO: text.nullish(),
											TP: text.nullish(),
											EC: text.nullish(),
											EG: text.nullish(),
											SV: text.nullish(),
											GQ: text.nullish(),
											ER: text.nullish(),
											EE: text.nullish(),
											ET: text.nullish(),
											FK: text.nullish(),
											FO: text.nullish(),
											FJ: text.nullish(),
											FI: text.nullish(),
											FR: text.nullish(),
											PF: text.nullish(),
											GA: text.nullish(),
											GM: text.nullish(),
											GE: text.nullish(),
											DE: text.nullish(),
											GH: text.nullish(),
											GI: text.nullish(),
											GR: text.nullish(),
											GL: text.nullish(),
											GD: text.nullish(),
											GP: text.nullish(),
											GU: text.nullish(),
											GT: text.nullish(),
											GN: text.nullish(),
											GW: text.nullish(),
											HT: text.nullish(),
											VA: text.nullish(),
											HN: text.nullish(),
											HK: text.nullish(),
											HU: text.nullish(),
											IS: text.nullish(),
											IN: text.nullish(),
											ID: text.nullish(),
											IR: text.nullish(),
											IQ: text.nullish(),
											IE: text.nullish(),
											IL: text.nullish(),
											IT: text.nullish(),
											CI: text.nullish(),
											JM: text.nullish(),
											JP: text.nullish(),
											JO: text.nullish(),
											KZ: text.nullish(),
											KE: text.nullish(),
											KI: text.nullish(),
											KW: text.nullish(),
											KG: text.nullish(),
											LA: text.nullish(),
											LV: text.nullish(),
											LB: text.nullish(),
											LS: text.nullish(),
											LR: text.nullish(),
											LI: text.nullish(),
											LT: text.nullish(),
											LU: text.nullish(),
											LY: text.nullish(),
											MO: text.nullish(),
											MK: text.nullish(),
											MG: text.nullish(),
											MW: text.nullish(),
											MY: text.nullish(),
											MV: text.nullish(),
											ML: text.nullish(),
											MT: text.nullish(),
											MQ: text.nullish(),
											MR: text.nullish(),
											MU: text.nullish(),
											MX: text.nullish(),
											MD: text.nullish(),
											MC: text.nullish(),
											MN: text.nullish(),
											MS: text.nullish(),
											MA: text.nullish(),
											MZ: text.nullish(),
											MM: text.nullish(),
											NA: text.nullish(),
											NR: text.nullish(),
											NP: text.nullish(),
											NL: text.nullish(),
											AN: text.nullish(),
											NC: text.nullish(),
											NZ: text.nullish(),
											NI: text.nullish(),
											NE: text.nullish(),
											NG: text.nullish(),
											KP: text.nullish(),
											MP: text.nullish(),
											NO: text.nullish(),
											OM: text.nullish(),
											PK: text.nullish(),
											PW: text.nullish(),
											PS: text.nullish(),
											PA: text.nullish(),
											PG: text.nullish(),
											PY: text.nullish(),
											PE: text.nullish(),
											PH: text.nullish(),
											PL: text.nullish(),
											PT: text.nullish(),
											PR: text.nullish(),
											QA: text.nullish(),
											RE: text.nullish(),
											RO: text.nullish(),
											RU: text.nullish(),
											RW: text.nullish(),
											SPM: text.nullish(),
											WS: text.nullish(),
											SM: text.nullish(),
											ST: text.nullish(),
											SA: text.nullish(),
											SN: text.nullish(),
											YU: text.nullish(),
											SC: text.nullish(),
											SL: text.nullish(),
											SG: text.nullish(),
											SK: text.nullish(),
											SI: text.nullish(),
											SB: text.nullish(),
											SO: text.nullish(),
											ZA: text.nullish(),
											KR: text.nullish(),
											ES: text.nullish(),
											LK: text.nullish(),
											VC: text.nullish(),
											SD: text.nullish(),
											SR: text.nullish(),
											SZ: text.nullish(),
											SE: text.nullish(),
											CH: text.nullish(),
											SY: text.nullish(),
											TW: text.nullish(),
											TJ: text.nullish(),
											TZ: text.nullish(),
											TH: text.nullish(),
											TG: text.nullish(),
											TO: text.nullish(),
											TT: text.nullish(),
											TN: text.nullish(),
											TR: text.nullish(),
											TM: text.nullish(),
											TV: text.nullish(),
											UG: text.nullish(),
											UA: text.nullish(),
											AE: text.nullish(),
											GB: text.nullish(),
											US: text.nullish(),
											UY: text.nullish(),
											UZ: text.nullish(),
											VU: text.nullish(),
											VE: text.nullish(),
											VN: text.nullish(),
											VG: text.nullish(),
											VI: text.nullish(),
											YE: text.nullish(),
											ZM: text.nullish(),
											ZW: text.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_region: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
									options: z
										.looseObject({
											AB: text.nullish(),
											BC: text.nullish(),
											MB: text.nullish(),
											NB: text.nullish(),
											NF: text.nullish(),
											NWT: text.nullish(),
											NS: text.nullish(),
											NU: text.nullish(),
											ON: text.nullish(),
											PE: text.nullish(),
											QC: text.nullish(),
											SK: text.nullish(),
											YK: text.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_postal_zip: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							mask: text.nullish(),
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
									customer_address: flag.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			note: z
				.looseObject({
					value: text.nullish(),
					define: z
						.looseObject({
							layout: z
								.looseObject({
									staff: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											invoice: count.nullish(),
											form: count.nullish(),
											required: count.nullish(),
										})
										.nullish(),
									sys: count.nullish(),
									lbl: text.nullish(),
									type: text.nullish(),
								})
								.nullish(),
							required: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'sessions.get': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				id: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		booking: z.looseObject({
			session: z
				.looseObject({
					id: text.nullish(),
					age: count.nullish(),
					summary: text.nullish(),
					start_date: count.nullish(),
					end_date: count.nullish(),
					date_desc: text.nullish(),
					time_desc: text.nullish(),
					account_id: text.nullish(),
					partner_id: text.nullish(),
					currency_id: text.nullish(),
					sub_total: text.nullish(),
					tax_total: text.nullish(),
					tax_inc_total: text.nullish(),
					discount: text.nullish(),
					total: text.nullish(),
					due: text.nullish(),
					paid_total: text.nullish(),
					flat_discount: z
						.looseObject({
							total: count.nullish(),
							total_pretax: count.nullish(),
						})
						.nullish(),
					deposit: open.nullish(),
					tax: open.nullish(),
					qty: count.nullish(),
					item: z
						.union([
							z.record(
								z.string(),
								z.looseObject({
									sku: text.nullish(),
									item_id: text.nullish(),
									name: text.nullish(),
									unit: text.nullish(),
									rate: z
										.looseObject({
											total: open.nullish(),
											item_total: open.nullish(),
											qty: open.nullish(),
											summary: open.nullish(),
										})
										.nullish(),
									date: z
										.looseObject({
											summary: open.nullish(),
											start_date: open.nullish(),
											end_date: open.nullish(),
										})
										.nullish(),
									slip: text.nullish(),
									available: count.nullish(),
								}),
							),
							z.array(open),
						])
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'sessions.update': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				id: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		booking: z
			.looseObject({
				session: z
					.looseObject({
						id: text.nullish(),
						age: count.nullish(),
						summary: text.nullish(),
						start_date: count.nullish(),
						end_date: count.nullish(),
						date_desc: text.nullish(),
						time_desc: text.nullish(),
						account_id: text.nullish(),
						partner_id: text.nullish(),
						currency_id: text.nullish(),
						sub_total: text.nullish(),
						tax_total: text.nullish(),
						tax_inc_total: text.nullish(),
						discount: text.nullish(),
						total: text.nullish(),
						due: text.nullish(),
						paid_total: text.nullish(),
						flat_discount: z
							.looseObject({
								total: count.nullish(),
								total_pretax: count.nullish(),
							})
							.nullish(),
						deposit: open.nullish(),
						tax: open.nullish(),
						qty: count.nullish(),
						item: z
							.union([
								z.record(
									z.string(),
									z.looseObject({
										sku: text.nullish(),
										item_id: text.nullish(),
										name: text.nullish(),
										unit: text.nullish(),
										rate: z
											.looseObject({
												total: open.nullish(),
												item_total: open.nullish(),
												qty: open.nullish(),
												summary: open.nullish(),
											})
											.nullish(),
										date: z
											.looseObject({
												summary: open.nullish(),
												start_date: open.nullish(),
												end_date: open.nullish(),
											})
											.nullish(),
										slip: text.nullish(),
										available: count.nullish(),
									}),
								),
								z.array(open),
							])
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'sessions.clear': open,
	'sessions.end': open,
	'bookings.create': open,
	'items.listCategories': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		query: open.nullish(),
		category: z.union([
			z.record(
				z.string(),
				z.looseObject({
					category_id: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					pos: count.nullish(),
					image: text.nullish(),
					image_url: text.nullish(),
					qty: count.nullish(),
				}),
			),
			z.array(open),
		]),
	}),
	'customers.list': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z.looseObject({ status: text.nullish() }).nullish(),
		customer: z.array(
			z.looseObject({
				customer_id: text.nullish(),
				meta_id: open.nullish(),
				code: text.nullish(),
				status_id: text.nullish(),
				last_booking_date: open.nullish(),
				customer_name: text.nullish(),
				customer_email: text.nullish(),
				customer_email_optin: open.nullish(),
				customer_region: text.nullish(),
				customer_city: text.nullish(),
				customer_address: text.nullish(),
				customer_country: text.nullish(),
				customer_postal_zip: text.nullish(),
				customer_phone: text.nullish(),
				customer_crm_id: open.nullish(),
				notes: open.nullish(),
				meta: z
					.looseObject({
						source: flag.nullish(),
						diet: flag.nullish(),
						diet_allergies: flag.nullish(),
					})
					.nullish(),
				referer: open.nullish(),
				bookings: z
					.union([
						z.record(
							z.string(),
							z.looseObject({ created_date: text.nullish() }),
						),
						z.array(open),
					])
					.nullish(),
			}),
		),
	}),
	'customers.get': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z.looseObject({ status: text.nullish() }).nullish(),
		customer: z.looseObject({
			customer_id: text.nullish(),
			meta_id: open.nullish(),
			code: text.nullish(),
			status_id: text.nullish(),
			last_booking_date: open.nullish(),
			customer_name: text.nullish(),
			customer_email: text.nullish(),
			customer_email_optin: open.nullish(),
			customer_region: text.nullish(),
			customer_city: text.nullish(),
			customer_address: text.nullish(),
			customer_country: text.nullish(),
			customer_postal_zip: text.nullish(),
			customer_phone: text.nullish(),
			customer_crm_id: open.nullish(),
			notes: open.nullish(),
			meta: z
				.looseObject({
					source: flag.nullish(),
					diet: flag.nullish(),
					diet_allergies: flag.nullish(),
				})
				.nullish(),
			referer: open.nullish(),
			bookings: z
				.union([
					z.record(z.string(), z.looseObject({ created_date: text.nullish() })),
					z.array(open),
				])
				.nullish(),
		}),
	}),
	'items.list': z.looseObject({ item: open }),
	'items.get': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				status: text.nullish(),
				resource: text.nullish(),
				id: text.nullish(),
				records: count.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		query: z
			.union([
				z.looseObject({
					start_date: text.nullish(),
					end_date: text.nullish(),
					param: z
						.looseObject({
							qty: text.nullish(),
							rooms: text.nullish(),
							adults: text.nullish(),
							children: text.nullish(),
							guests: text.nullish(),
							familyticket2ad: text.nullish(),
							familyticket: text.nullish(),
						})
						.nullish(),
					local_end_date: text.nullish(),
					local_start_date: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		item: z.looseObject({
			unit: text.nullish(),
			item_id: text.nullish(),
			sku: text.nullish(),
			url: text.nullish(),
			lock: count.nullish(),
			visibility: text.nullish(),
			name: text.nullish(),
			pos: count.nullish(),
			summary: text.nullish(),
			details: text.nullish(),
			meta: z
				.union([
					z.looseObject({
						display_mode: text.nullish(),
						item_package_rate: text.nullish(),
						delay: count.nullish(),
						default_len: count.nullish(),
					}),
					text,
				])
				.nullish(),
			stock: count.nullish(),
			unlimited: count.nullish(),
			video: z
				.looseObject({ id: text.nullish(), start: count.nullish() })
				.nullish(),
			image: z
				.union([
					z.record(
						z.string(),
						z.looseObject({
							title: text.nullish(),
							src: text.nullish(),
							path: text.nullish(),
						}),
					),
					z.array(open),
				])
				.nullish(),
			category_id: text.nullish(),
			rated: count.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			alias_id: text.nullish(),
			len: count.nullish(),
			rules: text.nullish(),
			category: text.nullish(),
			package: z
				.array(
					z.looseObject({
						package_id: text.nullish(),
						optin: text.nullish(),
						select_package_params: count.nullish(),
					}),
				)
				.nullish(),
			param: z
				.looseObject({
					adults: z
						.looseObject({
							price: count.nullish(),
							lbl: text.nullish(),
							lock: count.nullish(),
							qty: count.nullish(),
							hide: count.nullish(),
							customer_hide: count.nullish(),
							req: count.nullish(),
							range: count.nullish(),
							def: count.nullish(),
							MIN: count.nullish(),
							MAX: count.nullish(),
						})
						.nullish(),
					children: z
						.looseObject({
							price: count.nullish(),
							lbl: text.nullish(),
							lock: count.nullish(),
							qty: count.nullish(),
							hide: count.nullish(),
							customer_hide: count.nullish(),
							req: count.nullish(),
							range: count.nullish(),
							def: count.nullish(),
							MIN: count.nullish(),
							MAX: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			qty: count.nullish(),
			rate: z
				.looseObject({
					status: text.nullish(),
					available: count.nullish(),
					slip: text.nullish(),
					summary: z
						.looseObject({
							title: text.nullish(),
							details: text.nullish(),
							price: z
								.looseObject({
									total: text.nullish(),
									title: text.nullish(),
									unit: text.nullish(),
									param: z
										.looseObject({
											adults: text.nullish(),
											children: text.nullish(),
										})
										.nullish(),
								})
								.nullish(),
							date: text.nullish(),
						})
						.nullish(),
					sub_total: text.nullish(),
					event: z
						.array(
							z.looseObject({
								adults: z
									.looseObject({
										amount: count.nullish(),
										days: count.nullish(),
										type: text.nullish(),
										range: text.nullish(),
									})
									.nullish(),
								'adults~1-5': z
									.looseObject({
										amount: count.nullish(),
										type: text.nullish(),
									})
									.nullish(),
								'adults~6-15': z
									.looseObject({
										amount: count.nullish(),
										type: text.nullish(),
									})
									.nullish(),
								children: z
									.looseObject({
										amount: count.nullish(),
										days: count.nullish(),
										type: text.nullish(),
									})
									.nullish(),
								'children~1-5': z
									.looseObject({
										amount: count.nullish(),
										type: text.nullish(),
									})
									.nullish(),
								'children~6-15': z
									.looseObject({
										amount: count.nullish(),
										type: text.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					start_date: text.nullish(),
					end_date: text.nullish(),
					dates: z
						.union([
							z.record(
								z.string(),
								z.looseObject({
									status: text.nullish(),
									price: z
										.looseObject({
											adults: open.nullish(),
											children: open.nullish(),
										})
										.nullish(),
									dow: text.nullish(),
									stock: z
										.looseObject({
											T: open.nullish(),
											B: open.nullish(),
											A: open.nullish(),
											MinA: open.nullish(),
										})
										.nullish(),
									rates: open.nullish(),
									discount: open.nullish(),
									sub_total: count.nullish(),
								}),
							),
							z.array(open),
						])
						.nullish(),
				})
				.nullish(),
			days: count.nullish(),
			discount: z.looseObject({ amount: count.nullish() }).nullish(),
			gprice: z
				.looseObject({
					adults: z
						.looseObject({ '1-5': text.nullish(), '6-15': text.nullish() })
						.nullish(),
					children: z
						.looseObject({ '1-5': text.nullish(), '6-15': text.nullish() })
						.nullish(),
				})
				.nullish(),
			local_start_date: text.nullish(),
			local_end_date: text.nullish(),
		}),
		events: z
			.union([
				z.record(
					z.string(),
					z.looseObject({
						name: text.nullish(),
						start_date: text.nullish(),
						end_date: text.nullish(),
					}),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'items.listCalendar': z.looseObject({ item: open }),
	'items.getCalendar': z.looseObject({ item: open }),
	'events.list': z.looseObject({
		version: text.nullish(),
		account_id: text.nullish(),
		host_id: text.nullish(),
		name: text.nullish(),
		locale: z
			.looseObject({
				id: text.nullish(),
				lang: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		request: z
			.looseObject({
				path: z.array(text).nullish(),
				resource: text.nullish(),
				records: count.nullish(),
				total_records: count.nullish(),
				status: text.nullish(),
				limit: count.nullish(),
				page: count.nullish(),
				pages: count.nullish(),
				time: count.nullish(),
				method: text.nullish(),
			})
			.nullish(),
		events: z.union([
			z.record(
				z.string(),
				z.looseObject({
					rate_id: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					start_date: count.nullish(),
					end_date: count.nullish(),
					span: count.nullish(),
					price_src: text.nullish(),
					dynamic_rate: count.nullish(),
					dynamic_type: text.nullish(),
					status: text.nullish(),
					repeat_id: text.nullish(),
					enabled: count.nullish(),
					rule_set_id: text.nullish(),
					details: z
						.array(
							z.looseObject({ level: count.nullish(), rate: count.nullish() }),
						)
						.nullish(),
					repeat: z.array(text).nullish(),
					apply_to: z
						.looseObject({
							item_id: z.array(text).nullish(),
							category_id: z.array(text).nullish(),
						})
						.nullish(),
				}),
			),
			z.array(open),
		]),
	}),
	'events.get': z.looseObject({ event: open }),
};
