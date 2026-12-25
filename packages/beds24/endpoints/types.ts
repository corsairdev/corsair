import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open, such as what a change created or modified.
const open = z.json();
// Values the API reference leaves open, such as what a change created or modified.
const map = z.record(z.string(), z.json());

const offerInput = z.strictObject({
	offerId: id.optional(),
	enable: z
		.enum(['onlyIfAvailable', 'no', 'always', 'internal', 'internalManual'])
		.optional(),
	name: z.string().optional(),
	position: z.number().int().min(1).max(16).optional(),
	bookingType: z
		.enum([
			'default',
			'requestWithManualConfirmation',
			'requestWithCreditCard',
			'confirmedWithCreditCard',
			'confirmedWithDepositCollection1',
			'confirmedWithDepositCollection2',
		])
		.optional(),
	minimumStay: z
		.strictObject({
			type: z.enum(['numberOfDays', 'default']).optional(),
			numberOfDaysValue: z
				.number()
				.int()
				.min(1)
				.max(99)
				.nullable()
				.optional()
				.describe(
					'Used to specify the number of days if minimumStay is set to numberOfDays',
				),
		})
		.optional(),
	allowCancellation: z
		.strictObject({
			type: z
				.enum(['daysBeforeArrival', 'propertyRule', 'always', 'never'])
				.optional(),
			daysBeforeArrivalValue: z
				.number()
				.int()
				.min(1)
				.max(360)
				.nullable()
				.optional()
				.describe(
					'Used to specify the number of days if type is set to daysBeforeArrival',
				),
		})
		.optional(),
});
const priceRulesInput = z.strictObject({
	id: id.optional(),
	name: z.string().optional(),
	priceFor: z
		.strictObject({
			type: z.enum(['perPerson', 'maxCapacity', 'upToPerson']).optional(),
			upToPersonValue: z
				.number()
				.int()
				.min(1)
				.max(99)
				.nullable()
				.optional()
				.describe(
					'Used to specifty the maximum occupancy if the priceType is set to upToPerson',
				),
		})
		.optional(),
	extraPerson: z.number().min(0).optional(),
	extraChild: z.number().min(0).optional(),
	minimumStay: z.number().int().min(1).max(30).optional(),
	maximumStay: z.number().int().min(1).max(365).optional(),
	offer: z.number().int().min(1).max(16).optional(),
	minDaysUntilCheckin: z.number().int().min(0).max(999).optional(),
	maxDaysUntilCheckin: z.number().int().min(0).max(999).optional(),
	color: z.string().optional(),
	priceLinking: z
		.strictObject({
			roomId: id.nullable().optional(),
			priceId: id
				.nullable()
				.optional()
				.describe('Set to null to disable the link'),
			offsetMultiplier: z.number().min(0.1).max(9.99).nullable().optional(),
			offsetAmount: z
				.number()
				.nullable()
				.optional()
				.describe('In whole units of the currency, so 450 is 450.00'),
		})
		.optional()
		.describe('Used to link this price to another price'),
	agentCodes: z.array(z.string()).optional(),
	bookingPage: z
		.strictObject({
			direct: z.boolean().optional(),
			agent: z.boolean().optional(),
		})
		.optional(),
	channels: z
		.strictObject({
			agoda: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			airbnb: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			atraveode: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			bedandbreakfasteu: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			bedandbreakfastnl: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			bookeasycomau: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			booking: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			bookitconz: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			trip: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			despegar: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			edreamsodigeo: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			expedia: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			feratel: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			flipkey: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			goibibo: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			guestlinkcouk: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			hometogo: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			hostelinternational: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			hostelsclub: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			hostelworld: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			hotelbeds: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			hrs: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z
						.enum([
							'standardDoubleHRS1',
							'standardDoubleTrade1',
							'standardDoubleSpecial1',
							'standardDoubleWeekend1',
							'standardDoubleHotdeal1',
							'standardDoubleTrade2',
							'standardDoubleSpecial2',
							'standardDoubleHotdeal2',
							'standardDoubleTrade3',
							'standardDoubleSpecial3',
							'standardDoubleHotdeal3',
							'standardSingleHRS1',
							'standardSingleTrade1',
							'standardSingleSpecial1',
							'standardSingleWeekend1',
							'standardSingleHotdeal1',
							'standardSingleTrade2',
							'standardSingleSpecial2',
							'standardSingleHotdeal2',
							'standardSingleTrade3',
							'standardSingleSpecial3',
							'standardSingleHotdeal3',
							'3BedRoom',
							'4BedRoom',
							'doubleApartment',
							'doubleBalcony',
							'doubleBudget',
							'doubleBusiness',
							'doubleComfort',
							'doubleFamily',
							'doubleJuniorSuite',
							'doubleLakeView',
							'doubleSeaView',
							'doubleMountainView',
							'doublePoolView',
							'doubleRiverView',
							'doubleSuite',
							'doubleTerrace',
							'singleApartment',
							'singleBalcony',
							'singleBudget',
							'singleBusiness',
							'singleComfort',
							'singleFamily',
							'singleJuniorSuite',
							'singleLakeView',
							'singleSeaView',
							'singleMountainView',
							'singlePoolView',
							'singleRiverView',
							'singleSuite',
							'singleTerrace',
						])
						.optional(),
				})
				.optional(),
			jomres: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			lastminute: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			marriott: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			ostrovokru: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			ota: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			reserva: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			tablethotels: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			tiket: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			tomastravel: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			traumferienwohnungen: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			traveloka: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			travia: z
				.strictObject({
					enabled: z.boolean().optional(),
					rateCode: z.string().optional(),
				})
				.optional(),
			tripadvisorrentals: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			vacationstay: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			vrbo: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			webroomsconz: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
		})
		.optional(),
	upsellItems: z
		.array(
			z.strictObject({
				index: z.number().int().optional(),
				enable: z
					.boolean()
					.optional()
					.describe('Whether the upsell item is allowed for this price rule'),
			}),
		)
		.optional(),
	voucherCodes: z
		.array(
			z.strictObject({
				index: z.number().int().optional(),
				enabled: z.boolean().optional(),
			}),
		)
		.optional(),
});
const roomInput = z.strictObject({
	id: id.optional(),
	propertyId: id.optional(),
	name: z.string().optional(),
	roomType: z
		.enum([
			'single',
			'double',
			'twin',
			'twinDouble',
			'triple',
			'quadruple',
			'apartment',
			'family',
			'suite',
			'studio',
			'dormitoryRoom',
			'bedInDormitory',
			'bungalow',
			'chalet',
			'holidayHome',
			'villa',
			'mobileHome',
			'tent',
			'campSite',
			'activity',
			'tour',
			'carRental',
		])
		.optional(),
	qty: z.number().int().min(1).max(99).optional(),
	minPrice: z
		.number()
		.optional()
		.describe('In whole units of the currency, so 450 is 450.00'),
	maxPeople: z.number().int().optional(),
	maxAdult: z
		.number()
		.int()
		.min(1)
		.max(99)
		.nullable()
		.optional()
		.describe(
			'Cannot be greater than the value of maxPeople. If set to null, the maximum number of adults allowed to stay at the property will be the maxPeople field.',
		),
	maxChildren: z
		.number()
		.int()
		.min(0)
		.max(99)
		.nullable()
		.optional()
		.describe(
			'Cannot be greater than the value of maxPeople. If set to 0, no children will be allowed to stay at this property. If set to null then the number of children is not requested (i.e. there is no distinction made between children and adults).',
		),
	minStay: z.number().int().min(1).max(365).nullable().optional(),
	maxStay: z.number().int().min(1).max(365).nullable().optional(),
	restrictionStrategy: z.enum(['firstNight', 'stayThrough']).optional(),
	taxPercentage: z.number().optional(),
	taxPerson: z
		.number()
		.optional()
		.describe('In whole units of the currency, so 450 is 450.00'),
	rackRate: z
		.number()
		.optional()
		.describe('In whole units of the currency, so 450 is 450.00'),
	cleaningFee: z
		.number()
		.optional()
		.describe('In whole units of the currency, so 450 is 450.00'),
	securityDeposit: z
		.number()
		.optional()
		.describe('In whole units of the currency, so 450 is 450.00'),
	sellPriority: z
		.number()
		.int()
		.min(1)
		.max(100)
		.nullable()
		.optional()
		.describe('Set to null to hide.'),
	roomSize: z
		.number()
		.int()
		.min(1)
		.max(2000)
		.nullable()
		.optional()
		.describe('Room size in square meters'),
	highlightColor: z.string().optional(),
	includeReports: z.boolean().optional(),
	overbookingProtection: z.enum(['room', 'property']).optional(),
	blockAfterCheckOutDays: z.number().int().min(0).max(7).optional(),
	controlPriority: z
		.number()
		.int()
		.min(1)
		.max(100)
		.nullable()
		.optional()
		.describe('Set to null to hide.'),
	dependencies: z
		.strictObject({
			includeSubDependencies: z.boolean().optional(),
			combinationLogic: z
				.strictObject({
					type: z
						.enum([
							'sumAllBookings',
							'allRoomsAvailable',
							'anyRoomAvailable',
							'noUnitsAvailable',
							'numberOfUnitsAvailable',
							'numberOfUnitsAvailableOrLess',
						])
						.optional(),
					numberOfUnitsValue: z
						.number()
						.int()
						.min(1)
						.max(99)
						.nullable()
						.optional()
						.describe(
							'Used to specify the number of units value if type is set to numberOfUnitsAvailable or NumberOfUnitsAvailableOrLess',
						),
				})
				.optional(),
			includeBookingsRoomId1: z.number().int().nullable().optional(),
			includeBookingsRoomId2: z.number().int().nullable().optional(),
			includeBookingsRoomId3: z.number().int().nullable().optional(),
			includeBookingsRoomId4: z.number().int().nullable().optional(),
			includeBookingsRoomId5: z.number().int().nullable().optional(),
			includeBookingsRoomId6: z.number().int().nullable().optional(),
			includeBookingsRoomId7: z.number().int().nullable().optional(),
			includeBookingsRoomId8: z.number().int().nullable().optional(),
			includeBookingsRoomId9: z.number().int().nullable().optional(),
			includeBookingsRoomId10: z.number().int().nullable().optional(),
			includeBookingsRoomId11: z.number().int().nullable().optional(),
			includeBookingsRoomId12: z.number().int().nullable().optional(),
			dependentRoomId1: z.number().int().nullable().optional(),
			dependentRoomId2: z.number().int().nullable().optional(),
			dependentRoomId3: z.number().int().nullable().optional(),
			dependentRoomId4: z.number().int().nullable().optional(),
			dependentRoomId5: z.number().int().nullable().optional(),
			dependentRoomId6: z.number().int().nullable().optional(),
			dependentRoomId7: z.number().int().nullable().optional(),
			dependentRoomId8: z.number().int().nullable().optional(),
			dependentRoomId9: z.number().int().nullable().optional(),
			dependentRoomId10: z.number().int().nullable().optional(),
			dependentRoomId11: z.number().int().nullable().optional(),
			dependentRoomId12: z.number().int().nullable().optional(),
			assignBookingsTo: z
				.strictObject({
					type: z
						.enum([
							'thisRoom',
							'firstAvailableDependencyRoom',
							'firstAvailableSubDependencyRoom',
							'allDependencyRooms',
							'roomId',
						])
						.optional(),
					roomIdValue: z
						.number()
						.int()
						.optional()
						.describe('used to specify the room id when type is set to roomId'),
				})
				.optional(),
		})
		.optional(),
	templates: z
		.strictObject({
			template1: z.string().optional(),
			template2: z.string().optional(),
			template3: z.string().optional(),
			template4: z.string().optional(),
			template5: z.string().optional(),
			template6: z.string().optional(),
			template7: z.string().optional(),
			template8: z.string().optional(),
		})
		.optional(),
	texts: z
		.array(
			z.strictObject({
				language: z
					.enum([
						'en',
						'ar',
						'bg',
						'ca',
						'cs',
						'da',
						'de',
						'el',
						'es',
						'et',
						'fi',
						'fr',
						'hr',
						'he',
						'hu',
						'id',
						'is',
						'it',
						'ja',
						'ko',
						'lt',
						'mn',
						'my',
						'nl',
						'no',
						'pl',
						'pt',
						'ro',
						'ru',
						'sk',
						'sl',
						'sr',
						'sv',
						'th',
						'tr',
						'vi',
						'zh',
						'zt',
					])
					.optional(),
				displayName: z.string().optional(),
				accommodationType: z.string().optional(),
				roomDescription: z.string().optional(),
				auxiliary: z.string().optional(),
				marketing: z.string().optional(),
				contentHeadline: z.string().optional(),
				contentDescription: z.string().optional(),
			}),
		)
		.optional(),
	unitAllocation: z.enum(['perBooking', 'perGuest']).optional(),
	unallocatedUnit: z
		.strictObject({
			name: z.string().optional(),
			name2: z.string().optional(),
			name3: z.string().optional(),
			name4: z.string().optional(),
			name5: z.string().optional(),
			name6: z.string().optional(),
			name7: z.string().optional(),
			name8: z.string().optional(),
		})
		.optional(),
	units: z
		.array(
			z.strictObject({
				id: id.optional(),
				name: z.string().optional(),
				name2: z.string().optional(),
				name3: z.string().optional(),
				name4: z.string().optional(),
				name5: z.string().optional(),
				name6: z.string().optional(),
				name7: z.string().optional(),
				name8: z.string().optional(),
				statusColor: z.string().optional(),
				statusText: z.string().optional(),
				note: z.string().optional(),
			}),
		)
		.optional(),
	offers: z.array(offerInput).optional(),
	featureCodes: z.array(z.array(z.string())).optional(),
	priceRules: z.array(priceRulesInput).optional(),
});
const pagesReply = z.looseObject({
	nextPageExists: flag.nullish(),
	nextPageLink: text.nullish(),
});
const multiplePostResponseReply = z.looseObject({
	success: flag.nullish(),
	new: open.nullish(),
	modified: open.nullish(),
	errors: z
		.array(
			z.looseObject({
				action: text.nullish(),
				field: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	warnings: z
		.array(
			z.looseObject({
				action: text.nullish(),
				field: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
	info: z
		.array(
			z.looseObject({
				action: text.nullish(),
				field: text.nullish(),
				message: text.nullish(),
			}),
		)
		.nullish(),
});
const messageReply = z.looseObject({
	id: text.nullish(),
	bookingId: text.nullish(),
	read: flag.nullish(),
	message: text.nullish(),
	attachment: text.nullish(),
	attachmentName: text.nullish(),
	attachmentMimeType: text.nullish(),
	source: text.nullish(),
	roomId: text.nullish(),
	propertyId: text.nullish(),
	time: text.nullish(),
	authorOwnerId: text.nullish(),
});
const invoiceItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	bookingId: text.nullish(),
	invoiceeId: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	qty: count.nullish(),
	amount: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	vatRate: count.nullish(),
	createdBy: count.nullish(),
	lineTotal: count.nullish(),
	createTime: text.nullish(),
});
const offerResponseReply = z.looseObject({
	offerId: text.nullish(),
	offerName: text.nullish(),
	price: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	unitsAvailable: count.nullish(),
});
const availabilityReply = z.looseObject({
	roomId: text.nullish(),
	propertyId: text.nullish(),
	name: text.nullish(),
	availability: z.record(z.string(), flag).nullish(),
});
const unitBookingsReply = z.looseObject({
	roomId: text.nullish(),
	propertyId: text.nullish(),
	name: text.nullish(),
	qty: count.nullish(),
	unitBookings: z.record(z.string(), z.record(z.string(), count)).nullish(),
});
const fixedPriceReply = z.looseObject({
	id: text.nullish(),
	roomId: text.nullish(),
	propertyId: text.nullish(),
	offerId: text.nullish(),
	firstNight: text.nullish(),
	lastNight: text.nullish(),
	name: text.nullish(),
	minNights: count.nullish(),
	maxNights: count.nullish(),
	minAdvance: count.nullish(),
	maxAdvance: count.nullish(),
	strategy: text.nullish(),
	restrictionStrategy: text.nullish(),
	bookingType: text.nullish(),
	allowEnquiry: flag.nullish(),
	allowMultiplier: flag.nullish(),
	pricesPerNights: count.nullish(),
	color: text.nullish(),
	roomPrice: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	roomPriceEnable: flag.nullish(),
	roomPriceGuests: count.nullish(),
	'1PersonPrice': count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	'1PersonPriceEnable': flag.nullish(),
	'2PersonPrice': count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	'2PersonPriceEnable': flag.nullish(),
	extraPersonPrice: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	extraPersonPriceEnable: flag.nullish(),
	extraChildPrice: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	allowAloneChildren: flag.nullish(),
	extraChildPriceEnable: flag.nullish(),
	channelManagement: text.nullish(),
	exportPrice: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	agentCodes: z.array(text).nullish(),
	allowedDays: z
		.looseObject({
			mon: flag.nullish(),
			tue: flag.nullish(),
			wed: flag.nullish(),
			thu: flag.nullish(),
			fri: flag.nullish(),
			sat: flag.nullish(),
			sun: flag.nullish(),
		})
		.nullish(),
	checkInDays: z
		.looseObject({
			mon: flag.nullish(),
			tue: flag.nullish(),
			wed: flag.nullish(),
			thu: flag.nullish(),
			fri: flag.nullish(),
			sat: flag.nullish(),
			sun: flag.nullish(),
		})
		.nullish(),
	checkOutDays: z
		.looseObject({
			mon: flag.nullish(),
			tue: flag.nullish(),
			wed: flag.nullish(),
			thu: flag.nullish(),
			fri: flag.nullish(),
			sat: flag.nullish(),
			sun: flag.nullish(),
		})
		.nullish(),
	discounts: z
		.array(
			z.looseObject({
				index: count.nullish(),
				nights: count.nullish(),
				percent: count.nullish(),
				perNight: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				onceOff: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				priceCap: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
			}),
		)
		.nullish(),
	refererDiscounts: z
		.array(
			z.looseObject({
				index: count.nullish(),
				code: text.nullish(),
				percent: count.nullish(),
				perNight: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				onceOff: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
			}),
		)
		.nullish(),
	upsellItems: z
		.array(z.looseObject({ index: count.nullish(), enable: flag.nullish() }))
		.nullish(),
	voucherCodes: z
		.array(z.looseObject({ index: count.nullish(), enable: flag.nullish() }))
		.nullish(),
	bookingPage: z
		.looseObject({ direct: flag.nullish(), agent: flag.nullish() })
		.nullish(),
	channels: z
		.record(
			z.string(),
			z.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() }),
		)
		.nullish(),
});
const accountReply = z.looseObject({
	id: text.nullish(),
	balance: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	charge: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	channelCollectInvoice: text.nullish(),
	controlCss: text.nullish(),
	controlLanguage: text.nullish(),
	controlMenu: text.nullish(),
	controlText: text.nullish(),
	dateFormat: text.nullish(),
	decimalPlaces: text.nullish(),
	deduceLanguage: text.nullish(),
	exportData: text.nullish(),
	oneTimeVouchers: text.nullish(),
	hidePages: text.nullish(),
	hideSettings: text.nullish(),
	readonlyPages: text.nullish(),
	subControlCss: text.nullish(),
	subControlText: text.nullish(),
	subHidePages: text.nullish(),
	subHideSettings: text.nullish(),
	subReadonlyPages: text.nullish(),
	template1: text.nullish(),
	template2: text.nullish(),
	template3: text.nullish(),
	template4: text.nullish(),
	template5: text.nullish(),
	template6: text.nullish(),
	template7: text.nullish(),
	template8: text.nullish(),
	timezone: text.nullish(),
	unitStatusValues: z.array(text).nullish(),
	windowStyle: text.nullish(),
	usage: z
		.looseObject({
			numProperties: count.nullish(),
			numRooms: count.nullish(),
			numRoomTypes: count.nullish(),
			numActivities: count.nullish(),
			numLinks: count.nullish(),
			channelLinks: z.record(z.string(), count).nullish(),
		})
		.nullish(),
	subAccounts: z.array(map).nullish(),
});
const offerReply = z.looseObject({
	offerId: text.nullish(),
	enable: text.nullish(),
	name: text.nullish(),
	position: count.nullish(),
	bookingType: text.nullish(),
	minimumStay: z
		.looseObject({ type: text.nullish(), numberOfDaysValue: count.nullish() })
		.nullish(),
	allowCancellation: z
		.looseObject({
			type: text.nullish(),
			daysBeforeArrivalValue: count.nullish(),
		})
		.nullish(),
});
const priceRulesReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	priceFor: z
		.looseObject({ type: text.nullish(), upToPersonValue: count.nullish() })
		.nullish(),
	extraPerson: count.nullish(),
	extraChild: count.nullish(),
	minimumStay: count.nullish(),
	maximumStay: count.nullish(),
	offer: count.nullish(),
	minDaysUntilCheckin: count.nullish(),
	maxDaysUntilCheckin: count.nullish(),
	color: text.nullish(),
	priceLinking: z
		.looseObject({
			roomId: text.nullish(),
			priceId: text.nullish(),
			offsetMultiplier: count.nullish(),
			offsetAmount: count
				.nullish()
				.describe('In whole units of the currency, so 450 is 450.00'),
		})
		.nullish(),
	agentCodes: z.array(text).nullish(),
	bookingPage: z
		.looseObject({ direct: flag.nullish(), agent: flag.nullish() })
		.nullish(),
	channels: z
		.looseObject({
			agoda: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			airbnb: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			atraveode: z.looseObject({ enabled: flag.nullish() }).nullish(),
			bedandbreakfasteu: z.looseObject({ enabled: flag.nullish() }).nullish(),
			bedandbreakfastnl: z.looseObject({ enabled: flag.nullish() }).nullish(),
			bookeasycomau: z.looseObject({ enabled: flag.nullish() }).nullish(),
			booking: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			bookitconz: z.looseObject({ enabled: flag.nullish() }).nullish(),
			trip: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			despegar: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			edreamsodigeo: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			expedia: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			feratel: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			flipkey: z.looseObject({ enabled: flag.nullish() }).nullish(),
			goibibo: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			guestlinkcouk: z.looseObject({ enabled: flag.nullish() }).nullish(),
			hometogo: z.looseObject({ enabled: flag.nullish() }).nullish(),
			hostelinternational: z.looseObject({ enabled: flag.nullish() }).nullish(),
			hostelsclub: z.looseObject({ enabled: flag.nullish() }).nullish(),
			hostelworld: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			hotelbeds: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			hrs: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			jomres: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			lastminute: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			marriott: z.looseObject({ enabled: flag.nullish() }).nullish(),
			ostrovokru: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			ota: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			reserva: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			tablethotels: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			tiket: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			tomastravel: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			traumferienwohnungen: z
				.looseObject({ enabled: flag.nullish() })
				.nullish(),
			traveloka: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			travia: z
				.looseObject({ enabled: flag.nullish(), rateCode: text.nullish() })
				.nullish(),
			tripadvisorrentals: z.looseObject({ enabled: flag.nullish() }).nullish(),
			vacationstay: z.looseObject({ enabled: flag.nullish() }).nullish(),
			vrbo: z.looseObject({ enabled: flag.nullish() }).nullish(),
			webroomsconz: z.looseObject({ enabled: flag.nullish() }).nullish(),
		})
		.nullish(),
	upsellItems: z
		.array(z.looseObject({ index: count.nullish(), enable: flag.nullish() }))
		.nullish(),
	voucherCodes: z
		.array(z.looseObject({ index: count.nullish(), enabled: flag.nullish() }))
		.nullish(),
});
const roomReply = z.looseObject({
	id: text.nullish(),
	propertyId: text.nullish(),
	name: text.nullish(),
	roomType: text.nullish(),
	qty: count.nullish(),
	minPrice: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	maxPeople: count.nullish(),
	maxAdult: count.nullish(),
	maxChildren: count.nullish(),
	minStay: count.nullish(),
	maxStay: count.nullish(),
	restrictionStrategy: text.nullish(),
	taxPercentage: count.nullish(),
	taxPerson: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	rackRate: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	cleaningFee: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	securityDeposit: count
		.nullish()
		.describe('In whole units of the currency, so 450 is 450.00'),
	sellPriority: count.nullish(),
	roomSize: count.nullish(),
	highlightColor: text.nullish(),
	includeReports: flag.nullish(),
	overbookingProtection: text.nullish(),
	blockAfterCheckOutDays: count.nullish(),
	controlPriority: count.nullish(),
	dependencies: z
		.looseObject({
			includeSubDependencies: flag.nullish(),
			combinationLogic: z
				.looseObject({
					type: text.nullish(),
					numberOfUnitsValue: count.nullish(),
				})
				.nullish(),
			includeBookingsRoomId1: count.nullish(),
			includeBookingsRoomId2: count.nullish(),
			includeBookingsRoomId3: count.nullish(),
			includeBookingsRoomId4: count.nullish(),
			includeBookingsRoomId5: count.nullish(),
			includeBookingsRoomId6: count.nullish(),
			includeBookingsRoomId7: count.nullish(),
			includeBookingsRoomId8: count.nullish(),
			includeBookingsRoomId9: count.nullish(),
			includeBookingsRoomId10: count.nullish(),
			includeBookingsRoomId11: count.nullish(),
			includeBookingsRoomId12: count.nullish(),
			dependentRoomId1: count.nullish(),
			dependentRoomId2: count.nullish(),
			dependentRoomId3: count.nullish(),
			dependentRoomId4: count.nullish(),
			dependentRoomId5: count.nullish(),
			dependentRoomId6: count.nullish(),
			dependentRoomId7: count.nullish(),
			dependentRoomId8: count.nullish(),
			dependentRoomId9: count.nullish(),
			dependentRoomId10: count.nullish(),
			dependentRoomId11: count.nullish(),
			dependentRoomId12: count.nullish(),
			assignBookingsTo: z
				.looseObject({ type: text.nullish(), roomIdValue: count.nullish() })
				.nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({
			template1: text.nullish(),
			template2: text.nullish(),
			template3: text.nullish(),
			template4: text.nullish(),
			template5: text.nullish(),
			template6: text.nullish(),
			template7: text.nullish(),
			template8: text.nullish(),
		})
		.nullish(),
	texts: z
		.array(
			z.looseObject({
				language: text.nullish(),
				displayName: text.nullish(),
				accommodationType: text.nullish(),
				roomDescription: text.nullish(),
				auxiliary: text.nullish(),
				marketing: text.nullish(),
				contentHeadline: text.nullish(),
				contentDescription: text.nullish(),
			}),
		)
		.nullish(),
	unitAllocation: text.nullish(),
	unallocatedUnit: z
		.looseObject({
			name: text.nullish(),
			name2: text.nullish(),
			name3: text.nullish(),
			name4: text.nullish(),
			name5: text.nullish(),
			name6: text.nullish(),
			name7: text.nullish(),
			name8: text.nullish(),
		})
		.nullish(),
	units: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				name2: text.nullish(),
				name3: text.nullish(),
				name4: text.nullish(),
				name5: text.nullish(),
				name6: text.nullish(),
				name7: text.nullish(),
				name8: text.nullish(),
				statusColor: text.nullish(),
				statusText: text.nullish(),
				note: text.nullish(),
			}),
		)
		.nullish(),
	offers: z.array(offerReply).nullish(),
	featureCodes: z.array(z.array(text)).nullish(),
	priceRules: z.array(priceRulesReply).nullish(),
});
const propertyReply = z.looseObject({
	account: z
		.looseObject({
			ownerId: text.nullish(),
			unitStatuses: z
				.array(z.looseObject({ text: text.nullish(), color: text.nullish() }))
				.nullish(),
		})
		.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	propertyType: text.nullish(),
	currency: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: text.nullish(),
	postcode: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	email: text.nullish(),
	web: text.nullish(),
	contactFirstName: text.nullish(),
	contactLastName: text.nullish(),
	checkInStart: text.nullish(),
	checkInEnd: text.nullish(),
	checkOutEnd: text.nullish(),
	offerType: text.nullish(),
	sellPriority: count.nullish(),
	controlPriority: count.nullish(),
	bookingPageMultiplier: text.nullish(),
	permit: text.nullish(),
	roomChargeDisplay: text.nullish(),
	templates: z
		.looseObject({
			template1: text.nullish(),
			template2: text.nullish(),
			template3: text.nullish(),
			template4: text.nullish(),
			template5: text.nullish(),
			template6: text.nullish(),
			template7: text.nullish(),
			template8: text.nullish(),
		})
		.nullish(),
	bookingRules: z
		.looseObject({
			bookingType: text.nullish(),
			bookingNearTypeDays: count.nullish(),
			bookingNearType: text.nullish(),
			bookingExceptionalType: text.nullish(),
			bookingExceptionalTypeStart: text.nullish(),
			bookingExceptionalTypeEnd: text.nullish(),
			bookingCutOffHour: count.nullish(),
			dailyPriceStrategy: text.nullish(),
			dailyPriceType: text.nullish(),
			vatRatePercentage: count.nullish(),
			priceRounding: text.nullish(),
			allowGuestCancellation: z
				.looseObject({
					type: text.nullish(),
					daysBeforeArrivalValue: count.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	paymentCollection: z
		.looseObject({
			depositNonPayment: text.nullish(),
			depositPayment1: z
				.looseObject({
					fixedAmount: count
						.nullish()
						.describe('In whole units of the currency, so 450 is 450.00'),
					variableAmount: z
						.looseObject({
							type: text.nullish(),
							percentageValue: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			depositPayment2: z
				.looseObject({
					fixedAmount: count
						.nullish()
						.describe('In whole units of the currency, so 450 is 450.00'),
					variableAmount: z
						.looseObject({
							type: text.nullish(),
							percentageValue: count.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	paymentGateways: z
		.looseObject({
			stripe: z
				.looseObject({
					type: text.nullish(),
					priority: count.nullish(),
					saveAllCards: flag.nullish(),
					capture: flag.nullish(),
					checkoutVersion: text.nullish(),
					paymentDescription: text.nullish(),
				})
				.nullish(),
			asiapay: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			authorizenet: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			bitpay: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			borgun: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			creditCard: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			customGateway: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			globalPayments1: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			globalPayments2: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			offlinePayment: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			paymill: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
			paypal: z
				.looseObject({ type: text.nullish(), priority: count.nullish() })
				.nullish(),
		})
		.nullish(),
	cardSettings: z
		.looseObject({
			cardRequireCVV: flag.nullish(),
			cardAcceptAmex: flag.nullish(),
			cardAcceptDiners: flag.nullish(),
			cardAcceptDiscover: flag.nullish(),
			cardAcceptEnroute: flag.nullish(),
			cardAcceptJcb: flag.nullish(),
			cardAcceptMaestro: flag.nullish(),
			cardAcceptMaster: flag.nullish(),
			cardAcceptUnionpay: flag.nullish(),
			cardAcceptVisa: flag.nullish(),
			cardAcceptVoyager: flag.nullish(),
		})
		.nullish(),
	groupKeywords: z.array(text).nullish(),
	oneTimeVouchers: z
		.array(z.looseObject({ phrase: text.nullish(), discount: count.nullish() }))
		.nullish(),
	discountVouchers: z
		.array(
			z.looseObject({
				number: count.nullish(),
				phrase: text.nullish(),
				discount: count.nullish(),
				type: text.nullish(),
			}),
		)
		.nullish(),
	featureCodes: z.array(z.array(text)).nullish(),
	texts: z
		.array(
			z.looseObject({
				language: text.nullish(),
				houseRules: text.nullish(),
				directions: text.nullish(),
				headline: text.nullish(),
				propertyDescription: text.nullish(),
				propertyDescription1: text.nullish(),
				propertyDescription2: text.nullish(),
				propertyDescriptionBookingPage1: text.nullish(),
				propertyDescriptionBookingPage2: text.nullish(),
				guestDetailsHeader: text.nullish(),
				guestEnquiryHeader: text.nullish(),
				confirmBookingButtonMessage: text.nullish(),
				roomNotAvailableMessage: text.nullish(),
				roomNoPriceMessage: text.nullish(),
				noRoomsAvailableMessage: text.nullish(),
				generalPolicy: text.nullish(),
				cancellationPolicy: text.nullish(),
				locationDescription: text.nullish(),
				customQuestion1: text.nullish(),
				customQuestion2: text.nullish(),
				customQuestion3: text.nullish(),
				customQuestion4: text.nullish(),
				customQuestion5: text.nullish(),
				customQuestion6: text.nullish(),
				customQuestion7: text.nullish(),
				customQuestion8: text.nullish(),
				customQuestion9: text.nullish(),
				customQuestion10: text.nullish(),
				upsellItemName1: text.nullish(),
				upsellItemName2: text.nullish(),
				upsellItemName3: text.nullish(),
				upsellItemName4: text.nullish(),
				upsellItemName5: text.nullish(),
				upsellItemName6: text.nullish(),
				upsellItemName7: text.nullish(),
				upsellItemName8: text.nullish(),
				upsellItemName9: text.nullish(),
				upsellItemName10: text.nullish(),
				upsellItemName11: text.nullish(),
				upsellItemName12: text.nullish(),
				upsellItemName13: text.nullish(),
				upsellItemName14: text.nullish(),
				upsellItemName15: text.nullish(),
				upsellItemName16: text.nullish(),
				upsellItemName17: text.nullish(),
				upsellItemName18: text.nullish(),
				upsellItemName19: text.nullish(),
				upsellItemName20: text.nullish(),
				upsellItemDescription1: text.nullish(),
				upsellItemDescription2: text.nullish(),
				upsellItemDescription3: text.nullish(),
				upsellItemDescription4: text.nullish(),
				upsellItemDescription5: text.nullish(),
				upsellItemDescription6: text.nullish(),
				upsellItemDescription7: text.nullish(),
				upsellItemDescription8: text.nullish(),
				upsellItemDescription9: text.nullish(),
				upsellItemDescription10: text.nullish(),
				upsellItemDescription11: text.nullish(),
				upsellItemDescription12: text.nullish(),
				upsellItemDescription13: text.nullish(),
				upsellItemDescription14: text.nullish(),
				upsellItemDescription15: text.nullish(),
				upsellItemDescription16: text.nullish(),
				upsellItemDescription17: text.nullish(),
				upsellItemDescription18: text.nullish(),
				upsellItemDescription19: text.nullish(),
				upsellItemDescription20: text.nullish(),
				offerName1: text.nullish(),
				offerName2: text.nullish(),
				offerName3: text.nullish(),
				offerName4: text.nullish(),
				offerName5: text.nullish(),
				offerName6: text.nullish(),
				offerName7: text.nullish(),
				offerName8: text.nullish(),
				offerName9: text.nullish(),
				offerName10: text.nullish(),
				offerName11: text.nullish(),
				offerName12: text.nullish(),
				offerName13: text.nullish(),
				offerName14: text.nullish(),
				offerName15: text.nullish(),
				offerName16: text.nullish(),
				offerDescription1: text.nullish(),
				offerDescription2: text.nullish(),
				offerDescription3: text.nullish(),
				offerDescription4: text.nullish(),
				offerDescription5: text.nullish(),
				offerDescription6: text.nullish(),
				offerDescription7: text.nullish(),
				offerDescription8: text.nullish(),
				offerDescription9: text.nullish(),
				offerDescription10: text.nullish(),
				offerDescription11: text.nullish(),
				offerDescription12: text.nullish(),
				offerDescription13: text.nullish(),
				offerDescription14: text.nullish(),
				offerDescription15: text.nullish(),
				offerDescription16: text.nullish(),
				offerMoreDetail1: text.nullish(),
				offerMoreDetail2: text.nullish(),
				offerMoreDetail3: text.nullish(),
				offerMoreDetail4: text.nullish(),
				offerMoreDetail5: text.nullish(),
				offerMoreDetail6: text.nullish(),
				offerMoreDetail7: text.nullish(),
				offerMoreDetail8: text.nullish(),
				offerMoreDetail9: text.nullish(),
				offerMoreDetail10: text.nullish(),
				offerMoreDetail11: text.nullish(),
				offerMoreDetail12: text.nullish(),
				offerMoreDetail13: text.nullish(),
				offerMoreDetail14: text.nullish(),
				offerMoreDetail15: text.nullish(),
				offerMoreDetail16: text.nullish(),
				offerMarketing1: text.nullish(),
				offerMarketing2: text.nullish(),
				offerMarketing3: text.nullish(),
				offerMarketing4: text.nullish(),
				offerMarketing5: text.nullish(),
				offerMarketing6: text.nullish(),
				offerMarketing7: text.nullish(),
				offerMarketing8: text.nullish(),
				offerMarketing9: text.nullish(),
				offerMarketing10: text.nullish(),
				offerMarketing11: text.nullish(),
				offerMarketing12: text.nullish(),
				offerMarketing13: text.nullish(),
				offerMarketing14: text.nullish(),
				offerMarketing15: text.nullish(),
				offerMarketing16: text.nullish(),
			}),
		)
		.nullish(),
	offers: z.array(offerReply).nullish(),
	roomTypes: z.array(roomReply).nullish(),
	upsellItems: z
		.array(
			z.looseObject({
				index: count.nullish(),
				enable: flag.nullish(),
				type: text.nullish(),
				amount: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				per: text.nullish(),
				period: text.nullish(),
				vat: count.nullish(),
			}),
		)
		.nullish(),
	bookingQuestions: z
		.looseObject({
			guestTitle: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestFirstName: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestLastName: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestEmail: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestPhone: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestMobile: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestFax: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestCompany: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestAddress: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestCity: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestState: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestPostcode: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestCountryText: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestCountrySelect: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestArrivalTime: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			guestComments: z
				.looseObject({ order: count.nullish(), usage: text.nullish() })
				.nullish(),
			customQuestion1: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion2: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion3: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion4: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion5: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion6: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion7: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion8: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion9: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			customQuestion10: z
				.looseObject({
					order: count.nullish(),
					usage: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	webhooks: z
		.looseObject({
			version: text.nullish(),
			url: text.nullish(),
			additionalData: text.nullish(),
			customHeader: text.nullish(),
		})
		.nullish(),
});
const airbnbSettingsGetReply = z.looseObject({
	channel: text.nullish(),
	properties: z
		.array(
			z.looseObject({
				airbnbUserId: text.nullish(),
				id: text.nullish(),
				multiplier: z.union([z.number(), z.string()]).nullish(),
				currency: text.nullish(),
				inquiryAndRequests: text.nullish(),
				invoiceeId: text.nullish(),
				roomTypes: z
					.array(
						z.looseObject({
							id: text.nullish(),
							publish: flag.nullish(),
							propertyTypeGroup: text.nullish(),
							listingType: text.nullish(),
							updateAddress: flag.nullish(),
							bathroomShared: text.nullish(),
							commonSpacesShared: text.nullish(),
							checkinType: text.nullish(),
							checkinInstructions: text.nullish(),
							houseManual: text.nullish(),
							instantBook: text.nullish(),
							preBookingMessage: text.nullish(),
							cancellationPolicy: text.nullish(),
							priceStrategy: text.nullish(),
							guestsIncluded: count.nullish(),
							extraPersonPrice: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							datesWithNoPrice: text.nullish(),
							'2DayDiscountPercent': count.nullish(),
							'3DayDiscountPercent': count.nullish(),
							'4DayDiscountPercent': count.nullish(),
							'5DayDiscountPercent': count.nullish(),
							'6DayDiscountPercent': count.nullish(),
							'7DayDiscountPercent': count.nullish(),
							'14DayDiscountPercent': count.nullish(),
							'21DayDiscountPercent': count.nullish(),
							'28DayDiscountPercent': count.nullish(),
							maxDaysInAdvance: count.nullish(),
							advanceNoticeHours: count.nullish(),
							allowAdvanceNoticeRequests: flag.nullish(),
							earlyBirdDaysToCheckin: count.nullish(),
							earlyBirdDiscountPercent: count.nullish(),
							lastMinuteDaysToCheckin: count.nullish(),
							lastMinuteDiscountPercent: count.nullish(),
							nonRefundableDiscountPercent: count.nullish(),
							custom: z.array(text).nullish(),
							allowMultiLanguage: flag.nullish(),
							texts: z
								.array(
									z.looseObject({
										language: open.nullish(),
										name: open.nullish(),
										description: open.nullish(),
										space: open.nullish(),
										guestAccess: open.nullish(),
										guestInteraction: open.nullish(),
										neighborhoodOverview: open.nullish(),
										gettingAround: open.nullish(),
										otherThingsToNote: open.nullish(),
									}),
								)
								.nullish(),
							enabled: flag.nullish(),
							airbnbListingId: text.nullish(),
							connect: text.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const vrboSettingsPostReply = z.looseObject({
	channel: text.nullish(),
	currency: text.nullish(),
	properties: z
		.array(
			z.looseObject({
				id: text.nullish(),
				multiplier: count.nullish(),
				invoiceeId: text.nullish(),
				defaultLanguage: text.nullish(),
				showExactLanguage: flag.nullish(),
				ownerListingStory: text.nullish(),
				uniqueBenefits: text.nullish(),
				whyPurchased: text.nullish(),
				yearPurchased: text.nullish(),
				acceptedPaymentType: text.nullish(),
				paymentInvoiceDescription: text.nullish(),
				paymentSchedule: text.nullish(),
				merchantName: text.nullish(),
				roomTypes: z
					.array(
						z.looseObject({
							id: text.nullish(),
							syncronise: flag.nullish(),
							name: text.nullish(),
							priceStrategy: text.nullish(),
							guestsIncluded: count.nullish(),
							extraPersonPrice: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							'2DayDiscountPercent': count.nullish(),
							'3DayDiscountPercent': count.nullish(),
							'4DayDiscountPercent': count.nullish(),
							'5DayDiscountPercent': count.nullish(),
							'6DayDiscountPercent': count.nullish(),
							'7DayDiscountPercent': count.nullish(),
							'14DayDiscountPercent': count.nullish(),
							'21DayDiscountPercent': count.nullish(),
							'28DayDiscountPercent': count.nullish(),
							cancellationPolicy: text.nullish(),
							custom: z.array(text).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const iCalExportSettingsGetReply = z.looseObject({
	channel: text.nullish(),
	properties: z
		.array(
			z.looseObject({
				id: text.nullish(),
				seed: text.nullish(),
				iCalSumamry: text.nullish(),
				iCalPropertyDescription: text.nullish(),
				roomTypes: z
					.array(
						z.looseObject({
							id: text.nullish(),
							iCalRoomDescription: text.nullish(),
							export: text.nullish(),
							iCalUri: text.nullish(),
							propertyDescriptionICalUri: text.nullish(),
							roomDescriptionICalUri: text.nullish(),
							propertyAndRoomDescriptionICalUri: text.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const iCalImportSettingsGetReply = z.looseObject({
	channel: text.nullish(),
	properties: z
		.array(
			z.looseObject({
				id: text.nullish(),
				modificationNotification: text.nullish(),
				roomTypes: z
					.array(
						z.looseObject({
							id: text.nullish(),
							iCalUri1: text.nullish(),
							iCalUri2: text.nullish(),
							iCalUri3: text.nullish(),
							ignoreContaining1: text.nullish(),
							ignoreContaining2: text.nullish(),
							ignoreContaining3: text.nullish(),
							import1: text.nullish(),
							import2: text.nullish(),
							import3: text.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const airbnbListingReply = z.looseObject({
	roomId: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	airbnbListing: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			property_type_category: text.nullish(),
			room_type_category: text.nullish(),
			bedrooms: count.nullish(),
			bathrooms: count.nullish(),
			beds: count.nullish(),
			check_in_option: z.looseObject({ category: text.nullish() }).nullish(),
			has_availability: flag.nullish(),
			street: text.nullish(),
			city: text.nullish(),
			state: text.nullish(),
			zipcode: text.nullish(),
			country_code: text.nullish(),
			lat: count.nullish(),
			lng: count.nullish(),
			directions: text.nullish(),
			person_capacity: count.nullish(),
			synchronization_category: text.nullish(),
			listing_nickname: text.nullish(),
			tier: text.nullish(),
			display_exact_location_to_guest: flag.nullish(),
			house_manual: text.nullish(),
			amenities: z
				.array(
					z.looseObject({
						AMENITY_NAME: z
							.looseObject({
								instruction: text.nullish(),
								is_present: flag.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			rate_plan_enabled: flag.nullish(),
		})
		.nullish(),
});
const airbnbReviewReply = z.looseObject({
	id: text.nullish(),
	category_ratings: z
		.array(
			z.looseObject({
				category: text.nullish(),
				comment: text.nullish(),
				rating: count.nullish(),
				review_category_tags: z.array(text).nullish(),
			}),
		)
		.nullish(),
	expires_at: count.nullish(),
	first_completed_at: text.nullish(),
	hidden: flag.nullish(),
	overall_rating: count.nullish(),
	private_feedback: text.nullish(),
	public_review: text.nullish(),
	responded_at: text.nullish(),
	reviewee_id: text.nullish(),
	reviewee_response: text.nullish(),
	reviewee_role: text.nullish(),
	reviewer_id: text.nullish(),
	reviewer_role: text.nullish(),
	submitted: flag.nullish(),
	submitted_at: text.nullish(),
});
const bookingReviewReply = z.looseObject({
	review_id: text.nullish(),
	created_timestamp: text.nullish(),
	last_change_timestamp: text.nullish(),
	content: z
		.looseObject({
			language_code: text.nullish(),
			headline: text.nullish(),
			positive: text.nullish(),
			negative: text.nullish(),
		})
		.nullish(),
	reservation_id: text.nullish(),
	scoring: z
		.looseObject({
			review_score: count.nullish(),
			clean: count.nullish(),
			facilities: count.nullish(),
			location: count.nullish(),
			services: count.nullish(),
			staff: count.nullish(),
			value: count.nullish(),
		})
		.nullish(),
	reviewer: z
		.looseObject({
			country_code: text.nullish(),
			name: text.nullish(),
			is_genius: flag.nullish(),
		})
		.nullish(),
	reply: z
		.looseObject({
			text: text.nullish(),
			last_change_timestamp: text.nullish(),
		})
		.nullish(),
});
const stripePaymentMethodReply = z.looseObject({
	stripePaymentMethod: z
		.looseObject({
			id: text.nullish(),
			object: text.nullish(),
			billing_details: z
				.looseObject({
					address: z
						.looseObject({
							city: text.nullish(),
							country: text.nullish(),
							line1: text.nullish(),
							line2: text.nullish(),
							postal_code: text.nullish(),
							state: text.nullish(),
						})
						.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const stripeChargeReply = z.looseObject({
	stripeCharge: z
		.looseObject({
			id: text.nullish(),
			object: text.nullish(),
			amount: count
				.nullish()
				.describe(
					'In the smallest unit of the currency, so 20000 is 200.00 EUR',
				),
			amount_captured: count
				.nullish()
				.describe(
					'In the smallest unit of the currency, so 20000 is 200.00 EUR',
				),
			amount_refunded: count
				.nullish()
				.describe(
					'In the smallest unit of the currency, so 20000 is 200.00 EUR',
				),
			billing_details: z
				.looseObject({
					address: z
						.looseObject({
							city: text.nullish(),
							country: text.nullish(),
							line1: text.nullish(),
							line2: text.nullish(),
							postal_code: text.nullish(),
							state: text.nullish(),
						})
						.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					phone: text.nullish(),
				})
				.nullish(),
			currency: text.nullish(),
			paid: flag.nullish(),
			payment_intent: text.nullish(),
			payment_method: text.nullish(),
		})
		.nullish(),
});

export const beds24EndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'bookings.list': z.strictObject({
		filter: z
			.enum(['arrivals', 'departures', 'new', 'current'])
			.optional()
			.describe(
				"arrivals - returns bookings arriving today departures - confirmed, new and request bookings departing today new - returns bookings created in the past 24 hours current - returns bookings with a check-in before or on today and a check out after or on today By default, filters will only return bookings with a status of of confirmed, new or request. All dates are in the property's time zone.",
			),
		propertyId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Multiple propertyIds can be included'),
		roomId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Multiple roomIds can be included'),
		id: z
			.array(id)
			.min(1)
			.optional()
			.describe('The booking ID. Multiple ids can be included.'),
		masterId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Multiple masterIds can be included'),
		apiReference: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Multiple apiReferences can be included'),
		channel: z
			.enum([
				'agoda',
				'airbnb',
				'asiatravel',
				'atraveode',
				'booking',
				'bookingpage',
				'despegar',
				'direct',
				'edreamsodigeo',
				'expedia',
				'feratel',
				'goibibo',
				'hometogo',
				'hostelworld',
				'hotelbeds',
				'hrs',
				'jomres',
				'marriott',
				'ostrovokru',
				'ota',
				'tiket',
				'tomastravel',
				'traveloka',
				'travia',
				'traum',
				'trip',
				'tripadvisorrentals',
				'vacationstay',
				'vrbo',
				'airbnbical',
				'bedandbreakfasteu',
				'bedandbreakfastnl',
				'bookeasycomau',
				'bookitconz',
				'flipkey',
				'googlecal',
				'googleads',
				'guestlinkcouk',
				'holidaylettingscouk',
				'hostelinternational',
				'hostelsclub',
				'housetripcom',
				'icalimport1',
				'icalimport2',
				'icalimport3',
				'lastminute',
				'nzaa',
				'reserva',
				'rezintelnet',
				'tablethotels',
				'traumferienwohnungen',
				'trivagocom',
				'visitscotlandcom',
				'vrboical',
				'webroomsconz',
			])
			.optional()
			.describe('The channel'),
		arrival: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an arrival date matching this.'),
		arrivalFrom: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an arrival date after this.'),
		arrivalTo: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an arrival date before this.'),
		departure: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an departure date matching this.'),
		departureFrom: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an departure date after this.'),
		departureTo: z.iso
			.date()
			.optional()
			.describe('Gets bookings with an departure date before this.'),
		bookingTimeFrom: z.iso
			.datetime({ local: true })
			.optional()
			.describe(
				'Gets bookings with a booking time after this. Such as 2027-01-15T08:00:00, in UTC',
			),
		bookingTimeTo: z.iso
			.datetime({ local: true })
			.optional()
			.describe(
				'Gets bookings with a booking time before this. Such as 2027-01-15T08:00:00, in UTC',
			),
		modifiedFrom: z.iso
			.datetime({ local: true })
			.optional()
			.describe(
				'Gets bookings with a modified datetime after this. When bookings are created their modified time will be set to their created time.. In UTC, such as 2027-01-15T08:00:00',
			),
		modifiedTo: z.iso
			.datetime({ local: true })
			.optional()
			.describe(
				'Gets bookings with a modified datetime before this. When bookings are created their modified time will be set to their created time.. In UTC, such as 2027-01-15T08:00:00',
			),
		searchString: z
			.string()
			.optional()
			.describe(
				'Gets bookings where the guest name, email, apiref or bookingId fields match this parameter.',
			),
		includeInvoiceItems: z.boolean().optional(),
		includeInfoItems: z.boolean().optional(),
		includeGuests: z
			.boolean()
			.optional()
			.describe('Guest data requires the bookings-personal scope'),
		includeBookingGroup: z
			.boolean()
			.optional()
			.describe(
				'Returns the bookingGroup field, which contains IDs of other bookings in the booking group',
			),
		status: z
			.array(
				z.enum([
					'confirmed',
					'request',
					'new',
					'cancelled',
					'black',
					'inquiry',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Will default to "confirmed", "request", "new", "black" and "inquiry" if not specified',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'bookings.create': z
		.strictObject({
			bookings: z
				.array(
					z.strictObject({
						masterId: id
							.nullable()
							.optional()
							.describe(
								"The ID of the booking group's master booking. If set to null then the booking is not in a group. Can be changed to add/remove the booking to a group.",
							),
						roomId: id,
						unitId: id.optional(),
						roomQty: z.number().int().optional(),
						status: z
							.enum([
								'confirmed',
								'request',
								'new',
								'cancelled',
								'black',
								'inquiry',
							])
							.optional(),
						arrival: z.iso.date(),
						departure: z.iso.date(),
						numAdult: z.number().int().min(0).max(99).optional(),
						numChild: z.number().int().min(0).max(99).optional(),
						title: z.string().optional(),
						firstName: z.string().optional(),
						lastName: z.string().optional(),
						email: z.string().optional(),
						phone: z.union([z.string(), z.number()]).optional(),
						mobile: z.union([z.string(), z.number()]).optional(),
						fax: z.union([z.string(), z.number()]).optional(),
						company: z.string().optional(),
						address: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
						postcode: z.union([z.string(), z.number()]).optional(),
						country: z.string().optional().describe('Free text country field'),
						country2: z
							.string()
							.nullable()
							.optional()
							.describe('2 letter country selector'),
						arrivalTime: z.string().optional(),
						voucher: z.string().optional(),
						comments: z.string().optional(),
						notes: z.string().optional(),
						message: z.string().optional(),
						groupNote: z.string().nullable().optional(),
						custom1: z.string().optional(),
						custom2: z.string().optional(),
						custom3: z.string().optional(),
						custom4: z.string().optional(),
						custom5: z.string().optional(),
						custom6: z.string().optional(),
						custom7: z.string().optional(),
						custom8: z.string().optional(),
						custom9: z.string().optional(),
						custom10: z.string().optional(),
						flagColor: z
							.string()
							.regex(
								/^([0-9a-f]{6})?$/i,
								'Use six hexadecimal digits, or an empty text',
							)
							.optional()
							.describe(
								'Must be a 6 character hexadecimal color or an empty string.',
							),
						flagText: z.string().optional(),
						lang: z
							.string()
							.optional()
							.describe('Language of the guest, such as en or de'),
						price: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe(
								'Total price. Beds24 does not calculate it for bookings made through the API',
							),
						deposit: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						tax: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						commission: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						refererEditable: z.string().optional(),
						rateDescription: z.string().optional(),
						invoiceeId: id.nullable().optional(),
						stripeToken: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Token of a card that Stripe has collected. It lets the owner charge the card in Beds24',
							),
						pcibookingToken: z
							.string()
							.nullable()
							.optional()
							.describe('Token of a card that PCI Booking has stored'),
						apiMessage: z.string().optional(),
						invoiceItems: z
							.array(
								z.strictObject({
									type: z.enum(['charge', 'payment']),
									invoiceeId: id.nullable().optional(),
									description: z.string().optional(),
									status: z.string().optional(),
									qty: z.number().int().optional().describe('Can be negative'),
									amount: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									vatRate: z.number().min(0).max(99.9).optional(),
								}),
							)
							.optional()
							.describe('Charges and payments on the invoice'),
						infoItems: z
							.array(
								z.strictObject({
									code: z
										.string()
										.optional()
										.describe('Name of the info item, in capitals by custom'),
									text: z.string().optional().describe('Its text'),
								}),
							)
							.optional()
							.describe('Info items'),
						actions: z
							.strictObject({
								notifyGuest: z
									.boolean()
									.optional()
									.describe(
										'Any bookings - Send guest an email booking confirmation',
									),
								notifyHost: z
									.boolean()
									.optional()
									.describe(
										'New bookings only - Send host an email booking confirmation.',
									),
								assignBooking: z
									.boolean()
									.optional()
									.describe(
										'New bookings only - Use room dependency settings to assign booking to a different room type or the first free unit within the room type.',
									),
								checkAvailability: z
									.boolean()
									.optional()
									.describe(
										'New bookings only - Do not save the booking if room has no availability.',
									),
								makeGroup: z
									.boolean()
									.optional()
									.describe(
										'New bookings only - Puts all bookings with this action set to true into a group booking',
									),
								autoInvoiceItemCharge: z
									.boolean()
									.optional()
									.describe(
										'New bookings only - If a price is provided, but no invoice charges, this option will create a charge using the price value and the default description.',
									),
								allowWebhooks: z
									.boolean()
									.optional()
									.describe(
										'Any bookings - Allow the booking to trigger webhooks if a change to the booking is made which affects availability. Changes to the status, arrival, departure, roomId, unitId or roomQty will trigger a webhook if this action is set, but a change to e.g. the lastname field will not trigger a webhook.',
									),
							})
							.optional()
							.describe('What else to do'),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Bookings to make'),
		})
		.refine(
			(value) => value.bookings.every((item) => item.arrival < item.departure),
			'departure has to come after arrival',
		),
	'bookings.update': z
		.strictObject({
			bookings: z
				.array(
					z.strictObject({
						title: z.string().optional(),
						firstName: z.string().optional(),
						lastName: z.string().optional(),
						email: z.string().optional(),
						phone: z.union([z.string(), z.number()]).optional(),
						mobile: z.union([z.string(), z.number()]).optional(),
						fax: z.union([z.string(), z.number()]).optional(),
						company: z.string().optional(),
						address: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
						postcode: z.union([z.string(), z.number()]).optional(),
						country: z.string().optional().describe('Free text country field'),
						country2: z
							.string()
							.nullable()
							.optional()
							.describe('2 letter country selector'),
						arrivalTime: z.string().optional(),
						voucher: z.string().optional(),
						comments: z.string().optional(),
						notes: z.string().optional(),
						message: z.string().optional(),
						groupNote: z.string().nullable().optional(),
						custom1: z.string().optional(),
						custom2: z.string().optional(),
						custom3: z.string().optional(),
						custom4: z.string().optional(),
						custom5: z.string().optional(),
						custom6: z.string().optional(),
						custom7: z.string().optional(),
						custom8: z.string().optional(),
						custom9: z.string().optional(),
						custom10: z.string().optional(),
						flagColor: z
							.string()
							.regex(
								/^([0-9a-f]{6})?$/i,
								'Use six hexadecimal digits, or an empty text',
							)
							.optional()
							.describe(
								'Must be a 6 character hexadecimal color or an empty string.',
							),
						flagText: z.string().optional(),
						lang: z
							.string()
							.optional()
							.describe('Language of the guest, such as en or de'),
						refererEditable: z.string().optional(),
						id: id.describe('Booking id'),
						infoItems: z
							.array(
								z.strictObject({
									id: id
										.optional()
										.describe(
											'Id of an info item that exists. Without it, one is added',
										),
									code: z
										.string()
										.optional()
										.describe('Name of the info item, in capitals by custom'),
									text: z.string().optional().describe('Its text'),
								}),
							)
							.optional()
							.describe('Info items to add or change'),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Bookings to change'),
		})
		.refine(
			(value) =>
				value.bookings.every(
					(item) =>
						Object.values(item).filter((field) => field !== undefined).length >
						1,
				),
			'Give at least one value to change for each id',
		)
		.refine(
			(value) =>
				value.bookings.every(({ infoItems }) =>
					(infoItems ?? []).every(
						(item) => item.code !== undefined || item.text !== undefined,
					),
				),
			'An info item needs a code or text: with only an id, Beds24 deletes it',
		),
	'bookings.changeStay': z
		.strictObject({
			bookings: z
				.array(
					z.strictObject({
						masterId: id
							.nullable()
							.optional()
							.describe(
								"The ID of the booking group's master booking. If set to null then the booking is not in a group. Can be changed to add/remove the booking to a group.",
							),
						roomId: id.optional(),
						unitId: id.optional(),
						roomQty: z.number().int().optional(),
						status: z
							.enum([
								'confirmed',
								'request',
								'new',
								'cancelled',
								'black',
								'inquiry',
							])
							.optional(),
						arrival: z.iso.date().optional(),
						departure: z.iso.date().optional(),
						numAdult: z.number().int().min(0).max(99).optional(),
						numChild: z.number().int().min(0).max(99).optional(),
						price: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe(
								'Total price. Beds24 does not calculate it for bookings made through the API',
							),
						deposit: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						tax: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						commission: z
							.number()
							.min(0)
							.max(99999999.99)
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						rateDescription: z.string().optional(),
						invoiceeId: id.nullable().optional(),
						stripeToken: z
							.string()
							.nullable()
							.optional()
							.describe(
								'Token of a card that Stripe has collected. It lets the owner charge the card in Beds24',
							),
						pcibookingToken: z
							.string()
							.nullable()
							.optional()
							.describe('Token of a card that PCI Booking has stored'),
						id: id.describe('Booking id'),
						invoiceItems: z
							.array(
								z.strictObject({
									id: id
										.optional()
										.describe(
											'Id of a line that exists. With only an id, the line is deleted. Without an id, a line is added',
										),
									type: z.enum(['charge', 'payment']).optional(),
									invoiceeId: id.nullable().optional(),
									description: z.string().optional(),
									status: z.string().optional(),
									qty: z.number().int().optional().describe('Can be negative'),
									amount: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									vatRate: z.number().min(0).max(99.9).optional(),
								}),
							)
							.optional()
							.describe('Charges and payments to add, change or delete'),
						actions: z
							.strictObject({
								notifyGuest: z
									.boolean()
									.optional()
									.describe(
										'Any bookings - Send guest an email booking confirmation',
									),
								assignInvoiceNumber: z
									.boolean()
									.optional()
									.describe(
										'Existing bookings only - Assign invoice number to the booking without specifying an invoicee.',
									),
								assignInvoiceNumberInvoicee: z
									.number()
									.int()
									.optional()
									.describe(
										'Existing bookings only - Assign invoice number to the booking with a specific invoicee.',
									),
								deleteInvoice: z
									.boolean()
									.optional()
									.describe(
										'Existing bookings only - Delete all existing invoice items. (locked invoices cannot be deleted)',
									),
								allowWebhooks: z
									.boolean()
									.optional()
									.describe(
										'Any bookings - Allow the booking to trigger webhooks if a change to the booking is made which affects availability. Changes to the status, arrival, departure, roomId, unitId or roomQty will trigger a webhook if this action is set, but a change to e.g. the lastname field will not trigger a webhook.',
									),
							})
							.optional()
							.describe('What else to do'),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Bookings to change'),
		})
		.refine(
			(value) =>
				value.bookings.every(
					(item) =>
						Object.values(item).filter((field) => field !== undefined).length >
						1,
				),
			'Give at least one value to change for each id',
		),
	'bookings.deleteInfoItem': z.strictObject({
		bookingId: id.describe('Booking id'),
		infoItemId: id.describe(
			'Info item id, from bookings.list with includeInfoItems',
		),
	}),
	'bookings.delete': z.strictObject({
		id: z
			.array(id)
			.min(1)
			.describe('The booking ID. Multiple ids can be included.'),
	}),
	'messages.list': z.strictObject({
		id: z.array(id).min(1).optional().describe('Message ids'),
		propertyId: z.array(id).min(1).optional(),
		roomId: z.array(id).min(1).optional(),
		bookingId: z.array(id).min(1).optional(),
		masterId: z.array(id).min(1).optional(),
		filter: z.enum(['read', 'unread']).optional(),
		maxAge: z
			.number()
			.int()
			.min(1)
			.max(999)
			.optional()
			.describe(
				'The maximum age (in days) of messages to return. If set to 3, messages from more than 3 days ago will not be included.',
			),
		source: z
			.enum(['host', 'guest', 'internalNote', 'system'])
			.optional()
			.describe(
				'Returns only messages from one side of the conversation. E.g. if set to guest, only messages sent by a guest will be returned, messages sent by a host will be excluded.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'messages.send': z.strictObject({
		bookingId: id.describe('Booking id'),
		message: z.string().describe('Text of the message'),
		attachment: FileInputSchema.optional().describe(
			'A picture, or a PDF for Vrbo. Booking.com takes JPEG and PNG, Airbnb also GIF. A request holds about 1 MB',
		),
	}),
	'messages.addNote': z.strictObject({
		bookingId: id.describe('Booking id'),
		message: z.string().describe('Text of the note'),
	}),
	'messages.setRead': z.strictObject({
		id: id.describe('Message id'),
		read: z.boolean().describe('true marks it as read, false as unread'),
	}),
	'messages.setAllRead': z
		.strictObject({
			messageId: z.array(id).min(1).optional(),
			propertyId: z.array(id).min(1).optional(),
			roomId: z.array(id).min(1).optional(),
			bookingId: z.array(id).min(1).optional(),
			masterId: z.array(id).min(1).optional(),
			read: z.boolean(),
		})
		.refine(
			(value) =>
				value.messageId !== undefined ||
				value.bookingId !== undefined ||
				value.masterId !== undefined ||
				value.roomId !== undefined ||
				value.propertyId !== undefined,
			'Give at least one of messageId, bookingId, masterId, roomId, propertyId',
		),
	'invoices.list': z.strictObject({
		bookingId: z.array(id).min(1).optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'inventory.listOffers': z
		.strictObject({
			propertyId: z.array(id).min(1).optional(),
			roomId: z.array(id).min(1).optional(),
			offerId: z.array(id).min(1).optional(),
			arrival: z.iso.date(),
			departure: z.iso.date(),
			numAdults: z.number().int(),
			numChildren: z.number().int().optional(),
			includeTexts: z
				.array(z.string())
				.min(1)
				.optional()
				.describe(
					'includes descriptive texts in response for specified language. Use 2 character country code: ?includeTexts=en',
				),
			agentCode: z.string().optional(),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
				),
		})
		.refine(
			(value) => value.arrival < value.departure,
			'departure has to come after arrival',
		)
		.refine(
			(value) => value.propertyId !== undefined || value.roomId !== undefined,
			'Give at least one of propertyId, roomId',
		),
	'inventory.listAvailability': z.strictObject({
		roomId: z.array(id).min(1).optional(),
		propertyId: z.array(id).min(1).optional(),
		startDate: z.iso.date().optional(),
		endDate: z.iso
			.date()
			.optional()
			.describe('The last night to be booked (i.e. the day before check-out)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'inventory.listUnitBookings': z.strictObject({
		roomId: z.array(id).min(1).optional(),
		propertyId: z.array(id).min(1).optional(),
		startDate: z.iso.date().optional(),
		endDate: z.iso
			.date()
			.optional()
			.describe('The last night to be booked (i.e. the day before check-out)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'calendar.list': z
		.strictObject({
			startDate: z.iso.date(),
			endDate: z.iso.date(),
			roomId: z
				.array(id)
				.min(1)
				.optional()
				.describe('Multiple roomIds can be included'),
			propertyId: z
				.array(id)
				.min(1)
				.optional()
				.describe('Multiple propertyIds can be included'),
			includeNumAvail: z
				.boolean()
				.optional()
				.describe('Include the numAvail field in the response'),
			includeMinStay: z
				.boolean()
				.optional()
				.describe('Include the minStay field in the response'),
			includeMaxStay: z
				.boolean()
				.optional()
				.describe('Include the maxStay field in the response'),
			includeMultiplier: z
				.boolean()
				.optional()
				.describe('Include the multiplier field in the response'),
			includeOverride: z
				.boolean()
				.optional()
				.describe('Include the override fields in the response'),
			includePrices: z
				.boolean()
				.optional()
				.describe('Include the price fields in the response'),
			includeLinkedPrices: z
				.boolean()
				.optional()
				.describe('Include the linkedPrice fields in the response'),
			includeChannels: z
				.boolean()
				.optional()
				.describe('Includes channel specific information in the response'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
				),
		})
		.refine(
			(value) => value.startDate <= value.endDate,
			'endDate comes before startDate',
		),
	'calendar.update': z
		.strictObject({
			rooms: z
				.array(
					z.strictObject({
						roomId: id.describe('Room id, from properties.list'),
						calendar: z
							.array(
								z.strictObject({
									from: z.iso.date(),
									to: z.iso.date(),
									numAvail: z
										.number()
										.int()
										.nullable()
										.optional()
										.describe(
											'Note that this may be negative in some circumstances, such as if a room is overbooked. If you change override from blackout to none without setting numAvail, numAvail will change to the maximum possible',
										),
									minStay: z
										.number()
										.int()
										.min(1)
										.max(365)
										.nullable()
										.optional(),
									maxStay: z
										.number()
										.int()
										.min(1)
										.max(364)
										.nullable()
										.optional(),
									multiplier: z
										.number()
										.min(0.1)
										.max(100)
										.nullable()
										.optional()
										.describe(
											'Factor for the prices. Beds24 gives 1 as its default and does not say whether a range sent without it goes back to 1, so read calendar.list with includeMultiplier and send it again',
										),
									override: z
										.enum([
											'none',
											'blackout',
											'exception',
											'noCheckIn',
											'noCheckOut',
											'noCheckInOrCheckOut',
										])
										.nullable()
										.optional()
										.describe(
											'If you change override from blackout to none without setting numAvail, numAvail will change to the maximum possible',
										),
									price1: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price2: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price3: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price4: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price5: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price6: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price7: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price8: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price9: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price10: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price11: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price12: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price13: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price14: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price15: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									price16: z
										.number()
										.nullable()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									channels: z
										.record(
											z.string(),
											z.strictObject({
												maxBookings: open.nullable().optional(),
											}),
										)
										.optional()
										.describe(
											'Most bookings to take from a channel, by its name, such as airbnb or booking. null removes the limit',
										),
								}),
							)
							.min(1)
							.max(1000)
							.describe('Ranges of days with their new values'),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Rooms to change'),
		})
		.refine(
			(value) =>
				value.rooms.every(({ calendar }) =>
					calendar.every(
						(range) =>
							range.from <= range.to &&
							Object.values(range).filter((field) => field !== undefined)
								.length > 2,
					),
				),
			'Each range needs a last day on or after the first, and at least one value',
		),
	'fixedPrices.list': z.strictObject({
		id: z
			.array(id)
			.min(1)
			.optional()
			.describe('The ID of the fixed price, multiple can be included'),
		roomId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Multiple roomIds can be included'),
		propertyId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Multiple propertyIds can be included'),
		includeRateCodes: z.boolean().optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'fixedPrices.create': z.strictObject({
		fixedPrices: z
			.array(
				z.strictObject({
					roomId: id,
					propertyId: id.optional(),
					offerId: id.optional(),
					firstNight: z.iso.date().optional(),
					lastNight: z.iso.date().optional(),
					name: z.string().optional(),
					minNights: z.number().int().min(0).max(99).optional(),
					maxNights: z.number().int().min(1).max(365).optional(),
					minAdvance: z.number().int().min(0).max(999).optional(),
					maxAdvance: z.number().int().min(0).max(999).optional(),
					strategy: z
						.enum(['default', 'noLowerPriceOrShorterStays', 'noOtherPrices'])
						.optional(),
					restrictionStrategy: z
						.enum(['stayThrough', 'arrival', 'gapFill'])
						.optional(),
					bookingType: z
						.enum([
							'default',
							'requestWithManualConfirmation',
							'requestWithCreditCard',
							'confirmedWithCreditCard',
							'confirmedWithDepositCollection1',
							'confirmedWithDepositCollection2',
						])
						.optional(),
					allowEnquiry: z.boolean().optional(),
					allowMultiplier: z.boolean().optional(),
					pricesPerNights: z.number().int().min(1).max(31).optional(),
					color: z.string().optional(),
					roomPrice: z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					roomPriceEnable: z.boolean().optional(),
					roomPriceGuests: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('if set to 0, max room capacity will be used'),
					'1PersonPrice': z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					'1PersonPriceEnable': z.boolean().optional(),
					'2PersonPrice': z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					'2PersonPriceEnable': z.boolean().optional(),
					extraPersonPrice: z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					extraPersonPriceEnable: z.boolean().optional(),
					extraChildPrice: z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					allowAloneChildren: z.boolean().optional(),
					extraChildPriceEnable: z.boolean().optional(),
					channelManagement: z
						.enum(['notUsed', 'exportPrice', 'normalPrice'])
						.optional(),
					exportPrice: z
						.number()
						.optional()
						.describe('In whole units of the currency, so 450 is 450.00'),
					agentCodes: z.array(z.string()).optional(),
					allowedDays: z
						.strictObject({
							mon: z.boolean().optional(),
							tue: z.boolean().optional(),
							wed: z.boolean().optional(),
							thu: z.boolean().optional(),
							fri: z.boolean().optional(),
							sat: z.boolean().optional(),
							sun: z.boolean().optional(),
						})
						.optional(),
					checkInDays: z
						.strictObject({
							mon: z.boolean().optional(),
							tue: z.boolean().optional(),
							wed: z.boolean().optional(),
							thu: z.boolean().optional(),
							fri: z.boolean().optional(),
							sat: z.boolean().optional(),
							sun: z.boolean().optional(),
						})
						.optional(),
					checkOutDays: z
						.strictObject({
							mon: z.boolean().optional(),
							tue: z.boolean().optional(),
							wed: z.boolean().optional(),
							thu: z.boolean().optional(),
							fri: z.boolean().optional(),
							sat: z.boolean().optional(),
							sun: z.boolean().optional(),
						})
						.optional(),
					discounts: z
						.array(
							z.strictObject({
								index: z.number().int().min(1).max(8).optional(),
								nights: z.number().int().optional(),
								percent: z.number().optional(),
								perNight: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
								onceOff: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
								priceCap: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
							}),
						)
						.optional(),
					refererDiscounts: z
						.array(
							z.strictObject({
								index: z.number().int().min(1).max(4).optional(),
								code: z.string().optional(),
								percent: z.number().optional(),
								perNight: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
								onceOff: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
							}),
						)
						.optional(),
					upsellItems: z
						.array(
							z.strictObject({
								index: z.number().int().min(1).max(20).optional(),
								enable: z.boolean().optional(),
							}),
						)
						.optional(),
					voucherCodes: z
						.array(
							z.strictObject({
								index: z.number().int().min(1).max(8).optional(),
								enable: z.boolean().optional(),
							}),
						)
						.optional(),
					bookingPage: z
						.strictObject({
							direct: z.boolean().optional(),
							agent: z.boolean().optional(),
						})
						.optional(),
					channels: z
						.record(
							z.string(),
							z.strictObject({
								enabled: z.boolean().optional(),
								rateCode: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Channels that sell this price, by name, such as airbnb or booking',
						),
				}),
			)
			.min(1)
			.max(1000)
			.describe('Fixed prices to add'),
	}),
	'fixedPrices.update': z
		.strictObject({
			fixedPrices: z
				.array(
					z.strictObject({
						id: id,
						roomId: id.optional(),
						propertyId: id.optional(),
						offerId: id.optional(),
						firstNight: z.iso.date().optional(),
						lastNight: z.iso.date().optional(),
						name: z.string().optional(),
						minNights: z.number().int().min(0).max(99).optional(),
						maxNights: z.number().int().min(1).max(365).optional(),
						minAdvance: z.number().int().min(0).max(999).optional(),
						maxAdvance: z.number().int().min(0).max(999).optional(),
						strategy: z
							.enum(['default', 'noLowerPriceOrShorterStays', 'noOtherPrices'])
							.optional(),
						restrictionStrategy: z
							.enum(['stayThrough', 'arrival', 'gapFill'])
							.optional(),
						bookingType: z
							.enum([
								'default',
								'requestWithManualConfirmation',
								'requestWithCreditCard',
								'confirmedWithCreditCard',
								'confirmedWithDepositCollection1',
								'confirmedWithDepositCollection2',
							])
							.optional(),
						allowEnquiry: z.boolean().optional(),
						allowMultiplier: z.boolean().optional(),
						pricesPerNights: z.number().int().min(1).max(31).optional(),
						color: z.string().optional(),
						roomPrice: z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						roomPriceEnable: z.boolean().optional(),
						roomPriceGuests: z
							.number()
							.int()
							.min(0)
							.optional()
							.describe('if set to 0, max room capacity will be used'),
						'1PersonPrice': z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						'1PersonPriceEnable': z.boolean().optional(),
						'2PersonPrice': z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						'2PersonPriceEnable': z.boolean().optional(),
						extraPersonPrice: z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						extraPersonPriceEnable: z.boolean().optional(),
						extraChildPrice: z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						allowAloneChildren: z.boolean().optional(),
						extraChildPriceEnable: z.boolean().optional(),
						channelManagement: z
							.enum(['notUsed', 'exportPrice', 'normalPrice'])
							.optional(),
						exportPrice: z
							.number()
							.optional()
							.describe('In whole units of the currency, so 450 is 450.00'),
						agentCodes: z.array(z.string()).optional(),
						allowedDays: z
							.strictObject({
								mon: z.boolean().optional(),
								tue: z.boolean().optional(),
								wed: z.boolean().optional(),
								thu: z.boolean().optional(),
								fri: z.boolean().optional(),
								sat: z.boolean().optional(),
								sun: z.boolean().optional(),
							})
							.optional(),
						checkInDays: z
							.strictObject({
								mon: z.boolean().optional(),
								tue: z.boolean().optional(),
								wed: z.boolean().optional(),
								thu: z.boolean().optional(),
								fri: z.boolean().optional(),
								sat: z.boolean().optional(),
								sun: z.boolean().optional(),
							})
							.optional(),
						checkOutDays: z
							.strictObject({
								mon: z.boolean().optional(),
								tue: z.boolean().optional(),
								wed: z.boolean().optional(),
								thu: z.boolean().optional(),
								fri: z.boolean().optional(),
								sat: z.boolean().optional(),
								sun: z.boolean().optional(),
							})
							.optional(),
						discounts: z
							.array(
								z.strictObject({
									index: z.number().int().min(1).max(8).optional(),
									nights: z.number().int().optional(),
									percent: z.number().optional(),
									perNight: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									onceOff: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									priceCap: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
								}),
							)
							.optional(),
						refererDiscounts: z
							.array(
								z.strictObject({
									index: z.number().int().min(1).max(4).optional(),
									code: z.string().optional(),
									percent: z.number().optional(),
									perNight: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									onceOff: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
								}),
							)
							.optional(),
						upsellItems: z
							.array(
								z.strictObject({
									index: z.number().int().min(1).max(20).optional(),
									enable: z.boolean().optional(),
								}),
							)
							.optional(),
						voucherCodes: z
							.array(
								z.strictObject({
									index: z.number().int().min(1).max(8).optional(),
									enable: z.boolean().optional(),
								}),
							)
							.optional(),
						bookingPage: z
							.strictObject({
								direct: z.boolean().optional(),
								agent: z.boolean().optional(),
							})
							.optional(),
						channels: z
							.record(
								z.string(),
								z.strictObject({
									enabled: z.boolean().optional(),
									rateCode: z.string().optional(),
								}),
							)
							.optional()
							.describe(
								'Channels that sell this price, by name, such as airbnb or booking',
							),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Fixed prices to change'),
		})
		.refine(
			(value) =>
				value.fixedPrices.every(
					(item) =>
						Object.values(item).filter((field) => field !== undefined).length >
						1,
				),
			'Give at least one value to change for each id',
		),
	'accounts.list': z.strictObject({
		includeSubAccounts: z.boolean().optional(),
		includeUsage: z.boolean().optional(),
		includeLanguages: z
			.array(
				z.enum([
					'all',
					'en',
					'ar',
					'bg',
					'ca',
					'cs',
					'da',
					'de',
					'el',
					'es',
					'et',
					'fi',
					'fr',
					'hr',
					'he',
					'hu',
					'id',
					'is',
					'it',
					'ja',
					'ko',
					'lt',
					'mn',
					'my',
					'nl',
					'no',
					'pl',
					'pt',
					'ro',
					'ru',
					'sk',
					'sl',
					'sr',
					'sv',
					'th',
					'tr',
					'vi',
					'zh',
					'zt',
				]),
			)
			.min(1)
			.optional(),
	}),
	'accounts.update': z
		.strictObject({
			accounts: z
				.array(
					z.strictObject({
						id: id,
						channelCollectInvoice: z.string().optional(),
						controlCss: z.string().optional(),
						controlLanguage: z.string().optional(),
						controlMenu: z.string().optional(),
						controlText: z.string().optional(),
						dateFormat: z.string().optional(),
						decimalPlaces: z.string().optional(),
						deduceLanguage: z.string().optional(),
						exportData: z.string().optional(),
						oneTimeVouchers: z.string().optional(),
						hidePages: z.string().optional(),
						hideSettings: z.string().optional(),
						readonlyPages: z.string().optional(),
						subControlCss: z.string().optional(),
						subControlText: z.string().optional(),
						subHidePages: z.string().optional(),
						subHideSettings: z.string().optional(),
						subReadonlyPages: z.string().optional(),
						template1: z.string().optional(),
						template2: z.string().optional(),
						template3: z.string().optional(),
						template4: z.string().optional(),
						template5: z.string().optional(),
						template6: z.string().optional(),
						template7: z.string().optional(),
						template8: z.string().optional(),
						timezone: z.string().optional(),
						unitStatusValues: z.array(z.string()).optional(),
						windowStyle: z.string().optional(),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Accounts to change'),
		})
		.refine(
			(value) =>
				value.accounts.every(
					(item) =>
						Object.values(item).filter((field) => field !== undefined).length >
						1,
				),
			'Give at least one value to change for each id',
		),
	'properties.list': z.strictObject({
		id: z
			.array(id)
			.min(1)
			.optional()
			.describe('The property ID. Multiple ids can be included.'),
		includeLanguages: z
			.array(
				z.enum([
					'all',
					'en',
					'ar',
					'bg',
					'ca',
					'cs',
					'da',
					'de',
					'el',
					'es',
					'et',
					'fi',
					'fr',
					'hr',
					'he',
					'hu',
					'id',
					'is',
					'it',
					'ja',
					'ko',
					'lt',
					'mn',
					'my',
					'nl',
					'no',
					'pl',
					'pt',
					'ro',
					'ru',
					'sk',
					'sl',
					'sr',
					'sv',
					'th',
					'tr',
					'vi',
					'zh',
					'zt',
				]),
			)
			.min(1)
			.optional(),
		includeTexts: z
			.array(z.enum(['all', 'property', 'roomType']))
			.min(1)
			.optional(),
		includePictures: z.boolean().optional(),
		includeOffers: z.boolean().optional(),
		includePriceRules: z.boolean().optional(),
		includeUpsellItems: z.boolean().optional(),
		includeAllRooms: z.boolean().optional(),
		includeUnitDetails: z
			.boolean()
			.optional()
			.describe('By default only unit names are returned.'),
		roomId: z.array(id).min(1).optional(),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page, from 1. pages.nextPageExists in the reply says whether there is another one',
			),
	}),
	'properties.create': z.strictObject({
		properties: z
			.array(
				z.strictObject({
					name: z.string(),
					propertyType: z
						.enum([
							'apartment',
							'bedAndBreakfast',
							'cabin',
							'guesthouse',
							'hostel',
							'hotel',
							'house',
							'villa',
							'aparthotel',
							'barn',
							'boat',
							'boutiqueHotel',
							'building',
							'bungalow',
							'camping',
							'caravan',
							'casaParticular',
							'castle',
							'chacara',
							'chalet',
							'chateau',
							'condo',
							'cottage',
							'House',
							'estate',
							'farmhouse',
							'heritageHotel',
							'houseBoat',
							'lodge',
							'loft',
							'mas',
							'mill',
							'mobileHome',
							'recreationalVehicle',
							'resort',
							'riad',
							'servicedApartment',
							'studio',
							'tent',
							'tour',
							'tower',
							'townhome',
							'treeHouse',
							'yacht',
						])
						.optional(),
					currency: z.string().optional(),
					address: z.string().optional(),
					city: z.string().optional(),
					state: z.string().optional(),
					country: z.string().optional(),
					postcode: z.string().optional(),
					latitude: z.number().optional(),
					longitude: z.number().optional(),
					phone: z.string().optional(),
					mobile: z.string().optional(),
					fax: z.string().optional(),
					email: z.string().optional(),
					web: z.string().optional(),
					contactFirstName: z.string().optional(),
					contactLastName: z.string().optional(),
					checkInStart: z
						.enum([
							'00:00',
							'00:15',
							'00:30',
							'00:45',
							'01:00',
							'01:15',
							'01:30',
							'01:45',
							'02:00',
							'02:15',
							'02:30',
							'02:45',
							'03:00',
							'03:15',
							'03:30',
							'03:45',
							'04:00',
							'04:15',
							'04:30',
							'04:45',
							'05:00',
							'05:15',
							'05:30',
							'05:45',
							'06:00',
							'06:15',
							'06:30',
							'06:45',
							'07:00',
							'07:15',
							'07:30',
							'07:45',
							'08:00',
							'08:15',
							'08:30',
							'08:45',
							'09:00',
							'09:15',
							'09:30',
							'09:45',
							'10:00',
							'10:15',
							'10:30',
							'10:45',
							'11:00',
							'11:15',
							'11:30',
							'11:45',
							'12:00',
							'12:15',
							'12:30',
							'12:45',
							'13:00',
							'13:15',
							'13:30',
							'13:45',
							'14:00',
							'14:15',
							'14:30',
							'14:45',
							'15:00',
							'15:15',
							'15:30',
							'15:45',
							'16:00',
							'16:15',
							'16:30',
							'16:45',
							'17:00',
							'17:15',
							'17:30',
							'17:45',
							'18:00',
							'18:15',
							'18:30',
							'18:45',
							'19:00',
							'19:15',
							'19:30',
							'19:45',
							'20:00',
							'20:15',
							'20:30',
							'20:45',
							'21:00',
							'21:15',
							'21:30',
							'21:45',
							'22:00',
							'22:15',
							'22:30',
							'22:45',
							'23:00',
							'23:15',
							'23:30',
							'23:45',
							'24:00',
						])
						.optional(),
					checkInEnd: z
						.enum([
							'00:00',
							'00:15',
							'00:30',
							'00:45',
							'01:00',
							'01:15',
							'01:30',
							'01:45',
							'02:00',
							'02:15',
							'02:30',
							'02:45',
							'03:00',
							'03:15',
							'03:30',
							'03:45',
							'04:00',
							'04:15',
							'04:30',
							'04:45',
							'05:00',
							'05:15',
							'05:30',
							'05:45',
							'06:00',
							'06:15',
							'06:30',
							'06:45',
							'07:00',
							'07:15',
							'07:30',
							'07:45',
							'08:00',
							'08:15',
							'08:30',
							'08:45',
							'09:00',
							'09:15',
							'09:30',
							'09:45',
							'10:00',
							'10:15',
							'10:30',
							'10:45',
							'11:00',
							'11:15',
							'11:30',
							'11:45',
							'12:00',
							'12:15',
							'12:30',
							'12:45',
							'13:00',
							'13:15',
							'13:30',
							'13:45',
							'14:00',
							'14:15',
							'14:30',
							'14:45',
							'15:00',
							'15:15',
							'15:30',
							'15:45',
							'16:00',
							'16:15',
							'16:30',
							'16:45',
							'17:00',
							'17:15',
							'17:30',
							'17:45',
							'18:00',
							'18:15',
							'18:30',
							'18:45',
							'19:00',
							'19:15',
							'19:30',
							'19:45',
							'20:00',
							'20:15',
							'20:30',
							'20:45',
							'21:00',
							'21:15',
							'21:30',
							'21:45',
							'22:00',
							'22:15',
							'22:30',
							'22:45',
							'23:00',
							'23:15',
							'23:30',
							'23:45',
							'24:00',
						])
						.optional(),
					checkOutEnd: z
						.enum([
							'00:00',
							'00:15',
							'00:30',
							'00:45',
							'01:00',
							'01:15',
							'01:30',
							'01:45',
							'02:00',
							'02:15',
							'02:30',
							'02:45',
							'03:00',
							'03:15',
							'03:30',
							'03:45',
							'04:00',
							'04:15',
							'04:30',
							'04:45',
							'05:00',
							'05:15',
							'05:30',
							'05:45',
							'06:00',
							'06:15',
							'06:30',
							'06:45',
							'07:00',
							'07:15',
							'07:30',
							'07:45',
							'08:00',
							'08:15',
							'08:30',
							'08:45',
							'09:00',
							'09:15',
							'09:30',
							'09:45',
							'10:00',
							'10:15',
							'10:30',
							'10:45',
							'11:00',
							'11:15',
							'11:30',
							'11:45',
							'12:00',
							'12:15',
							'12:30',
							'12:45',
							'13:00',
							'13:15',
							'13:30',
							'13:45',
							'14:00',
							'14:15',
							'14:30',
							'14:45',
							'15:00',
							'15:15',
							'15:30',
							'15:45',
							'16:00',
							'16:15',
							'16:30',
							'16:45',
							'17:00',
							'17:15',
							'17:30',
							'17:45',
							'18:00',
							'18:15',
							'18:30',
							'18:45',
							'19:00',
							'19:15',
							'19:30',
							'19:45',
							'20:00',
							'20:15',
							'20:30',
							'20:45',
							'21:00',
							'21:15',
							'21:30',
							'21:45',
							'22:00',
							'22:15',
							'22:30',
							'22:45',
							'23:00',
							'23:15',
							'23:30',
							'23:45',
							'24:00',
						])
						.optional(),
					offerType: z.enum(['perRoom', 'perProperty']).optional(),
					sellPriority: z
						.number()
						.int()
						.min(1)
						.max(100)
						.nullable()
						.optional()
						.describe('Set to null to hide.'),
					controlPriority: z
						.number()
						.int()
						.min(1)
						.max(100)
						.nullable()
						.optional()
						.describe('Set to null to hide.'),
					bookingPageMultiplier: z.string().optional(),
					permit: z.string().optional(),
					roomChargeDisplay: z.enum(['onePerBooking', 'onePerDate']).optional(),
					templates: z
						.strictObject({
							template1: z.string().optional(),
							template2: z.string().optional(),
							template3: z.string().optional(),
							template4: z.string().optional(),
							template5: z.string().optional(),
							template6: z.string().optional(),
							template7: z.string().optional(),
							template8: z.string().optional(),
						})
						.optional(),
					bookingRules: z
						.strictObject({
							bookingType: z
								.enum([
									'blackoutPeriod',
									'autoConfirmed',
									'requestWithManualConfirmation',
									'requestWithCreditCard',
									'confirmedWithCreditCard',
									'confirmedWithDepositCollection1',
									'confirmedWithDepositCollection2',
								])
								.optional(),
							bookingNearTypeDays: z
								.number()
								.int()
								.min(0)
								.max(60)
								.nullable()
								.optional()
								.describe(
									'Set to 0 for same day arrival. Set to null to disable.',
								),
							bookingNearType: z
								.enum([
									'blackoutPeriod',
									'autoConfirmed',
									'requestWithManualConfirmation',
									'requestWithCreditCard',
									'confirmedWithCreditCard',
									'confirmedWithDepositCollection1',
									'confirmedWithDepositCollection2',
								])
								.optional(),
							bookingExceptionalType: z
								.enum([
									'blackoutPeriod',
									'autoConfirmed',
									'requestWithManualConfirmation',
									'requestWithCreditCard',
									'confirmedWithCreditCard',
									'confirmedWithDepositCollection1',
									'confirmedWithDepositCollection2',
								])
								.optional(),
							bookingExceptionalTypeStart: z.iso.date().optional(),
							bookingExceptionalTypeEnd: z.iso.date().optional(),
							bookingCutOffHour: z.number().int().min(0).max(24).optional(),
							dailyPriceStrategy: z
								.enum(['allowLower', 'doNotAllowLower', 'doNotAllowOtherRates'])
								.optional(),
							dailyPriceType: z
								.enum([
									'default',
									'requestWithManualConfirmation',
									'requestWithCreditCard',
									'confirmedWithCreditCard',
									'confirmedWithDepositCollection1',
									'confirmedWithDepositCollection2',
								])
								.optional(),
							vatRatePercentage: z.number().optional(),
							priceRounding: z
								.enum([
									'+1000.00',
									'+500.00',
									'+200.00',
									'+100.00',
									'+50.00',
									'+20.00',
									'+10.00',
									'+5.00',
									'+2.00',
									'+1.00',
									'+0.50',
									'+0.20',
									'+0.10',
									'none',
									'nearestOne',
									'nearestTen',
									'nearestHundred',
									'nearestThousand',
									'-0.10',
									'-0.20',
									'-0.50',
									'-1.00',
									'-2.00',
									'-5.00',
									'-10.00',
									'-20.00',
									'-50.00',
									'-100.00',
									'-200.00',
									'-500.00',
									'-1000.00',
								])
								.optional(),
							allowGuestCancellation: z
								.strictObject({
									type: z
										.enum(['always', 'never', 'daysBeforeArrival'])
										.optional(),
									daysBeforeArrivalValue: z
										.number()
										.int()
										.min(1)
										.max(360)
										.nullable()
										.optional()
										.describe(
											'Used to specify the number of days if type is set to daysBeforeArrival',
										),
								})
								.optional(),
						})
						.optional(),
					paymentCollection: z
						.strictObject({
							depositNonPayment: z.enum(['request', 'cancel']).optional(),
							depositPayment1: z
								.strictObject({
									fixedAmount: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									variableAmount: z
										.strictObject({
											type: z.enum(['percentage', 'firstNight']).optional(),
											percentageValue: z
												.number()
												.int()
												.min(0)
												.max(100)
												.nullable()
												.optional()
												.describe(
													'Used to specify the deposit percentage if type is set to percentage',
												),
										})
										.optional(),
								})
								.optional(),
							depositPayment2: z
								.strictObject({
									fixedAmount: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									variableAmount: z
										.strictObject({
											type: z.enum(['percentage', 'firstNight']).optional(),
											percentageValue: z
												.number()
												.int()
												.min(0)
												.max(100)
												.nullable()
												.optional()
												.describe(
													'Used to specify the deposit percentage if type is set to percentage',
												),
										})
										.optional(),
								})
								.optional(),
						})
						.optional(),
					paymentGateways: z
						.strictObject({
							stripe: z
								.strictObject({
									type: z.enum(['enable', 'disable', 'internal']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
									saveAllCards: z.boolean().optional(),
									capture: z.boolean().optional(),
									checkoutVersion: z.enum(['embedded', 'hosted']).optional(),
									paymentDescription: z.string().optional(),
								})
								.optional(),
							asiapay: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							authorizenet: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							bitpay: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							borgun: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							creditCard: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							customGateway: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							globalPayments1: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							globalPayments2: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							offlinePayment: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							paymill: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
							paypal: z
								.strictObject({
									type: z.enum(['enable', 'disable']).optional(),
									priority: z.number().int().min(1).max(10).optional(),
								})
								.optional(),
						})
						.optional(),
					cardSettings: z
						.strictObject({
							cardRequireCVV: z.boolean().optional(),
							cardAcceptAmex: z.boolean().optional(),
							cardAcceptDiners: z.boolean().optional(),
							cardAcceptDiscover: z.boolean().optional(),
							cardAcceptEnroute: z.boolean().optional(),
							cardAcceptJcb: z.boolean().optional(),
							cardAcceptMaestro: z.boolean().optional(),
							cardAcceptMaster: z.boolean().optional(),
							cardAcceptUnionpay: z.boolean().optional(),
							cardAcceptVisa: z.boolean().optional(),
							cardAcceptVoyager: z.boolean().optional(),
						})
						.optional(),
					groupKeywords: z.array(z.string()).optional(),
					oneTimeVouchers: z
						.array(
							z.strictObject({
								phrase: z.string().optional(),
								discount: z.number().optional(),
							}),
						)
						.optional(),
					discountVouchers: z
						.array(
							z.strictObject({
								number: z.number().int().min(1).max(8).optional(),
								phrase: z.string().optional(),
								discount: z.number().optional(),
								type: z
									.enum([
										'notUsed',
										'percentage',
										'roomOnlyPercentage',
										'extrasOnlyPercentage',
										'fixedAmount',
										'fixedAmountPerNight',
										'compulsory',
									])
									.optional(),
							}),
						)
						.optional(),
					featureCodes: z.array(z.array(z.string())).optional(),
					texts: z
						.array(
							z.strictObject({
								language: z
									.enum([
										'en',
										'ar',
										'bg',
										'ca',
										'cs',
										'da',
										'de',
										'el',
										'es',
										'et',
										'fi',
										'fr',
										'hr',
										'he',
										'hu',
										'id',
										'is',
										'it',
										'ja',
										'ko',
										'lt',
										'mn',
										'my',
										'nl',
										'no',
										'pl',
										'pt',
										'ro',
										'ru',
										'sk',
										'sl',
										'sr',
										'sv',
										'th',
										'tr',
										'vi',
										'zh',
										'zt',
									])
									.optional(),
								houseRules: z.string().optional(),
								directions: z.string().optional(),
								headline: z.string().optional(),
								propertyDescription: z.string().optional(),
								propertyDescription1: z.string().optional(),
								propertyDescription2: z.string().optional(),
								propertyDescriptionBookingPage1: z.string().optional(),
								propertyDescriptionBookingPage2: z.string().optional(),
								guestDetailsHeader: z.string().optional(),
								guestEnquiryHeader: z.string().optional(),
								confirmBookingButtonMessage: z.string().optional(),
								roomNotAvailableMessage: z.string().optional(),
								roomNoPriceMessage: z.string().optional(),
								noRoomsAvailableMessage: z.string().optional(),
								generalPolicy: z.string().optional(),
								cancellationPolicy: z.string().optional(),
								locationDescription: z.string().optional(),
								customQuestion1: z.string().optional(),
								customQuestion2: z.string().optional(),
								customQuestion3: z.string().optional(),
								customQuestion4: z.string().optional(),
								customQuestion5: z.string().optional(),
								customQuestion6: z.string().optional(),
								customQuestion7: z.string().optional(),
								customQuestion8: z.string().optional(),
								customQuestion9: z.string().optional(),
								customQuestion10: z.string().optional(),
								upsellItemName1: z.string().optional(),
								upsellItemName2: z.string().optional(),
								upsellItemName3: z.string().optional(),
								upsellItemName4: z.string().optional(),
								upsellItemName5: z.string().optional(),
								upsellItemName6: z.string().optional(),
								upsellItemName7: z.string().optional(),
								upsellItemName8: z.string().optional(),
								upsellItemName9: z.string().optional(),
								upsellItemName10: z.string().optional(),
								upsellItemName11: z.string().optional(),
								upsellItemName12: z.string().optional(),
								upsellItemName13: z.string().optional(),
								upsellItemName14: z.string().optional(),
								upsellItemName15: z.string().optional(),
								upsellItemName16: z.string().optional(),
								upsellItemName17: z.string().optional(),
								upsellItemName18: z.string().optional(),
								upsellItemName19: z.string().optional(),
								upsellItemName20: z.string().optional(),
								upsellItemDescription1: z.string().optional(),
								upsellItemDescription2: z.string().optional(),
								upsellItemDescription3: z.string().optional(),
								upsellItemDescription4: z.string().optional(),
								upsellItemDescription5: z.string().optional(),
								upsellItemDescription6: z.string().optional(),
								upsellItemDescription7: z.string().optional(),
								upsellItemDescription8: z.string().optional(),
								upsellItemDescription9: z.string().optional(),
								upsellItemDescription10: z.string().optional(),
								upsellItemDescription11: z.string().optional(),
								upsellItemDescription12: z.string().optional(),
								upsellItemDescription13: z.string().optional(),
								upsellItemDescription14: z.string().optional(),
								upsellItemDescription15: z.string().optional(),
								upsellItemDescription16: z.string().optional(),
								upsellItemDescription17: z.string().optional(),
								upsellItemDescription18: z.string().optional(),
								upsellItemDescription19: z.string().optional(),
								upsellItemDescription20: z.string().optional(),
								offerName1: z.string().optional(),
								offerName2: z.string().optional(),
								offerName3: z.string().optional(),
								offerName4: z.string().optional(),
								offerName5: z.string().optional(),
								offerName6: z.string().optional(),
								offerName7: z.string().optional(),
								offerName8: z.string().optional(),
								offerName9: z.string().optional(),
								offerName10: z.string().optional(),
								offerName11: z.string().optional(),
								offerName12: z.string().optional(),
								offerName13: z.string().optional(),
								offerName14: z.string().optional(),
								offerName15: z.string().optional(),
								offerName16: z.string().optional(),
								offerDescription1: z.string().optional(),
								offerDescription2: z.string().optional(),
								offerDescription3: z.string().optional(),
								offerDescription4: z.string().optional(),
								offerDescription5: z.string().optional(),
								offerDescription6: z.string().optional(),
								offerDescription7: z.string().optional(),
								offerDescription8: z.string().optional(),
								offerDescription9: z.string().optional(),
								offerDescription10: z.string().optional(),
								offerDescription11: z.string().optional(),
								offerDescription12: z.string().optional(),
								offerDescription13: z.string().optional(),
								offerDescription14: z.string().optional(),
								offerDescription15: z.string().optional(),
								offerDescription16: z.string().optional(),
								offerMoreDetail1: z.string().optional(),
								offerMoreDetail2: z.string().optional(),
								offerMoreDetail3: z.string().optional(),
								offerMoreDetail4: z.string().optional(),
								offerMoreDetail5: z.string().optional(),
								offerMoreDetail6: z.string().optional(),
								offerMoreDetail7: z.string().optional(),
								offerMoreDetail8: z.string().optional(),
								offerMoreDetail9: z.string().optional(),
								offerMoreDetail10: z.string().optional(),
								offerMoreDetail11: z.string().optional(),
								offerMoreDetail12: z.string().optional(),
								offerMoreDetail13: z.string().optional(),
								offerMoreDetail14: z.string().optional(),
								offerMoreDetail15: z.string().optional(),
								offerMoreDetail16: z.string().optional(),
								offerMarketing1: z.string().optional(),
								offerMarketing2: z.string().optional(),
								offerMarketing3: z.string().optional(),
								offerMarketing4: z.string().optional(),
								offerMarketing5: z.string().optional(),
								offerMarketing6: z.string().optional(),
								offerMarketing7: z.string().optional(),
								offerMarketing8: z.string().optional(),
								offerMarketing9: z.string().optional(),
								offerMarketing10: z.string().optional(),
								offerMarketing11: z.string().optional(),
								offerMarketing12: z.string().optional(),
								offerMarketing13: z.string().optional(),
								offerMarketing14: z.string().optional(),
								offerMarketing15: z.string().optional(),
								offerMarketing16: z.string().optional(),
							}),
						)
						.optional(),
					offers: z.array(offerInput).optional(),
					roomTypes: z.array(roomInput).optional(),
					upsellItems: z
						.array(
							z.strictObject({
								index: z.number().int().min(1).max(7).optional(),
								enable: z.boolean().optional(),
								type: z
									.enum([
										'notUsed',
										'optional',
										'optionalQty',
										'optionalPercentage',
										'obligatory',
										'obligatoryCleaning',
										'obligatoryTax',
										'obligatoryPercentTax',
										'obligatoryPercent',
									])
									.optional(),
								amount: z
									.number()
									.optional()
									.describe('In whole units of the currency, so 450 is 450.00'),
								per: z
									.enum(['booking', 'room', 'person', 'adult', 'child'])
									.optional(),
								period: z
									.enum([
										'oneTime',
										'daily',
										'dailyPlusOne',
										'weekly',
										'refundable',
									])
									.optional(),
								vat: z.number().optional(),
							}),
						)
						.optional(),
					bookingQuestions: z
						.strictObject({
							guestTitle: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestFirstName: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestLastName: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestEmail: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestPhone: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestMobile: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestFax: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestCompany: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestAddress: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestCity: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestState: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestPostcode: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestCountryText: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestCountrySelect: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestArrivalTime: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							guestComments: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
								})
								.optional(),
							customQuestion1: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion2: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion3: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion4: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion5: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion6: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion7: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion8: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion9: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
							customQuestion10: z
								.strictObject({
									order: z.number().int().optional(),
									usage: z
										.enum([
											'notUsed',
											'optional',
											'compulsory',
											'compulsoryBookingPage',
											'internal',
										])
										.optional(),
									type: z
										.enum([
											'singleLineField',
											'multiLineField',
											'multipleList',
											'multipleSelect',
											'tickBox',
											'dateSelector',
										])
										.optional(),
								})
								.optional(),
						})
						.optional(),
				}),
			)
			.min(1)
			.max(1000)
			.describe('Properties to add'),
	}),
	'properties.update': z
		.strictObject({
			properties: z
				.array(
					z.strictObject({
						id: id,
						name: z.string().optional(),
						propertyType: z
							.enum([
								'apartment',
								'bedAndBreakfast',
								'cabin',
								'guesthouse',
								'hostel',
								'hotel',
								'house',
								'villa',
								'aparthotel',
								'barn',
								'boat',
								'boutiqueHotel',
								'building',
								'bungalow',
								'camping',
								'caravan',
								'casaParticular',
								'castle',
								'chacara',
								'chalet',
								'chateau',
								'condo',
								'cottage',
								'House',
								'estate',
								'farmhouse',
								'heritageHotel',
								'houseBoat',
								'lodge',
								'loft',
								'mas',
								'mill',
								'mobileHome',
								'recreationalVehicle',
								'resort',
								'riad',
								'servicedApartment',
								'studio',
								'tent',
								'tour',
								'tower',
								'townhome',
								'treeHouse',
								'yacht',
							])
							.optional(),
						currency: z.string().optional(),
						address: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
						country: z.string().optional(),
						postcode: z.string().optional(),
						latitude: z.number().optional(),
						longitude: z.number().optional(),
						phone: z.string().optional(),
						mobile: z.string().optional(),
						fax: z.string().optional(),
						email: z.string().optional(),
						web: z.string().optional(),
						contactFirstName: z.string().optional(),
						contactLastName: z.string().optional(),
						checkInStart: z
							.enum([
								'00:00',
								'00:15',
								'00:30',
								'00:45',
								'01:00',
								'01:15',
								'01:30',
								'01:45',
								'02:00',
								'02:15',
								'02:30',
								'02:45',
								'03:00',
								'03:15',
								'03:30',
								'03:45',
								'04:00',
								'04:15',
								'04:30',
								'04:45',
								'05:00',
								'05:15',
								'05:30',
								'05:45',
								'06:00',
								'06:15',
								'06:30',
								'06:45',
								'07:00',
								'07:15',
								'07:30',
								'07:45',
								'08:00',
								'08:15',
								'08:30',
								'08:45',
								'09:00',
								'09:15',
								'09:30',
								'09:45',
								'10:00',
								'10:15',
								'10:30',
								'10:45',
								'11:00',
								'11:15',
								'11:30',
								'11:45',
								'12:00',
								'12:15',
								'12:30',
								'12:45',
								'13:00',
								'13:15',
								'13:30',
								'13:45',
								'14:00',
								'14:15',
								'14:30',
								'14:45',
								'15:00',
								'15:15',
								'15:30',
								'15:45',
								'16:00',
								'16:15',
								'16:30',
								'16:45',
								'17:00',
								'17:15',
								'17:30',
								'17:45',
								'18:00',
								'18:15',
								'18:30',
								'18:45',
								'19:00',
								'19:15',
								'19:30',
								'19:45',
								'20:00',
								'20:15',
								'20:30',
								'20:45',
								'21:00',
								'21:15',
								'21:30',
								'21:45',
								'22:00',
								'22:15',
								'22:30',
								'22:45',
								'23:00',
								'23:15',
								'23:30',
								'23:45',
								'24:00',
							])
							.optional(),
						checkInEnd: z
							.enum([
								'00:00',
								'00:15',
								'00:30',
								'00:45',
								'01:00',
								'01:15',
								'01:30',
								'01:45',
								'02:00',
								'02:15',
								'02:30',
								'02:45',
								'03:00',
								'03:15',
								'03:30',
								'03:45',
								'04:00',
								'04:15',
								'04:30',
								'04:45',
								'05:00',
								'05:15',
								'05:30',
								'05:45',
								'06:00',
								'06:15',
								'06:30',
								'06:45',
								'07:00',
								'07:15',
								'07:30',
								'07:45',
								'08:00',
								'08:15',
								'08:30',
								'08:45',
								'09:00',
								'09:15',
								'09:30',
								'09:45',
								'10:00',
								'10:15',
								'10:30',
								'10:45',
								'11:00',
								'11:15',
								'11:30',
								'11:45',
								'12:00',
								'12:15',
								'12:30',
								'12:45',
								'13:00',
								'13:15',
								'13:30',
								'13:45',
								'14:00',
								'14:15',
								'14:30',
								'14:45',
								'15:00',
								'15:15',
								'15:30',
								'15:45',
								'16:00',
								'16:15',
								'16:30',
								'16:45',
								'17:00',
								'17:15',
								'17:30',
								'17:45',
								'18:00',
								'18:15',
								'18:30',
								'18:45',
								'19:00',
								'19:15',
								'19:30',
								'19:45',
								'20:00',
								'20:15',
								'20:30',
								'20:45',
								'21:00',
								'21:15',
								'21:30',
								'21:45',
								'22:00',
								'22:15',
								'22:30',
								'22:45',
								'23:00',
								'23:15',
								'23:30',
								'23:45',
								'24:00',
							])
							.optional(),
						checkOutEnd: z
							.enum([
								'00:00',
								'00:15',
								'00:30',
								'00:45',
								'01:00',
								'01:15',
								'01:30',
								'01:45',
								'02:00',
								'02:15',
								'02:30',
								'02:45',
								'03:00',
								'03:15',
								'03:30',
								'03:45',
								'04:00',
								'04:15',
								'04:30',
								'04:45',
								'05:00',
								'05:15',
								'05:30',
								'05:45',
								'06:00',
								'06:15',
								'06:30',
								'06:45',
								'07:00',
								'07:15',
								'07:30',
								'07:45',
								'08:00',
								'08:15',
								'08:30',
								'08:45',
								'09:00',
								'09:15',
								'09:30',
								'09:45',
								'10:00',
								'10:15',
								'10:30',
								'10:45',
								'11:00',
								'11:15',
								'11:30',
								'11:45',
								'12:00',
								'12:15',
								'12:30',
								'12:45',
								'13:00',
								'13:15',
								'13:30',
								'13:45',
								'14:00',
								'14:15',
								'14:30',
								'14:45',
								'15:00',
								'15:15',
								'15:30',
								'15:45',
								'16:00',
								'16:15',
								'16:30',
								'16:45',
								'17:00',
								'17:15',
								'17:30',
								'17:45',
								'18:00',
								'18:15',
								'18:30',
								'18:45',
								'19:00',
								'19:15',
								'19:30',
								'19:45',
								'20:00',
								'20:15',
								'20:30',
								'20:45',
								'21:00',
								'21:15',
								'21:30',
								'21:45',
								'22:00',
								'22:15',
								'22:30',
								'22:45',
								'23:00',
								'23:15',
								'23:30',
								'23:45',
								'24:00',
							])
							.optional(),
						offerType: z.enum(['perRoom', 'perProperty']).optional(),
						sellPriority: z
							.number()
							.int()
							.min(1)
							.max(100)
							.nullable()
							.optional()
							.describe('Set to null to hide.'),
						controlPriority: z
							.number()
							.int()
							.min(1)
							.max(100)
							.nullable()
							.optional()
							.describe('Set to null to hide.'),
						bookingPageMultiplier: z.string().optional(),
						permit: z.string().optional(),
						roomChargeDisplay: z
							.enum(['onePerBooking', 'onePerDate'])
							.optional(),
						templates: z
							.strictObject({
								template1: z.string().optional(),
								template2: z.string().optional(),
								template3: z.string().optional(),
								template4: z.string().optional(),
								template5: z.string().optional(),
								template6: z.string().optional(),
								template7: z.string().optional(),
								template8: z.string().optional(),
							})
							.optional(),
						bookingRules: z
							.strictObject({
								bookingType: z
									.enum([
										'blackoutPeriod',
										'autoConfirmed',
										'requestWithManualConfirmation',
										'requestWithCreditCard',
										'confirmedWithCreditCard',
										'confirmedWithDepositCollection1',
										'confirmedWithDepositCollection2',
									])
									.optional(),
								bookingNearTypeDays: z
									.number()
									.int()
									.min(0)
									.max(60)
									.nullable()
									.optional()
									.describe(
										'Set to 0 for same day arrival. Set to null to disable.',
									),
								bookingNearType: z
									.enum([
										'blackoutPeriod',
										'autoConfirmed',
										'requestWithManualConfirmation',
										'requestWithCreditCard',
										'confirmedWithCreditCard',
										'confirmedWithDepositCollection1',
										'confirmedWithDepositCollection2',
									])
									.optional(),
								bookingExceptionalType: z
									.enum([
										'blackoutPeriod',
										'autoConfirmed',
										'requestWithManualConfirmation',
										'requestWithCreditCard',
										'confirmedWithCreditCard',
										'confirmedWithDepositCollection1',
										'confirmedWithDepositCollection2',
									])
									.optional(),
								bookingExceptionalTypeStart: z.iso.date().optional(),
								bookingExceptionalTypeEnd: z.iso.date().optional(),
								bookingCutOffHour: z.number().int().min(0).max(24).optional(),
								dailyPriceStrategy: z
									.enum([
										'allowLower',
										'doNotAllowLower',
										'doNotAllowOtherRates',
									])
									.optional(),
								dailyPriceType: z
									.enum([
										'default',
										'requestWithManualConfirmation',
										'requestWithCreditCard',
										'confirmedWithCreditCard',
										'confirmedWithDepositCollection1',
										'confirmedWithDepositCollection2',
									])
									.optional(),
								vatRatePercentage: z.number().optional(),
								priceRounding: z
									.enum([
										'+1000.00',
										'+500.00',
										'+200.00',
										'+100.00',
										'+50.00',
										'+20.00',
										'+10.00',
										'+5.00',
										'+2.00',
										'+1.00',
										'+0.50',
										'+0.20',
										'+0.10',
										'none',
										'nearestOne',
										'nearestTen',
										'nearestHundred',
										'nearestThousand',
										'-0.10',
										'-0.20',
										'-0.50',
										'-1.00',
										'-2.00',
										'-5.00',
										'-10.00',
										'-20.00',
										'-50.00',
										'-100.00',
										'-200.00',
										'-500.00',
										'-1000.00',
									])
									.optional(),
								allowGuestCancellation: z
									.strictObject({
										type: z
											.enum(['always', 'never', 'daysBeforeArrival'])
											.optional(),
										daysBeforeArrivalValue: z
											.number()
											.int()
											.min(1)
											.max(360)
											.nullable()
											.optional()
											.describe(
												'Used to specify the number of days if type is set to daysBeforeArrival',
											),
									})
									.optional(),
							})
							.optional(),
						paymentCollection: z
							.strictObject({
								depositNonPayment: z.enum(['request', 'cancel']).optional(),
								depositPayment1: z
									.strictObject({
										fixedAmount: z
											.number()
											.optional()
											.describe(
												'In whole units of the currency, so 450 is 450.00',
											),
										variableAmount: z
											.strictObject({
												type: z.enum(['percentage', 'firstNight']).optional(),
												percentageValue: z
													.number()
													.int()
													.min(0)
													.max(100)
													.nullable()
													.optional()
													.describe(
														'Used to specify the deposit percentage if type is set to percentage',
													),
											})
											.optional(),
									})
									.optional(),
								depositPayment2: z
									.strictObject({
										fixedAmount: z
											.number()
											.optional()
											.describe(
												'In whole units of the currency, so 450 is 450.00',
											),
										variableAmount: z
											.strictObject({
												type: z.enum(['percentage', 'firstNight']).optional(),
												percentageValue: z
													.number()
													.int()
													.min(0)
													.max(100)
													.nullable()
													.optional()
													.describe(
														'Used to specify the deposit percentage if type is set to percentage',
													),
											})
											.optional(),
									})
									.optional(),
							})
							.optional(),
						paymentGateways: z
							.strictObject({
								stripe: z
									.strictObject({
										type: z.enum(['enable', 'disable', 'internal']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
										saveAllCards: z.boolean().optional(),
										capture: z.boolean().optional(),
										checkoutVersion: z.enum(['embedded', 'hosted']).optional(),
										paymentDescription: z.string().optional(),
									})
									.optional(),
								asiapay: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								authorizenet: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								bitpay: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								borgun: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								creditCard: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								customGateway: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								globalPayments1: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								globalPayments2: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								offlinePayment: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								paymill: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
								paypal: z
									.strictObject({
										type: z.enum(['enable', 'disable']).optional(),
										priority: z.number().int().min(1).max(10).optional(),
									})
									.optional(),
							})
							.optional(),
						cardSettings: z
							.strictObject({
								cardRequireCVV: z.boolean().optional(),
								cardAcceptAmex: z.boolean().optional(),
								cardAcceptDiners: z.boolean().optional(),
								cardAcceptDiscover: z.boolean().optional(),
								cardAcceptEnroute: z.boolean().optional(),
								cardAcceptJcb: z.boolean().optional(),
								cardAcceptMaestro: z.boolean().optional(),
								cardAcceptMaster: z.boolean().optional(),
								cardAcceptUnionpay: z.boolean().optional(),
								cardAcceptVisa: z.boolean().optional(),
								cardAcceptVoyager: z.boolean().optional(),
							})
							.optional(),
						groupKeywords: z.array(z.string()).optional(),
						oneTimeVouchers: z
							.array(
								z.strictObject({
									phrase: z.string().optional(),
									discount: z.number().optional(),
								}),
							)
							.optional(),
						discountVouchers: z
							.array(
								z.strictObject({
									number: z.number().int().min(1).max(8).optional(),
									phrase: z.string().optional(),
									discount: z.number().optional(),
									type: z
										.enum([
											'notUsed',
											'percentage',
											'roomOnlyPercentage',
											'extrasOnlyPercentage',
											'fixedAmount',
											'fixedAmountPerNight',
											'compulsory',
										])
										.optional(),
								}),
							)
							.optional(),
						featureCodes: z.array(z.array(z.string())).optional(),
						texts: z
							.array(
								z.strictObject({
									language: z
										.enum([
											'en',
											'ar',
											'bg',
											'ca',
											'cs',
											'da',
											'de',
											'el',
											'es',
											'et',
											'fi',
											'fr',
											'hr',
											'he',
											'hu',
											'id',
											'is',
											'it',
											'ja',
											'ko',
											'lt',
											'mn',
											'my',
											'nl',
											'no',
											'pl',
											'pt',
											'ro',
											'ru',
											'sk',
											'sl',
											'sr',
											'sv',
											'th',
											'tr',
											'vi',
											'zh',
											'zt',
										])
										.optional(),
									houseRules: z.string().optional(),
									directions: z.string().optional(),
									headline: z.string().optional(),
									propertyDescription: z.string().optional(),
									propertyDescription1: z.string().optional(),
									propertyDescription2: z.string().optional(),
									propertyDescriptionBookingPage1: z.string().optional(),
									propertyDescriptionBookingPage2: z.string().optional(),
									guestDetailsHeader: z.string().optional(),
									guestEnquiryHeader: z.string().optional(),
									confirmBookingButtonMessage: z.string().optional(),
									roomNotAvailableMessage: z.string().optional(),
									roomNoPriceMessage: z.string().optional(),
									noRoomsAvailableMessage: z.string().optional(),
									generalPolicy: z.string().optional(),
									cancellationPolicy: z.string().optional(),
									locationDescription: z.string().optional(),
									customQuestion1: z.string().optional(),
									customQuestion2: z.string().optional(),
									customQuestion3: z.string().optional(),
									customQuestion4: z.string().optional(),
									customQuestion5: z.string().optional(),
									customQuestion6: z.string().optional(),
									customQuestion7: z.string().optional(),
									customQuestion8: z.string().optional(),
									customQuestion9: z.string().optional(),
									customQuestion10: z.string().optional(),
									upsellItemName1: z.string().optional(),
									upsellItemName2: z.string().optional(),
									upsellItemName3: z.string().optional(),
									upsellItemName4: z.string().optional(),
									upsellItemName5: z.string().optional(),
									upsellItemName6: z.string().optional(),
									upsellItemName7: z.string().optional(),
									upsellItemName8: z.string().optional(),
									upsellItemName9: z.string().optional(),
									upsellItemName10: z.string().optional(),
									upsellItemName11: z.string().optional(),
									upsellItemName12: z.string().optional(),
									upsellItemName13: z.string().optional(),
									upsellItemName14: z.string().optional(),
									upsellItemName15: z.string().optional(),
									upsellItemName16: z.string().optional(),
									upsellItemName17: z.string().optional(),
									upsellItemName18: z.string().optional(),
									upsellItemName19: z.string().optional(),
									upsellItemName20: z.string().optional(),
									upsellItemDescription1: z.string().optional(),
									upsellItemDescription2: z.string().optional(),
									upsellItemDescription3: z.string().optional(),
									upsellItemDescription4: z.string().optional(),
									upsellItemDescription5: z.string().optional(),
									upsellItemDescription6: z.string().optional(),
									upsellItemDescription7: z.string().optional(),
									upsellItemDescription8: z.string().optional(),
									upsellItemDescription9: z.string().optional(),
									upsellItemDescription10: z.string().optional(),
									upsellItemDescription11: z.string().optional(),
									upsellItemDescription12: z.string().optional(),
									upsellItemDescription13: z.string().optional(),
									upsellItemDescription14: z.string().optional(),
									upsellItemDescription15: z.string().optional(),
									upsellItemDescription16: z.string().optional(),
									upsellItemDescription17: z.string().optional(),
									upsellItemDescription18: z.string().optional(),
									upsellItemDescription19: z.string().optional(),
									upsellItemDescription20: z.string().optional(),
									offerName1: z.string().optional(),
									offerName2: z.string().optional(),
									offerName3: z.string().optional(),
									offerName4: z.string().optional(),
									offerName5: z.string().optional(),
									offerName6: z.string().optional(),
									offerName7: z.string().optional(),
									offerName8: z.string().optional(),
									offerName9: z.string().optional(),
									offerName10: z.string().optional(),
									offerName11: z.string().optional(),
									offerName12: z.string().optional(),
									offerName13: z.string().optional(),
									offerName14: z.string().optional(),
									offerName15: z.string().optional(),
									offerName16: z.string().optional(),
									offerDescription1: z.string().optional(),
									offerDescription2: z.string().optional(),
									offerDescription3: z.string().optional(),
									offerDescription4: z.string().optional(),
									offerDescription5: z.string().optional(),
									offerDescription6: z.string().optional(),
									offerDescription7: z.string().optional(),
									offerDescription8: z.string().optional(),
									offerDescription9: z.string().optional(),
									offerDescription10: z.string().optional(),
									offerDescription11: z.string().optional(),
									offerDescription12: z.string().optional(),
									offerDescription13: z.string().optional(),
									offerDescription14: z.string().optional(),
									offerDescription15: z.string().optional(),
									offerDescription16: z.string().optional(),
									offerMoreDetail1: z.string().optional(),
									offerMoreDetail2: z.string().optional(),
									offerMoreDetail3: z.string().optional(),
									offerMoreDetail4: z.string().optional(),
									offerMoreDetail5: z.string().optional(),
									offerMoreDetail6: z.string().optional(),
									offerMoreDetail7: z.string().optional(),
									offerMoreDetail8: z.string().optional(),
									offerMoreDetail9: z.string().optional(),
									offerMoreDetail10: z.string().optional(),
									offerMoreDetail11: z.string().optional(),
									offerMoreDetail12: z.string().optional(),
									offerMoreDetail13: z.string().optional(),
									offerMoreDetail14: z.string().optional(),
									offerMoreDetail15: z.string().optional(),
									offerMoreDetail16: z.string().optional(),
									offerMarketing1: z.string().optional(),
									offerMarketing2: z.string().optional(),
									offerMarketing3: z.string().optional(),
									offerMarketing4: z.string().optional(),
									offerMarketing5: z.string().optional(),
									offerMarketing6: z.string().optional(),
									offerMarketing7: z.string().optional(),
									offerMarketing8: z.string().optional(),
									offerMarketing9: z.string().optional(),
									offerMarketing10: z.string().optional(),
									offerMarketing11: z.string().optional(),
									offerMarketing12: z.string().optional(),
									offerMarketing13: z.string().optional(),
									offerMarketing14: z.string().optional(),
									offerMarketing15: z.string().optional(),
									offerMarketing16: z.string().optional(),
								}),
							)
							.optional(),
						offers: z.array(offerInput).optional(),
						roomTypes: z.array(roomInput).optional(),
						upsellItems: z
							.array(
								z.strictObject({
									index: z.number().int().min(1).max(7).optional(),
									enable: z.boolean().optional(),
									type: z
										.enum([
											'notUsed',
											'optional',
											'optionalQty',
											'optionalPercentage',
											'obligatory',
											'obligatoryCleaning',
											'obligatoryTax',
											'obligatoryPercentTax',
											'obligatoryPercent',
										])
										.optional(),
									amount: z
										.number()
										.optional()
										.describe(
											'In whole units of the currency, so 450 is 450.00',
										),
									per: z
										.enum(['booking', 'room', 'person', 'adult', 'child'])
										.optional(),
									period: z
										.enum([
											'oneTime',
											'daily',
											'dailyPlusOne',
											'weekly',
											'refundable',
										])
										.optional(),
									vat: z.number().optional(),
								}),
							)
							.optional(),
						bookingQuestions: z
							.strictObject({
								guestTitle: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestFirstName: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestLastName: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestEmail: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestPhone: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestMobile: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestFax: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestCompany: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestAddress: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestCity: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestState: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestPostcode: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestCountryText: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestCountrySelect: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestArrivalTime: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								guestComments: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
									})
									.optional(),
								customQuestion1: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion2: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion3: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion4: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion5: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion6: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion7: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion8: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion9: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
								customQuestion10: z
									.strictObject({
										order: z.number().int().optional(),
										usage: z
											.enum([
												'notUsed',
												'optional',
												'compulsory',
												'compulsoryBookingPage',
												'internal',
											])
											.optional(),
										type: z
											.enum([
												'singleLineField',
												'multiLineField',
												'multipleList',
												'multipleSelect',
												'tickBox',
												'dateSelector',
											])
											.optional(),
									})
									.optional(),
							})
							.optional(),
					}),
				)
				.min(1)
				.max(1000)
				.describe('Properties to change'),
		})
		.refine(
			(value) =>
				value.properties.every(
					(item) =>
						Object.values(item).filter((field) => field !== undefined).length >
						1,
				),
			'Give at least one value to change for each id',
		),
	'channels.getSettings': z.strictObject({
		propertyId: id,
		roomId: z.array(id).min(1).optional(),
		channel: z
			.array(z.enum(['iCalExport', 'iCalImport', 'airbnb', 'vrbo']))
			.min(1)
			.optional(),
	}),
	'channels.updateSettings': z.strictObject({
		settings: z
			.array(
				z.union([
					z.strictObject({
						channel: z.enum(['vrbo']),
						currency: z
							.enum(['USD', 'AUD', 'BRL', 'CAD', 'EUR', 'GBP', 'JPY'])
							.optional(),
						properties: z.array(
							z.strictObject({
								id: id.optional(),
								multiplier: z.number().optional(),
								invoiceeId: id.nullable().optional(),
								defaultLanguage: z
									.enum([
										'de',
										'en',
										'es',
										'fi',
										'fr',
										'it',
										'ja',
										'nl',
										'no',
										'pt',
										'sov',
									])
									.optional(),
								showExactLanguage: z.boolean().optional(),
								ownerListingStory: z.string().optional(),
								uniqueBenefits: z.string().optional(),
								whyPurchased: z.string().optional(),
								yearPurchased: z.string().optional(),
								acceptedPaymentType: z
									.enum(['all', 'invoiceOnly', 'cardOnly'])
									.optional(),
								paymentInvoiceDescription: z.string().optional(),
								paymentSchedule: z.enum(['atCheckin', 'atBooking']).optional(),
								merchantName: z.string().optional(),
								roomTypes: z.array(open).optional(),
							}),
						),
					}),
					z.strictObject({
						channel: z.enum(['airbnb']),
						properties: z.array(
							z.strictObject({
								id: id.optional(),
								multiplier: z
									.union([z.number(), z.string()])
									.nullable()
									.optional(),
								currency: z
									.enum([
										'AED',
										'ALL',
										'AMD',
										'ARS',
										'AUD',
										'AZN',
										'BDT',
										'BGN',
										'BHD',
										'BND',
										'BRL',
										'CAD',
										'CHF',
										'CLP',
										'CNY',
										'COP',
										'CRC',
										'CZK',
										'DKK',
										'DOP',
										'EGP',
										'EUR',
										'FJD',
										'GBP',
										'GEL',
										'HKD',
										'HRK',
										'HUF',
										'INR',
										'IDR',
										'IRR',
										'ILS',
										'ISK',
										'JOD',
										'JPY',
										'KES',
										'KRW',
										'LBP',
										'LKR',
										'MAD',
										'MMK',
										'MXN',
										'MYR',
										'MZN',
										'NOK',
										'NZD',
										'OMR',
										'PHP',
										'PLN',
										'RON',
										'RSD',
										'RUB',
										'SAR',
										'SEK',
										'SGD',
										'TWD',
										'THB',
										'TND',
										'TRY',
										'TZS',
										'UAH',
										'USD',
										'VND',
										'XOF',
										'XPF',
										'YER',
										'ZAR',
									])
									.optional(),
								inquiryAndRequests: z
									.enum([
										'ignore',
										'importAll',
										'importOnlyContainingBookingNumber',
									])
									.optional(),
								invoiceeId: id.nullable().optional(),
								roomTypes: z.array(open).optional(),
							}),
						),
					}),
					z.strictObject({
						channel: z.enum(['iCalExport']),
						properties: z.array(
							z.strictObject({
								id: id.optional(),
								seed: z.string().optional(),
								iCalSumamry: z.string().optional(),
								iCalPropertyDescription: z.string().optional(),
								roomTypes: z.array(open).optional(),
							}),
						),
					}),
					z.strictObject({
						channel: z.enum(['iCalImport']),
						properties: z.array(
							z.strictObject({
								id: id.optional(),
								modificationNotification: z
									.enum([
										'modificationAllowedBookingNotificationOnly',
										'modificationAllowedBookingCancelNotification',
										'modificationAllowedNoEmailNotification',
										'modificationProhibitedBookingNotificationOnly',
										'modificationProhibitedNoEmailNotification',
									])
									.optional(),
								roomTypes: z.array(open).optional(),
							}),
						),
					}),
				]),
			)
			.min(1)
			.max(1000)
			.describe('Settings of a channel, for properties and their rooms'),
	}),
	'airbnb.listUsers': z.strictObject({}),
	'airbnb.listListings': z.strictObject({
		airbnbUserId: id,
		airbnbListingId: id
			.optional()
			.describe(
				'If the airbnbListingId is not specified then all listings will be returned. Must be included to see room data.',
			),
		airbnbApiVersion: z.string().optional(),
	}),
	'airbnb.listReviews': z.strictObject({ roomId: id }),
	'airbnb.importListing': z.strictObject({
		airbnbUserId: id.describe('Airbnb user id, from airbnb.listUsers'),
		airbnbListingId: id.describe('Airbnb listing id, from airbnb.listListings'),
		connect: z
			.enum(['none', 'inventory', 'limited', 'full'])
			.describe(
				'What to keep in step with Airbnb: none, only prices and availability, limited, or full',
			),
		propertyId: id
			.optional()
			.describe(
				'Property to import into. A new property is made when it is left out',
			),
		importBlockedDates: z
			.boolean()
			.optional()
			.describe('Import dates that are blocked at Airbnb'),
		importBookings: z
			.boolean()
			.optional()
			.describe('Import the bookings from Airbnb'),
	}),
	'airbnb.connectRoom': z.strictObject({
		airbnbUserId: id.describe('Airbnb user id, from airbnb.listUsers'),
		airbnbListingId: id.describe('Airbnb listing id, from airbnb.listListings'),
		connect: z
			.enum(['none', 'inventory', 'limited', 'full'])
			.describe(
				'What to keep in step with Airbnb: none, only prices and availability, limited, or full',
			),
		roomId: id.describe('Room that takes over the listing'),
	}),
	'airbnb.disconnectRoom': z.strictObject({
		roomId: id.describe('Room to disconnect'),
	}),
	'bookingcom.report': z.strictObject({
		bookingId: id.describe('Booking id'),
		action: z
			.enum(['reportInvalidCard', 'reportNoShow', 'reportCancel'])
			.describe(
				'reportInvalidCard before check-in, or reportNoShow and reportCancel',
			),
	}),
	'bookingcom.listReviews': z.strictObject({
		propertyId: id,
		from: z.iso.date().describe('Gets reviews made on or after this date.'),
	}),
	'payments.createCheckout': z.strictObject({
		bookingId: id.describe('Booking id'),
		line_items: z
			.array(
				z.strictObject({
					price_data: z.strictObject({
						currency: z.string().describe('Currency, such as eur'),
						product_data: z.strictObject({
							name: z.string().describe('What the guest pays for'),
						}),
						unit_amount: z
							.number()
							.int()
							.min(1)
							.describe(
								'Price of one in the smallest unit of the currency, so 20000 is 200.00 euros',
							),
					}),
					quantity: z.number().int().min(1).describe('How many'),
				}),
			)
			.min(1)
			.max(1000)
			.describe('What to pay for'),
		success_url: z
			.string()
			.describe(
				'Address to open after paying. Stripe fills in {CHECKOUT_SESSION_ID}',
			),
		cancel_url: z.string().describe('Address to open when the guest goes back'),
		capture: z
			.boolean()
			.optional()
			.describe('false only reserves the amount on the card'),
	}),
	'payments.charge': z.strictObject({
		stripePaymentMethodId: id.describe(
			'Payment method id, from payments.listCards',
		),
		bookingId: id.describe('Booking id'),
		amount: z
			.number()
			.positive()
			.describe(
				'Amount to charge, such as 123.45. In whole units of the currency, so 200 is 200.00 EUR',
			),
		currency: z.string().describe('Currency, such as EUR'),
		description: z.string().optional().describe('Text for the payment'),
		capture: z
			.boolean()
			.optional()
			.describe('false only reserves the amount, for payments.capture later'),
		moto: z.boolean().optional().describe('true for an order by mail or phone'),
	}),
	'payments.refund': z.strictObject({
		stripeChargeId: id.describe('Charge id, from payments.listCharges'),
		bookingId: id.describe('Booking id'),
		amount: z
			.number()
			.positive()
			.describe(
				'Amount to pay back, such as 123.45. In whole units of the currency, so 200 is 200.00 EUR',
			),
	}),
	'payments.release': z.strictObject({
		stripeChargeId: id.describe('Charge id, from payments.listCharges'),
		bookingId: id.describe('Booking id'),
	}),
	'payments.capture': z.strictObject({
		stripeChargeId: id.describe('Charge id, from payments.listCharges'),
		bookingId: id.describe('Booking id'),
		amount: z
			.number()
			.positive()
			.describe(
				'Amount to take, up to what was reserved. In whole units of the currency, so 200 is 200.00 EUR',
			),
	}),
	'payments.detachCard': z.strictObject({
		stripePaymentMethodId: id.describe(
			'Payment method id, from payments.listCards',
		),
		bookingId: id.describe('Booking id'),
	}),
	'payments.listCards': z.strictObject({
		bookingId: id,
		stripePaymentMethodId: id.optional(),
		stripeApiVersion: z.string().optional(),
	}),
	'payments.listCharges': z.strictObject({
		bookingId: id,
		stripeChargeId: id
			.optional()
			.describe('If not specified all charges will be returned'),
		stripeApiVersion: z.string().optional(),
	}),
};

export const beds24EndpointOutputSchemas = {
	'account.get': z.looseObject({
		validToken: flag,
		token: z
			.looseObject({
				ownerId: text.nullish(),
				expiresIn: count.nullish(),
				created: text.nullish(),
				scopes: z.array(text).nullish(),
				deviceName: text.nullish(),
				linkedProperties: flag.nullish(),
				onlyPropertyId: text.nullish(),
				whiteListOnly: flag.nullish(),
				whiteList: z.array(text).nullish(),
			})
			.nullish(),
		diagnostics: z.looseObject({ requestIp: text.nullish() }).nullish(),
	}),
	'bookings.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				propertyId: text.nullish(),
				apiSourceId: text.nullish(),
				apiSource: text.nullish(),
				channel: text.nullish(),
				bookingGroup: z
					.looseObject({
						master: count.nullish(),
						ids: z.array(text).nullish(),
					})
					.nullish(),
				masterId: text.nullish(),
				roomId: text.nullish(),
				unitId: text.nullish(),
				roomQty: count.nullish(),
				status: text.nullish(),
				arrival: text.nullish(),
				departure: text.nullish(),
				numAdult: count.nullish(),
				numChild: count.nullish(),
				title: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				mobile: text.nullish(),
				fax: text.nullish(),
				company: text.nullish(),
				address: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postcode: text.nullish(),
				country: text.nullish(),
				country2: text.nullish(),
				arrivalTime: text.nullish(),
				voucher: text.nullish(),
				comments: text.nullish(),
				notes: text.nullish(),
				message: text.nullish(),
				groupNote: text.nullish(),
				custom1: text.nullish(),
				custom2: text.nullish(),
				custom3: text.nullish(),
				custom4: text.nullish(),
				custom5: text.nullish(),
				custom6: text.nullish(),
				custom7: text.nullish(),
				custom8: text.nullish(),
				custom9: text.nullish(),
				custom10: text.nullish(),
				flagColor: text.nullish(),
				flagText: text.nullish(),
				lang: text.nullish(),
				price: count.nullish(),
				deposit: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				tax: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				commission: count
					.nullish()
					.describe('In whole units of the currency, so 450 is 450.00'),
				refererEditable: text.nullish(),
				rateDescription: text.nullish(),
				invoiceeId: text.nullish(),
				stripeToken: text.nullish(),
				pcibookingToken: text.nullish(),
				apiMessage: text.nullish(),
				invoiceItems: z
					.array(
						z.looseObject({
							id: text.nullish(),
							type: text.nullish(),
							bookingId: text.nullish(),
							invoiceeId: text.nullish(),
							description: text.nullish(),
							status: text.nullish(),
							qty: count.nullish(),
							amount: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							vatRate: count.nullish(),
							createdBy: count.nullish(),
							invoiceId: text.nullish(),
							subType: count.nullish(),
						}),
					)
					.nullish(),
				infoItems: z
					.array(
						z.looseObject({
							code: text.nullish(),
							text: text.nullish(),
							bookingId: text.nullish(),
							id: text.nullish(),
							createTime: text.nullish(),
						}),
					)
					.nullish(),
				subStatus: text.nullish(),
				statusCode: count.nullish(),
				offerId: text.nullish(),
				referer: text.nullish(),
				reference: text.nullish(),
				apiReference: text.nullish(),
				allowChannelUpdate: text.nullish(),
				allowAutoAction: text.nullish(),
				allowReview: text.nullish(),
				allowCancellation: z
					.looseObject({
						type: text.nullish(),
						daysBeforeArrivalValue: count.nullish(),
					})
					.nullish(),
				bookingTime: text.nullish(),
				modifiedTime: text.nullish(),
				cancelTime: text.nullish(),
				guests: z
					.array(
						z.looseObject({
							id: text.nullish(),
							title: text.nullish(),
							firstName: text.nullish(),
							lastName: text.nullish(),
							email: text.nullish(),
							phone: text.nullish(),
							mobile: text.nullish(),
							company: text.nullish(),
							address: text.nullish(),
							city: text.nullish(),
							state: text.nullish(),
							postcode: text.nullish(),
							country: text.nullish(),
							country2: text.nullish(),
							flagText: text.nullish(),
							flagColor: text.nullish(),
							note: text.nullish(),
							custom1: text.nullish(),
							custom2: text.nullish(),
							custom3: text.nullish(),
							custom4: text.nullish(),
							custom5: text.nullish(),
							custom6: text.nullish(),
							custom7: text.nullish(),
							custom8: text.nullish(),
							custom9: text.nullish(),
							custom10: text.nullish(),
						}),
					)
					.nullish(),
				actions: z
					.looseObject({
						notifyGuest: flag.nullish(),
						notifyHost: flag.nullish(),
						assignBooking: flag.nullish(),
						checkAvailability: flag.nullish(),
						makeGroup: flag.nullish(),
						assignInvoiceNumber: flag.nullish(),
						assignInvoiceNumberInvoicee: count.nullish(),
						autoInvoiceItemCharge: flag.nullish(),
						deleteInvoice: flag.nullish(),
						allowWebhooks: flag.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'bookings.create': z.array(multiplePostResponseReply),
	'bookings.update': z.array(multiplePostResponseReply),
	'bookings.changeStay': z.array(multiplePostResponseReply),
	'bookings.deleteInfoItem': z.array(multiplePostResponseReply),
	'bookings.delete': z.array(multiplePostResponseReply),
	'messages.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(messageReply),
	}),
	'messages.send': z.array(multiplePostResponseReply),
	'messages.addNote': z.array(multiplePostResponseReply),
	'messages.setRead': z.array(multiplePostResponseReply),
	'messages.setAllRead': z.null(),
	'invoices.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.looseObject({
				invoiceId: text.nullish(),
				invoiceDate: text.nullish(),
				invoiceItems: z.array(invoiceItemReply).nullish(),
			}),
		),
	}),
	'inventory.listOffers': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.looseObject({
				roomId: text.nullish(),
				propertyId: text.nullish(),
				offers: z.array(offerResponseReply).nullish(),
			}),
		),
	}),
	'inventory.listAvailability': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(availabilityReply),
	}),
	'inventory.listUnitBookings': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(unitBookingsReply),
	}),
	'calendar.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.looseObject({
				propertyId: text.nullish(),
				roomId: text.nullish(),
				calendar: z
					.array(
						z.looseObject({
							from: text.nullish(),
							to: text.nullish(),
							numAvail: count.nullish(),
							minStay: count.nullish(),
							maxStay: count.nullish(),
							multiplier: count.nullish(),
							override: text.nullish(),
							price1: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price2: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price3: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price4: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price5: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price6: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price7: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price8: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price9: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price10: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price11: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price12: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price13: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price14: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price15: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							price16: count
								.nullish()
								.describe('In whole units of the currency, so 450 is 450.00'),
							channels: z
								.record(
									z.string(),
									z.looseObject({ maxBookings: open.nullish() }),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'calendar.update': z.array(multiplePostResponseReply),
	'fixedPrices.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(fixedPriceReply),
	}),
	'fixedPrices.create': z.array(multiplePostResponseReply),
	'fixedPrices.update': z.array(multiplePostResponseReply),
	'accounts.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(accountReply),
	}),
	'accounts.update': z.array(multiplePostResponseReply),
	'properties.list': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(propertyReply),
	}),
	'properties.create': z.array(multiplePostResponseReply),
	'properties.update': z.array(multiplePostResponseReply),
	'channels.getSettings': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.union([
				airbnbSettingsGetReply,
				vrboSettingsPostReply,
				iCalExportSettingsGetReply,
				iCalImportSettingsGetReply,
			]),
		),
	}),
	'channels.updateSettings': z.array(multiplePostResponseReply),
	'airbnb.listUsers': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(
			z.looseObject({
				airbnbUser: z
					.looseObject({
						airbnbUserId: text.nullish(),
						firstName: text.nullish(),
						picture: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'airbnb.listListings': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(airbnbListingReply),
	}),
	'airbnb.listReviews': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(airbnbReviewReply),
	}),
	'airbnb.importListing': z.array(multiplePostResponseReply),
	'airbnb.connectRoom': z.array(multiplePostResponseReply),
	'airbnb.disconnectRoom': z.array(multiplePostResponseReply),
	'bookingcom.report': z.array(multiplePostResponseReply),
	'bookingcom.listReviews': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(bookingReviewReply),
	}),
	'payments.createCheckout': z.array(multiplePostResponseReply),
	'payments.charge': z.array(multiplePostResponseReply),
	'payments.refund': z.array(multiplePostResponseReply),
	'payments.release': z.array(multiplePostResponseReply),
	'payments.capture': z.array(multiplePostResponseReply),
	'payments.detachCard': z.array(multiplePostResponseReply),
	'payments.listCards': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(stripePaymentMethodReply),
	}),
	'payments.listCharges': z.looseObject({
		success: flag.nullish(),
		type: text.nullish(),
		count: count.nullish(),
		pages: pagesReply.nullish(),
		data: z.array(stripeChargeReply),
	}),
};
