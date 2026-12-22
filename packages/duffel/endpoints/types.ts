import { z } from 'zod';

// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const duffelEndpointInputSchemas = {
	'accommodationLoyaltyProgrammes.listLoyaltyProgrammes': z.strictObject({}),
	'brands.getBrand': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'cities.getCityById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'customerUsers.listCustomerUser': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
	}),
	'negotiatedRates.deleteNegotiatedRate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'negotiatedRates.getNegotiatedRate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'negotiatedRates.updateNegotiatedRate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				accommodation_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.nullable(),
				chain_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable(),
				display_name: z.string().min(1),
			}),
		}),
	}),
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
	'partialOfferRequests.getPartialOfferRequestFaresById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		'selected_partial_offer[]': z.array(z.string().min(1)).min(1),
	}),
	'search.staysSearch': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				accommodation: z
					.strictObject({
						fetch_rates: z.boolean().optional(),
						ids: z.array(z.string().min(1)),
					})
					.nullable()
					.optional(),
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
				check_in_date: z.string().min(1),
				check_out_date: z.string().min(1),
				eligible_deal_types: z
					.array(z.enum(['government', 'military']))
					.nullable()
					.optional(),
				free_cancellation_only: z.boolean().optional(),
				guests: z.array(
					z.strictObject({
						age: z.number().nullable().optional(),
						type: z.enum(['child', 'adult']).optional(),
					}),
				),
				instant_payment: z.boolean().optional(),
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
				mobile: z.boolean().optional(),
				negotiated_rate_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.optional(),
				rooms: z.number().int(),
			}),
		}),
	}),
	'searchResult.fetchAllRates': z.strictObject({
		search_result_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'webhookDeliveries.getWebhookDelivery': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		created_at: z
			.strictObject({
				after: z.string().min(1).optional(),
				before: z.string().min(1).optional(),
			})
			.optional(),
		type: z.string().min(1).optional(),
		delivery_success: z.boolean().optional(),
		endpoint_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'webhookDeliveries.getWebhookDeliveryById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'webhookEvents.getWebhookEvent': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		created_at: z
			.strictObject({
				after: z.string().min(1).optional(),
				before: z.string().min(1).optional(),
			})
			.optional(),
		type: z.string().min(1).optional(),
		delivery_success: z.boolean().optional(),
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
	'accommodationReviews.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'aircraft.list': z.strictObject({
		limit: z.number().int().optional(),
		before: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
	}),
	'aircraft.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'airlineCredits.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		user_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'airlineCredits.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				airline_iata_code: z.string().min(1),
				amount: z.string().min(1),
				amount_currency: z.string().min(1),
				code: z.string().min(1),
				expires_at: z.string().min(1),
				family_name: z.string().min(1).optional(),
				given_name: z.string().min(1).optional(),
				issued_on: z.string().min(1),
				type: z.enum(['eticket', 'mco', 'emd']),
				user_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
			}),
		}),
	}),
	'airlineCredits.get': z.strictObject({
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
	'batchOfferRequests.create': z.strictObject({
		supplier_timeout: z.number().int().optional(),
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
	'batchOfferRequests.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		view: z.enum(['offers', 'itineraries']).optional(),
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
	'brands.list': z.strictObject({}),
	'cities.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'customerUserGroups.list': z.strictObject({}),
	'customerUserGroups.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				name: z.string().min(1),
				user_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.optional(),
			}),
		}),
	}),
	'customerUserGroups.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'customerUserGroups.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				name: z.string().min(1).optional(),
				user_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.optional(),
			}),
		}),
	}),
	'customerUsers.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'customerUsers.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				email: z.string().min(1),
				family_name: z.string().min(1),
				given_name: z.string().min(1),
				group_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				phone_number: z.string().min(1).optional(),
				preferred_language: z.string().min(1).optional(),
			}),
		}),
	}),
	'customerUsers.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				email: z.string().min(1),
				family_name: z.string().min(1),
				given_name: z.string().min(1),
				group_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				phone_number: z.string().min(1).optional(),
				preferred_language: z.string().min(1).optional(),
			}),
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
	'negotiatedRates.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'negotiatedRates.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				accommodation_ids: z
					.array(
						z.union([z.string().min(1), z.number().int().transform(String)]),
					)
					.nullable(),
				chain_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable(),
				display_name: z.string().min(1),
				rate_access_code: z.string().min(1),
			}),
		}),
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
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({ metadata: z.record(z.string(), z.string()) }),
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
	'orders.create': z
		.strictObject({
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
					payments: z
						.array(
							z.strictObject({
								amount: z.string().min(1),
								currency: z.string().min(1),
								three_d_secure_session_id: z
									.union([
										z.string().min(1),
										z.number().int().transform(String),
									])
									.optional(),
								type: z.enum(['arc_bsp_cash', 'balance', 'card']),
							}),
						)
						.optional(),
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
		})
		.refine(
			({ body: { data } }) =>
				data.type === 'hold'
					? data.payments === undefined
					: Boolean(data.payments?.length),
			{
				path: ['body', 'data', 'payments'],
				message:
					'Omit payments on hold orders. Provide at least one payment on instant orders.',
			},
		),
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
	'partialOfferRequests.create': z.strictObject({
		supplier_timeout: z.number().int().optional(),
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
	'partialOfferRequests.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		'selected_partial_offer[]': z.array(z.string().min(1)).min(1).optional(),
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
	'webhookEvents.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
	'orders.updateUsers': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({ users: z.array(z.string().min(1)) }),
		}),
	}),
	'carsBookings.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'carsBookings.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({ users: z.array(z.string().min(1)) }),
		}),
	}),
	'carsBookings.cancel': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'carsBookings.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		'quote_id[]': z.array(z.string().min(1)).optional(),
		user_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'carsBookings.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				driver: z.strictObject({
					date_of_birth: z.string().min(1),
					email: z.string().min(1),
					family_name: z.string().min(1),
					given_name: z.string().min(1),
					phone_number: z.string().min(1),
					user_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.nullable()
						.optional(),
				}),
				inbound_flight_number: z.string().min(1).nullable().optional(),
				metadata: z.record(z.string(), z.json()).nullable().optional(),
				payment: z
					.strictObject({
						method: z.enum(['card']),
						three_d_secure_session_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable()
					.optional(),
				quote_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				supplier_loyalty_programme_account_number: z
					.string()
					.min(1)
					.nullable()
					.optional(),
				users: z.array(z.string().min(1)).optional(),
			}),
		}),
	}),
	'carsQuotes.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				rate_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
			}),
		}),
	}),
	'carsSearch.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				driver: z.strictObject({
					age: z.number().int(),
					residence_country_code: z.string().min(1),
				}),
				dropoff_date: z.string().min(1),
				dropoff_location: z.strictObject({
					geographic_coordinates: z.strictObject({
						latitude: z.number(),
						longitude: z.number(),
					}),
					radius: z.number().int().optional(),
				}),
				dropoff_time: z.string().min(1),
				pickup_date: z.string().min(1),
				pickup_location: z.strictObject({
					geographic_coordinates: z.strictObject({
						latitude: z.number(),
						longitude: z.number(),
					}),
					radius: z.number().int().optional(),
				}),
				pickup_time: z.string().min(1),
			}),
		}),
	}),
	'customerUserGroups.delete': z.strictObject({ id: z.string().min(1) }),
	'webhooks.delete': z.strictObject({ id: z.string().min(1) }),
	'webhooks.ping': z.strictObject({ id: z.string().min(1) }),
	'webhookEvents.redeliver': z.strictObject({ id: z.string().min(1) }),
};
export const duffelEndpointOutputSchemas = {
	'accommodationLoyaltyProgrammes.listLoyaltyProgrammes': z
		.looseObject({
			data: z.array(z.looseObject({ name: z.string().nullish() })),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'brands.getBrand': z
		.looseObject({
			data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'cities.getCityById': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'customerUsers.listCustomerUser': z
		.looseObject({
			data: z.array(
				z.looseObject({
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
		})
		.refine(hasPayload),
	'negotiatedRates.deleteNegotiatedRate': z
		.looseObject({
			data: z.looseObject({ live_mode: z.boolean().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'negotiatedRates.getNegotiatedRate': z
		.looseObject({
			data: z.looseObject({ live_mode: z.boolean().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'negotiatedRates.updateNegotiatedRate': z
		.looseObject({
			data: z.looseObject({ live_mode: z.boolean().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'offers.updateOfferPassengerById': z
		.looseObject({
			data: z.looseObject({ type: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'offers.getUpsellOffers': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'partialOfferRequests.getPartialOfferRequestFaresById': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'search.staysSearch': z
		.looseObject({
			data: z.looseObject({ created_at: z.string().nullish() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'searchResult.fetchAllRates': z
		.looseObject({
			data: z.looseObject({ id: z.string(), expires_at: z.string().nullish() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'webhookDeliveries.getWebhookDelivery': z
		.looseObject({
			data: z.array(
				z.looseObject({
					type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'webhookDeliveries.getWebhookDeliveryById': z
		.looseObject({
			data: z.looseObject({
				type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'webhookEvents.getWebhookEvent': z
		.looseObject({
			data: z.array(
				z.looseObject({
					type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'airlines.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airlines.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'accommodation.suggest': z
		.looseObject({
			data: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'accommodation.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'accommodation.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'accommodationReviews.list': z
		.looseObject({
			data: z.looseObject({}),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'aircraft.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'aircraft.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airlineCredits.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'airlineCredits.create': z
		.looseObject({
			data: z.looseObject({
				type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'airlineCredits.get': z
		.looseObject({
			data: z.looseObject({
				type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'airlineInitiatedChanges.update': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airlineInitiatedChanges.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airlineInitiatedChanges.accept': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airports.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'airports.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'batchOfferRequests.create': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'batchOfferRequests.get': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'bookings.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'bookings.create': z
		.union([
			z.looseObject({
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
			z.looseObject({
				status: z.enum(['pending', 'confirmed']),
				data: z.looseObject({ message: z.string().optional() }),
			}),
		])
		.refine(hasPayload),
	'bookings.cancel': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'bookings.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'bookings.update': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'brands.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'cities.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'customerUserGroups.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'customerUserGroups.create': z
		.looseObject({
			data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerUserGroups.get': z
		.looseObject({
			data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerUserGroups.update': z
		.looseObject({
			data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerUsers.get': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'customerUsers.update': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'customerUsers.create': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'loyaltyProgrammes.get': z
		.looseObject({
			data: z.looseObject({ name: z.string().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'loyaltyProgrammes.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'negotiatedRates.list': z
		.looseObject({
			data: z.array(
				z.looseObject({ live_mode: z.boolean().nullish(), id: z.string() }),
			),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'negotiatedRates.create': z
		.looseObject({
			data: z.looseObject({ live_mode: z.boolean().nullish(), id: z.string() }),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'offerRequests.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'offerRequests.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'offerRequests.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'offers.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'offers.price': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'offers.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderCancellations.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderCancellations.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderCancellations.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderCancellations.confirm': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChangeOffers.listForRequest': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChangeOffers.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChangeRequests.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChangeRequests.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChanges.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChanges.confirm': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orderChanges.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.update': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.create': z
		.union([
			z.looseObject({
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
			z.looseObject({
				status: z.enum(['pending', 'confirmed']),
				data: z.looseObject({ message: z.string().optional() }),
			}),
		])
		.refine(hasPayload),
	'orders.addServices': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.price': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.listAvailableServices': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'partialOfferRequests.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'partialOfferRequests.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'payments.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'payments.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'payments.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'places.suggest': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'quotes.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'quotes.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'seatMaps.list': z
		.looseObject({
			data: z.array(z.looseObject({ id: z.string() })),
			meta: z
				.looseObject({
					after: z.string().nullish(),
					before: z.string().nullish(),
					limit: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'webhookEvents.get': z
		.looseObject({
			data: z.looseObject({
				type: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'webhooks.list': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'webhooks.create': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'webhooks.update': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'orders.updateUsers': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'carsBookings.get': z
		.looseObject({
			data: z.looseObject({
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				status: z.string().nullish(),
				metadata: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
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
		})
		.refine(hasPayload),
	'carsBookings.update': z
		.looseObject({
			data: z.looseObject({
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				status: z.string().nullish(),
				metadata: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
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
		})
		.refine(hasPayload),
	'carsBookings.cancel': z
		.looseObject({
			data: z.looseObject({
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				status: z.string().nullish(),
				metadata: z.json().nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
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
		})
		.refine(hasPayload),
	'carsBookings.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					total_currency: z.string().nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullish(),
					metadata: z.json().nullish(),
					live_mode: z.boolean().nullish(),
					id: z.string(),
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
		})
		.refine(hasPayload),
	'carsBookings.create': z
		.union([
			z.looseObject({
				data: z.looseObject({
					total_currency: z.string().nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					status: z.string().nullish(),
					metadata: z.json().nullish(),
					live_mode: z.boolean().nullish(),
					id: z.string(),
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
			z.looseObject({
				status: z.enum(['pending', 'confirmed']),
				data: z.looseObject({ message: z.string().optional() }),
			}),
		])
		.refine(hasPayload),
	'carsQuotes.create': z
		.looseObject({
			data: z.looseObject({
				total_currency: z.string().nullish(),
				total_amount: z.union([z.number(), z.string()]).nullish(),
				live_mode: z.boolean().nullish(),
				id: z.string(),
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
		})
		.refine(hasPayload),
	'carsSearch.create': z
		.looseObject({
			data: z.looseObject({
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
		})
		.refine(hasPayload),
	'customerUserGroups.delete': z.looseObject({}).nullable().refine(hasPayload),
	'webhooks.delete': z.looseObject({}).nullable().refine(hasPayload),
	'webhooks.ping': z.looseObject({}).nullable().refine(hasPayload),
	'webhookEvents.redeliver': z.looseObject({}).nullable().refine(hasPayload),
};
