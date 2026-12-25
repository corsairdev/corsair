import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z
	.union([z.string().min(1), z.number()])
	.refine((value) => Number(value) !== 0, 'There is no id 0');
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference shows only as null or as an empty list.
const open = z.json();

const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24 hours, such as 16:00');
/** One real day, or two with a colon between them. */
const days = z.string().refine((value) => {
	const [first, last = first, ...rest] = value.split(':');
	const real = (day: string | undefined) => z.iso.date().safeParse(day).success;
	return !rest.length && real(first) && real(last) && first! <= last!;
}, 'Use YYYY-MM-DD, or YYYY-MM-DD:YYYY-MM-DD for a range');
const address = z
	.string()
	.max(2048)
	.refine(
		(value) => URL.parse(value)?.protocol === 'https:',
		'Use an https address',
	);

export const smoobuEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'availability.check': z
		.strictObject({
			arrivalDate: z.iso.date().describe('First night'),
			departureDate: z.iso.date().describe('Day of departure'),
			apartments: z
				.array(z.number().int())
				.describe('Apartment ids. An empty list checks all apartments'),
			customerId: id.describe(
				'Your Smoobu user id, the id in the reply of account.get',
			),
			guests: z.number().int().min(1).optional().describe('Number of guests'),
			discountCode: z
				.string()
				.min(1)
				.optional()
				.describe('Discount code from the settings of the booking tool'),
		})
		.refine(
			(value) => value.arrivalDate < value.departureDate,
			'departureDate has to come after arrivalDate',
		),
	'bookings.list': z
		.strictObject({
			from: z.iso
				.date()
				.optional()
				.describe('First day, for bookings with a stay in the range'),
			to: z.iso.date().optional().describe('Last day of that range'),
			arrivalFrom: z.iso
				.date()
				.optional()
				.describe('First day, for bookings with an arrival in the range'),
			arrivalTo: z.iso.date().optional().describe('Last day of that range'),
			departureFrom: z.iso
				.date()
				.optional()
				.describe('First day, for bookings with a departure in the range'),
			departureTo: z.iso.date().optional().describe('Last day of that range'),
			created_from: z.iso
				.date()
				.optional()
				.describe('First day, for bookings made in the range'),
			created_to: z.iso.date().optional().describe('Last day of that range'),
			modifiedFrom: z.iso
				.date()
				.optional()
				.describe('First day, for bookings changed in the range'),
			modifiedTo: z.iso.date().optional().describe('Last day of that range'),
			apartmentId: id.optional().describe('Only bookings of this apartment'),
			includeRelated: z
				.boolean()
				.optional()
				.describe(
					'With apartmentId, also bookings of the apartments grouped with it',
				),
			showCancellation: z
				.boolean()
				.optional()
				.describe('Include cancelled bookings'),
			excludeBlocked: z
				.boolean()
				.optional()
				.describe('Leave out blocked periods'),
			includePriceElements: z
				.boolean()
				.optional()
				.describe('Include the lines of each price'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page, from 1. page_count in the reply says how many there are',
				),
			pageSize: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Bookings per page, up to 100. Smoobu gives 25 when it is left out',
				),
		})
		.refine(
			(value) => !value.from || !value.to || value.from <= value.to,
			'The first day comes after the last',
		)
		.refine(
			(value) =>
				!value.arrivalFrom ||
				!value.arrivalTo ||
				value.arrivalFrom <= value.arrivalTo,
			'The first day comes after the last',
		)
		.refine(
			(value) =>
				!value.departureFrom ||
				!value.departureTo ||
				value.departureFrom <= value.departureTo,
			'The first day comes after the last',
		)
		.refine(
			(value) =>
				!value.created_from ||
				!value.created_to ||
				value.created_from <= value.created_to,
			'The first day comes after the last',
		)
		.refine(
			(value) =>
				!value.modifiedFrom ||
				!value.modifiedTo ||
				value.modifiedFrom <= value.modifiedTo,
			'The first day comes after the last',
		)
		.refine(
			(value) => !value.includeRelated || value.apartmentId !== undefined,
			'includeRelated works only with apartmentId',
		),
	'bookings.create': z
		.strictObject({
			arrivalDate: z.iso.date().describe('First night'),
			departureDate: z.iso.date().describe('Day of departure'),
			apartmentId: id.describe('Apartment id, from apartments.list'),
			channelId: id
				.optional()
				.describe(
					'Channel of the booking, one that the account has. Smoobu uses 70, Homepage, when it is left out. 13 is Direct booking',
				),
			arrivalTime: clock
				.optional()
				.describe('Arrival time in 24 hours, such as 16:00'),
			departureTime: clock
				.optional()
				.describe('Departure time in 24 hours, such as 10:00'),
			firstName: z
				.string()
				.min(1)
				.optional()
				.describe('First name of the guest'),
			lastName: z.string().min(1).optional().describe('Last name of the guest'),
			email: z.string().min(1).optional().describe('Email of the guest'),
			phone: z.string().min(1).optional().describe('Phone number of the guest'),
			notice: z.string().min(0).optional().describe('Notes'),
			adults: z.number().int().min(0).optional().describe('Number of adults'),
			children: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Number of children'),
			language: z
				.string()
				.min(1)
				.optional()
				.describe('Language of the guest, such as en, de or es'),
			price: z.number().optional().describe('Total price'),
			priceStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the price is paid, 0 when it is open'),
			prepayment: z.number().optional().describe('Prepayment'),
			prepaymentStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the prepayment is paid, 0 when it is open'),
			deposit: z.number().optional().describe('Deposit'),
			depositStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the deposit is paid, 0 when it is open'),
			address: z
				.strictObject({
					street: z.string().min(1).optional().describe('Street'),
					postalCode: z.string().min(1).optional().describe('Postal code'),
					location: z.string().min(1).optional().describe('City'),
				})
				.optional()
				.describe('Address of the guest'),
			country: z.string().min(1).optional().describe('Country of the guest'),
			priceElements: z
				.array(
					z.strictObject({
						type: z
							.string()
							.min(0)
							.optional()
							.describe(
								'basePrice, cleaningFee, addon, longStayDiscount or coupon',
							),
						name: z.string().min(1).describe('Name of the line'),
						amount: z
							.number()
							.describe(
								'Total of the line, not a price per unit. A discount is negative',
							),
						quantity: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe('Quantity'),
						tax: z
							.number()
							.nullable()
							.optional()
							.describe('Tax rate in percent'),
						currencyCode: z
							.string()
							.min(1)
							.describe('Currency of the amount, such as EUR'),
						sortOrder: z
							.number()
							.int()
							.optional()
							.describe('Place in the list, lowest first'),
						priceIncludedInId: id
							.nullable()
							.optional()
							.describe(
								'Id of the price element whose amount already covers this one',
							),
					}),
				)
				.min(1)
				.optional()
				.describe('Lines that make up the price'),
		})
		.refine(
			(value) => value.arrivalDate < value.departureDate,
			'departureDate has to come after arrivalDate',
		),
	'bookings.get': z.strictObject({
		reservationId: segment.describe('Booking id'),
		includePriceElements: z
			.boolean()
			.optional()
			.describe('Include the lines of the price'),
	}),
	'bookings.update': z
		.strictObject({
			reservationId: segment.describe('Booking id'),
			arrivalTime: clock
				.optional()
				.describe('Arrival time in 24 hours, such as 16:00'),
			departureTime: clock
				.optional()
				.describe('Departure time in 24 hours, such as 10:00'),
			guestName: z
				.string()
				.min(1)
				.optional()
				.describe('Full name of the guest'),
			guestEmail: z.string().min(1).optional().describe('Email of the guest'),
			guestPhone: z
				.string()
				.min(1)
				.optional()
				.describe('Phone number of the guest'),
			notice: z
				.string()
				.min(0)
				.optional()
				.describe('Notes. An empty text clears them'),
			assistantNotice: z
				.string()
				.min(0)
				.optional()
				.describe('Instructions for the assistant. An empty text clears them'),
			adults: z.number().int().min(0).optional().describe('Number of adults'),
			children: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Number of children'),
			language: z
				.string()
				.min(1)
				.optional()
				.describe('Language of the guest, such as en, de or es'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined && !['reservationId'].includes(name),
				),
			'Give at least one value to change',
		),
	'bookings.setPrice': z
		.strictObject({
			reservationId: segment.describe('Booking id'),
			price: z.number().optional().describe('Total price'),
			priceStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the price is paid, 0 when it is open'),
			prepayment: z.number().optional().describe('Prepayment'),
			prepaymentStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the prepayment is paid, 0 when it is open'),
			deposit: z.number().optional().describe('Deposit'),
			depositStatus: z
				.literal([0, 1])
				.optional()
				.describe('1 when the deposit is paid, 0 when it is open'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) =>
						item !== undefined && !['reservationId'].includes(name),
				),
			'Give at least one value to change',
		),
	'bookings.cancel': z.strictObject({
		reservationId: segment.describe('Booking id'),
	}),
	'priceElements.list': z.strictObject({
		reservationId: segment.describe('Booking id'),
	}),
	'priceElements.create': z.strictObject({
		reservationId: segment.describe('Booking id'),
		type: z
			.string()
			.min(0)
			.optional()
			.describe('basePrice, cleaningFee, addon, longStayDiscount or coupon'),
		name: z.string().min(1).describe('Name of the line'),
		amount: z
			.number()
			.describe(
				'Total of the line, not a price per unit. A discount is negative',
			),
		quantity: z.number().int().nullable().optional().describe('Quantity'),
		tax: z.number().nullable().optional().describe('Tax rate in percent'),
		currencyCode: z
			.string()
			.min(1)
			.describe('Currency of the amount, such as EUR'),
		sortOrder: z
			.number()
			.int()
			.optional()
			.describe('Place in the list, lowest first'),
		priceIncludedInId: id
			.nullable()
			.optional()
			.describe('Id of the price element whose amount already covers this one'),
	}),
	'priceElements.get': z.strictObject({
		reservationId: segment.describe('Booking id'),
		priceElementId: segment.describe(
			'Price element id, from priceElements.list',
		),
	}),
	'priceElements.update': z.strictObject({
		reservationId: segment.describe('Booking id'),
		priceElementId: segment.describe(
			'Price element id, from priceElements.list',
		),
		type: z
			.string()
			.min(0)
			.optional()
			.describe('basePrice, cleaningFee, addon, longStayDiscount or coupon'),
		name: z.string().min(1).describe('Name of the line'),
		amount: z
			.number()
			.describe(
				'Total of the line, not a price per unit. A discount is negative',
			),
		quantity: z.number().int().nullable().optional().describe('Quantity'),
		tax: z.number().nullable().optional().describe('Tax rate in percent'),
		currencyCode: z
			.string()
			.min(1)
			.describe('Currency of the amount, such as EUR'),
		sortOrder: z
			.number()
			.int()
			.optional()
			.describe('Place in the list, lowest first'),
		priceIncludedInId: id
			.nullable()
			.optional()
			.describe('Id of the price element whose amount already covers this one'),
	}),
	'priceElements.delete': z.strictObject({
		reservationId: segment.describe('Booking id'),
		priceElementId: segment.describe(
			'Price element id, from priceElements.list',
		),
	}),
	'bookings.listPlaceholders': z.strictObject({
		reservationId: segment.describe('Booking id'),
	}),
	'rates.list': z
		.strictObject({
			start_date: z.iso.date().describe('First day'),
			end_date: z.iso.date().describe('Last day'),
			apartments: z.array(z.number().int()).min(1).describe('Apartment ids'),
		})
		.refine(
			(value) =>
				!value.start_date ||
				!value.end_date ||
				value.start_date <= value.end_date,
			'The first day comes after the last',
		),
	'rates.update': z
		.strictObject({
			apartments: z.array(z.number().int()).min(1).describe('Apartment ids'),
			operations: z
				.array(
					z.strictObject({
						dates: z.array(days).min(1).describe('Days or ranges of days'),
						daily_price: z
							.number()
							.positive()
							.optional()
							.describe('Price per night, such as 140'),
						min_length_of_stay: z
							.number()
							.int()
							.min(1)
							.optional()
							.describe(
								'Shortest stay in nights. The days need a price already, or one in the same change',
							),
					}),
				)
				.min(1)
				.describe('What to set'),
		})
		.refine(
			(value) =>
				value.operations.every(
					(change) =>
						change.daily_price !== undefined ||
						change.min_length_of_stay !== undefined,
				),
			'Each change needs daily_price or min_length_of_stay',
		),
	'apartments.list': z.strictObject({}),
	'apartments.get': z.strictObject({
		apartmentId: segment.describe('Apartment id, from apartments.list'),
	}),
	'messages.list': z.strictObject({
		reservationId: segment.describe('Booking id'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. page_count in the reply says how many there are',
			),
		onlyRelatedToGuest: z
			.boolean()
			.optional()
			.describe(
				'true leaves out messages that only the host sees, false returns all',
			),
	}),
	'messages.listThreads': z.strictObject({
		page_number: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. page_count in the reply says how many there are',
			),
		page_size: z.number().int().min(1).optional().describe('Threads per page'),
		apartments: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('Only threads of these apartments'),
	}),
	'addons.list': z.strictObject({}),
	'addons.listForApartment': z.strictObject({
		apartmentId: segment.describe('Apartment id, from apartments.list'),
	}),
	'messages.sendToGuest': z.strictObject({
		reservationId: segment.describe('Booking id'),
		subject: z.string().min(1).optional().describe('Subject'),
		messageBody: z
			.string()
			.min(1)
			.describe('Text of the message, plain or HTML'),
	}),
	'messages.sendToHost': z.strictObject({
		reservationId: segment.describe('Booking id'),
		subject: z.string().min(1).optional().describe('Subject'),
		messageBody: z
			.string()
			.min(1)
			.describe('Text of the message, plain or HTML'),
		internal: z
			.boolean()
			.describe(
				'true shows the message only to the host, false also to the guest',
			),
	}),
	'placeholders.list': z.strictObject({}),
	'placeholders.create': z.strictObject({
		key: z
			.string()
			.min(1)
			.describe('Name of the placeholder, used in message templates'),
		defaultValue: z
			.string()
			.min(0)
			.optional()
			.describe('Text when there is no translation'),
		type: z
			.literal([1, 2])
			.optional()
			.describe(
				'1 for one booking, 2 for one apartment. Leave it out for a placeholder that works everywhere',
			),
		foreignId: id.optional().describe('Id of that booking or apartment'),
	}),
	'placeholders.get': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
	}),
	'placeholders.update': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
		key: z
			.string()
			.min(1)
			.describe('Name of the placeholder, used in message templates'),
		defaultValue: z
			.string()
			.min(0)
			.describe('Text when there is no translation'),
		type: z
			.literal([1, 2])
			.optional()
			.describe(
				'1 for one booking, 2 for one apartment. Leave it out for a placeholder that works everywhere',
			),
		foreignId: id.optional().describe('Id of that booking or apartment'),
	}),
	'placeholders.delete': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
	}),
	'placeholderTranslations.list': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
	}),
	'placeholderTranslations.create': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
		locale: z
			.string()
			.min(1)
			.describe('Language code, such as de, en, es, fr or it'),
		value: z.string().min(1).describe('Text in that language'),
	}),
	'placeholderTranslations.get': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
		customPlaceHolderTranslationId: segment.describe(
			'Translation id, from placeholderTranslations.list',
		),
	}),
	'placeholderTranslations.update': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
		customPlaceHolderTranslationId: segment.describe(
			'Translation id, from placeholderTranslations.list',
		),
		locale: z
			.string()
			.min(1)
			.describe('Language code, such as de, en, es, fr or it'),
		value: z.string().min(1).describe('Text in that language'),
	}),
	'placeholderTranslations.delete': z.strictObject({
		customPlaceHolderId: segment.describe('Custom placeholder id'),
		customPlaceHolderTranslationId: segment.describe(
			'Translation id, from placeholderTranslations.list',
		),
	}),
	'guests.list': z.strictObject({
		query: z.string().min(1).optional().describe('Words to search for'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. pageCount in the reply says how many there are'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Guests per page, up to 100'),
	}),
	'guests.get': z.strictObject({
		guestId: segment.describe('Guest id, the guestId of a booking'),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		webhookUrl: address.describe(
			'https address that gets the events, up to 2048 characters',
		),
	}),
	'webhooks.get': z.strictObject({
		id: segment.describe('Webhook id, from webhooks.list'),
	}),
	'webhooks.update': z.strictObject({
		id: segment.describe('Webhook id, from webhooks.list'),
		webhookUrl: address.describe(
			'https address that gets the events, up to 2048 characters',
		),
	}),
	'webhooks.delete': z.strictObject({
		id: segment.describe('Webhook id, from webhooks.list'),
	}),
};

export const smoobuEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		email: text.nullish(),
		isRealCustomer: flag.nullish(),
	}),
	'availability.check': z.looseObject({
		availableApartments: z.array(count),
		prices: z
			.union([
				z.record(
					z.string(),
					z.looseObject({ price: count.nullish(), currency: text.nullish() }),
				),
				z.array(open),
			])
			.nullish(),
		errorMessages: z
			.union([
				z.record(
					z.string(),
					z.looseObject({
						errorCode: count.nullish(),
						message: text.nullish(),
						minimumLengthOfStay: count.nullish(),
						numberOfGuest: count.nullish(),
						leadTime: count.nullish(),
						minimumLengthBetweenBookings: count.nullish(),
						arrivalDays: z.array(z.union([text, count])).nullish(),
					}),
				),
				z.array(open),
			])
			.nullish(),
	}),
	'bookings.list': z.looseObject({
		page_count: count.nullish(),
		page_size: count.nullish(),
		total_items: count.nullish(),
		page: count.nullish(),
		bookings: z.array(
			z.looseObject({
				id: text.nullish(),
				'reference-id': text.nullish(),
				type: text.nullish(),
				arrival: text.nullish(),
				departure: text.nullish(),
				'created-at': text.nullish(),
				'modified-at': text.nullish(),
				apartment: z
					.union([
						z.looseObject({ id: text.nullish(), name: text.nullish() }),
						z.array(open),
					])
					.nullish(),
				channel: z
					.union([
						z.looseObject({ id: text.nullish(), name: text.nullish() }),
						z.array(open),
					])
					.nullish(),
				'guest-name': text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				adults: count.nullish(),
				children: count.nullish(),
				'check-in': text.nullish(),
				'check-out': text.nullish(),
				notice: text.nullish(),
				price: count.nullish(),
				'price-paid': text.nullish(),
				deposit: count.nullish(),
				'deposit-paid': text.nullish(),
				language: text.nullish(),
				'guest-app-url': text.nullish(),
				'is-blocked-booking': flag.nullish(),
				guestId: text.nullish(),
				related: z
					.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
					.nullish(),
				priceElements: z
					.array(
						z.looseObject({
							id: text.nullish(),
							type: text.nullish(),
							name: text.nullish(),
							amount: count.nullish(),
							quantity: count.nullish(),
							tax: count.nullish(),
							currencyCode: text.nullish(),
							sortOrder: count.nullish(),
							priceIncludedInId: text.nullish(),
						}),
					)
					.nullish(),
				prepayment: count.nullish(),
			}),
		),
	}),
	'bookings.create': z.looseObject({ id: text }),
	'bookings.get': z.looseObject({
		id: text,
		'reference-id': text.nullish(),
		type: text.nullish(),
		arrival: text.nullish(),
		departure: text.nullish(),
		'created-at': text.nullish(),
		modifiedAt: text.nullish(),
		apartment: z
			.union([
				z.looseObject({ id: text.nullish(), name: text.nullish() }),
				z.array(open),
			])
			.nullish(),
		channel: z
			.union([
				z.looseObject({
					id: text.nullish(),
					channel_id: text.nullish(),
					name: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		'guest-name': text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		adults: count.nullish(),
		children: count.nullish(),
		'check-in': text.nullish(),
		'check-out': text.nullish(),
		notice: text.nullish(),
		'assistant-notice': text.nullish(),
		price: count.nullish(),
		'price-details': text.nullish(),
		'city-tax': count.nullish(),
		'price-paid': text.nullish(),
		'commission-included': count.nullish(),
		prepayment: count.nullish(),
		'prepayment-paid': text.nullish(),
		deposit: count.nullish(),
		'deposit-paid': text.nullish(),
		language: text.nullish(),
		'guest-app-url': text.nullish(),
		'is-blocked-booking': flag.nullish(),
		guestId: text.nullish(),
		related: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		priceElements: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					amount: count.nullish(),
					quantity: count.nullish(),
					tax: count.nullish(),
					currencyCode: text.nullish(),
					sortOrder: count.nullish(),
					priceIncludedInId: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'bookings.update': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'bookings.setPrice': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'bookings.cancel': z.looseObject({ success: flag }),
	'priceElements.list': z.looseObject({
		priceElements: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				name: text.nullish(),
				amount: count.nullish(),
				quantity: count.nullish(),
				tax: count.nullish(),
				currencyCode: text.nullish(),
				sortOrder: count.nullish(),
				priceIncludedInId: text.nullish(),
			}),
		),
	}),
	'priceElements.create': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: z
			.union([z.looseObject({ id: text.nullish() }), z.array(open)])
			.nullish(),
	}),
	'priceElements.get': z.looseObject({
		id: text,
		type: text.nullish(),
		name: text.nullish(),
		amount: count.nullish(),
		quantity: count.nullish(),
		tax: count.nullish(),
		currencyCode: text.nullish(),
		sortOrder: count.nullish(),
		priceIncludedInId: text.nullish(),
	}),
	'priceElements.update': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'priceElements.delete': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'bookings.listPlaceholders': z.looseObject({
		placeholders: z.array(
			z.looseObject({ key: text.nullish(), value: text.nullish() }),
		),
	}),
	'rates.list': z.looseObject({
		data: z.union([
			z.record(
				z.string(),
				z.record(
					z.string(),
					z.looseObject({
						price: open.nullish(),
						min_length_of_stay: count.nullish(),
						available: count.nullish(),
					}),
				),
			),
			z.array(open),
		]),
	}),
	'rates.update': z.looseObject({ success: flag }),
	'apartments.list': z.looseObject({
		apartments: z.array(
			z.looseObject({ id: text.nullish(), name: text.nullish() }),
		),
	}),
	'apartments.get': z.looseObject({
		location: z
			.union([
				z.looseObject({
					street: text.nullish(),
					zip: text.nullish(),
					city: text.nullish(),
					country: text.nullish(),
					latitude: text.nullish(),
					longitude: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		timeZone: text.nullish(),
		rooms: z.union([
			z.looseObject({
				maxOccupancy: count.nullish(),
				bedrooms: count.nullish(),
				bathrooms: count.nullish(),
				doubleBeds: count.nullish(),
				singleBeds: count.nullish(),
				sofaBeds: count.nullish(),
				couches: count.nullish(),
				childBeds: count.nullish(),
				queenSizeBeds: count.nullish(),
				kingSizeBeds: count.nullish(),
			}),
			z.array(open),
		]),
		equipments: z.array(text).nullish(),
		currency: text.nullish(),
		price: z
			.union([
				z.looseObject({ minimal: text.nullish(), maximal: text.nullish() }),
				z.array(open),
			])
			.nullish(),
		type: z
			.union([
				z.looseObject({ id: text.nullish(), name: text.nullish() }),
				z.array(open),
			])
			.nullish(),
	}),
	'messages.list': z.looseObject({
		page_count: count.nullish(),
		page_size: count.nullish(),
		total_items: count.nullish(),
		page: count.nullish(),
		messages: z.array(
			z.looseObject({
				id: text.nullish(),
				subject: text.nullish(),
				message: text.nullish(),
				messageHtml: text.nullish(),
				type: count.nullish(),
			}),
		),
	}),
	'messages.listThreads': z.looseObject({
		page_number: count.nullish(),
		page_size: count.nullish(),
		page_count: count.nullish(),
		total_threads: count.nullish(),
		unread_messages: count.nullish(),
		threads: z.array(
			z.looseObject({
				booking: z
					.union([
						z.looseObject({ id: text.nullish(), guest_name: text.nullish() }),
						z.array(open),
					])
					.nullish(),
				apartment: z
					.union([
						z.looseObject({ id: text.nullish(), name: text.nullish() }),
						z.array(open),
					])
					.nullish(),
				latest_message: z
					.union([
						z.looseObject({
							id: text.nullish(),
							subject: text.nullish(),
							text_content: text.nullish(),
							html_content: text.nullish(),
							created_at: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
		),
	}),
	'addons.list': z.looseObject({
		addons: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				apartments: z.array(count).nullish(),
				amount: count.nullish(),
				usePercentage: flag.nullish(),
				tax: count.nullish(),
				calculationType: count.nullish(),
				optional: flag.nullish(),
				maxQuantity: count.nullish(),
				whereVisible: count.nullish(),
			}),
		),
	}),
	'addons.listForApartment': z.looseObject({
		addons: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				apartments: z.array(count).nullish(),
				amount: count.nullish(),
				usePercentage: flag.nullish(),
				tax: count.nullish(),
				calculationType: count.nullish(),
				optional: flag.nullish(),
				maxQuantity: count.nullish(),
				whereVisible: count.nullish(),
			}),
		),
	}),
	'messages.sendToGuest': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'messages.sendToHost': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'placeholders.list': z.looseObject({
		customPlaceholders: z.array(
			z.looseObject({
				id: text.nullish(),
				key: text.nullish(),
				defaultValue: text.nullish(),
				type: open.nullish(),
				foreignId: text.nullish(),
			}),
		),
	}),
	'placeholders.create': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: z
			.union([z.looseObject({ id: text.nullish() }), z.array(open)])
			.nullish(),
	}),
	'placeholders.get': z.looseObject({
		id: text,
		key: text.nullish(),
		defaultValue: text.nullish(),
		type: count.nullish(),
		foreignId: text.nullish(),
	}),
	'placeholders.update': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'placeholders.delete': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'placeholderTranslations.list': z.looseObject({
		translations: z.array(
			z.looseObject({
				id: text.nullish(),
				locale: text.nullish(),
				value: text.nullish(),
			}),
		),
	}),
	'placeholderTranslations.create': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: z
			.union([z.looseObject({ id: text.nullish() }), z.array(open)])
			.nullish(),
	}),
	'placeholderTranslations.get': z.looseObject({
		id: text,
		locale: text.nullish(),
		value: text.nullish(),
	}),
	'placeholderTranslations.update': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'placeholderTranslations.delete': z.looseObject({
		status: count.nullish(),
		title: text.nullish(),
		detail: text.nullish(),
	}),
	'guests.list': z.looseObject({
		pageCount: count.nullish(),
		pageSize: count.nullish(),
		totalItems: count.nullish(),
		page: count.nullish(),
		guests: z.array(
			z.looseObject({
				id: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				companyName: text.nullish(),
				emails: z.array(text).nullish(),
				telephoneNumbers: z.array(text).nullish(),
				address: z
					.union([
						z.looseObject({
							street: text.nullish(),
							postalCode: text.nullish(),
							city: text.nullish(),
							country: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				notes: text.nullish(),
				bookings: z
					.array(
						z.looseObject({
							id: text.nullish(),
							'reference-id': text.nullish(),
							type: text.nullish(),
							arrival: text.nullish(),
							departure: text.nullish(),
							'created-at': text.nullish(),
							apartment: z
								.union([
									z.looseObject({ id: text.nullish(), name: text.nullish() }),
									z.array(open),
								])
								.nullish(),
							channel: z
								.union([
									z.looseObject({ id: text.nullish(), name: text.nullish() }),
									z.array(open),
								])
								.nullish(),
							'guest-name': text.nullish(),
							email: text.nullish(),
							phone: text.nullish(),
							adults: count.nullish(),
							children: count.nullish(),
							'check-in': text.nullish(),
							'check-out': text.nullish(),
							notice: text.nullish(),
							price: count.nullish(),
							'price-paid': text.nullish(),
							deposit: count.nullish(),
							'deposit-paid': text.nullish(),
							language: text.nullish(),
							'guest-app-url': text.nullish(),
							'is-blocked-booking': flag.nullish(),
							guestId: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'guests.get': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		companyName: text.nullish(),
		emails: z.array(text).nullish(),
		telephoneNumbers: z.array(text).nullish(),
		address: z
			.union([
				z.looseObject({
					street: text.nullish(),
					postalCode: text.nullish(),
					city: text.nullish(),
					country: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
		notes: text.nullish(),
		bookings: z
			.array(
				z.looseObject({
					id: text.nullish(),
					'reference-id': text.nullish(),
					type: text.nullish(),
					arrival: text.nullish(),
					departure: text.nullish(),
					'created-at': text.nullish(),
					apartment: z
						.union([
							z.looseObject({ id: text.nullish(), name: text.nullish() }),
							z.array(open),
						])
						.nullish(),
					channel: z
						.union([
							z.looseObject({ id: text.nullish(), name: text.nullish() }),
							z.array(open),
						])
						.nullish(),
					'guest-name': text.nullish(),
					email: text.nullish(),
					phone: text.nullish(),
					adults: count.nullish(),
					children: count.nullish(),
					'check-in': text.nullish(),
					'check-out': text.nullish(),
					notice: text.nullish(),
					price: count.nullish(),
					'price-paid': text.nullish(),
					deposit: count.nullish(),
					'deposit-paid': text.nullish(),
					language: text.nullish(),
					'guest-app-url': text.nullish(),
					'is-blocked-booking': flag.nullish(),
					guestId: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
		webhooks: z.array(
			z.looseObject({
				id: text.nullish(),
				webhookUrl: text.nullish(),
				createdAt: text.nullish(),
			}),
		),
	}),
	'webhooks.create': z.looseObject({
		id: text,
		webhookUrl: text.nullish(),
		createdAt: text.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: text,
		webhookUrl: text.nullish(),
		createdAt: text.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: text,
		webhookUrl: text.nullish(),
		createdAt: text.nullish(),
	}),
	'webhooks.delete': z.null(),
};
