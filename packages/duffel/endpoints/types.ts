import { z } from 'zod';

export const duffelEndpointInputSchemas = {
	'airlines.getAirlines': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'airlines.getAirlineById': z.strictObject({ id: z.string().min(1) }),
	'accommodation.getAccommodationSuggestions': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				accommodation_type_excludes: z
					.array(
						z.enum([
							'aparthotel',
							'apartment',
							'cabin',
							'campsite',
							'capsule_hotel',
							'farm_stay',
							'glamping',
							'guest_house',
							'holiday_park',
							'hostel',
							'hotel',
							'houseboat',
							'lodge',
							'love_hotel',
							'motel',
							'resort',
							'ryokan',
							'vacation_home',
							'villa',
						]),
					)
					.optional(),
				accommodation_type_includes: z
					.array(
						z.enum([
							'aparthotel',
							'apartment',
							'cabin',
							'campsite',
							'capsule_hotel',
							'farm_stay',
							'glamping',
							'guest_house',
							'holiday_park',
							'hostel',
							'hotel',
							'houseboat',
							'lodge',
							'love_hotel',
							'motel',
							'resort',
							'ryokan',
							'vacation_home',
							'villa',
						]),
					)
					.optional(),
				location: z
					.strictObject({
						geographic_coordinates: z.strictObject({
							latitude: z.number(),
							longitude: z.number(),
						}),
						radius: z.number().int().optional(),
					})
					.optional(),
				query: z.string().min(1),
			}),
		}),
	}),
	'accommodation.getAccommodation': z.strictObject({ id: z.string().min(1) }),
	'accommodation.listAccommodation': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		latitude: z.number(),
		longitude: z.number(),
		radius: z.number().int(),
		'accommodation_type_includes[]': z
			.array(
				z.enum([
					'aparthotel',
					'apartment',
					'cabin',
					'campsite',
					'capsule_hotel',
					'farm_stay',
					'glamping',
					'guest_house',
					'holiday_park',
					'hostel',
					'hotel',
					'houseboat',
					'lodge',
					'love_hotel',
					'motel',
					'resort',
					'ryokan',
					'vacation_home',
					'villa',
				]),
			)
			.optional(),
		'accommodation_type_excludes[]': z
			.array(
				z.enum([
					'aparthotel',
					'apartment',
					'cabin',
					'campsite',
					'capsule_hotel',
					'farm_stay',
					'glamping',
					'guest_house',
					'holiday_park',
					'hostel',
					'hotel',
					'houseboat',
					'lodge',
					'love_hotel',
					'motel',
					'resort',
					'ryokan',
					'vacation_home',
					'villa',
				]),
			)
			.optional(),
	}),
	'aircraft.getAircraft': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
	}),
	'aircraft.getAircraftById': z.strictObject({ id: z.string().min(1) }),
	'airlineInitiatedChanges.updateAirlineInitiatedChanges': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				action_taken: z.enum(['accepted', 'cancelled', 'changed']),
			}),
		}),
	}),
	'airlineInitiatedChanges.getAirlineInitiatedChanges': z.strictObject({
		order_id: z.string().min(1).optional(),
	}),
	'airlineInitiatedChanges.acceptAirlineInitiatedChanges': z.strictObject({
		id: z.string().min(1),
	}),
	'airports.getAirports': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		iata_country_code: z.string().min(1).optional(),
	}),
	'airports.getAirportById': z.strictObject({ id: z.string().min(1) }),
	'bookings.listBookings': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		user_id: z.string().min(1).optional(),
	}),
	'bookings.createBooking': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				accommodation_special_requests: z.string().min(1).optional(),
				email: z.string().min(1),
				guests: z.array(
					z.strictObject({
						family_name: z.string().min(1),
						given_name: z.string().min(1),
						user_id: z.string().min(1).optional(),
					}),
				),
				loyalty_programme_account_number: z.string().min(1).optional(),
				metadata: z.record(z.string(), z.json()).optional(),
				payment: z
					.strictObject({
						three_d_secure_session_id: z.string().min(1).optional(),
					})
					.optional(),
				phone_number: z.string().min(1),
				quote_id: z.string().min(1),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'bookings.cancelBooking': z.strictObject({ booking_id: z.string().min(1) }),
	'bookings.getBooking': z.strictObject({ id: z.string().min(1) }),
	'bookings.updateBooking': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({ users: z.array(z.string().min(1)) }),
		}),
	}),
	'loyaltyProgrammes.getLoyaltyProgrammeById': z.strictObject({
		id: z.string().min(1),
	}),
	'loyaltyProgrammes.getLoyaltyProgrammes': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'offerRequests.getOfferRequestById': z.strictObject({
		id: z.string().min(1),
		view: z.enum(['offers', 'itineraries']).optional(),
	}),
	'offerRequests.getOfferRequests': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'offerRequests.createOfferRequest': z.strictObject({
		return_offers: z.boolean().optional(),
		supplier_timeout: z.number().int().optional(),
		view: z.enum(['offers', 'itineraries']).optional(),
		body: z.strictObject({
			data: z.strictObject({
				airline_credit_ids: z.array(z.string().min(1)).optional(),
				cabin_class: z
					.enum(['first', 'business', 'premium_economy', 'economy'])
					.optional(),
				include_split_ticket: z.boolean().optional(),
				max_connections: z.number().int().optional(),
				passengers: z.array(z.record(z.string(), z.json())),
				private_fares: z.json().optional(),
				slices: z.array(
					z.strictObject({
						arrival_time: z.record(z.string(), z.json()).optional(),
						departure_date: z.string().min(1),
						departure_time: z.record(z.string(), z.json()).optional(),
						destination: z.string().min(1),
						origin: z.string().min(1),
					}),
				),
			}),
		}),
	}),
	'offers.getOfferById': z.strictObject({
		id: z.string().min(1),
		return_available_services: z.boolean().optional(),
	}),
	'offers.updateOfferPassengerById': z.strictObject({
		offer_id: z.string().min(1),
		offer_passenger_id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				family_name: z.string().min(1),
				given_name: z.string().min(1),
				loyalty_programme_accounts: z
					.array(
						z.strictObject({
							account_number: z.string().min(1).optional(),
							airline_iata_code: z.string().min(1).optional(),
						}),
					)
					.optional(),
			}),
		}),
	}),
	'offers.priceOffer': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				intended_payment_methods: z.array(z.record(z.string(), z.json())),
				intended_services: z.array(
					z.strictObject({ id: z.string().min(1), quantity: z.number().int() }),
				),
			}),
		}),
	}),
	'offers.getUpsellOffers': z.strictObject({ id: z.string().min(1) }),
	'offers.getOffers': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		offer_request_id: z.string().min(1),
		sort: z.enum(['total_amount', 'total_duration']).optional(),
		max_connections: z.number().int().optional(),
	}),
	'orderCancellations.getOrderCancellations': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		order_id: z.string().min(1).optional(),
	}),
	'orderCancellations.createOrderCancellation': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({ order_id: z.string().min(1) }),
		}),
	}),
	'orderCancellations.getOrderCancellationById': z.strictObject({
		id: z.string().min(1),
	}),
	'orderCancellations.confirmOrderCancellation': z.strictObject({
		id: z.string().min(1),
	}),
	'orderChangeOffers.getOrderChangeOffersByOrderChangeRequestId':
		z.strictObject({
			after: z.string().min(1).optional(),
			before: z.string().min(1).optional(),
			limit: z.number().int().optional(),
			order_change_request_id: z.string().min(1),
			sort: z.enum(['change_total_amount', 'total_duration']).optional(),
			max_connections: z.number().int().optional(),
		}),
	'orderChangeOffers.getOrderChangeOfferById': z.strictObject({
		id: z.string().min(1),
	}),
	'orderChangeRequests.getOrderChangeRequestById': z.strictObject({
		id: z.string().min(1),
	}),
	'orderChangeRequests.createOrderChangeRequest': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				order_id: z.string().min(1),
				private_fares: z.json().optional(),
				slices: z
					.strictObject({
						add: z.array(z.record(z.string(), z.json())).optional(),
						remove: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'orderChanges.getOrderChangeById': z.strictObject({ id: z.string().min(1) }),
	'orderChanges.confirmOrderChange': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				payment: z
					.strictObject({
						amount: z.string().min(1),
						currency: z.string().min(1),
						three_d_secure_session_id: z.string().min(1).optional(),
						type: z.enum(['arc_bsp_cash', 'balance', 'card']),
					})
					.optional(),
			}),
		}),
	}),
	'orderChanges.createOrderChange': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({ selected_order_change_offer: z.string().min(1) }),
		}),
	}),
	'orders.getOrderById': z.strictObject({ id: z.string().min(1) }),
	'orders.updateOrderById': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				metadata: z.record(z.string(), z.json()).optional(),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'orders.getOrders': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		booking_reference: z.string().min(1).optional(),
		offer_id: z.string().min(1).optional(),
		awaiting_payment: z.boolean().optional(),
		sort: z
			.enum([
				'payment_required_by',
				'total_amount',
				'created_at',
				'next_departure',
			])
			.optional(),
		'owner_id[]': z.array(z.string().min(1)).optional(),
		'origin_id[]': z.array(z.string().min(1)).optional(),
		'destination_id[]': z.array(z.string().min(1)).optional(),
		departing_at: z
			.strictObject({
				after: z.string().min(1).optional(),
				before: z.string().min(1).optional(),
			})
			.optional(),
		arriving_at: z
			.strictObject({
				after: z.string().min(1).optional(),
				before: z.string().min(1).optional(),
			})
			.optional(),
		created_at: z
			.strictObject({
				after: z.string().min(1).optional(),
				before: z.string().min(1).optional(),
			})
			.optional(),
		'passenger_name[]': z.array(z.string().min(1)).optional(),
		requires_action: z.boolean().optional(),
		user_id: z.string().min(1).optional(),
	}),
	'orders.createOrder': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				metadata: z.record(z.string(), z.json()).optional(),
				passengers: z.array(
					z.strictObject({
						born_on: z.string().min(1),
						email: z.string().min(1),
						family_name: z.string().min(1),
						gender: z.enum(['m', 'f']),
						given_name: z.string().min(1),
						id: z.string().min(1),
						identity_documents: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						infant_passenger_id: z.string().min(1).optional(),
						phone_number: z.string().min(1),
						title: z.enum(['mr', 'ms', 'mrs', 'miss', 'dr']),
						user_id: z.string().min(1).optional(),
					}),
				),
				payments: z.array(
					z.strictObject({
						amount: z.string().min(1),
						currency: z.string().min(1),
						three_d_secure_session_id: z.string().min(1).optional(),
						type: z.enum(['arc_bsp_cash', 'balance', 'card']),
					}),
				),
				selected_offers: z.array(z.string().min(1)),
				services: z
					.array(
						z.strictObject({
							id: z.string().min(1),
							quantity: z.number().int(),
						}),
					)
					.optional(),
				type: z.enum(['instant', 'hold']).optional(),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'orders.createOrderServices': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				add_services: z.array(
					z.strictObject({ id: z.string().min(1), quantity: z.number().int() }),
				),
				payment: z
					.strictObject({
						amount: z.string().min(1),
						currency: z.string().min(1),
						type: z.enum(['balance']),
					})
					.optional(),
			}),
		}),
	}),
	'orders.priceOrder': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				intended_payment_methods: z.array(z.record(z.string(), z.json())),
			}),
		}),
	}),
	'orders.getOrderAvailableServices': z.strictObject({ id: z.string().min(1) }),
	'payments.getPayments': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		order_id: z.string().min(1),
	}),
	'payments.createPayment': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				order_id: z.string().min(1),
				payment: z.strictObject({
					amount: z.string().min(1),
					currency: z.string().min(1),
					three_d_secure_session_id: z.string().min(1).optional(),
					type: z.enum(['arc_bsp_cash', 'balance', 'card']),
				}),
			}),
		}),
	}),
	'payments.getPaymentById': z.strictObject({ id: z.string().min(1) }),
	'places.getPlaceSuggestions': z.strictObject({
		query: z.string().min(1).optional(),
		rad: z.string().min(1).optional(),
		lat: z.string().min(1).optional(),
		lng: z.string().min(1).optional(),
	}),
	'quotes.createQuote': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({ rate_id: z.string().min(1) }),
		}),
	}),
	'quotes.getQuote': z.strictObject({ id: z.string().min(1) }),
	'seatMaps.getSeatMaps': z.strictObject({ offer_id: z.string().min(1) }),
	'webhooks.getWebhook': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
	}),
	'webhooks.createWebhook': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				events: z.array(z.string().min(1)),
				url: z.string().min(1),
			}),
		}),
	}),
	'webhooks.updateWebhook': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				active: z.boolean().optional(),
				events: z.array(z.string().min(1)).optional(),
				url: z.string().min(1).optional(),
			}),
		}),
	}),
};
export const duffelEndpointOutputSchemas = {
	'airlines.getAirlines': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string().nullish(),
				id: z.string(),
				iata_code: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airlines.getAirlineById': z.looseObject({
		data: z.looseObject({
			name: z.string().nullish(),
			id: z.string(),
			iata_code: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'accommodation.getAccommodationSuggestions': z.looseObject({
		data: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'accommodation.getAccommodation': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			name: z.string().nullish(),
			id: z.string(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'accommodation.listAccommodation': z.looseObject({
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				id: z.string(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'aircraft.getAircraft': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string().nullish(),
				id: z.string(),
				iata_code: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'aircraft.getAircraftById': z.looseObject({
		data: z.looseObject({
			name: z.string().nullish(),
			id: z.string(),
			iata_code: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airlineInitiatedChanges.updateAirlineInitiatedChanges': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			order_id: z.string().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airlineInitiatedChanges.getAirlineInitiatedChanges': z.looseObject({
		data: z.array(
			z.looseObject({
				updated_at: z.string().nullish(),
				order_id: z.string().nullish(),
				id: z.string(),
				created_at: z.string().nullish(),
				available_actions: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airlineInitiatedChanges.acceptAirlineInitiatedChanges': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			order_id: z.string().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airports.getAirports': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string().nullish(),
				id: z.string(),
				iata_code: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'airports.getAirportById': z.looseObject({
		data: z.looseObject({
			name: z.string().nullish(),
			id: z.string(),
			iata_code: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bookings.listBookings': z.looseObject({
		data: z.array(
			z.looseObject({
				status: z.string().nullish(),
				metadata: z.json().nullish(),
				id: z.string(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bookings.createBooking': z.looseObject({
		data: z.looseObject({
			status: z.string().nullish(),
			metadata: z.json().nullish(),
			id: z.string(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bookings.cancelBooking': z.looseObject({
		data: z.looseObject({
			status: z.string().nullish(),
			metadata: z.json().nullish(),
			id: z.string(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bookings.getBooking': z.looseObject({
		data: z.looseObject({
			status: z.string().nullish(),
			metadata: z.json().nullish(),
			id: z.string(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'bookings.updateBooking': z.looseObject({
		data: z.looseObject({
			status: z.string().nullish(),
			metadata: z.json().nullish(),
			id: z.string(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'loyaltyProgrammes.getLoyaltyProgrammeById': z.looseObject({
		data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'loyaltyProgrammes.getLoyaltyProgrammes': z.looseObject({
		data: z.array(
			z.looseObject({ name: z.string().nullish(), id: z.string() }),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offerRequests.getOfferRequestById': z.looseObject({
		data: z.looseObject({
			slices: z.json().nullish(),
			passengers: z.json().nullish(),
			offers: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offerRequests.getOfferRequests': z.looseObject({
		data: z.array(
			z.looseObject({
				slices: z.json().nullish(),
				passengers: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offerRequests.createOfferRequest': z.looseObject({
		data: z.looseObject({
			slices: z.json().nullish(),
			passengers: z.json().nullish(),
			offers: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offers.getOfferById': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offers.updateOfferPassengerById': z.looseObject({
		data: z.looseObject({ type: z.string().nullish(), id: z.string() }),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offers.priceOffer': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offers.getUpsellOffers': z.looseObject({
		data: z.array(
			z.looseObject({
				updated_at: z.string().nullish(),
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				slices: z.json().nullish(),
				passengers: z.json().nullish(),
				owner: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
				conditions: z.json().nullish(),
				base_amount: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'offers.getOffers': z.looseObject({
		data: z.array(
			z.looseObject({
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				slices: z.json().nullish(),
				passengers: z.json().nullish(),
				owner: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
				conditions: z.json().nullish(),
				base_amount: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderCancellations.getOrderCancellations': z.looseObject({
		data: z.array(
			z.looseObject({
				refund_currency: z.string().nullish(),
				refund_amount: z.union([z.number(), z.string()]).nullish(),
				order_id: z.string().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				expires_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderCancellations.createOrderCancellation': z.looseObject({
		data: z.looseObject({
			refund_currency: z.string().nullish(),
			refund_amount: z.union([z.number(), z.string()]).nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderCancellations.getOrderCancellationById': z.looseObject({
		data: z.looseObject({
			refund_currency: z.string().nullish(),
			refund_amount: z.union([z.number(), z.string()]).nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderCancellations.confirmOrderCancellation': z.looseObject({
		data: z.looseObject({
			refund_currency: z.string().nullish(),
			refund_amount: z.union([z.number(), z.string()]).nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChangeOffers.getOrderChangeOffersByOrderChangeRequestId': z.looseObject(
		{
			data: z.array(
				z.looseObject({
					updated_at: z.string().nullish(),
					slices: z.json().nullish(),
					live_mode: z.boolean().nullish(),
					id: z.string(),
					expires_at: z.string().nullish(),
					created_at: z.string().nullish(),
					conditions: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		},
	),
	'orderChangeOffers.getOrderChangeOfferById': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			slices: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChangeRequests.getOrderChangeRequestById': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			slices: z.json().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChangeRequests.createOrderChangeRequest': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			slices: z.json().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChanges.getOrderChangeById': z.looseObject({
		data: z.looseObject({
			slices: z.json().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChanges.confirmOrderChange': z.looseObject({
		data: z.looseObject({
			slices: z.json().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orderChanges.createOrderChange': z.looseObject({
		data: z.looseObject({
			slices: z.json().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			expires_at: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.getOrderById': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			services: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			metadata: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			booking_reference: z.string().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.updateOrderById': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			services: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			metadata: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			booking_reference: z.string().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.getOrders': z.looseObject({
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				slices: z.json().nullish(),
				services: z.json().nullish(),
				passengers: z.json().nullish(),
				owner: z.json().nullish(),
				metadata: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				created_at: z.string().nullish(),
				conditions: z.json().nullish(),
				booking_reference: z.string().nullish(),
				base_amount: z.union([z.number(), z.string()]).nullish(),
				available_actions: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.createOrder': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			services: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			metadata: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			booking_reference: z.string().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.createOrderServices': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			services: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			metadata: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			booking_reference: z.string().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.priceOrder': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			slices: z.json().nullish(),
			services: z.json().nullish(),
			passengers: z.json().nullish(),
			owner: z.json().nullish(),
			metadata: z.json().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
			conditions: z.json().nullish(),
			booking_reference: z.string().nullish(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
			available_actions: z.json().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'orders.getOrderAvailableServices': z.looseObject({
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				id: z.string(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'payments.getPayments': z.looseObject({
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				status: z.string().nullish(),
				order_id: z.string().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'payments.createPayment': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			status: z.string().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'payments.getPaymentById': z.looseObject({
		data: z.looseObject({
			type: z.string().nullish(),
			status: z.string().nullish(),
			order_id: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'places.getPlaceSuggestions': z.looseObject({
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				id: z.string(),
				iata_code: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'quotes.createQuote': z.looseObject({
		data: z.looseObject({
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			id: z.string(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'quotes.getQuote': z.looseObject({
		data: z.looseObject({
			total_currency: z.string().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			id: z.string(),
			base_amount: z.union([z.number(), z.string()]).nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'seatMaps.getSeatMaps': z.looseObject({
		data: z.array(z.looseObject({ id: z.string() })),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'webhooks.getWebhook': z.looseObject({
		data: z.array(
			z.looseObject({
				updated_at: z.string().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'webhooks.createWebhook': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'webhooks.updateWebhook': z.looseObject({
		data: z.looseObject({
			updated_at: z.string().nullish(),
			live_mode: z.boolean().nullish(),
			id: z.string(),
			created_at: z.string().nullish(),
		}),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
};
