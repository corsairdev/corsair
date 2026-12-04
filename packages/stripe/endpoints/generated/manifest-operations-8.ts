// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData8: Record<string, () => unknown> = {
	'issuing.cards.get': () => ({
		id: 'issuing.cards.get',
		method: 'GET',
		path: '/v1/issuing/cards/{card}',
		request: 'none',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.cards.list': () => ({
		id: 'issuing.cards.list',
		method: 'GET',
		path: '/v1/issuing/cards',
		request: 'none',
		response: 'json',
		fields: [
			['cardholder', 'query', 'cardholder'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['exp_month', 'query', 'exp_month'],
			['exp_year', 'query', 'exp_year'],
			['expand', 'query', 'expand'],
			['last4', 'query', 'last4'],
			['limit', 'query', 'limit'],
			['personalization_design', 'query', 'personalization_design'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				cardholder: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return cards belonging to the Cardholder with the provided ID.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return cards that were issued during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				exp_month: {
					type: 'integer',
					description:
						'Only return cards that have the given expiration month.',
				},
				exp_year: {
					type: 'integer',
					description: 'Only return cards that have the given expiration year.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				last4: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return cards that have the given last four digits.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				personalization_design: { type: 'string', maxLength: 5000 },
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'canceled', 'inactive'],
					description:
						'Only return cards that have the given status. One of `active`, `inactive`, or `canceled`.',
				},
				type: {
					type: 'string',
					enum: ['physical', 'virtual'],
					description:
						'Only return cards that have the given type. One of `virtual` or `physical`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'issuing.card' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/issuing/cards',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.cards.update': () => ({
		id: 'issuing.cards.update',
		method: 'POST',
		path: '/v1/issuing/cards/{card}',
		request: 'form',
		response: 'json',
		fields: [
			['card', 'path', 'card'],
			['cancellation_reason', 'body', 'cancellation_reason'],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			['metadata', 'body', 'metadata'],
			['personalization_design', 'body', 'personalization_design'],
			['pin', 'body', 'pin'],
			['shipping', 'body', 'shipping'],
			['spending_controls', 'body', 'spending_controls'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				cancellation_reason: {
					type: 'string',
					description: 'Reason why the `status` of this card is `canceled`.',
					enum: ['lost', 'stolen'],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_account: {
					type: 'string',
					description:
						'The new financial account ID the card will be associated with. This field allows a card to be reassigned to a different financial account.',
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				personalization_design: { type: 'string', maxLength: 5000 },
				pin: {
					type: 'object',
					description: 'The desired new PIN for this card.',
					properties: {
						encrypted_number: {
							type: 'string',
							description:
								"The card's desired new PIN, encrypted under Stripe's public key.",
							maxLength: 5000,
						},
					},
				},
				shipping: {
					type: 'object',
					description: 'Updated shipping information for the card.',
					required: ['address', 'name'],
					properties: {
						address: {
							type: 'object',
							description: 'The address that the card is shipped to.',
							required: ['city', 'country', 'line1', 'postal_code'],
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
							},
						},
						address_validation: {
							type: 'object',
							description: 'Address validation settings.',
							required: ['mode'],
							properties: {
								mode: {
									type: 'string',
									description: 'The address validation capabilities to use.',
									enum: [
										'disabled',
										'normalization_only',
										'validation_and_normalization',
									],
								},
							},
						},
						business_name: {
							type: 'string',
							description:
								"The name of the business at the shipping address, used on the shipping label to ensure delivery when the card is shipped to a cardholder's workplace. Allowed characters: `A-Z`, `a-z`, `0-9`, ` `, `.`, `-`. All other characters are stripped or ASCII-normalized when printed.",
							maxLength: 50,
						},
						customs: {
							type: 'object',
							description: 'Customs information for the shipment.',
							properties: {
								eori_number: {
									type: 'string',
									description:
										'The Economic Operators Registration and Identification (EORI) number to use for Customs. Required for bulk shipments to Europe.',
									maxLength: 5000,
								},
							},
						},
						name: {
							type: 'string',
							description:
								'The name printed on the shipping label when shipping the card.',
							maxLength: 5000,
						},
						phone_number: {
							type: 'string',
							description: 'Phone number of the recipient of the shipment.',
						},
						require_signature: {
							type: 'boolean',
							description: 'Whether a signature is required for card delivery.',
						},
						service: {
							type: 'string',
							description: 'Shipment service.',
							enum: ['express', 'priority', 'standard'],
						},
						type: {
							type: 'string',
							description: 'Packaging options.',
							enum: ['bulk', 'individual'],
						},
					},
				},
				spending_controls: {
					type: 'object',
					description:
						'Rules that control spending for this card. Refer to our [documentation](https://docs.stripe.com/issuing/controls/spending-controls) for more details.',
					properties: {
						allowed_card_presences: {
							type: 'array',
							description:
								'Array of card presence statuses from which authorizations will be allowed. Possible options are `present`, `not_present`. All other statuses will be blocked. Cannot be set with `blocked_card_presences`. Provide an empty value to unset this control.',
							items: {
								type: 'string',
								enum: ['not_present', 'present'],
								maxLength: 5000,
							},
						},
						allowed_categories: {
							type: 'array',
							description:
								'Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to allow. All other categories will be blocked. Cannot be set with `blocked_categories`.',
							items: {
								type: 'string',
								enum: [
									'ac_refrigeration_repair',
									'accounting_bookkeeping_services',
									'advertising_services',
									'agricultural_cooperative',
									'airlines_air_carriers',
									'airports_flying_fields',
									'ambulance_services',
									'amusement_parks_carnivals',
									'antique_reproductions',
									'antique_shops',
									'aquariums',
									'architectural_surveying_services',
									'art_dealers_and_galleries',
									'artists_supply_and_craft_shops',
									'auto_and_home_supply_stores',
									'auto_body_repair_shops',
									'auto_paint_shops',
									'auto_service_shops',
									'automated_cash_disburse',
									'automated_fuel_dispensers',
									'automobile_associations',
									'automotive_parts_and_accessories_stores',
									'automotive_tire_stores',
									'bail_and_bond_payments',
									'bakeries',
									'bands_orchestras',
									'barber_and_beauty_shops',
									'betting_casino_gambling',
									'bicycle_shops',
									'billiard_pool_establishments',
									'boat_dealers',
									'boat_rentals_and_leases',
									'book_stores',
									'books_periodicals_and_newspapers',
									'bowling_alleys',
									'bus_lines',
									'business_secretarial_schools',
									'buying_shopping_services',
									'cable_satellite_and_other_pay_television_and_radio',
									'camera_and_photographic_supply_stores',
									'candy_nut_and_confectionery_stores',
									'car_and_truck_dealers_new_used',
									'car_and_truck_dealers_used_only',
									'car_rental_agencies',
									'car_washes',
									'carpentry_services',
									'carpet_upholstery_cleaning',
									'caterers',
									'charitable_and_social_service_organizations_fundraising',
									'chemicals_and_allied_products',
									'child_care_services',
									'childrens_and_infants_wear_stores',
									'chiropodists_podiatrists',
									'chiropractors',
									'cigar_stores_and_stands',
									'civic_social_fraternal_associations',
									'cleaning_and_maintenance',
									'clothing_rental',
									'colleges_universities',
									'commercial_equipment',
									'commercial_footwear',
									'commercial_photography_art_and_graphics',
									'commuter_transport_and_ferries',
									'computer_network_services',
									'computer_programming',
									'computer_repair',
									'computer_software_stores',
									'computers_peripherals_and_software',
									'concrete_work_services',
									'construction_materials',
									'consulting_public_relations',
									'correspondence_schools',
									'cosmetic_stores',
									'counseling_services',
									'country_clubs',
									'courier_services',
									'court_costs',
									'credit_reporting_agencies',
									'cruise_lines',
									'dairy_products_stores',
									'dance_hall_studios_schools',
									'dating_escort_services',
									'dentists_orthodontists',
									'department_stores',
									'detective_agencies',
									'digital_goods_applications',
									'digital_goods_games',
									'digital_goods_large_volume',
									'digital_goods_media',
									'direct_marketing_catalog_merchant',
									'direct_marketing_combination_catalog_and_retail_merchant',
									'direct_marketing_inbound_telemarketing',
									'direct_marketing_insurance_services',
									'direct_marketing_other',
									'direct_marketing_outbound_telemarketing',
									'direct_marketing_subscription',
									'direct_marketing_travel',
									'discount_stores',
									'doctors',
									'door_to_door_sales',
									'drapery_window_covering_and_upholstery_stores',
									'drinking_places',
									'drug_stores_and_pharmacies',
									'drugs_drug_proprietaries_and_druggist_sundries',
									'dry_cleaners',
									'durable_goods',
									'duty_free_stores',
									'eating_places_restaurants',
									'educational_services',
									'electric_razor_stores',
									'electric_vehicle_charging',
									'electrical_parts_and_equipment',
									'electrical_services',
									'electronics_repair_shops',
									'electronics_stores',
									'elementary_secondary_schools',
									'emergency_services_gcas_visa_use_only',
									'employment_temp_agencies',
									'equipment_rental',
									'exterminating_services',
									'family_clothing_stores',
									'fast_food_restaurants',
									'financial_institutions',
									'fines_government_administrative_entities',
									'fireplace_fireplace_screens_and_accessories_stores',
									'floor_covering_stores',
									'florists',
									'florists_supplies_nursery_stock_and_flowers',
									'freezer_and_locker_meat_provisioners',
									'fuel_dealers_non_automotive',
									'funeral_services_crematories',
									'furniture_home_furnishings_and_equipment_stores_except_appliances',
									'furniture_repair_refinishing',
									'furriers_and_fur_shops',
									'general_services',
									'gift_card_novelty_and_souvenir_shops',
									'glass_paint_and_wallpaper_stores',
									'glassware_crystal_stores',
									'golf_courses_public',
									'government_licensed_horse_dog_racing_us_region_only',
									'government_licensed_online_casions_online_gambling_us_region_only',
									'government_owned_lotteries_non_us_region',
									'government_owned_lotteries_us_region_only',
									'government_services',
									'grocery_stores_supermarkets',
									'hardware_equipment_and_supplies',
									'hardware_stores',
									'health_and_beauty_spas',
									'hearing_aids_sales_and_supplies',
									'heating_plumbing_a_c',
									'hobby_toy_and_game_shops',
									'home_supply_warehouse_stores',
									'hospitals',
									'hotels_motels_and_resorts',
									'household_appliance_stores',
									'industrial_supplies',
									'information_retrieval_services',
									'insurance_default',
									'insurance_underwriting_premiums',
									'intra_company_purchases',
									'jewelry_stores_watches_clocks_and_silverware_stores',
									'landscaping_services',
									'laundries',
									'laundry_cleaning_services',
									'legal_services_attorneys',
									'luggage_and_leather_goods_stores',
									'lumber_building_materials_stores',
									'manual_cash_disburse',
									'marinas_service_and_supplies',
									'marketplaces',
									'masonry_stonework_and_plaster',
									'massage_parlors',
									'medical_and_dental_labs',
									'medical_dental_ophthalmic_and_hospital_equipment_and_supplies',
									'medical_services',
									'membership_organizations',
									'mens_and_boys_clothing_and_accessories_stores',
									'mens_womens_clothing_stores',
									'metal_service_centers',
									'miscellaneous',
									'miscellaneous_apparel_and_accessory_shops',
									'miscellaneous_auto_dealers',
									'miscellaneous_business_services',
									'miscellaneous_food_stores',
									'miscellaneous_general_merchandise',
									'miscellaneous_general_services',
									'miscellaneous_home_furnishing_specialty_stores',
									'miscellaneous_publishing_and_printing',
									'miscellaneous_recreation_services',
									'miscellaneous_repair_shops',
									'miscellaneous_specialty_retail',
									'mobile_home_dealers',
									'motion_picture_theaters',
									'motor_freight_carriers_and_trucking',
									'motor_homes_dealers',
									'motor_vehicle_supplies_and_new_parts',
									'motorcycle_shops_and_dealers',
									'motorcycle_shops_dealers',
									'music_stores_musical_instruments_pianos_and_sheet_music',
									'news_dealers_and_newsstands',
									'non_fi_money_orders',
									'non_fi_stored_value_card_purchase_load',
									'nondurable_goods',
									'nurseries_lawn_and_garden_supply_stores',
									'nursing_personal_care',
									'office_and_commercial_furniture',
									'opticians_eyeglasses',
									'optometrists_ophthalmologist',
									'orthopedic_goods_prosthetic_devices',
									'osteopaths',
									'package_stores_beer_wine_and_liquor',
									'paints_varnishes_and_supplies',
									'parking_lots_garages',
									'passenger_railways',
									'pawn_shops',
									'pet_shops_pet_food_and_supplies',
									'petroleum_and_petroleum_products',
									'photo_developing',
									'photographic_photocopy_microfilm_equipment_and_supplies',
									'photographic_studios',
									'picture_video_production',
									'piece_goods_notions_and_other_dry_goods',
									'plumbing_heating_equipment_and_supplies',
									'political_organizations',
									'postal_services_government_only',
									'precious_stones_and_metals_watches_and_jewelry',
									'professional_services',
									'public_warehousing_and_storage',
									'quick_copy_repro_and_blueprint',
									'railroads',
									'real_estate_agents_and_managers_rentals',
									'record_stores',
									'recreational_vehicle_rentals',
									'religious_goods_stores',
									'religious_organizations',
									'roofing_siding_sheet_metal',
									'secretarial_support_services',
									'security_brokers_dealers',
									'service_stations',
									'sewing_needlework_fabric_and_piece_goods_stores',
									'shoe_repair_hat_cleaning',
									'shoe_stores',
									'small_appliance_repair',
									'snowmobile_dealers',
									'special_trade_services',
									'specialty_cleaning',
									'sporting_goods_stores',
									'sporting_recreation_camps',
									'sports_and_riding_apparel_stores',
									'sports_clubs_fields',
									'stamp_and_coin_stores',
									'stationary_office_supplies_printing_and_writing_paper',
									'stationery_stores_office_and_school_supply_stores',
									'swimming_pools_sales',
									't_ui_travel_germany',
									'tailors_alterations',
									'tax_payments_government_agencies',
									'tax_preparation_services',
									'taxicabs_limousines',
									'telecommunication_equipment_and_telephone_sales',
									'telecommunication_services',
									'telegraph_services',
									'tent_and_awning_shops',
									'testing_laboratories',
									'theatrical_ticket_agencies',
									'timeshares',
									'tire_retreading_and_repair',
									'tolls_bridge_fees',
									'tourist_attractions_and_exhibits',
									'towing_services',
									'trailer_parks_campgrounds',
									'transportation_services',
									'travel_agencies_tour_operators',
									'truck_stop_iteration',
									'truck_utility_trailer_rentals',
									'typesetting_plate_making_and_related_services',
									'typewriter_stores',
									'u_s_federal_government_agencies_or_departments',
									'uniforms_commercial_clothing',
									'used_merchandise_and_secondhand_stores',
									'utilities',
									'variety_stores',
									'veterinary_services',
									'video_amusement_game_supplies',
									'video_game_arcades',
									'video_tape_rental_stores',
									'vocational_trade_schools',
									'watch_jewelry_repair',
									'welding_repair',
									'wholesale_clubs',
									'wig_and_toupee_stores',
									'wires_money_orders',
									'womens_accessory_and_specialty_shops',
									'womens_ready_to_wear_stores',
									'wrecking_and_salvage_yards',
								],
								maxLength: 5000,
							},
						},
						allowed_merchant_countries: {
							type: 'array',
							description:
								'Array of strings containing representing countries from which authorizations will be allowed. Authorizations from merchants in all other countries will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `blocked_merchant_countries`. Provide an empty value to unset this control.',
							items: { type: 'string', maxLength: 5000 },
						},
						blocked_card_presences: {
							type: 'array',
							description:
								'Array of card presence statuses from which authorizations will be declined. Possible options are `present`, `not_present`. Cannot be set with `allowed_card_presences`. Provide an empty value to unset this control.',
							items: {
								type: 'string',
								enum: ['not_present', 'present'],
								maxLength: 5000,
							},
						},
						blocked_categories: {
							type: 'array',
							description:
								'Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to decline. All other categories will be allowed. Cannot be set with `allowed_categories`.',
							items: {
								type: 'string',
								enum: [
									'ac_refrigeration_repair',
									'accounting_bookkeeping_services',
									'advertising_services',
									'agricultural_cooperative',
									'airlines_air_carriers',
									'airports_flying_fields',
									'ambulance_services',
									'amusement_parks_carnivals',
									'antique_reproductions',
									'antique_shops',
									'aquariums',
									'architectural_surveying_services',
									'art_dealers_and_galleries',
									'artists_supply_and_craft_shops',
									'auto_and_home_supply_stores',
									'auto_body_repair_shops',
									'auto_paint_shops',
									'auto_service_shops',
									'automated_cash_disburse',
									'automated_fuel_dispensers',
									'automobile_associations',
									'automotive_parts_and_accessories_stores',
									'automotive_tire_stores',
									'bail_and_bond_payments',
									'bakeries',
									'bands_orchestras',
									'barber_and_beauty_shops',
									'betting_casino_gambling',
									'bicycle_shops',
									'billiard_pool_establishments',
									'boat_dealers',
									'boat_rentals_and_leases',
									'book_stores',
									'books_periodicals_and_newspapers',
									'bowling_alleys',
									'bus_lines',
									'business_secretarial_schools',
									'buying_shopping_services',
									'cable_satellite_and_other_pay_television_and_radio',
									'camera_and_photographic_supply_stores',
									'candy_nut_and_confectionery_stores',
									'car_and_truck_dealers_new_used',
									'car_and_truck_dealers_used_only',
									'car_rental_agencies',
									'car_washes',
									'carpentry_services',
									'carpet_upholstery_cleaning',
									'caterers',
									'charitable_and_social_service_organizations_fundraising',
									'chemicals_and_allied_products',
									'child_care_services',
									'childrens_and_infants_wear_stores',
									'chiropodists_podiatrists',
									'chiropractors',
									'cigar_stores_and_stands',
									'civic_social_fraternal_associations',
									'cleaning_and_maintenance',
									'clothing_rental',
									'colleges_universities',
									'commercial_equipment',
									'commercial_footwear',
									'commercial_photography_art_and_graphics',
									'commuter_transport_and_ferries',
									'computer_network_services',
									'computer_programming',
									'computer_repair',
									'computer_software_stores',
									'computers_peripherals_and_software',
									'concrete_work_services',
									'construction_materials',
									'consulting_public_relations',
									'correspondence_schools',
									'cosmetic_stores',
									'counseling_services',
									'country_clubs',
									'courier_services',
									'court_costs',
									'credit_reporting_agencies',
									'cruise_lines',
									'dairy_products_stores',
									'dance_hall_studios_schools',
									'dating_escort_services',
									'dentists_orthodontists',
									'department_stores',
									'detective_agencies',
									'digital_goods_applications',
									'digital_goods_games',
									'digital_goods_large_volume',
									'digital_goods_media',
									'direct_marketing_catalog_merchant',
									'direct_marketing_combination_catalog_and_retail_merchant',
									'direct_marketing_inbound_telemarketing',
									'direct_marketing_insurance_services',
									'direct_marketing_other',
									'direct_marketing_outbound_telemarketing',
									'direct_marketing_subscription',
									'direct_marketing_travel',
									'discount_stores',
									'doctors',
									'door_to_door_sales',
									'drapery_window_covering_and_upholstery_stores',
									'drinking_places',
									'drug_stores_and_pharmacies',
									'drugs_drug_proprietaries_and_druggist_sundries',
									'dry_cleaners',
									'durable_goods',
									'duty_free_stores',
									'eating_places_restaurants',
									'educational_services',
									'electric_razor_stores',
									'electric_vehicle_charging',
									'electrical_parts_and_equipment',
									'electrical_services',
									'electronics_repair_shops',
									'electronics_stores',
									'elementary_secondary_schools',
									'emergency_services_gcas_visa_use_only',
									'employment_temp_agencies',
									'equipment_rental',
									'exterminating_services',
									'family_clothing_stores',
									'fast_food_restaurants',
									'financial_institutions',
									'fines_government_administrative_entities',
									'fireplace_fireplace_screens_and_accessories_stores',
									'floor_covering_stores',
									'florists',
									'florists_supplies_nursery_stock_and_flowers',
									'freezer_and_locker_meat_provisioners',
									'fuel_dealers_non_automotive',
									'funeral_services_crematories',
									'furniture_home_furnishings_and_equipment_stores_except_appliances',
									'furniture_repair_refinishing',
									'furriers_and_fur_shops',
									'general_services',
									'gift_card_novelty_and_souvenir_shops',
									'glass_paint_and_wallpaper_stores',
									'glassware_crystal_stores',
									'golf_courses_public',
									'government_licensed_horse_dog_racing_us_region_only',
									'government_licensed_online_casions_online_gambling_us_region_only',
									'government_owned_lotteries_non_us_region',
									'government_owned_lotteries_us_region_only',
									'government_services',
									'grocery_stores_supermarkets',
									'hardware_equipment_and_supplies',
									'hardware_stores',
									'health_and_beauty_spas',
									'hearing_aids_sales_and_supplies',
									'heating_plumbing_a_c',
									'hobby_toy_and_game_shops',
									'home_supply_warehouse_stores',
									'hospitals',
									'hotels_motels_and_resorts',
									'household_appliance_stores',
									'industrial_supplies',
									'information_retrieval_services',
									'insurance_default',
									'insurance_underwriting_premiums',
									'intra_company_purchases',
									'jewelry_stores_watches_clocks_and_silverware_stores',
									'landscaping_services',
									'laundries',
									'laundry_cleaning_services',
									'legal_services_attorneys',
									'luggage_and_leather_goods_stores',
									'lumber_building_materials_stores',
									'manual_cash_disburse',
									'marinas_service_and_supplies',
									'marketplaces',
									'masonry_stonework_and_plaster',
									'massage_parlors',
									'medical_and_dental_labs',
									'medical_dental_ophthalmic_and_hospital_equipment_and_supplies',
									'medical_services',
									'membership_organizations',
									'mens_and_boys_clothing_and_accessories_stores',
									'mens_womens_clothing_stores',
									'metal_service_centers',
									'miscellaneous',
									'miscellaneous_apparel_and_accessory_shops',
									'miscellaneous_auto_dealers',
									'miscellaneous_business_services',
									'miscellaneous_food_stores',
									'miscellaneous_general_merchandise',
									'miscellaneous_general_services',
									'miscellaneous_home_furnishing_specialty_stores',
									'miscellaneous_publishing_and_printing',
									'miscellaneous_recreation_services',
									'miscellaneous_repair_shops',
									'miscellaneous_specialty_retail',
									'mobile_home_dealers',
									'motion_picture_theaters',
									'motor_freight_carriers_and_trucking',
									'motor_homes_dealers',
									'motor_vehicle_supplies_and_new_parts',
									'motorcycle_shops_and_dealers',
									'motorcycle_shops_dealers',
									'music_stores_musical_instruments_pianos_and_sheet_music',
									'news_dealers_and_newsstands',
									'non_fi_money_orders',
									'non_fi_stored_value_card_purchase_load',
									'nondurable_goods',
									'nurseries_lawn_and_garden_supply_stores',
									'nursing_personal_care',
									'office_and_commercial_furniture',
									'opticians_eyeglasses',
									'optometrists_ophthalmologist',
									'orthopedic_goods_prosthetic_devices',
									'osteopaths',
									'package_stores_beer_wine_and_liquor',
									'paints_varnishes_and_supplies',
									'parking_lots_garages',
									'passenger_railways',
									'pawn_shops',
									'pet_shops_pet_food_and_supplies',
									'petroleum_and_petroleum_products',
									'photo_developing',
									'photographic_photocopy_microfilm_equipment_and_supplies',
									'photographic_studios',
									'picture_video_production',
									'piece_goods_notions_and_other_dry_goods',
									'plumbing_heating_equipment_and_supplies',
									'political_organizations',
									'postal_services_government_only',
									'precious_stones_and_metals_watches_and_jewelry',
									'professional_services',
									'public_warehousing_and_storage',
									'quick_copy_repro_and_blueprint',
									'railroads',
									'real_estate_agents_and_managers_rentals',
									'record_stores',
									'recreational_vehicle_rentals',
									'religious_goods_stores',
									'religious_organizations',
									'roofing_siding_sheet_metal',
									'secretarial_support_services',
									'security_brokers_dealers',
									'service_stations',
									'sewing_needlework_fabric_and_piece_goods_stores',
									'shoe_repair_hat_cleaning',
									'shoe_stores',
									'small_appliance_repair',
									'snowmobile_dealers',
									'special_trade_services',
									'specialty_cleaning',
									'sporting_goods_stores',
									'sporting_recreation_camps',
									'sports_and_riding_apparel_stores',
									'sports_clubs_fields',
									'stamp_and_coin_stores',
									'stationary_office_supplies_printing_and_writing_paper',
									'stationery_stores_office_and_school_supply_stores',
									'swimming_pools_sales',
									't_ui_travel_germany',
									'tailors_alterations',
									'tax_payments_government_agencies',
									'tax_preparation_services',
									'taxicabs_limousines',
									'telecommunication_equipment_and_telephone_sales',
									'telecommunication_services',
									'telegraph_services',
									'tent_and_awning_shops',
									'testing_laboratories',
									'theatrical_ticket_agencies',
									'timeshares',
									'tire_retreading_and_repair',
									'tolls_bridge_fees',
									'tourist_attractions_and_exhibits',
									'towing_services',
									'trailer_parks_campgrounds',
									'transportation_services',
									'travel_agencies_tour_operators',
									'truck_stop_iteration',
									'truck_utility_trailer_rentals',
									'typesetting_plate_making_and_related_services',
									'typewriter_stores',
									'u_s_federal_government_agencies_or_departments',
									'uniforms_commercial_clothing',
									'used_merchandise_and_secondhand_stores',
									'utilities',
									'variety_stores',
									'veterinary_services',
									'video_amusement_game_supplies',
									'video_game_arcades',
									'video_tape_rental_stores',
									'vocational_trade_schools',
									'watch_jewelry_repair',
									'welding_repair',
									'wholesale_clubs',
									'wig_and_toupee_stores',
									'wires_money_orders',
									'womens_accessory_and_specialty_shops',
									'womens_ready_to_wear_stores',
									'wrecking_and_salvage_yards',
								],
								maxLength: 5000,
							},
						},
						blocked_merchant_countries: {
							type: 'array',
							description:
								'Array of strings containing representing countries from which authorizations will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `allowed_merchant_countries`. Provide an empty value to unset this control.',
							items: { type: 'string', maxLength: 5000 },
						},
						spending_limits: {
							type: 'array',
							description:
								"Limit spending with amount-based rules that apply across any cards this card replaced (i.e., its `replacement_for` card and _that_ card's `replacement_for` card, up the chain).",
							items: {
								type: 'object',
								required: ['amount', 'interval'],
								properties: {
									amount: {
										type: 'integer',
										description:
											'Maximum amount allowed to spend per interval.',
									},
									categories: {
										type: 'array',
										description:
											'Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) this limit applies to. Omitting this field will apply the limit to all categories.',
										items: {
											type: 'string',
											enum: [
												'ac_refrigeration_repair',
												'accounting_bookkeeping_services',
												'advertising_services',
												'agricultural_cooperative',
												'airlines_air_carriers',
												'airports_flying_fields',
												'ambulance_services',
												'amusement_parks_carnivals',
												'antique_reproductions',
												'antique_shops',
												'aquariums',
												'architectural_surveying_services',
												'art_dealers_and_galleries',
												'artists_supply_and_craft_shops',
												'auto_and_home_supply_stores',
												'auto_body_repair_shops',
												'auto_paint_shops',
												'auto_service_shops',
												'automated_cash_disburse',
												'automated_fuel_dispensers',
												'automobile_associations',
												'automotive_parts_and_accessories_stores',
												'automotive_tire_stores',
												'bail_and_bond_payments',
												'bakeries',
												'bands_orchestras',
												'barber_and_beauty_shops',
												'betting_casino_gambling',
												'bicycle_shops',
												'billiard_pool_establishments',
												'boat_dealers',
												'boat_rentals_and_leases',
												'book_stores',
												'books_periodicals_and_newspapers',
												'bowling_alleys',
												'bus_lines',
												'business_secretarial_schools',
												'buying_shopping_services',
												'cable_satellite_and_other_pay_television_and_radio',
												'camera_and_photographic_supply_stores',
												'candy_nut_and_confectionery_stores',
												'car_and_truck_dealers_new_used',
												'car_and_truck_dealers_used_only',
												'car_rental_agencies',
												'car_washes',
												'carpentry_services',
												'carpet_upholstery_cleaning',
												'caterers',
												'charitable_and_social_service_organizations_fundraising',
												'chemicals_and_allied_products',
												'child_care_services',
												'childrens_and_infants_wear_stores',
												'chiropodists_podiatrists',
												'chiropractors',
												'cigar_stores_and_stands',
												'civic_social_fraternal_associations',
												'cleaning_and_maintenance',
												'clothing_rental',
												'colleges_universities',
												'commercial_equipment',
												'commercial_footwear',
												'commercial_photography_art_and_graphics',
												'commuter_transport_and_ferries',
												'computer_network_services',
												'computer_programming',
												'computer_repair',
												'computer_software_stores',
												'computers_peripherals_and_software',
												'concrete_work_services',
												'construction_materials',
												'consulting_public_relations',
												'correspondence_schools',
												'cosmetic_stores',
												'counseling_services',
												'country_clubs',
												'courier_services',
												'court_costs',
												'credit_reporting_agencies',
												'cruise_lines',
												'dairy_products_stores',
												'dance_hall_studios_schools',
												'dating_escort_services',
												'dentists_orthodontists',
												'department_stores',
												'detective_agencies',
												'digital_goods_applications',
												'digital_goods_games',
												'digital_goods_large_volume',
												'digital_goods_media',
												'direct_marketing_catalog_merchant',
												'direct_marketing_combination_catalog_and_retail_merchant',
												'direct_marketing_inbound_telemarketing',
												'direct_marketing_insurance_services',
												'direct_marketing_other',
												'direct_marketing_outbound_telemarketing',
												'direct_marketing_subscription',
												'direct_marketing_travel',
												'discount_stores',
												'doctors',
												'door_to_door_sales',
												'drapery_window_covering_and_upholstery_stores',
												'drinking_places',
												'drug_stores_and_pharmacies',
												'drugs_drug_proprietaries_and_druggist_sundries',
												'dry_cleaners',
												'durable_goods',
												'duty_free_stores',
												'eating_places_restaurants',
												'educational_services',
												'electric_razor_stores',
												'electric_vehicle_charging',
												'electrical_parts_and_equipment',
												'electrical_services',
												'electronics_repair_shops',
												'electronics_stores',
												'elementary_secondary_schools',
												'emergency_services_gcas_visa_use_only',
												'employment_temp_agencies',
												'equipment_rental',
												'exterminating_services',
												'family_clothing_stores',
												'fast_food_restaurants',
												'financial_institutions',
												'fines_government_administrative_entities',
												'fireplace_fireplace_screens_and_accessories_stores',
												'floor_covering_stores',
												'florists',
												'florists_supplies_nursery_stock_and_flowers',
												'freezer_and_locker_meat_provisioners',
												'fuel_dealers_non_automotive',
												'funeral_services_crematories',
												'furniture_home_furnishings_and_equipment_stores_except_appliances',
												'furniture_repair_refinishing',
												'furriers_and_fur_shops',
												'general_services',
												'gift_card_novelty_and_souvenir_shops',
												'glass_paint_and_wallpaper_stores',
												'glassware_crystal_stores',
												'golf_courses_public',
												'government_licensed_horse_dog_racing_us_region_only',
												'government_licensed_online_casions_online_gambling_us_region_only',
												'government_owned_lotteries_non_us_region',
												'government_owned_lotteries_us_region_only',
												'government_services',
												'grocery_stores_supermarkets',
												'hardware_equipment_and_supplies',
												'hardware_stores',
												'health_and_beauty_spas',
												'hearing_aids_sales_and_supplies',
												'heating_plumbing_a_c',
												'hobby_toy_and_game_shops',
												'home_supply_warehouse_stores',
												'hospitals',
												'hotels_motels_and_resorts',
												'household_appliance_stores',
												'industrial_supplies',
												'information_retrieval_services',
												'insurance_default',
												'insurance_underwriting_premiums',
												'intra_company_purchases',
												'jewelry_stores_watches_clocks_and_silverware_stores',
												'landscaping_services',
												'laundries',
												'laundry_cleaning_services',
												'legal_services_attorneys',
												'luggage_and_leather_goods_stores',
												'lumber_building_materials_stores',
												'manual_cash_disburse',
												'marinas_service_and_supplies',
												'marketplaces',
												'masonry_stonework_and_plaster',
												'massage_parlors',
												'medical_and_dental_labs',
												'medical_dental_ophthalmic_and_hospital_equipment_and_supplies',
												'medical_services',
												'membership_organizations',
												'mens_and_boys_clothing_and_accessories_stores',
												'mens_womens_clothing_stores',
												'metal_service_centers',
												'miscellaneous',
												'miscellaneous_apparel_and_accessory_shops',
												'miscellaneous_auto_dealers',
												'miscellaneous_business_services',
												'miscellaneous_food_stores',
												'miscellaneous_general_merchandise',
												'miscellaneous_general_services',
												'miscellaneous_home_furnishing_specialty_stores',
												'miscellaneous_publishing_and_printing',
												'miscellaneous_recreation_services',
												'miscellaneous_repair_shops',
												'miscellaneous_specialty_retail',
												'mobile_home_dealers',
												'motion_picture_theaters',
												'motor_freight_carriers_and_trucking',
												'motor_homes_dealers',
												'motor_vehicle_supplies_and_new_parts',
												'motorcycle_shops_and_dealers',
												'motorcycle_shops_dealers',
												'music_stores_musical_instruments_pianos_and_sheet_music',
												'news_dealers_and_newsstands',
												'non_fi_money_orders',
												'non_fi_stored_value_card_purchase_load',
												'nondurable_goods',
												'nurseries_lawn_and_garden_supply_stores',
												'nursing_personal_care',
												'office_and_commercial_furniture',
												'opticians_eyeglasses',
												'optometrists_ophthalmologist',
												'orthopedic_goods_prosthetic_devices',
												'osteopaths',
												'package_stores_beer_wine_and_liquor',
												'paints_varnishes_and_supplies',
												'parking_lots_garages',
												'passenger_railways',
												'pawn_shops',
												'pet_shops_pet_food_and_supplies',
												'petroleum_and_petroleum_products',
												'photo_developing',
												'photographic_photocopy_microfilm_equipment_and_supplies',
												'photographic_studios',
												'picture_video_production',
												'piece_goods_notions_and_other_dry_goods',
												'plumbing_heating_equipment_and_supplies',
												'political_organizations',
												'postal_services_government_only',
												'precious_stones_and_metals_watches_and_jewelry',
												'professional_services',
												'public_warehousing_and_storage',
												'quick_copy_repro_and_blueprint',
												'railroads',
												'real_estate_agents_and_managers_rentals',
												'record_stores',
												'recreational_vehicle_rentals',
												'religious_goods_stores',
												'religious_organizations',
												'roofing_siding_sheet_metal',
												'secretarial_support_services',
												'security_brokers_dealers',
												'service_stations',
												'sewing_needlework_fabric_and_piece_goods_stores',
												'shoe_repair_hat_cleaning',
												'shoe_stores',
												'small_appliance_repair',
												'snowmobile_dealers',
												'special_trade_services',
												'specialty_cleaning',
												'sporting_goods_stores',
												'sporting_recreation_camps',
												'sports_and_riding_apparel_stores',
												'sports_clubs_fields',
												'stamp_and_coin_stores',
												'stationary_office_supplies_printing_and_writing_paper',
												'stationery_stores_office_and_school_supply_stores',
												'swimming_pools_sales',
												't_ui_travel_germany',
												'tailors_alterations',
												'tax_payments_government_agencies',
												'tax_preparation_services',
												'taxicabs_limousines',
												'telecommunication_equipment_and_telephone_sales',
												'telecommunication_services',
												'telegraph_services',
												'tent_and_awning_shops',
												'testing_laboratories',
												'theatrical_ticket_agencies',
												'timeshares',
												'tire_retreading_and_repair',
												'tolls_bridge_fees',
												'tourist_attractions_and_exhibits',
												'towing_services',
												'trailer_parks_campgrounds',
												'transportation_services',
												'travel_agencies_tour_operators',
												'truck_stop_iteration',
												'truck_utility_trailer_rentals',
												'typesetting_plate_making_and_related_services',
												'typewriter_stores',
												'u_s_federal_government_agencies_or_departments',
												'uniforms_commercial_clothing',
												'used_merchandise_and_secondhand_stores',
												'utilities',
												'variety_stores',
												'veterinary_services',
												'video_amusement_game_supplies',
												'video_game_arcades',
												'video_tape_rental_stores',
												'vocational_trade_schools',
												'watch_jewelry_repair',
												'welding_repair',
												'wholesale_clubs',
												'wig_and_toupee_stores',
												'wires_money_orders',
												'womens_accessory_and_specialty_shops',
												'womens_ready_to_wear_stores',
												'wrecking_and_salvage_yards',
											],
											maxLength: 5000,
										},
									},
									interval: {
										type: 'string',
										description:
											'Interval (or event) to which the amount applies.',
										enum: [
											'all_time',
											'daily',
											'monthly',
											'per_authorization',
											'weekly',
											'yearly',
										],
									},
								},
							},
						},
					},
				},
				status: {
					type: 'string',
					description:
						'Dictates whether authorizations can be approved on this card. May be blocked from activating cards depending on past-due Cardholder requirements. Defaults to `inactive`. If this card is being canceled because it was lost or stolen, this information should be provided as `cancellation_reason`.',
					enum: ['active', 'canceled', 'inactive'],
				},
			},
			required: ['card'],
		},
		output: { $ref: 'issuing.card' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.disputes.create': () => ({
		id: 'issuing.disputes.create',
		method: 'POST',
		path: '/v1/issuing/disputes',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['evidence', 'body', 'evidence'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['transaction', 'body', 'transaction'],
			['treasury', 'body', 'treasury'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						"The dispute amount in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). If not set, defaults to the full transaction amount.",
				},
				evidence: {
					type: 'object',
					description: 'Evidence provided for the dispute.',
					properties: {
						canceled: {
							description: "Evidence provided when `reason` is 'canceled'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										canceled_at: {
											description: 'Date when order was canceled.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_policy_provided: {
											description:
												'Whether the cardholder was provided with a cancellation policy.',
											anyOf: [
												{ type: 'boolean' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_reason: {
											description: 'Reason for canceling the order.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										expected_at: {
											description:
												'Date when the cardholder expected to receive the product.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
										return_status: {
											type: 'string',
											description:
												"Result of cardholder's attempt to return the product.",
											enum: ['', 'merchant_rejected', 'successful'],
										},
										returned_at: {
											description:
												'Date when the product was returned or attempted to be returned.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						duplicate: {
							description: "Evidence provided when `reason` is 'duplicate'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										card_statement: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the card statement showing that the product had already been paid for.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										cash_receipt: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the receipt showing that the product had been paid for in cash.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										check_image: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Image of the front and back of the check that was used to pay for the product.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										original_transaction: {
											type: 'string',
											description:
												'Transaction (e.g., ipi_...) that the disputed transaction is a duplicate of. Of the two or more transactions that are copies of each other, this is original undisputed one.',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						fraudulent: {
							description: "Evidence provided when `reason` is 'fraudulent'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						merchandise_not_as_described: {
							description:
								"Evidence provided when `reason` is 'merchandise_not_as_described'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										received_at: {
											description: 'Date when the product was received.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										return_description: {
											description:
												"Description of the cardholder's attempt to return the product.",
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										return_status: {
											type: 'string',
											description:
												"Result of cardholder's attempt to return the product.",
											enum: ['', 'merchant_rejected', 'successful'],
										},
										returned_at: {
											description:
												'Date when the product was returned or attempted to be returned.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						no_valid_authorization: {
							description:
								"Evidence provided when `reason` is 'no_valid_authorization'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						not_received: {
							description: "Evidence provided when `reason` is 'not_received'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										expected_at: {
											description:
												'Date when the cardholder expected to receive the product.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						other: {
							description: "Evidence provided when `reason` is 'other'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						reason: {
							type: 'string',
							description:
								'The reason for filing the dispute. The evidence should be submitted in the field of the same name.',
							enum: [
								'canceled',
								'duplicate',
								'fraudulent',
								'merchandise_not_as_described',
								'no_valid_authorization',
								'not_received',
								'other',
								'service_not_as_described',
							],
						},
						service_not_as_described: {
							description:
								"Evidence provided when `reason` is 'service_not_as_described'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										canceled_at: {
											description: 'Date when order was canceled.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_reason: {
											description: 'Reason for canceling the order.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										received_at: {
											description: 'Date when the product was received.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				transaction: {
					type: 'string',
					description:
						'The ID of the issuing transaction to create a dispute for. For transaction on Treasury FinancialAccounts, use `treasury.received_debit`.',
					maxLength: 5000,
				},
				treasury: {
					type: 'object',
					description:
						'Params for disputes related to Treasury FinancialAccounts',
					required: ['received_debit'],
					properties: {
						received_debit: {
							type: 'string',
							description:
								'The ID of the ReceivedDebit to initiate an Issuings dispute for.',
							maxLength: 5000,
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'issuing.dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.disputes.get': () => ({
		id: 'issuing.disputes.get',
		method: 'GET',
		path: '/v1/issuing/disputes/{dispute}',
		request: 'none',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['dispute'],
		},
		output: { $ref: 'issuing.dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.disputes.list': () => ({
		id: 'issuing.disputes.list',
		method: 'GET',
		path: '/v1/issuing/disputes',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['transaction', 'query', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return Issuing disputes that were created during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['expired', 'lost', 'submitted', 'unsubmitted', 'won'],
					description: 'Select Issuing disputes with the given status.',
				},
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Select the Issuing dispute for the given transaction.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'issuing.dispute' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/issuing/disputes',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.disputes.submit': () => ({
		id: 'issuing.disputes.submit',
		method: 'POST',
		path: '/v1/issuing/disputes/{dispute}/submit',
		request: 'form',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['dispute'],
		},
		output: { $ref: 'issuing.dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.disputes.update': () => ({
		id: 'issuing.disputes.update',
		method: 'POST',
		path: '/v1/issuing/disputes/{dispute}',
		request: 'form',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['amount', 'body', 'amount'],
			['evidence', 'body', 'evidence'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						"The dispute amount in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
				},
				evidence: {
					type: 'object',
					description: 'Evidence provided for the dispute.',
					properties: {
						canceled: {
							description: "Evidence provided when `reason` is 'canceled'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										canceled_at: {
											description: 'Date when order was canceled.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_policy_provided: {
											description:
												'Whether the cardholder was provided with a cancellation policy.',
											anyOf: [
												{ type: 'boolean' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_reason: {
											description: 'Reason for canceling the order.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										expected_at: {
											description:
												'Date when the cardholder expected to receive the product.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
										return_status: {
											type: 'string',
											description:
												"Result of cardholder's attempt to return the product.",
											enum: ['', 'merchant_rejected', 'successful'],
										},
										returned_at: {
											description:
												'Date when the product was returned or attempted to be returned.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						duplicate: {
							description: "Evidence provided when `reason` is 'duplicate'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										card_statement: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the card statement showing that the product had already been paid for.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										cash_receipt: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Copy of the receipt showing that the product had been paid for in cash.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										check_image: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Image of the front and back of the check that was used to pay for the product.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										original_transaction: {
											type: 'string',
											description:
												'Transaction (e.g., ipi_...) that the disputed transaction is a duplicate of. Of the two or more transactions that are copies of each other, this is original undisputed one.',
											maxLength: 5000,
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						fraudulent: {
							description: "Evidence provided when `reason` is 'fraudulent'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						merchandise_not_as_described: {
							description:
								"Evidence provided when `reason` is 'merchandise_not_as_described'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										received_at: {
											description: 'Date when the product was received.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										return_description: {
											description:
												"Description of the cardholder's attempt to return the product.",
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										return_status: {
											type: 'string',
											description:
												"Result of cardholder's attempt to return the product.",
											enum: ['', 'merchant_rejected', 'successful'],
										},
										returned_at: {
											description:
												'Date when the product was returned or attempted to be returned.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						no_valid_authorization: {
							description:
								"Evidence provided when `reason` is 'no_valid_authorization'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						not_received: {
							description: "Evidence provided when `reason` is 'not_received'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										expected_at: {
											description:
												'Date when the cardholder expected to receive the product.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						other: {
							description: "Evidence provided when `reason` is 'other'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_description: {
											description:
												'Description of the merchandise or service that was purchased.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										product_type: {
											type: 'string',
											description:
												'Whether the product was a merchandise or service.',
											enum: ['', 'merchandise', 'service'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						reason: {
							type: 'string',
							description:
								'The reason for filing the dispute. The evidence should be submitted in the field of the same name.',
							enum: [
								'canceled',
								'duplicate',
								'fraudulent',
								'merchandise_not_as_described',
								'no_valid_authorization',
								'not_received',
								'other',
								'service_not_as_described',
							],
						},
						service_not_as_described: {
							description:
								"Evidence provided when `reason` is 'service_not_as_described'.",
							anyOf: [
								{
									type: 'object',
									properties: {
										additional_documentation: {
											description:
												'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Additional documentation supporting the dispute.',
											anyOf: [
												{ type: 'string' },
												{ type: 'string', enum: [''] },
											],
										},
										canceled_at: {
											description: 'Date when order was canceled.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
										cancellation_reason: {
											description: 'Reason for canceling the order.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										explanation: {
											description:
												'Explanation of why the cardholder is disputing this transaction.',
											anyOf: [
												{ type: 'string', maxLength: 2500 },
												{ type: 'string', enum: [''] },
											],
										},
										received_at: {
											description: 'Date when the product was received.',
											anyOf: [
												{ type: 'integer', format: 'unix-time' },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['dispute'],
		},
		output: { $ref: 'issuing.dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.personalizationDesigns.create': () => ({
		id: 'issuing.personalizationDesigns.create',
		method: 'POST',
		path: '/v1/issuing/personalization_designs',
		request: 'form',
		response: 'json',
		fields: [
			['card_logo', 'body', 'card_logo'],
			['carrier_text', 'body', 'carrier_text'],
			['expand', 'body', 'expand'],
			['lookup_key', 'body', 'lookup_key'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['physical_bundle', 'body', 'physical_bundle'],
			['preferences', 'body', 'preferences'],
			['transfer_lookup_key', 'body', 'transfer_lookup_key'],
		],
		input: {
			type: 'object',
			properties: {
				card_logo: {
					type: 'string',
					description:
						'The file for the card logo, for use with physical bundles that support card logos. Must have a `purpose` value of `issuing_logo`.',
				},
				carrier_text: {
					type: 'object',
					description:
						'Hash containing carrier text, for use with physical bundles that support carrier text.',
					properties: {
						footer_body: {
							description: 'The footer body text of the carrier letter.',
							anyOf: [
								{ type: 'string', maxLength: 200 },
								{ type: 'string', enum: [''] },
							],
						},
						footer_title: {
							description: 'The footer title text of the carrier letter.',
							anyOf: [
								{ type: 'string', maxLength: 30 },
								{ type: 'string', enum: [''] },
							],
						},
						header_body: {
							description: 'The header body text of the carrier letter.',
							anyOf: [
								{ type: 'string', maxLength: 200 },
								{ type: 'string', enum: [''] },
							],
						},
						header_title: {
							description: 'The header title text of the carrier letter.',
							anyOf: [
								{ type: 'string', maxLength: 30 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				lookup_key: {
					type: 'string',
					description:
						'A lookup key used to retrieve personalization designs dynamically from a static string. This may be up to 200 characters.',
					maxLength: 200,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				name: {
					type: 'string',
					description: 'Friendly display name.',
					maxLength: 200,
				},
				physical_bundle: {
					type: 'string',
					description:
						'The physical bundle object belonging to this personalization design.',
					maxLength: 5000,
				},
				preferences: {
					type: 'object',
					description:
						'Information on whether this personalization design is used to create cards when one is not specified.',
					required: ['is_default'],
					properties: {
						is_default: {
							type: 'boolean',
							description:
								"Whether we use this personalization design to create cards when one isn't specified. A connected account uses the Connect platform's default design if no personalization design is set as the default design.",
						},
					},
				},
				transfer_lookup_key: {
					type: 'boolean',
					description:
						'If set to true, will atomically remove the lookup key from the existing personalization design, and assign it to this personalization design.',
				},
			},
			required: ['physical_bundle'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.personalizationDesigns.get': () => ({
		id: 'issuing.personalizationDesigns.get',
		method: 'GET',
		path: '/v1/issuing/personalization_designs/{personalization_design}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['personalization_design', 'path', 'personalization_design'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				personalization_design: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['personalization_design'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.personalizationDesigns.list': () => ({
		id: 'issuing.personalizationDesigns.list',
		method: 'GET',
		path: '/v1/issuing/personalization_designs',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['lookup_keys', 'query', 'lookup_keys'],
			['preferences', 'query', 'preferences'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				lookup_keys: {
					type: 'array',
					items: { type: 'string', maxLength: 200 },
					description:
						'Only return personalization designs with the given lookup keys.',
				},
				preferences: {
					type: 'object',
					properties: {
						is_default: {
							type: 'boolean',
							description:
								"Only return the personalization design that's set as the default. A connected account uses the Connect platform's default design if no personalization design is set as the default.",
						},
						is_platform_default: {
							type: 'boolean',
							description:
								"Only return the personalization design that is set as the Connect platform's default. This parameter is only applicable to connected accounts.",
						},
					},
					description:
						'Only return personalization designs with the given preferences.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive', 'rejected', 'review'],
					description:
						'Only return personalization designs with the given status.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					items: { $ref: 'issuing.personalization_design' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/issuing/personalization_designs',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.personalizationDesigns.update': () => ({
		id: 'issuing.personalizationDesigns.update',
		method: 'POST',
		path: '/v1/issuing/personalization_designs/{personalization_design}',
		request: 'form',
		response: 'json',
		fields: [
			['personalization_design', 'path', 'personalization_design'],
			['card_logo', 'body', 'card_logo'],
			['carrier_text', 'body', 'carrier_text'],
			['expand', 'body', 'expand'],
			['lookup_key', 'body', 'lookup_key'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
			['physical_bundle', 'body', 'physical_bundle'],
			['preferences', 'body', 'preferences'],
			['transfer_lookup_key', 'body', 'transfer_lookup_key'],
		],
		input: {
			type: 'object',
			properties: {
				personalization_design: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				card_logo: {
					description:
						'The file for the card logo, for use with physical bundles that support card logos. Must have a `purpose` value of `issuing_logo`.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				carrier_text: {
					description:
						'Hash containing carrier text, for use with physical bundles that support carrier text.',
					anyOf: [
						{
							type: 'object',
							properties: {
								footer_body: {
									description: 'The footer body text of the carrier letter.',
									anyOf: [
										{ type: 'string', maxLength: 200 },
										{ type: 'string', enum: [''] },
									],
								},
								footer_title: {
									description: 'The footer title text of the carrier letter.',
									anyOf: [
										{ type: 'string', maxLength: 30 },
										{ type: 'string', enum: [''] },
									],
								},
								header_body: {
									description: 'The header body text of the carrier letter.',
									anyOf: [
										{ type: 'string', maxLength: 200 },
										{ type: 'string', enum: [''] },
									],
								},
								header_title: {
									description: 'The header title text of the carrier letter.',
									anyOf: [
										{ type: 'string', maxLength: 30 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				lookup_key: {
					description:
						'A lookup key used to retrieve personalization designs dynamically from a static string. This may be up to 200 characters.',
					anyOf: [
						{ type: 'string', maxLength: 200 },
						{ type: 'string', enum: [''] },
					],
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				name: {
					description:
						'Friendly display name. Providing an empty string will set the field to null.',
					anyOf: [
						{ type: 'string', maxLength: 200 },
						{ type: 'string', enum: [''] },
					],
				},
				physical_bundle: {
					type: 'string',
					description:
						'The physical bundle object belonging to this personalization design.',
					maxLength: 5000,
				},
				preferences: {
					type: 'object',
					description:
						'Information on whether this personalization design is used to create cards when one is not specified.',
					required: ['is_default'],
					properties: {
						is_default: {
							type: 'boolean',
							description:
								"Whether we use this personalization design to create cards when one isn't specified. A connected account uses the Connect platform's default design if no personalization design is set as the default design.",
						},
					},
				},
				transfer_lookup_key: {
					type: 'boolean',
					description:
						'If set to true, will atomically remove the lookup key from the existing personalization design, and assign it to this personalization design.',
				},
			},
			required: ['personalization_design'],
		},
		output: { $ref: 'issuing.personalization_design' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.physicalBundles.get': () => ({
		id: 'issuing.physicalBundles.get',
		method: 'GET',
		path: '/v1/issuing/physical_bundles/{physical_bundle}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['physical_bundle', 'path', 'physical_bundle'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				physical_bundle: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['physical_bundle'],
		},
		output: { $ref: 'issuing.physical_bundle' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.physicalBundles.list': () => ({
		id: 'issuing.physicalBundles.list',
		method: 'GET',
		path: '/v1/issuing/physical_bundles',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'inactive', 'review'],
					description: 'Only return physical bundles with the given status.',
				},
				type: {
					type: 'string',
					enum: ['custom', 'standard'],
					description: 'Only return physical bundles with the given type.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'issuing.physical_bundle' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/issuing/physical_bundles',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.tokens.get': () => ({
		id: 'issuing.tokens.get',
		method: 'GET',
		path: '/v1/issuing/tokens/{token}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['token', 'path', 'token'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				token: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['token'],
		},
		output: { $ref: 'issuing.token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.tokens.list': () => ({
		id: 'issuing.tokens.list',
		method: 'GET',
		path: '/v1/issuing/tokens',
		request: 'none',
		response: 'json',
		fields: [
			['card', 'query', 'card'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
					type: 'string',
					maxLength: 5000,
					description: 'The Issuing card identifier to list tokens for.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return Issuing tokens that were created during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'deleted', 'requested', 'suspended'],
					description: 'Select Issuing tokens with the given status.',
				},
			},
			required: ['card'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'issuing.token' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.tokens.update': () => ({
		id: 'issuing.tokens.update',
		method: 'POST',
		path: '/v1/issuing/tokens/{token}',
		request: 'form',
		response: 'json',
		fields: [
			['token', 'path', 'token'],
			['expand', 'body', 'expand'],
			['status', 'body', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				token: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				status: {
					type: 'string',
					description: 'Specifies which status the token should be updated to.',
					enum: ['active', 'deleted', 'suspended'],
				},
			},
			required: ['status', 'token'],
		},
		output: { $ref: 'issuing.token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.transactions.get': () => ({
		id: 'issuing.transactions.get',
		method: 'GET',
		path: '/v1/issuing/transactions/{transaction}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['transaction', 'path', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['transaction'],
		},
		output: { $ref: 'issuing.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.transactions.list': () => ({
		id: 'issuing.transactions.list',
		method: 'GET',
		path: '/v1/issuing/transactions',
		request: 'none',
		response: 'json',
		fields: [
			['card', 'query', 'card'],
			['cardholder', 'query', 'cardholder'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				card: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return transactions that belong to the given card.',
				},
				cardholder: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return transactions that belong to the given cardholder.',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description:
						'Only return transactions that were created during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				type: {
					type: 'string',
					enum: ['capture', 'refund'],
					description:
						'Only return transactions that have the given type. One of `capture` or `refund`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'issuing.transaction' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/issuing/transactions',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'issuing.transactions.update': () => ({
		id: 'issuing.transactions.update',
		method: 'POST',
		path: '/v1/issuing/transactions/{transaction}',
		request: 'form',
		response: 'json',
		fields: [
			['transaction', 'path', 'transaction'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['transaction'],
		},
		output: { $ref: 'issuing.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'mandates.get': () => ({
		id: 'mandates.get',
		method: 'GET',
		path: '/v1/mandates/{mandate}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['mandate', 'path', 'mandate'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				mandate: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['mandate'],
		},
		output: { $ref: 'mandate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentAttemptRecords.get': () => ({
		id: 'paymentAttemptRecords.get',
		method: 'GET',
		path: '/v1/payment_attempt_records/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Attempt Record.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'payment_attempt_record' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentAttemptRecords.list': () => ({
		id: 'paymentAttemptRecords.list',
		method: 'GET',
		path: '/v1/payment_attempt_records',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['payment_record', 'query', 'payment_record'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				payment_record: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Payment Record.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['payment_record'],
		},
		output: {
			type: 'object',
			description: 'A list of PaymentAttemptRecords.',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'payment_attempt_record' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentIntents.applyCustomerBalance': () => ({
		id: 'paymentIntents.applyCustomerBalance',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/apply_customer_balance',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'Amount that you intend to apply to this PaymentIntent from the customer’s cash balance. If the PaymentIntent was created by an Invoice, the full amount of the PaymentIntent is applied regardless of this parameter. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1 USD or 100 to charge 100 JPY, a zero-decimal currency). The maximum amount is the amount of the PaymentIntent. When you omit the amount, it defaults to the remaining amount requested on the PaymentIntent.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentIntents.cancel': () => ({
		id: 'paymentIntents.cancel',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['cancellation_reason', 'body', 'cancellation_reason'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				cancellation_reason: {
					type: 'string',
					description:
						'Reason for canceling this PaymentIntent. Possible values are: `duplicate`, `fraudulent`, `requested_by_customer`, or `abandoned`',
					enum: [
						'abandoned',
						'duplicate',
						'fraudulent',
						'requested_by_customer',
					],
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
	'paymentIntents.capture': () => ({
		id: 'paymentIntents.capture',
		method: 'POST',
		path: '/v1/payment_intents/{intent}/capture',
		request: 'form',
		response: 'json',
		fields: [
			['intent', 'path', 'intent'],
			['amount_details', 'body', 'amount_details'],
			['amount_to_capture', 'body', 'amount_to_capture'],
			['application_fee_amount', 'body', 'application_fee_amount'],
			['expand', 'body', 'expand'],
			['final_capture', 'body', 'final_capture'],
			['hooks', 'body', 'hooks'],
			['metadata', 'body', 'metadata'],
			['payment_details', 'body', 'payment_details'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['statement_descriptor_suffix', 'body', 'statement_descriptor_suffix'],
			['transfer_data', 'body', 'transfer_data'],
		],
		input: {
			type: 'object',
			properties: {
				intent: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount_details: {
					type: 'object',
					description:
						'Provides industry-specific information about the amount.',
					properties: {
						discount_amount: {
							description:
								'The total discount applied on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[line_items][#][discount_amount]` field.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
						enforce_arithmetic_validation: {
							type: 'boolean',
							description:
								"Set to `false` to return arithmetic validation errors in the response without failing the request. Use this when you want the operation to proceed regardless of arithmetic errors in the line item data. Omit or set to `true` to immediately return a 400 error when arithmetic validation fails. Use this for strict validation that prevents processing with line item data that has arithmetic inconsistencies. For card payments, Stripe doesn't send line item data to card networks if there's an arithmetic validation error.",
						},
						line_items: {
							description:
								'A list of line items, each containing information about a product in the PaymentIntent. There is a maximum of 200 line items.',
							anyOf: [
								{
									type: 'array',
									items: {
										type: 'object',
										required: ['product_name', 'quantity', 'unit_cost'],
										properties: {
											discount_amount: {
												type: 'integer',
												description:
													'The discount applied on this line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0. This field is mutually exclusive with the `amount_details[discount_amount]` field.',
											},
											payment_method_options: {
												type: 'object',
												description:
													'Payment method-specific information for line items.',
												properties: {
													card: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `card` payment method.',
														properties: {
															commodity_code: {
																type: 'string',
																description:
																	'Identifier that categorizes the items being purchased using a standardized commodity scheme such as (but not limited to) UNSPSC, NAICS, NAPCS, and so on.',
																maxLength: 12,
															},
														},
													},
													card_present: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `card_present` payment method.',
														properties: {
															commodity_code: {
																type: 'string',
																description:
																	'Identifier that categorizes the items being purchased using a standardized commodity scheme such as (but not limited to) UNSPSC, NAICS, NAPCS, and so on.',
																maxLength: 12,
															},
														},
													},
													klarna: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `klarna` payment method.',
														properties: {
															image_url: {
																type: 'string',
																description:
																	'URL to an image for the product. Max length, 4096 characters.',
																maxLength: 4096,
															},
															product_url: {
																type: 'string',
																description:
																	'URL to the product page. Max length, 4096 characters.',
																maxLength: 4096,
															},
															reference: {
																type: 'string',
																description:
																	'Unique reference for this line item to correlate it with your system’s internal records. The field is displayed in the Klarna Consumer App if passed.',
																maxLength: 255,
															},
															subscription_reference: {
																type: 'string',
																description:
																	'Reference for the subscription this line item is for.',
																maxLength: 255,
															},
														},
													},
													paypal: {
														type: 'object',
														description:
															'This sub-hash contains line item details that are specific to the `paypal` payment method.',
														properties: {
															category: {
																type: 'string',
																description: 'Type of the line item.',
																enum: [
																	'digital_goods',
																	'donation',
																	'physical_goods',
																],
															},
															description: {
																type: 'string',
																description: 'Description of the line item.',
																maxLength: 127,
															},
															sold_by: {
																type: 'string',
																description:
																	'The Stripe account ID of the connected account that sells the item.',
																maxLength: 127,
															},
														},
													},
												},
											},
											product_code: {
												type: 'string',
												description:
													'The product code of the line item, such as an SKU. Required for L3 rates. At most 12 characters long.',
												maxLength: 12,
											},
											product_name: {
												type: 'string',
												description:
													'The product name of the line item. Required for L3 rates. At most 1024 characters long. For Cards, this field is truncated to 26 alphanumeric characters before being sent to the card networks. For PayPal, this field is truncated to 127 characters.',
												maxLength: 1024,
											},
											quantity: {
												type: 'integer',
												description:
													'The quantity of items. Required for L3 rates. An integer greater than 0.',
											},
											tax: {
												type: 'object',
												description:
													'Contains information about the tax on the item.',
												required: ['total_tax_amount'],
												properties: {
													total_tax_amount: {
														type: 'integer',
														description:
															'The total amount of tax on a single line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[tax][total_tax_amount]` field.',
													},
												},
											},
											unit_cost: {
												type: 'integer',
												description:
													'The unit cost of the line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0.',
											},
											unit_of_measure: {
												type: 'string',
												description:
													'A unit of measure for the line item, such as gallons, feet, meters, etc.',
												maxLength: 12,
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						shipping: {
							description:
								'Contains information about the shipping portion of the amount.',
							anyOf: [
								{
									type: 'object',
									properties: {
										amount: {
											description:
												'If a physical good is being shipped, the cost of shipping represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than or equal to 0.',
											anyOf: [
												{ type: 'integer' },
												{ type: 'string', enum: [''] },
											],
										},
										from_postal_code: {
											description:
												'If a physical good is being shipped, the postal code of where it is being shipped from. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
											anyOf: [
												{ type: 'string', maxLength: 10 },
												{ type: 'string', enum: [''] },
											],
										},
										to_postal_code: {
											description:
												'If a physical good is being shipped, the postal code of where it is being shipped to. At most 10 alphanumeric characters long, hyphens and spaces are allowed.',
											anyOf: [
												{ type: 'string', maxLength: 10 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						tax: {
							description:
								'Contains information about the tax portion of the amount.',
							anyOf: [
								{
									type: 'object',
									required: ['total_tax_amount'],
									properties: {
										total_tax_amount: {
											type: 'integer',
											description:
												'The total amount of tax on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L2 rates. An integer greater than or equal to 0. This field is mutually exclusive with the `amount_details[line_items][#][tax][total_tax_amount]` field.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				amount_to_capture: {
					type: 'integer',
					description:
						"The amount to capture from the PaymentIntent, which must be less than or equal to the original amount. Defaults to the full `amount_capturable` if it's not provided.",
				},
				application_fee_amount: {
					type: 'integer',
					description:
						"The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				final_capture: {
					type: 'boolean',
					description:
						"Defaults to `true`. When capturing a PaymentIntent, setting `final_capture` to `false` notifies Stripe to not release the remaining uncaptured funds to make sure that they're captured in future requests. You can only use this setting when [multicapture](https://docs.stripe.com/payments/multicapture) is available for PaymentIntents.",
				},
				hooks: {
					type: 'object',
					description:
						'Automations to be run during the PaymentIntent lifecycle',
					properties: {
						inputs: {
							type: 'object',
							description: 'Arguments passed in automations',
							properties: {
								tax: {
									type: 'object',
									description: 'Tax arguments for automations',
									required: ['calculation'],
									properties: {
										calculation: {
											description:
												'The [TaxCalculation](https://docs.stripe.com/api/tax/calculations) id',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
					},
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				payment_details: {
					description:
						'Provides industry-specific information about the charge.',
					anyOf: [
						{
							type: 'object',
							properties: {
								car_rental_data: {
									description: 'Car rental data for this PaymentIntent.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['drop_off', 'pickup', 'total'],
												properties: {
													affiliate: {
														type: 'object',
														description:
															'Affiliate (such as travel agency) details for the rental.',
														properties: {
															code: {
																type: 'string',
																description: 'Affiliate partner code.',
																maxLength: 20,
															},
															name: {
																type: 'string',
																description: 'Name of affiliate partner.',
																maxLength: 255,
															},
														},
													},
													booking_number: {
														type: 'string',
														description:
															'Booking confirmation number for the car rental.',
														maxLength: 255,
													},
													carrier_name: {
														type: 'string',
														description: 'Name of the car rental company.',
														maxLength: 255,
													},
													customer_service_phone_number: {
														type: 'string',
														description:
															'Customer service phone number for the car rental company.',
													},
													days_rented: {
														type: 'integer',
														description:
															'Number of days the car is being rented.',
													},
													distance: {
														type: 'object',
														description: 'Distance details for the rental.',
														required: ['amount', 'unit'],
														properties: {
															amount: {
																type: 'integer',
																description: 'Distance traveled.',
															},
															unit: {
																type: 'string',
																description:
																	'Unit of measurement for the distance traveled. One of `miles` or `kilometers`.',
																enum: ['kilometers', 'miles'],
															},
														},
													},
													drivers: {
														type: 'array',
														description: 'List of drivers for the rental.',
														items: {
															type: 'object',
															required: ['name'],
															properties: {
																date_of_birth: {
																	type: 'object',
																	description: "Driver's date of birth.",
																	required: ['day', 'month', 'year'],
																	properties: {
																		day: {
																			type: 'integer',
																			description: 'Day of birth (1-31).',
																		},
																		month: {
																			type: 'integer',
																			description: 'Month of birth (1-12).',
																		},
																		year: {
																			type: 'integer',
																			description:
																				'Year of birth (must be greater than 1900).',
																		},
																	},
																},
																driver_identification_number: {
																	type: 'string',
																	description:
																		"Driver's identification number.",
																	maxLength: 20,
																},
																driver_tax_number: {
																	type: 'string',
																	description: "Driver's tax number.",
																	maxLength: 20,
																},
																name: {
																	type: 'string',
																	description: "Driver's full name.",
																	maxLength: 198,
																},
															},
														},
													},
													drop_off: {
														type: 'object',
														description: 'Drop-off location details.',
														required: ['address', 'time'],
														properties: {
															address: {
																type: 'object',
																description: 'Address of the rental location.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
																properties: {
																	city: {
																		type: 'string',
																		description:
																			'City, district, suburb, town, or village.',
																		maxLength: 5000,
																	},
																	country: {
																		type: 'string',
																		description:
																			'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
																		maxLength: 5000,
																	},
																	line1: {
																		type: 'string',
																		description:
																			'Address line 1, such as the street, PO Box, or company name.',
																		maxLength: 5000,
																	},
																	line2: {
																		type: 'string',
																		description:
																			'Address line 2, such as the apartment, suite, unit, or building.',
																		maxLength: 5000,
																	},
																	postal_code: {
																		type: 'string',
																		description: 'ZIP or postal code.',
																		maxLength: 5000,
																	},
																	state: {
																		type: 'string',
																		description:
																			'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
																		maxLength: 5000,
																	},
																},
															},
															location_name: {
																type: 'string',
																description: 'Location name.',
																maxLength: 38,
															},
															time: {
																type: 'integer',
																format: 'unix-time',
																description: 'Timestamp for the location.',
															},
														},
													},
													insurances: {
														type: 'array',
														description: 'Insurance details for the rental.',
														items: {
															type: 'object',
															required: ['amount', 'insurance_type'],
															properties: {
																amount: {
																	type: 'integer',
																	description:
																		'Amount of the insurance coverage in cents.',
																},
																currency: {
																	type: 'string',
																	format: 'currency',
																	description:
																		'Currency of the insurance amount.',
																},
																insurance_company_name: {
																	type: 'string',
																	description: 'Name of the insurance company.',
																	maxLength: 255,
																},
																insurance_type: {
																	type: 'string',
																	description: 'Type of insurance coverage.',
																	enum: [
																		'liability_supplement',
																		'loss_damage_waiver',
																		'other',
																		'partial_damage_waiver',
																		'personal_accident',
																		'personal_effects',
																	],
																},
															},
														},
													},
													no_show_indicator: {
														type: 'boolean',
														description:
															'Indicates if the customer was a no-show.',
													},
													pickup: {
														type: 'object',
														description: 'Pickup location details.',
														required: ['address', 'time'],
														properties: {
															address: {
																type: 'object',
																description: 'Address of the rental location.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
																properties: {
																	city: {
																		type: 'string',
																		description:
																			'City, district, suburb, town, or village.',
																		maxLength: 5000,
																	},
																	country: {
																		type: 'string',
																		description:
																			'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
																		maxLength: 5000,
																	},
																	line1: {
																		type: 'string',
																		description:
																			'Address line 1, such as the street, PO Box, or company name.',
																		maxLength: 5000,
																	},
																	line2: {
																		type: 'string',
																		description:
																			'Address line 2, such as the apartment, suite, unit, or building.',
																		maxLength: 5000,
																	},
																	postal_code: {
																		type: 'string',
																		description: 'ZIP or postal code.',
																		maxLength: 5000,
																	},
																	state: {
																		type: 'string',
																		description:
																			'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
																		maxLength: 5000,
																	},
																},
															},
															location_name: {
																type: 'string',
																description: 'Location name.',
																maxLength: 38,
															},
															time: {
																type: 'integer',
																format: 'unix-time',
																description: 'Timestamp for the location.',
															},
														},
													},
													renter_name: {
														type: 'string',
														description:
															'Name of the person renting the vehicle.',
														maxLength: 198,
													},
													total: {
														type: 'object',
														description: 'Total cost breakdown for the rental.',
														required: ['amount'],
														properties: {
															amount: {
																type: 'integer',
																description: 'Total amount in cents.',
															},
															currency: {
																type: 'string',
																format: 'currency',
																description: 'Currency of the amount.',
															},
															discounts: {
																type: 'object',
																description: 'Discount details for the rental.',
																properties: {
																	corporate_client_code: {
																		type: 'string',
																		description:
																			'Corporate client discount code.',
																		maxLength: 20,
																	},
																	coupon: {
																		type: 'string',
																		description:
																			'Coupon code applied to the rental.',
																		maxLength: 25,
																	},
																	maximum_free_miles_or_kilometers: {
																		type: 'integer',
																		description:
																			'Maximum number of free miles or kilometers included.',
																	},
																},
															},
															extra_charges: {
																type: 'array',
																description:
																	'Additional charges for the rental.',
																items: {
																	type: 'object',
																	required: ['amount', 'type'],
																	properties: {
																		amount: {
																			type: 'integer',
																			description:
																				'Amount of the extra charge in cents.',
																		},
																		type: {
																			type: 'string',
																			description: 'Type of extra charge.',
																			enum: [
																				'extra_mileage',
																				'gas',
																				'gps',
																				'late_charge',
																				'one_way_drop_off',
																				'other',
																				'parking',
																				'phone',
																				'regular_mileage',
																				'towing',
																			],
																		},
																	},
																},
															},
															rate_per_unit: {
																type: 'integer',
																description: 'Rate per unit for the rental.',
															},
															rate_unit: {
																type: 'string',
																description:
																	'Unit of measurement for the rate.',
																enum: [
																	'days',
																	'kilometers',
																	'miles',
																	'months',
																	'weeks',
																],
															},
															tax: {
																type: 'object',
																description: 'Tax breakdown for the rental.',
																properties: {
																	tax_exempt_indicator: {
																		type: 'boolean',
																		description:
																			'Indicates if the transaction is tax exempt.',
																	},
																	tax_items: {
																		type: 'array',
																		description: 'Array of tax details.',
																		items: {
																			type: 'object',
																			properties: {
																				amount: {
																					type: 'integer',
																					description: 'Tax amount.',
																				},
																				rate: {
																					type: 'integer',
																					description: 'Tax rate applied.',
																				},
																				type: {
																					type: 'string',
																					description: 'Type of tax applied.',
																					maxLength: 40,
																				},
																			},
																		},
																	},
																},
															},
														},
													},
													vehicle: {
														type: 'object',
														description: 'Vehicle details for the rental.',
														properties: {
															make: {
																type: 'string',
																description: 'Make of the rental vehicle.',
																maxLength: 40,
															},
															model: {
																type: 'string',
																description: 'Model of the rental vehicle.',
																maxLength: 40,
															},
															odometer: {
																type: 'integer',
																description:
																	'Odometer reading at the time of rental.',
															},
															type: {
																type: 'string',
																description: 'Type of the rental vehicle.',
																enum: [
																	'cargo_van',
																	'compact',
																	'economy',
																	'exotic',
																	'exotic_suv',
																	'fifteen_passenger_van',
																	'four_wheel_drive',
																	'full_size',
																	'intermediate',
																	'large_suv',
																	'large_truck',
																	'luxury',
																	'medium_suv',
																	'midsize',
																	'mini',
																	'minivan',
																	'miscellaneous',
																	'moped',
																	'moving_van',
																	'premium',
																	'regular',
																	'small_medium_truck',
																	'small_suv',
																	'special',
																	'standard',
																	'stretch',
																	'subcompact',
																	'taxi',
																	'twelve_foot_truck',
																	'twelve_passenger_van',
																	'twenty_foot_truck',
																	'twenty_four_foot_truck',
																	'twenty_six_foot_truck',
																	'unique',
																],
															},
															vehicle_class: {
																type: 'string',
																description: 'Class of the rental vehicle.',
																enum: [
																	'business',
																	'economy',
																	'first_class',
																	'premium_economy',
																],
															},
															vehicle_identification_number: {
																type: 'string',
																description:
																	'Vehicle identification number (VIN).',
																maxLength: 20,
															},
														},
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								customer_reference: {
									description:
										'A unique value to identify the customer. This field is available only for card payments. This field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								lodging_data: {
									description: 'Lodging data for this PaymentIntent.',
									anyOf: [
										{
											type: 'array',
											items: {
												type: 'object',
												required: ['checkin_at', 'checkout_at', 'total'],
												properties: {
													accommodation: {
														type: 'object',
														description:
															'Accommodation details for the lodging.',
														properties: {
															accommodation_type: {
																type: 'string',
																description: 'Type of accommodation.',
																enum: [
																	'apartment',
																	'cabana',
																	'house',
																	'penthouse',
																	'room',
																	'standard',
																	'suite',
																	'villa',
																],
															},
															bed_type: {
																type: 'string',
																description: 'Bed type.',
																maxLength: 20,
															},
															daily_rate_amount: {
																type: 'integer',
																description:
																	'Daily accommodation rate in cents.',
															},
															nights: {
																type: 'integer',
																description: 'Number of nights.',
															},
															number_of_rooms: {
																type: 'integer',
																description:
																	'Number of rooms, cabanas, apartments, and so on.',
															},
															rate_type: {
																type: 'string',
																description: 'Rate type.',
																maxLength: 20,
															},
															smoking_indicator: {
																type: 'boolean',
																description: 'Whether smoking is allowed.',
															},
														},
													},
													affiliate: {
														type: 'object',
														description: 'Affiliate details if applicable.',
														properties: {
															code: {
																type: 'string',
																description: 'Affiliate partner code.',
																maxLength: 20,
															},
															name: {
																type: 'string',
																description: 'Affiliate partner name.',
																maxLength: 255,
															},
														},
													},
													booking_number: {
														type: 'string',
														description:
															'Booking confirmation number for the lodging.',
														maxLength: 255,
													},
													checkin_at: {
														type: 'integer',
														format: 'unix-time',
														description: 'Check-in date.',
													},
													checkout_at: {
														type: 'integer',
														format: 'unix-time',
														description: 'Check-out date.',
													},
													customer_service_phone_number: {
														type: 'string',
														description:
															'Customer service phone number for the lodging company.',
													},
													fire_safety_act_compliance_indicator: {
														type: 'boolean',
														description:
															'Whether the lodging is compliant with any hotel fire safety regulations.',
													},
													guests: {
														type: 'array',
														description: 'List of guests for the lodging.',
														items: {
															type: 'object',
															required: ['name'],
															properties: {
																name: {
																	type: 'string',
																	description: "Guest's full name.",
																	maxLength: 198,
																},
															},
														},
													},
													host: {
														type: 'object',
														description: 'Host details for the lodging.',
														properties: {
															address: {
																type: 'object',
																description: 'Address of the host.',
																required: [
																	'city',
																	'country',
																	'line1',
																	'postal_code',
																],
																properties: {
																	city: {
																		type: 'string',
																		description:
																			'City, district, suburb, town, or village.',
																		maxLength: 5000,
																	},
																	country: {
																		type: 'string',
																		description:
																			'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
																		maxLength: 5000,
																	},
																	line1: {
																		type: 'string',
																		description:
																			'Address line 1, such as the street, PO Box, or company name.',
																		maxLength: 5000,
																	},
																	line2: {
																		type: 'string',
																		description:
																			'Address line 2, such as the apartment, suite, unit, or building.',
																		maxLength: 5000,
																	},
																	postal_code: {
																		type: 'string',
																		description: 'ZIP or postal code.',
																		maxLength: 5000,
																	},
																	state: {
																		type: 'string',
																		description:
																			'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
																		maxLength: 5000,
																	},
																},
															},
															country_of_domicile: {
																type: 'string',
																description: "Host's country of domicile.",
																maxLength: 5000,
															},
															host_reference: {
																type: 'string',
																description: 'Reference number for the host.',
																maxLength: 255,
															},
															host_type: {
																type: 'string',
																description: 'Type of host.',
																enum: [
																	'hostel',
																	'hotel',
																	'owner',
																	'rental_agency',
																],
															},
															name: {
																type: 'string',
																description:
																	'Name of the lodging property or host.',
																maxLength: 255,
															},
															number_of_reservations: {
																type: 'integer',
																description:
																	'Total number of reservations for the host.',
															},
															property_phone_number: {
																type: 'string',
																description: 'Property phone number.',
															},
															registered_at: {
																type: 'integer',
																format: 'unix-time',
																description: "Host's registration date.",
															},
														},
													},
													insurances: {
														type: 'array',
														description: 'List of insurances for the lodging.',
														items: {
															type: 'object',
															required: ['amount', 'insurance_type'],
															properties: {
																amount: {
																	type: 'integer',
																	description:
																		'Price of the insurance coverage in cents.',
																},
																currency: {
																	type: 'string',
																	format: 'currency',
																	description:
																		'Currency of the insurance amount.',
																},
																insurance_company_name: {
																	type: 'string',
																	description: 'Name of the insurance company.',
																	maxLength: 255,
																},
																insurance_type: {
																	type: 'string',
																	description: 'Type of insurance coverage.',
																	enum: [
																		'bankruptcy',
																		'cancelation',
																		'emergency',
																		'medical',
																	],
																},
															},
														},
													},
													no_show_indicator: {
														type: 'boolean',
														description: 'Whether the renter is a no-show.',
													},
													renter_id_number: {
														type: 'string',
														description: 'Renter ID number for the lodging.',
														maxLength: 25,
													},
													renter_name: {
														type: 'string',
														description: 'Renter name for the lodging.',
														maxLength: 198,
													},
													total: {
														type: 'object',
														description: 'Total details for the lodging.',
														required: ['amount'],
														properties: {
															amount: {
																type: 'integer',
																description:
																	'Total price of the lodging reservation in cents.',
															},
															cash_advances: {
																type: 'integer',
																description: 'Cash advances in cents.',
															},
															currency: {
																type: 'string',
																format: 'currency',
																description: 'Currency of the total amount.',
															},
															discounts: {
																type: 'object',
																description:
																	'Discount details for the lodging.',
																properties: {
																	corporate_client_code: {
																		type: 'string',
																		description:
																			'Corporate client discount code.',
																		maxLength: 20,
																	},
																	coupon: {
																		type: 'string',
																		description: 'Coupon code.',
																		maxLength: 25,
																	},
																},
															},
															extra_charges: {
																type: 'array',
																description:
																	'Additional charges for the lodging.',
																items: {
																	type: 'object',
																	properties: {
																		amount: {
																			type: 'integer',
																			description:
																				'Amount of the extra charge in cents.',
																		},
																		type: {
																			type: 'string',
																			description: 'Type of extra charge.',
																			enum: [
																				'gift_shop',
																				'laundry',
																				'mini_bar',
																				'other',
																				'phone',
																				'restaurant',
																			],
																		},
																	},
																},
															},
															prepaid_amount: {
																type: 'integer',
																description: 'Prepaid amount in cents.',
															},
															tax: {
																type: 'object',
																description:
																	'Tax breakdown for the lodging reservation.',
																properties: {
																	tax_exempt_indicator: {
																		type: 'boolean',
																		description:
																			'Indicates whether the transaction is tax exempt.',
																	},
																	tax_items: {
																		type: 'array',
																		description: 'Tax details.',
																		items: {
																			type: 'object',
																			properties: {
																				amount: {
																					type: 'integer',
																					description: 'Tax amount in cents.',
																				},
																				rate: {
																					type: 'integer',
																					description: 'Tax rate.',
																				},
																				type: {
																					type: 'string',
																					description: 'Type of tax applied.',
																					maxLength: 40,
																				},
																			},
																		},
																	},
																},
															},
														},
													},
												},
											},
										},
										{ type: 'string', enum: [''] },
									],
								},
								order_reference: {
									description:
										'A unique value assigned by the business to identify the transaction. Required for L2 and L3 rates. For Cards, this field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks. For Klarna, this field is truncated to 255 characters and is visible to customers when they view the order in the Klarna app.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				statement_descriptor: {
					type: 'string',
					description:
						"Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors). Setting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
					maxLength: 22,
				},
				statement_descriptor_suffix: {
					type: 'string',
					description:
						"Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement.",
					maxLength: 22,
				},
				transfer_data: {
					type: 'object',
					description:
						'The parameters that you can use to automatically create a transfer after the payment is captured. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).',
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount that will be transferred automatically when a charge succeeds.',
						},
					},
				},
			},
			required: ['intent'],
		},
		output: { $ref: 'payment_intent' },
		empty: false,
		bodyAlternatives: [],
	}),
};
