import { z } from 'zod';

export const duffelEndpointInputSchemas = {
	'offers.updateOfferPassengerById': z.strictObject({
		offer_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		offer_passenger_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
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
	'offers.getUpsellOffers': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'airlines.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'airlines.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'accommodation.suggest': z.strictObject({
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
					.nullable()
					.optional(),
				query: z.string().min(1),
			}),
		}),
	}),
	'accommodation.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'accommodation.list': z.strictObject({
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
	'aircraft.list': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
	}),
	'aircraft.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'airlineInitiatedChanges.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				action_taken: z.enum(['accepted', 'cancelled', 'changed']).nullable(),
			}),
		}),
	}),
	'airlineInitiatedChanges.list': z.strictObject({
		order_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'airlineInitiatedChanges.accept': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'airports.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		iata_country_code: z.string().min(1).optional(),
	}),
	'airports.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bookings.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		user_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'bookings.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				accommodation_special_requests: z.string().min(1).nullable().optional(),
				email: z.string().min(1),
				guests: z.array(
					z.strictObject({
						family_name: z.string().min(1),
						given_name: z.string().min(1),
						user_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.nullable()
							.optional(),
					}),
				),
				loyalty_programme_account_number: z
					.string()
					.min(1)
					.nullable()
					.optional(),
				metadata: z.record(z.string(), z.json()).nullable().optional(),
				payment: z
					.strictObject({
						three_d_secure_session_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					})
					.nullable()
					.optional(),
				phone_number: z.string().min(1),
				quote_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'bookings.cancel': z.strictObject({
		booking_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'bookings.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bookings.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({ users: z.array(z.string().min(1)) }),
		}),
	}),
	'loyaltyProgrammes.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'loyaltyProgrammes.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'offerRequests.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		view: z.enum(['offers', 'itineraries']).optional(),
	}),
	'offerRequests.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'offerRequests.create': z.strictObject({
		return_offers: z.boolean().optional(),
		supplier_timeout: z.number().int().optional(),
		view: z.enum(['offers', 'itineraries']).optional(),
		body: z.strictObject({
			data: z.strictObject({
				airline_credit_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.optional(),
				cabin_class: z
					.enum(['first', 'business', 'premium_economy', 'economy'])
					.nullable()
					.optional(),
				include_split_ticket: z.boolean().optional(),
				max_connections: z.number().int().optional(),
				passengers: z.array(z.record(z.string(), z.json())),
				private_fares: z.json().optional(),
				slices: z.array(
					z.strictObject({
						arrival_time: z.record(z.string(), z.json()).nullable().optional(),
						departure_date: z.string().min(1),
						departure_time: z
							.record(z.string(), z.json())
							.nullable()
							.optional(),
						destination: z.string().min(1),
						origin: z.string().min(1),
					}),
				),
			}),
		}),
	}),
	'offers.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		return_available_services: z.boolean().optional(),
	}),
	'offers.price': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				intended_payment_methods: z.array(z.record(z.string(), z.json())),
				intended_services: z.array(
					z.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						quantity: z.number().int(),
					}),
				),
			}),
		}),
	}),
	'offers.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		offer_request_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		sort: z
			.enum([
				'total_amount',
				'total_duration',
				'-total_amount',
				'-total_duration',
			])
			.optional(),
		max_connections: z.number().int().optional(),
	}),
	'orderCancellations.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		order_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'orderCancellations.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				order_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
			}),
		}),
	}),
	'orderCancellations.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orderCancellations.confirm': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orderChangeOffers.listForRequest': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		order_change_request_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		sort: z
			.enum([
				'change_total_amount',
				'total_duration',
				'-change_total_amount',
				'-total_duration',
			])
			.optional(),
		max_connections: z.number().int().optional(),
	}),
	'orderChangeOffers.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orderChangeRequests.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orderChangeRequests.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				order_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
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
	'orderChanges.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orderChanges.confirm': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				payment: z
					.strictObject({
						amount: z.string().min(1),
						currency: z.string().min(1),
						three_d_secure_session_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						type: z.enum(['arc_bsp_cash', 'balance', 'card']),
					})
					.optional(),
			}),
		}),
	}),
	'orderChanges.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({ selected_order_change_offer: z.string().min(1) }),
		}),
	}),
	'orders.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'orders.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				metadata: z.record(z.string(), z.json()).optional(),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'orders.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		booking_reference: z.string().min(1).optional(),
		offer_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		awaiting_payment: z.boolean().optional(),
		sort: z
			.enum([
				'payment_required_by',
				'total_amount',
				'created_at',
				'next_departure',
				'-payment_required_by',
				'-total_amount',
				'-created_at',
				'-next_departure',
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
		user_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'orders.create': z.strictObject({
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
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						identity_documents: z
							.array(z.record(z.string(), z.json()))
							.nullable()
							.optional(),
						infant_passenger_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						phone_number: z.string().min(1),
						title: z.enum(['mr', 'ms', 'mrs', 'miss', 'dr']),
						user_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					}),
				),
				payments: z.array(
					z.strictObject({
						amount: z.string().min(1),
						currency: z.string().min(1),
						three_d_secure_session_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						type: z.enum(['arc_bsp_cash', 'balance', 'card']),
					}),
				),
				selected_offers: z.array(z.string().min(1)),
				services: z
					.array(
						z.strictObject({
							id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
							quantity: z.number().int(),
						}),
					)
					.optional(),
				type: z.enum(['instant', 'hold']).optional(),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'orders.addServices': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				add_services: z.array(
					z.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						quantity: z.number().int(),
					}),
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
	'orders.price': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				intended_payment_methods: z.array(z.record(z.string(), z.json())),
			}),
		}),
	}),
	'orders.listAvailableServices': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'payments.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		order_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'payments.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				order_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				payment: z.strictObject({
					amount: z.string().min(1),
					currency: z.string().min(1),
					three_d_secure_session_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					type: z.enum(['arc_bsp_cash', 'balance', 'card']),
				}),
			}),
		}),
	}),
	'payments.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'places.suggest': z.strictObject({
		query: z.string().min(1).optional(),
		rad: z.string().min(1).optional(),
		lat: z.string().min(1).optional(),
		lng: z.string().min(1).optional(),
	}),
	'quotes.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				rate_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
			}),
		}),
	}),
	'quotes.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'seatMaps.list': z.strictObject({
		offer_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'webhooks.list': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				events: z.array(z.string().min(1)),
				url: z.string().min(1),
			}),
		}),
	}),
	'webhooks.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
	'airlines.list': z.looseObject({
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
	'airlines.get': z.looseObject({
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
	'accommodation.suggest': z.looseObject({
		data: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'accommodation.get': z.looseObject({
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
	'accommodation.list': z.looseObject({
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
	'aircraft.list': z.looseObject({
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
	'aircraft.get': z.looseObject({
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
	'airlineInitiatedChanges.update': z.looseObject({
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
	'airlineInitiatedChanges.list': z.looseObject({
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
	'airlineInitiatedChanges.accept': z.looseObject({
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
	'airports.list': z.looseObject({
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
	'airports.get': z.looseObject({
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
	'bookings.list': z.looseObject({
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
	'bookings.create': z.looseObject({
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
	'bookings.cancel': z.looseObject({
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
	'bookings.get': z.looseObject({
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
	'bookings.update': z.looseObject({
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
	'loyaltyProgrammes.get': z.looseObject({
		data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'loyaltyProgrammes.list': z.looseObject({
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
	'offerRequests.get': z.looseObject({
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
	'offerRequests.list': z.looseObject({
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
	'offerRequests.create': z.looseObject({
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
	'offers.get': z.looseObject({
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
	'offers.price': z.looseObject({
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
	'offers.list': z.looseObject({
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
	'orderCancellations.list': z.looseObject({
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
	'orderCancellations.create': z.looseObject({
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
	'orderCancellations.get': z.looseObject({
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
	'orderCancellations.confirm': z.looseObject({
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
	'orderChangeOffers.listForRequest': z.looseObject({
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
	}),
	'orderChangeOffers.get': z.looseObject({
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
	'orderChangeRequests.get': z.looseObject({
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
	'orderChangeRequests.create': z.looseObject({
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
	'orderChanges.get': z.looseObject({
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
	'orderChanges.confirm': z.looseObject({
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
	'orderChanges.create': z.looseObject({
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
	'orders.get': z.looseObject({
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
	'orders.update': z.looseObject({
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
	'orders.list': z.looseObject({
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
	'orders.create': z.looseObject({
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
	'orders.addServices': z.looseObject({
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
	'orders.price': z.looseObject({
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
	'orders.listAvailableServices': z.looseObject({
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
	'payments.list': z.looseObject({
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
	'payments.create': z.looseObject({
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
	'payments.get': z.looseObject({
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
	'places.suggest': z.looseObject({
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
	'quotes.create': z.looseObject({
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
	'quotes.get': z.looseObject({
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
	'seatMaps.list': z.looseObject({
		data: z.array(z.looseObject({ id: z.string() })),
		meta: z
			.looseObject({
				after: z.string().nullish(),
				before: z.string().nullish(),
				limit: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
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
	'webhooks.create': z.looseObject({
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
	'webhooks.update': z.looseObject({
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
