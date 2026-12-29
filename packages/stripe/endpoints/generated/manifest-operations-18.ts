// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData18: Record<string, () => unknown> = {
	'testHelpers.issuing.transactions.createUnlinkedRefund': () => ({
		id: 'testHelpers.issuing.transactions.createUnlinkedRefund',
		method: 'POST',
		path: '/v1/test_helpers/issuing/transactions/create_unlinked_refund',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['card', 'body', 'card'],
			['currency', 'body', 'currency'],
			['expand', 'body', 'expand'],
			['merchant_data', 'body', 'merchant_data'],
			['purchase_details', 'body', 'purchase_details'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The total amount to attempt to refund. This amount is in the provided currency, or defaults to the cards currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
				card: {
					type: 'string',
					description: 'Card associated with this unlinked refund transaction.',
					maxLength: 5000,
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'The currency of the unlinked refund. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				merchant_data: {
					type: 'object',
					description:
						'Details about the seller (grocery store, e-commerce website, etc.) where the card authorization happened.',
					properties: {
						category: {
							type: 'string',
							description:
								"A categorization of the seller's type of business. See our [merchant categories guide](https://docs.stripe.com/issuing/merchant-categories) for a list of possible values.",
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
						city: {
							type: 'string',
							description: 'City where the seller is located',
							maxLength: 5000,
						},
						country: {
							type: 'string',
							description: 'Country where the seller is located',
							maxLength: 5000,
						},
						name: {
							type: 'string',
							description: 'Name of the seller',
							maxLength: 5000,
						},
						network_id: {
							type: 'string',
							description:
								'Identifier assigned to the seller by the card network. Different card networks may assign different network_id fields to the same merchant.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code where the seller is located',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'State where the seller is located',
							maxLength: 5000,
						},
						terminal_id: {
							type: 'string',
							description:
								'An ID assigned by the seller to the location of the sale.',
							maxLength: 5000,
						},
						url: {
							type: 'string',
							description: 'URL provided by the merchant on a 3DS request',
							maxLength: 5000,
						},
					},
				},
				purchase_details: {
					type: 'object',
					description:
						'Additional purchase information that is optionally provided by the merchant.',
					properties: {
						fleet: {
							type: 'object',
							description:
								'Fleet-specific information for transactions using Fleet cards.',
							properties: {
								cardholder_prompt_data: {
									type: 'object',
									description:
										'Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.',
									properties: {
										driver_id: {
											type: 'string',
											description: 'Driver ID.',
											maxLength: 5000,
										},
										odometer: {
											type: 'integer',
											description: 'Odometer reading.',
										},
										unspecified_id: {
											type: 'string',
											description:
												'An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.',
											maxLength: 5000,
										},
										user_id: {
											type: 'string',
											description: 'User ID.',
											maxLength: 5000,
										},
										vehicle_number: {
											type: 'string',
											description: 'Vehicle number.',
											maxLength: 5000,
										},
									},
								},
								purchase_type: {
									type: 'string',
									description:
										'The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.',
									enum: [
										'fuel_and_non_fuel_purchase',
										'fuel_purchase',
										'non_fuel_purchase',
									],
									maxLength: 5000,
								},
								reported_breakdown: {
									type: 'object',
									description:
										'More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.',
									properties: {
										fuel: {
											type: 'object',
											description: 'Breakdown of fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.',
												},
											},
										},
										non_fuel: {
											type: 'object',
											description:
												'Breakdown of non-fuel portion of the purchase.',
											properties: {
												gross_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.',
												},
											},
										},
										tax: {
											type: 'object',
											description:
												'Information about tax included in this transaction.',
											properties: {
												local_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
												national_amount_decimal: {
													type: 'string',
													format: 'decimal',
													description:
														'Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.',
												},
											},
										},
									},
								},
								service_type: {
									type: 'string',
									description:
										'The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.',
									enum: [
										'full_service',
										'non_fuel_transaction',
										'self_service',
									],
									maxLength: 5000,
								},
							},
						},
						flight: {
							type: 'object',
							description:
								'Information about the flight that was purchased with this transaction.',
							properties: {
								departure_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time that the flight departed.',
								},
								passenger_name: {
									type: 'string',
									description: 'The name of the passenger.',
									maxLength: 5000,
								},
								refundable: {
									type: 'boolean',
									description: 'Whether the ticket is refundable.',
								},
								segments: {
									type: 'array',
									description: 'The legs of the trip.',
									items: {
										type: 'object',
										properties: {
											arrival_airport_code: {
												type: 'string',
												description:
													"The three-letter IATA airport code of the flight's destination.",
												maxLength: 3,
											},
											carrier: {
												type: 'string',
												description: 'The airline carrier code.',
												maxLength: 5000,
											},
											departure_airport_code: {
												type: 'string',
												description:
													'The three-letter IATA airport code that the flight departed from.',
												maxLength: 3,
											},
											flight_number: {
												type: 'string',
												description: 'The flight number.',
												maxLength: 5000,
											},
											service_class: {
												type: 'string',
												description: "The flight's service class.",
												maxLength: 5000,
											},
											stopover_allowed: {
												type: 'boolean',
												description:
													'Whether a stopover is allowed on this flight.',
											},
										},
									},
								},
								travel_agency: {
									type: 'string',
									description: 'The travel agency that issued the ticket.',
									maxLength: 5000,
								},
							},
						},
						fuel: {
							type: 'object',
							description:
								'Information about fuel that was purchased with this transaction.',
							properties: {
								industry_product_code: {
									type: 'string',
									description:
										'[Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.',
									maxLength: 5000,
								},
								quantity_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.',
								},
								type: {
									type: 'string',
									description:
										'The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.',
									enum: [
										'diesel',
										'other',
										'unleaded_plus',
										'unleaded_regular',
										'unleaded_super',
									],
									maxLength: 5000,
								},
								unit: {
									type: 'string',
									description:
										'The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.',
									enum: [
										'charging_minute',
										'imperial_gallon',
										'kilogram',
										'kilowatt_hour',
										'liter',
										'other',
										'pound',
										'us_gallon',
									],
									maxLength: 5000,
								},
								unit_cost_decimal: {
									type: 'string',
									format: 'decimal',
									description:
										'The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.',
								},
							},
						},
						lodging: {
							type: 'object',
							description:
								'Information about lodging that was purchased with this transaction.',
							properties: {
								check_in_at: {
									type: 'integer',
									format: 'unix-time',
									description: 'The time of checking into the lodging.',
								},
								nights: {
									type: 'integer',
									description: 'The number of nights stayed at the lodging.',
								},
							},
						},
						receipt: {
							type: 'array',
							description: 'The line items in the purchase.',
							items: {
								type: 'object',
								properties: {
									description: { type: 'string', maxLength: 26 },
									quantity: { type: 'string', format: 'decimal' },
									total: { type: 'integer' },
									unit_cost: { type: 'integer' },
								},
							},
						},
						reference: {
							type: 'string',
							description: 'A merchant-specific order number.',
							maxLength: 5000,
						},
					},
				},
			},
			required: ['amount', 'card'],
		},
		output: { $ref: 'issuing.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.issuing.transactions.refund': () => ({
		id: 'testHelpers.issuing.transactions.refund',
		method: 'POST',
		path: '/v1/test_helpers/issuing/transactions/{transaction}/refund',
		request: 'form',
		response: 'json',
		fields: [
			['transaction', 'path', 'transaction'],
			['expand', 'body', 'expand'],
			['refund_amount', 'body', 'refund_amount'],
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
				refund_amount: {
					type: 'integer',
					description:
						'The total amount to attempt to refund. This amount is in the provided currency, or defaults to the cards currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
				},
			},
			required: ['transaction'],
		},
		output: { $ref: 'issuing.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.refunds.expire': () => ({
		id: 'testHelpers.refunds.expire',
		method: 'POST',
		path: '/v1/test_helpers/refunds/{refund}/expire',
		request: 'form',
		response: 'json',
		fields: [
			['refund', 'path', 'refund'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				refund: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['refund'],
		},
		output: { $ref: 'refund' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.terminal.readers.presentPaymentMethod': () => ({
		id: 'testHelpers.terminal.readers.presentPaymentMethod',
		method: 'POST',
		path: '/v1/test_helpers/terminal/readers/{reader}/present_payment_method',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['amount_tip', 'body', 'amount_tip'],
			['card', 'body', 'card'],
			['card_present', 'body', 'card_present'],
			['expand', 'body', 'expand'],
			['interac_present', 'body', 'interac_present'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount_tip: {
					type: 'integer',
					description: 'Simulated on-reader tip amount.',
				},
				card: {
					type: 'object',
					description: 'Simulated data for the card payment method.',
					required: ['exp_month', 'exp_year', 'number'],
					properties: {
						cvc: {
							type: 'string',
							description: 'Card security code.',
							maxLength: 5000,
						},
						exp_month: {
							type: 'integer',
							description:
								"Two-digit number representing the card's expiration month.",
						},
						exp_year: {
							type: 'integer',
							description:
								"Two- or four-digit number representing the card's expiration year.",
						},
						number: {
							type: 'string',
							description:
								'The card number, as a string without any separators.',
							maxLength: 5000,
						},
					},
				},
				card_present: {
					type: 'object',
					description: 'Simulated data for the card_present payment method.',
					properties: {
						number: {
							type: 'string',
							description:
								'The card number, as a string without any separators.',
							maxLength: 5000,
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				interac_present: {
					type: 'object',
					description: 'Simulated data for the interac_present payment method.',
					properties: {
						number: {
							type: 'string',
							description: 'The Interac card number.',
							maxLength: 5000,
						},
					},
				},
				type: {
					type: 'string',
					description: 'Simulated payment type.',
					enum: ['card', 'card_present', 'interac_present'],
				},
			},
			required: ['reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.terminal.readers.succeedInputCollection': () => ({
		id: 'testHelpers.terminal.readers.succeedInputCollection',
		method: 'POST',
		path: '/v1/test_helpers/terminal/readers/{reader}/succeed_input_collection',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
			['skip_non_required_inputs', 'body', 'skip_non_required_inputs'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
				skip_non_required_inputs: {
					type: 'string',
					description:
						'This parameter defines the skip behavior for input collection.',
					enum: ['all', 'none'],
				},
			},
			required: ['reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.terminal.readers.timeoutInputCollection': () => ({
		id: 'testHelpers.terminal.readers.timeoutInputCollection',
		method: 'POST',
		path: '/v1/test_helpers/terminal/readers/{reader}/timeout_input_collection',
		request: 'form',
		response: 'json',
		fields: [
			['reader', 'path', 'reader'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				reader: {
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
			},
			required: ['reader'],
		},
		output: { $ref: 'terminal.reader' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.testClocks.advance': () => ({
		id: 'testHelpers.testClocks.advance',
		method: 'POST',
		path: '/v1/test_helpers/test_clocks/{test_clock}/advance',
		request: 'form',
		response: 'json',
		fields: [
			['test_clock', 'path', 'test_clock'],
			['expand', 'body', 'expand'],
			['frozen_time', 'body', 'frozen_time'],
		],
		input: {
			type: 'object',
			properties: {
				test_clock: {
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
				frozen_time: {
					type: 'integer',
					format: 'unix-time',
					description:
						"The time to advance the test clock. Must be after the test clock's current frozen time. Cannot be more than two intervals in the future from the shortest subscription in this test clock. If there are no subscriptions in this test clock, it cannot be more than two years in the future.",
				},
			},
			required: ['frozen_time', 'test_clock'],
		},
		output: { $ref: 'test_helpers.test_clock' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.testClocks.create': () => ({
		id: 'testHelpers.testClocks.create',
		method: 'POST',
		path: '/v1/test_helpers/test_clocks',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'body', 'customer'],
			['expand', 'body', 'expand'],
			['frozen_time', 'body', 'frozen_time'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					description:
						"Existing customer this test clock will be attached to. Once attached, customers can't be removed from a test clock.",
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				frozen_time: {
					type: 'integer',
					format: 'unix-time',
					description: 'The initial frozen time for this test clock.',
				},
				name: {
					type: 'string',
					description: 'The name for this test clock.',
					maxLength: 300,
				},
			},
			required: ['frozen_time'],
		},
		output: { $ref: 'test_helpers.test_clock' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.testClocks.delete': () => ({
		id: 'testHelpers.testClocks.delete',
		method: 'DELETE',
		path: '/v1/test_helpers/test_clocks/{test_clock}',
		request: 'none',
		response: 'json',
		fields: [['test_clock', 'path', 'test_clock']],
		input: {
			type: 'object',
			properties: {
				test_clock: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['test_clock'],
		},
		output: { $ref: 'deleted_test_helpers.test_clock' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.testClocks.get': () => ({
		id: 'testHelpers.testClocks.get',
		method: 'GET',
		path: '/v1/test_helpers/test_clocks/{test_clock}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['test_clock', 'path', 'test_clock'],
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
				test_clock: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['test_clock'],
		},
		output: { $ref: 'test_helpers.test_clock' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.testClocks.list': () => ({
		id: 'testHelpers.testClocks.list',
		method: 'GET',
		path: '/v1/test_helpers/test_clocks',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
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
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'test_helpers.test_clock' } },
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
					pattern: '^/v1/test_helpers/test_clocks',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.inboundTransfers.fail': () => ({
		id: 'testHelpers.treasury.inboundTransfers.fail',
		method: 'POST',
		path: '/v1/test_helpers/treasury/inbound_transfers/{id}/fail',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['failure_details', 'body', 'failure_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
				failure_details: {
					type: 'object',
					description: 'Details about a failed InboundTransfer.',
					properties: {
						code: {
							type: 'string',
							description: 'Reason for the failure.',
							enum: [
								'account_closed',
								'account_frozen',
								'bank_account_restricted',
								'bank_ownership_changed',
								'debit_not_authorized',
								'incorrect_account_holder_address',
								'incorrect_account_holder_name',
								'incorrect_account_holder_tax_id',
								'insufficient_funds',
								'invalid_account_number',
								'invalid_currency',
								'no_account',
								'other',
							],
						},
						network_details: {
							type: 'object',
							description: 'Network specific details for the failure.',
							required: ['type'],
							properties: {
								ach: {
									type: 'object',
									description: 'ACH network failure details.',
									required: ['return_code'],
									properties: {
										return_code: {
											type: 'string',
											description: 'NACHA ACH return code.',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description: 'The network used to transfer funds.',
									enum: ['ach'],
								},
							},
						},
					},
				},
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.inboundTransfers.returnInboundTransfer': () => ({
		id: 'testHelpers.treasury.inboundTransfers.returnInboundTransfer',
		method: 'POST',
		path: '/v1/test_helpers/treasury/inbound_transfers/{id}/return',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['failure_details', 'body', 'failure_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
				failure_details: {
					type: 'object',
					description: 'Details about a returned InboundTransfer.',
					properties: {
						code: {
							type: 'string',
							description: 'Reason for the failure.',
							enum: [
								'account_closed',
								'account_frozen',
								'bank_account_restricted',
								'bank_ownership_changed',
								'debit_not_authorized',
								'incorrect_account_holder_address',
								'incorrect_account_holder_name',
								'incorrect_account_holder_tax_id',
								'insufficient_funds',
								'invalid_account_number',
								'invalid_currency',
								'no_account',
								'other',
							],
						},
						network_details: {
							type: 'object',
							description: 'Network specific details for the failure.',
							required: ['type'],
							properties: {
								ach: {
									type: 'object',
									description: 'ACH network failure details.',
									required: ['return_code'],
									properties: {
										return_code: {
											type: 'string',
											description: 'NACHA ACH return code.',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description: 'The network used to transfer funds.',
									enum: ['ach'],
								},
							},
						},
					},
				},
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.inboundTransfers.succeed': () => ({
		id: 'testHelpers.treasury.inboundTransfers.succeed',
		method: 'POST',
		path: '/v1/test_helpers/treasury/inbound_transfers/{id}/succeed',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundPayments.fail': () => ({
		id: 'testHelpers.treasury.outboundPayments.fail',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_payments/{id}/fail',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundPayments.post': () => ({
		id: 'testHelpers.treasury.outboundPayments.post',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_payments/{id}/post',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundPayments.returnOutboundPayment': () => ({
		id: 'testHelpers.treasury.outboundPayments.returnOutboundPayment',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_payments/{id}/return',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['returned_details', 'body', 'returned_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
				returned_details: {
					type: 'object',
					description: 'Optional hash to set the return code.',
					properties: {
						code: {
							type: 'string',
							description:
								'The return code to be set on the OutboundPayment object.',
							enum: [
								'account_closed',
								'account_frozen',
								'bank_account_restricted',
								'bank_ownership_changed',
								'declined',
								'incorrect_account_holder_name',
								'invalid_account_number',
								'invalid_currency',
								'no_account',
								'other',
							],
						},
					},
				},
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundPayments.update': () => ({
		id: 'testHelpers.treasury.outboundPayments.update',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_payments/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
			['tracking_details', 'body', 'tracking_details'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
				tracking_details: {
					type: 'object',
					description: 'Details about network-specific tracking information.',
					required: ['type'],
					properties: {
						ach: {
							type: 'object',
							description: 'ACH network tracking details.',
							required: ['trace_id'],
							properties: {
								trace_id: {
									type: 'string',
									description:
										'ACH trace ID for funds sent over the `ach` network.',
									maxLength: 5000,
								},
							},
						},
						type: {
							type: 'string',
							description: 'The US bank account network used to send funds.',
							enum: ['ach', 'us_domestic_wire'],
						},
						us_domestic_wire: {
							type: 'object',
							description: 'US domestic wire network tracking details.',
							properties: {
								chips: {
									type: 'string',
									description:
										'CHIPS System Sequence Number (SSN) for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
								imad: {
									type: 'string',
									description:
										'IMAD for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
								omad: {
									type: 'string',
									description:
										'OMAD for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
							},
						},
					},
				},
			},
			required: ['id', 'tracking_details'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundTransfers.fail': () => ({
		id: 'testHelpers.treasury.outboundTransfers.fail',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/fail',
		request: 'form',
		response: 'json',
		fields: [
			['outbound_transfer', 'path', 'outbound_transfer'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				outbound_transfer: {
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
			},
			required: ['outbound_transfer'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundTransfers.post': () => ({
		id: 'testHelpers.treasury.outboundTransfers.post',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/post',
		request: 'form',
		response: 'json',
		fields: [
			['outbound_transfer', 'path', 'outbound_transfer'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				outbound_transfer: {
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
			},
			required: ['outbound_transfer'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundTransfers.returnOutboundTransfer': () => ({
		id: 'testHelpers.treasury.outboundTransfers.returnOutboundTransfer',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/return',
		request: 'form',
		response: 'json',
		fields: [
			['outbound_transfer', 'path', 'outbound_transfer'],
			['expand', 'body', 'expand'],
			['returned_details', 'body', 'returned_details'],
		],
		input: {
			type: 'object',
			properties: {
				outbound_transfer: {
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
				returned_details: {
					type: 'object',
					description: 'Details about a returned OutboundTransfer.',
					properties: {
						code: {
							type: 'string',
							description: 'Reason for the return.',
							enum: [
								'account_closed',
								'account_frozen',
								'bank_account_restricted',
								'bank_ownership_changed',
								'declined',
								'incorrect_account_holder_name',
								'invalid_account_number',
								'invalid_currency',
								'no_account',
								'other',
							],
						},
					},
				},
			},
			required: ['outbound_transfer'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.outboundTransfers.update': () => ({
		id: 'testHelpers.treasury.outboundTransfers.update',
		method: 'POST',
		path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}',
		request: 'form',
		response: 'json',
		fields: [
			['outbound_transfer', 'path', 'outbound_transfer'],
			['expand', 'body', 'expand'],
			['tracking_details', 'body', 'tracking_details'],
		],
		input: {
			type: 'object',
			properties: {
				outbound_transfer: {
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
				tracking_details: {
					type: 'object',
					description: 'Details about network-specific tracking information.',
					required: ['type'],
					properties: {
						ach: {
							type: 'object',
							description: 'ACH network tracking details.',
							required: ['trace_id'],
							properties: {
								trace_id: {
									type: 'string',
									description:
										'ACH trace ID for funds sent over the `ach` network.',
									maxLength: 5000,
								},
							},
						},
						type: {
							type: 'string',
							description: 'The US bank account network used to send funds.',
							enum: ['ach', 'us_domestic_wire'],
						},
						us_domestic_wire: {
							type: 'object',
							description: 'US domestic wire network tracking details.',
							properties: {
								chips: {
									type: 'string',
									description:
										'CHIPS System Sequence Number (SSN) for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
								imad: {
									type: 'string',
									description:
										'IMAD for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
								omad: {
									type: 'string',
									description:
										'OMAD for funds sent over the `us_domestic_wire` network.',
									maxLength: 5000,
								},
							},
						},
					},
				},
			},
			required: ['outbound_transfer', 'tracking_details'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.receivedCredits.create': () => ({
		id: 'testHelpers.treasury.receivedCredits.create',
		method: 'POST',
		path: '/v1/test_helpers/treasury/received_credits',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			[
				'initiating_payment_method_details',
				'body',
				'initiating_payment_method_details',
			],
			['network', 'body', 'network'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount (in cents) to be transferred.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_account: {
					type: 'string',
					description: 'The FinancialAccount to send funds to.',
				},
				initiating_payment_method_details: {
					type: 'object',
					description: 'Initiating payment method details for the object.',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The source type.',
							enum: ['us_bank_account'],
						},
						us_bank_account: {
							type: 'object',
							description: 'Optional fields for `us_bank_account`.',
							properties: {
								account_holder_name: {
									type: 'string',
									description: "The bank account holder's name.",
									maxLength: 5000,
								},
								account_number: {
									type: 'string',
									description: 'The bank account number.',
									maxLength: 5000,
								},
								routing_number: {
									type: 'string',
									description: "The bank account's routing number.",
									maxLength: 5000,
								},
							},
						},
					},
				},
				network: {
					type: 'string',
					description:
						"Specifies the network rails to be used. If not set, will default to the PaymentMethod's preferred network. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
					enum: ['ach', 'rtp', 'us_domestic_wire'],
				},
			},
			required: ['amount', 'currency', 'financial_account', 'network'],
		},
		output: { $ref: 'treasury.received_credit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'testHelpers.treasury.receivedDebits.create': () => ({
		id: 'testHelpers.treasury.receivedDebits.create',
		method: 'POST',
		path: '/v1/test_helpers/treasury/received_debits',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			[
				'initiating_payment_method_details',
				'body',
				'initiating_payment_method_details',
			],
			['network', 'body', 'network'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount (in cents) to be transferred.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_account: {
					type: 'string',
					description: 'The FinancialAccount to pull funds from.',
				},
				initiating_payment_method_details: {
					type: 'object',
					description: 'Initiating payment method details for the object.',
					required: ['type'],
					properties: {
						type: {
							type: 'string',
							description: 'The source type.',
							enum: ['us_bank_account'],
						},
						us_bank_account: {
							type: 'object',
							description: 'Optional fields for `us_bank_account`.',
							properties: {
								account_holder_name: {
									type: 'string',
									description: "The bank account holder's name.",
									maxLength: 5000,
								},
								account_number: {
									type: 'string',
									description: 'The bank account number.',
									maxLength: 5000,
								},
								routing_number: {
									type: 'string',
									description: "The bank account's routing number.",
									maxLength: 5000,
								},
							},
						},
					},
				},
				network: {
					type: 'string',
					description:
						"Specifies the network rails to be used. If not set, will default to the PaymentMethod's preferred network. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
					enum: ['ach'],
				},
			},
			required: ['amount', 'currency', 'financial_account', 'network'],
		},
		output: { $ref: 'treasury.received_debit' },
		empty: false,
		bodyAlternatives: [],
	}),
	'threeDSecure.authentications.cancel': () => ({
		id: 'threeDSecure.authentications.cancel',
		method: 'POST',
		path: '/v1/three_d_secure/authentications/{authentication}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['authentication', 'path', 'authentication'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				authentication: {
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
			required: ['authentication'],
		},
		output: { $ref: 'three_d_secure.authentication' },
		empty: false,
		bodyAlternatives: [],
	}),
	'threeDSecure.authentications.create': () => ({
		id: 'threeDSecure.authentications.create',
		method: 'POST',
		path: '/v1/three_d_secure/authentications',
		request: 'form',
		response: 'json',
		fields: [
			['acquirer_details', 'body', 'acquirer_details'],
			['amount', 'body', 'amount'],
			['channel', 'body', 'channel'],
			['currency', 'body', 'currency'],
			['directory_server', 'body', 'directory_server'],
			['expand', 'body', 'expand'],
			['flow_preference', 'body', 'flow_preference'],
			['future_usage', 'body', 'future_usage'],
			['message_category', 'body', 'message_category'],
			['metadata', 'body', 'metadata'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_data', 'body', 'payment_method_data'],
			['reason', 'body', 'reason'],
			['shipping_address', 'body', 'shipping_address'],
			['submit', 'body', 'submit'],
		],
		input: {
			type: 'object',
			properties: {
				acquirer_details: {
					type: 'object',
					description:
						'Contains additional details about the acquirer for this 3DS Authentication. Refer to the [Pass acquirer details and directory server section of the standalone 3DS guide](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure#pass-acquirer-details-and-directory-server) for more information.',
					required: [
						'acquirer_bin',
						'acquirer_country',
						'acquirer_merchant_id',
					],
					properties: {
						acquirer_bin: {
							type: 'string',
							description:
								'The Acquirer BIN (specific to the directory_server).',
							maxLength: 11,
						},
						acquirer_country: {
							type: 'string',
							description:
								'The two-letter country code of the acquirer ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						acquirer_merchant_id: {
							type: 'string',
							description:
								'The Merchant ID (or Card Acceptor ID) that your acquirer assigned you (specific to the directory_server).',
							maxLength: 35,
						},
						mcc: {
							type: 'string',
							description:
								'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) as defined by each payment system or directory server.',
							maxLength: 5000,
						},
						merchant_name: {
							type: 'string',
							description:
								'The merchant name assigned by the acquirer or payment system. Same name used in the authorization message as defined in [ISO 8583](https://en.wikipedia.org/wiki/ISO_8583).',
							maxLength: 40,
						},
						requestor_id: {
							type: 'string',
							description:
								'Requestor ID if you’re enrolled in the card network’s 3DS program. Otherwise, you can omit this field because Stripe assigns a Requestor ID with the card networks.',
							maxLength: 35,
						},
					},
				},
				amount: {
					type: 'integer',
					description:
						"A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). You can't include this parameter if `message_category` is `non_payment_authentication`",
				},
				channel: {
					type: 'object',
					description:
						'Contains additional details on the channel used for this 3DS Authentication.',
					required: ['type'],
					properties: {
						browser: {
							type: 'object',
							description:
								'Contains additional details about the browser details you collected.',
							required: [
								'accept_header',
								'ip_address',
								'javascript_enabled',
								'language',
								'user_agent',
							],
							properties: {
								accept_header: {
									type: 'string',
									description:
										"The HTTP accept headers from the cardholder's browser. Collected server-side.",
									maxLength: 2048,
								},
								color_depth: {
									type: 'integer',
									description:
										'The color depth of the cardholder’s screen. Returned from the `screen.colorDepth` property.',
								},
								device_id: {
									type: 'string',
									description:
										'Unique and immutable identifier linked to a device that is consistent across 3DS transactions for the specific user device. For example: hardware device ID or a platform-calculated device fingerprint.',
									maxLength: 64,
								},
								ip_address: {
									type: 'string',
									description:
										'The IP address of the browser. Included in the HTTP request to your server before you create the 3DS Authentication. Collected server-side.',
									maxLength: 45,
								},
								java_enabled: {
									type: 'boolean',
									description:
										'The cardholder browser’s ability to execute Java. Returned from the navigator.javaEnabled property.',
								},
								javascript_enabled: {
									type: 'boolean',
									description:
										'The cardholder browser’s ability to execute JavaScript.',
								},
								language: {
									type: 'string',
									description:
										'An IETF BCP 47 language tag representing the browser language. Typically returned from the `navigator.language` property, but might also be returned from `navigator.languages` or `navigator.browserLanguage`. In some cases, this value might be an array. To cast it to a string or null value, you can use the `getBrowserLanguage()` [example function](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure#pass-client-side-collected-channel-information).',
									maxLength: 35,
								},
								screen_height: {
									type: 'integer',
									description:
										'The total height of the cardholder’s screen in pixels. Returned from the `screen.height` property.',
								},
								screen_width: {
									type: 'integer',
									description:
										'The total width of the cardholder’s screen in pixels. Returned from the `screen.width` property.',
								},
								timezone_offset: {
									type: 'integer',
									description:
										'The time difference between UTC time and the local time of the cardholder’s browser, in minutes. Returned by `new Date().getTimezoneOffset()`',
								},
								user_agent: {
									type: 'string',
									description:
										'The browser user agent. You can retrieve this value on the client side using the `navigator.userAgent` property, or in the HTTP request to your server before you create the 3DS Authentication.',
									maxLength: 2048,
								},
							},
						},
						three_r_i: {
							type: 'object',
							description:
								'Contains additional details about the 3DS Requestor Initiated (3RI) channel.',
							required: ['previous_authentication', 'type'],
							properties: {
								previous_authentication: {
									type: 'string',
									description:
										'ID of a prior `Authentication`. For example, the first recurring transaction that was authenticated by the cardholder.',
									maxLength: 5000,
								},
								type: {
									type: 'string',
									description:
										'It provides additional information to the ACS to determine the best approach for handling a 3RI request.',
									enum: [
										'delayed_shipment',
										'other_payment',
										'recurring',
										'split_shipment',
									],
								},
							},
						},
						type: {
							type: 'string',
							description:
								'Type of channel you would prefer to use for this 3DS Authentication.',
							enum: ['browser', 'three_r_i'],
						},
					},
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				directory_server: {
					type: 'string',
					description:
						'The 3DS directory server with which this 3DS Authentication was processed.',
					enum: [
						'american_express',
						'cartes_bancaires',
						'discover',
						'mastercard',
						'visa',
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				flow_preference: {
					type: 'object',
					description:
						'Contains additional details on your flow preference for this 3DS Authentication. Refer to the [Specify a flow preference section of the standalone 3DS guide](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure#specify-a-flow-preference) for more information.',
					required: ['type'],
					properties: {
						challenge: {
							type: 'object',
							description:
								'Contains additional details about your challenge flow preference for this 3DS Authentication.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of challenge flow you requested for this 3DS Authentication.',
									enum: ['mandated', 'preferred'],
								},
							},
						},
						data_share: {
							type: 'object',
							description:
								'Contains additional details about your data share only flow preference for this 3DS Authentication.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of data share only flow you requested for this 3DS Authentication.',
									enum: ['ds_specific', 'emv_standard'],
								},
							},
						},
						frictionless: {
							type: 'object',
							description:
								'Contains additional details about your frictionless flow preference for this 3DS Authentication.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of frictionless flow you requested for this 3DS Authentication.',
									enum: ['low_risk', 'none'],
								},
							},
						},
						type: {
							type: 'string',
							description:
								'Type of flow you requested for this 3DS Authentication.',
							enum: ['challenge', 'data_share', 'frictionless'],
						},
					},
				},
				future_usage: {
					type: 'object',
					description:
						'Contains information about future usage of this 3DS Authentication',
					required: ['type'],
					properties: {
						installment: {
							type: 'object',
							description: 'Parameters related to an installment payment.',
							required: ['amount', 'expiry', 'number'],
							properties: {
								amount: {
									type: 'integer',
									description:
										"A non-negative integer representing the future authorizations' amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
								},
								expiry: {
									type: 'object',
									description:
										'Information about the expiry of the future usage of this authentication.',
									required: ['type'],
									properties: {
										date: {
											type: 'string',
											description:
												'The date before which the last authorization related to this authentication will occur.',
											maxLength: 5000,
										},
										type: {
											type: 'string',
											description:
												'The type of expiry for the future use of this authentication.',
											enum: ['date', 'never'],
										},
									},
								},
								interval: {
									type: 'string',
									description: 'The unit of time for `interval_count`.',
									enum: ['day'],
								},
								interval_count: {
									type: 'integer',
									description:
										'The minimum number of time intervals between authorizations. Must be greater than 0, and defaults to 1.',
								},
								number: {
									type: 'integer',
									description:
										'The maximum number of installments. Must be greater than 1.',
								},
							},
						},
						recurring: {
							type: 'object',
							description: 'Parameters related to a recurring payment.',
							required: ['amount', 'expiry'],
							properties: {
								amount: {
									type: 'integer',
									description:
										"A non-negative integer representing the future authorizations' amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
								},
								expiry: {
									type: 'object',
									description:
										'Information about the expiry of the future usage of this authentication.',
									required: ['type'],
									properties: {
										date: {
											type: 'string',
											description:
												'The date before which the last authorization related to this authentication will occur.',
											maxLength: 5000,
										},
										type: {
											type: 'string',
											description:
												'The type of expiry for the future use of this authentication.',
											enum: ['date', 'never'],
										},
									},
								},
								interval: {
									type: 'string',
									description: 'The unit of time for `interval_count`.',
									enum: ['day'],
								},
								interval_count: {
									type: 'integer',
									description:
										'The minimum number of time intervals between authorizations. Must be greater than 0, and defaults to 1.',
								},
							},
						},
						type: {
							type: 'string',
							description:
								'The type of future usage declared for this 3DS Authentication',
							enum: ['card_on_file', 'installment', 'recurring'],
						},
					},
				},
				message_category: {
					type: 'string',
					description:
						'Indicates whether this 3DS Authentication is being performed for a payment or non-payment use case.',
					enum: ['non_payment_authentication', 'payment_authentication'],
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				payment_method: {
					type: 'string',
					description:
						'ID of the payment method (a PaymentMethod object) to attach to this 3DS Authentication.',
					maxLength: 255,
				},
				payment_method_data: {
					type: 'object',
					description:
						'Hash used to generate the PaymentMethod to be used for this Authentication. This is mutually exclusive with the `payment_method` parameter.',
					required: ['card', 'type'],
					properties: {
						billing_details: {
							type: 'object',
							description:
								'Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.',
							properties: {
								address: {
									type: 'object',
									description: 'Billing address.',
									properties: {
										city: {
											type: 'string',
											description: 'City, district, suburb, town, or village.',
											maxLength: 50,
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
											maxLength: 50,
										},
										line2: {
											type: 'string',
											description:
												'Address line 2, such as the apartment, suite, unit, or building.',
											maxLength: 50,
										},
										postal_code: {
											type: 'string',
											description: 'ZIP or postal code.',
											maxLength: 16,
										},
										state: {
											type: 'string',
											description:
												'Country subdivision code defined in ISO 3166-2.',
											maxLength: 3,
										},
									},
								},
								email: {
									type: 'string',
									description: 'Email address.',
									maxLength: 800,
								},
								name: {
									type: 'string',
									description: 'Full name.',
									maxLength: 5000,
								},
								phone: {
									type: 'string',
									description: 'Billing phone number (including extension).',
								},
							},
						},
						card: {
							anyOf: [
								{
									type: 'object',
									required: ['exp_month', 'exp_year', 'number'],
									properties: {
										cvc: { type: 'string', maxLength: 5000 },
										exp_month: { type: 'integer' },
										exp_year: { type: 'integer' },
										number: { type: 'string', maxLength: 5000 },
									},
								},
								{
									type: 'object',
									required: ['token'],
									properties: { token: { type: 'string', maxLength: 5000 } },
								},
							],
						},
						type: {
							type: 'string',
							description:
								'The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.',
							enum: ['card'],
						},
					},
				},
				reason: {
					type: 'string',
					description:
						'The reason for invoking standalone 3DS. This is tailored specifically for cases when you want Stripe to help determine the standalone 3DS flow to fit your use case instead of needing to select a specific 3DS flow. This parameter is exclusive with `flow_preference`. You can either use `reason` for controlling 3DS according to your business requirements, or use `flow_preference` for having fine-grained control over your 3DS flow preference.',
					enum: [
						'cardholder_authentication',
						'issuer_requested',
						'liability_shift',
						'processing_costs',
						'regulatory_compliance',
					],
				},
				shipping_address: {
					type: 'object',
					description:
						'The shipping address requested by the cardholder. You should try to include as complete address information as possible.',
					properties: {
						city: {
							type: 'string',
							description: 'City, district, suburb, town, or village.',
							maxLength: 50,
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
							maxLength: 50,
						},
						line2: {
							type: 'string',
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							maxLength: 50,
						},
						postal_code: {
							type: 'string',
							description: 'ZIP or postal code.',
							maxLength: 16,
						},
						state: {
							type: 'string',
							description: 'Country subdivision code defined in ISO 3166-2.',
							maxLength: 3,
						},
					},
				},
				submit: {
					type: 'string',
					description:
						'Set to `always` to skip the fingerprinting step and submit this Authentication immediately or `if_fingerprinting_not_supported` to submit this Authentication only if fingerprinting is not available. This parameter defaults to `never`. Refer to the [Submit at creation section of the standalone 3DS guide](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure#submit-at-creation) for more information.',
					enum: ['always', 'if_fingerprinting_not_supported', 'never'],
				},
			},
			required: ['channel', 'message_category'],
		},
		output: { $ref: 'three_d_secure.authentication' },
		empty: false,
		bodyAlternatives: [],
	}),
	'threeDSecure.authentications.get': () => ({
		id: 'threeDSecure.authentications.get',
		method: 'GET',
		path: '/v1/three_d_secure/authentications/{authentication}',
		request: 'none',
		response: 'json',
		fields: [
			['authentication', 'path', 'authentication'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				authentication: {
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
			required: ['authentication'],
		},
		output: { $ref: 'three_d_secure.authentication' },
		empty: false,
		bodyAlternatives: [],
	}),
	'threeDSecure.authentications.list': () => ({
		id: 'threeDSecure.authentications.list',
		method: 'GET',
		path: '/v1/three_d_secure/authentications',
		request: 'none',
		response: 'json',
		fields: [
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
						'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp or a dictionary with a number of different query options.',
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
					enum: [
						'canceled',
						'error',
						'failed',
						'requires_challenge',
						'requires_submission',
						'succeeded',
					],
					description:
						'Only return 3D Secure Authentications for specified status.',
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
					items: { $ref: 'three_d_secure.authentication' },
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
					pattern: '^/v1/three_d_secure/authentications',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'threeDSecure.authentications.submit': () => ({
		id: 'threeDSecure.authentications.submit',
		method: 'POST',
		path: '/v1/three_d_secure/authentications/{authentication}/submit',
		request: 'form',
		response: 'json',
		fields: [
			['authentication', 'path', 'authentication'],
			['expand', 'body', 'expand'],
			['fingerprinting_result', 'body', 'fingerprinting_result'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				authentication: {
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
				fingerprinting_result: {
					type: 'string',
					description:
						'The fingerprinting result of the issuer fingerprinting step. Refer to the [Issuer fingerprinting section of the Standalone 3DS guide](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure#issuer-fingerprinting) for more information.',
					maxLength: 5000,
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
			required: ['authentication'],
		},
		output: { $ref: 'three_d_secure.authentication' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tokens.get': () => ({
		id: 'tokens.get',
		method: 'GET',
		path: '/v1/tokens/{token}',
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
		output: { $ref: 'token' },
		empty: false,
		bodyAlternatives: [],
	}),
	'topups.cancel': () => ({
		id: 'topups.cancel',
		method: 'POST',
		path: '/v1/topups/{topup}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['topup', 'path', 'topup'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				topup: {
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
			},
			required: ['topup'],
		},
		output: { $ref: 'topup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'topups.create': () => ({
		id: 'topups.create',
		method: 'POST',
		path: '/v1/topups',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['payment_method', 'body', 'payment_method'],
			['payment_method_options', 'body', 'payment_method_options'],
			['source', 'body', 'source'],
			['statement_descriptor', 'body', 'statement_descriptor'],
			['transfer_group', 'body', 'transfer_group'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'A positive integer representing how much to transfer.',
				},
				currency: {
					type: 'string',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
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
				payment_method: {
					type: 'string',
					description:
						'The ID of a PaymentMethod representing the payment method to be used for the top-up. A PaymentMethod of type `us_bank_account` can be used.',
					maxLength: 5000,
				},
				payment_method_options: {
					type: 'object',
					description: 'Payment method-specific configuration for this top-up.',
					properties: {
						us_bank_account: {
							type: 'object',
							required: ['network'],
							properties: { network: { type: 'string', enum: ['ach'] } },
						},
					},
				},
				source: {
					type: 'string',
					description:
						'The ID of a source to transfer funds from. For most users, this should be left unspecified which will use the bank account that was set up in the dashboard for the specified currency. While testing, this can be a test bank token (see [Testing Top-ups](https://docs.stripe.com/connect/testing#testing-top-ups)).',
					maxLength: 5000,
				},
				statement_descriptor: {
					type: 'string',
					description:
						"Extra information about a top-up for the source's bank statement. Limited to 15 ASCII characters.",
					maxLength: 15,
				},
				transfer_group: {
					type: 'string',
					description:
						'A string that identifies this top-up as part of a group.',
				},
			},
			required: ['amount', 'currency'],
		},
		output: { $ref: 'topup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'topups.get': () => ({
		id: 'topups.get',
		method: 'GET',
		path: '/v1/topups/{topup}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['topup', 'path', 'topup'],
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
				topup: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['topup'],
		},
		output: { $ref: 'topup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'topups.list': () => ({
		id: 'topups.list',
		method: 'GET',
		path: '/v1/topups',
		request: 'none',
		response: 'json',
		fields: [
			['amount', 'query', 'amount'],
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
				amount: {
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
					description: 'A positive integer representing how much to transfer.',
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
						'A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.',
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
					enum: ['canceled', 'failed', 'pending', 'succeeded'],
					maxLength: 5000,
					description:
						'Only return top-ups that have the given status. One of `canceled`, `failed`, `pending` or `succeeded`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'topup' } },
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
					pattern: '^/v1/topups',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'topups.update': () => ({
		id: 'topups.update',
		method: 'POST',
		path: '/v1/topups/{topup}',
		request: 'form',
		response: 'json',
		fields: [
			['topup', 'path', 'topup'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				topup: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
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
			required: ['topup'],
		},
		output: { $ref: 'topup' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.create': () => ({
		id: 'transfers.create',
		method: 'POST',
		path: '/v1/transfers',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['destination', 'body', 'destination'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['source_transaction', 'body', 'source_transaction'],
			['source_type', 'body', 'source_type'],
			['transfer_group', 'body', 'transfer_group'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'A positive integer in cents (or local equivalent) representing how much to transfer.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO code for currency](https://www.iso.org/iso-4217-currency-codes.html) in lowercase. Must be a [supported currency](https://docs.stripe.com/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				destination: {
					type: 'string',
					description:
						'The ID of a connected Stripe account. See the Connect documentation for details.',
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
				source_transaction: {
					type: 'string',
					description:
						'You can use this parameter to transfer funds from a charge before they are added to your available balance. A pending balance will transfer immediately but the funds will not become available until the original charge becomes available. [See the Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-availability) for details.',
				},
				source_type: {
					type: 'string',
					description:
						'The source balance to use for this transfer. One of `bank_account`, `card`, or `fpx`. For most users, this will default to `card`.',
					enum: ['bank_account', 'card', 'fpx'],
					maxLength: 5000,
				},
				transfer_group: {
					type: 'string',
					description:
						'A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.',
				},
			},
			required: ['currency', 'destination'],
		},
		output: { $ref: 'transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.createReversal': () => ({
		id: 'transfers.createReversal',
		method: 'POST',
		path: '/v1/transfers/{id}/reversals',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['amount', 'body', 'amount'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['refund_application_fee', 'body', 'refund_application_fee'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				amount: {
					type: 'integer',
					description:
						'A positive integer in cents (or local equivalent) representing how much of this transfer to reverse. Can only reverse up to the unreversed amount remaining of the transfer. Partial transfer reversals are only allowed for transfers to Stripe Accounts. Defaults to the entire transfer amount.',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string which you can attach to a reversal object. This will be unset if you POST an empty value.',
					maxLength: 5000,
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
				refund_application_fee: {
					type: 'boolean',
					description:
						'Boolean indicating whether the application fee should be refunded when reversing this transfer. If a full transfer reversal is given, the full application fee will be refunded. Otherwise, the application fee will be refunded with an amount proportional to the amount of the transfer reversed.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'transfer_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.get': () => ({
		id: 'transfers.get',
		method: 'GET',
		path: '/v1/transfers/{transfer}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['transfer', 'path', 'transfer'],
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
				transfer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['transfer'],
		},
		output: { $ref: 'transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.getReversal': () => ({
		id: 'transfers.getReversal',
		method: 'GET',
		path: '/v1/transfers/{transfer}/reversals/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
			['transfer', 'path', 'transfer'],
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
					description: 'Unique identifier for the object.',
				},
				transfer: { type: 'string', maxLength: 5000 },
			},
			required: ['id', 'transfer'],
		},
		output: { $ref: 'transfer_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.list': () => ({
		id: 'transfers.list',
		method: 'GET',
		path: '/v1/transfers',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['destination', 'query', 'destination'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['transfer_group', 'query', 'transfer_group'],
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
						'Only return transfers that were created during the given date interval.',
				},
				destination: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return transfers for the destination specified by this account ID.',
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
				transfer_group: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return transfers with the specified transfer group.',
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
					description: 'Details about each object.',
					items: { $ref: 'transfer' },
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
					pattern: '^/v1/transfers',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.listReversals': () => ({
		id: 'transfers.listReversals',
		method: 'GET',
		path: '/v1/transfers/{id}/reversals',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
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
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'transfer_reversal' },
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
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.update': () => ({
		id: 'transfers.update',
		method: 'POST',
		path: '/v1/transfers/{transfer}',
		request: 'form',
		response: 'json',
		fields: [
			['transfer', 'path', 'transfer'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				transfer: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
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
			required: ['transfer'],
		},
		output: { $ref: 'transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'transfers.updateReversal': () => ({
		id: 'transfers.updateReversal',
		method: 'POST',
		path: '/v1/transfers/{transfer}/reversals/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['transfer', 'path', 'transfer'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				transfer: { type: 'string', maxLength: 5000 },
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
			required: ['id', 'transfer'],
		},
		output: { $ref: 'transfer_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.creditReversals.create': () => ({
		id: 'treasury.creditReversals.create',
		method: 'POST',
		path: '/v1/treasury/credit_reversals',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['received_credit', 'body', 'received_credit'],
		],
		input: {
			type: 'object',
			properties: {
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
				received_credit: {
					type: 'string',
					description: 'The ReceivedCredit to reverse.',
					maxLength: 5000,
				},
			},
			required: ['received_credit'],
		},
		output: { $ref: 'treasury.credit_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.creditReversals.get': () => ({
		id: 'treasury.creditReversals.get',
		method: 'GET',
		path: '/v1/treasury/credit_reversals/{credit_reversal}',
		request: 'none',
		response: 'json',
		fields: [
			['credit_reversal', 'path', 'credit_reversal'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				credit_reversal: {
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
			required: ['credit_reversal'],
		},
		output: { $ref: 'treasury.credit_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.creditReversals.list': () => ({
		id: 'treasury.creditReversals.list',
		method: 'GET',
		path: '/v1/treasury/credit_reversals',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['financial_account', 'query', 'financial_account'],
			['limit', 'query', 'limit'],
			['received_credit', 'query', 'received_credit'],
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
				financial_account: {
					type: 'string',
					description: 'Returns objects associated with this FinancialAccount.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				received_credit: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return CreditReversals for the ReceivedCredit ID.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['canceled', 'posted', 'processing'],
					description: 'Only return CreditReversals for a given status.',
				},
			},
			required: ['financial_account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'treasury.credit_reversal' },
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
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.debitReversals.create': () => ({
		id: 'treasury.debitReversals.create',
		method: 'POST',
		path: '/v1/treasury/debit_reversals',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['received_debit', 'body', 'received_debit'],
		],
		input: {
			type: 'object',
			properties: {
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
				received_debit: {
					type: 'string',
					description: 'The ReceivedDebit to reverse.',
					maxLength: 5000,
				},
			},
			required: ['received_debit'],
		},
		output: { $ref: 'treasury.debit_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.debitReversals.get': () => ({
		id: 'treasury.debitReversals.get',
		method: 'GET',
		path: '/v1/treasury/debit_reversals/{debit_reversal}',
		request: 'none',
		response: 'json',
		fields: [
			['debit_reversal', 'path', 'debit_reversal'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				debit_reversal: {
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
			required: ['debit_reversal'],
		},
		output: { $ref: 'treasury.debit_reversal' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.debitReversals.list': () => ({
		id: 'treasury.debitReversals.list',
		method: 'GET',
		path: '/v1/treasury/debit_reversals',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['financial_account', 'query', 'financial_account'],
			['limit', 'query', 'limit'],
			['received_debit', 'query', 'received_debit'],
			['resolution', 'query', 'resolution'],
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
				financial_account: {
					type: 'string',
					description: 'Returns objects associated with this FinancialAccount.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				received_debit: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return DebitReversals for the ReceivedDebit ID.',
				},
				resolution: {
					type: 'string',
					enum: ['lost', 'won'],
					description: 'Only return DebitReversals for a given resolution.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['canceled', 'completed', 'processing'],
					description: 'Only return DebitReversals for a given status.',
				},
			},
			required: ['financial_account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'treasury.debit_reversal' },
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
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.close': () => ({
		id: 'treasury.financialAccounts.close',
		method: 'POST',
		path: '/v1/treasury/financial_accounts/{financial_account}/close',
		request: 'form',
		response: 'json',
		fields: [
			['financial_account', 'path', 'financial_account'],
			['expand', 'body', 'expand'],
			['forwarding_settings', 'body', 'forwarding_settings'],
		],
		input: {
			type: 'object',
			properties: {
				financial_account: {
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
				forwarding_settings: {
					type: 'object',
					description:
						"A different bank account where funds can be deposited/debited in order to get the closing FA's balance to $0",
					required: ['type'],
					properties: {
						financial_account: {
							type: 'string',
							description: 'The financial_account id',
						},
						payment_method: {
							type: 'string',
							description:
								'The payment_method or bank account id. This needs to be a verified bank account.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description:
								'The type of the bank account provided. This can be either "financial_account" or "payment_method"',
							enum: ['financial_account', 'payment_method'],
						},
					},
				},
			},
			required: ['financial_account'],
		},
		output: { $ref: 'treasury.financial_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.create': () => ({
		id: 'treasury.financialAccounts.create',
		method: 'POST',
		path: '/v1/treasury/financial_accounts',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
			['metadata', 'body', 'metadata'],
			['nickname', 'body', 'nickname'],
			['platform_restrictions', 'body', 'platform_restrictions'],
			['supported_currencies', 'body', 'supported_currencies'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'object',
					description:
						'Encodes whether a FinancialAccount has access to a particular feature. Stripe or the platform can control features via the requested field.',
					properties: {
						card_issuing: {
							type: 'object',
							description:
								"Encodes the FinancialAccount's ability to be used with the Issuing product, including attaching cards to and drawing funds from the FinancialAccount.",
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						deposit_insurance: {
							type: 'object',
							description:
								'Represents whether this FinancialAccount is eligible for deposit insurance. Various factors determine the insurance amount.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						financial_addresses: {
							type: 'object',
							description:
								'Contains Features that add FinancialAddresses to the FinancialAccount.',
							properties: {
								aba: {
									type: 'object',
									description:
										'Adds an ABA FinancialAddress to the FinancialAccount.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						inbound_transfers: {
							type: 'object',
							description:
								'Contains settings related to adding funds to a FinancialAccount from another Account with the same owner.',
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH Debits via the InboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						intra_stripe_flows: {
							type: 'object',
							description:
								'Represents the ability for the FinancialAccount to send money to, or receive money from other FinancialAccounts (for example, via OutboundPayment).',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						outbound_payments: {
							type: 'object',
							description:
								"Includes Features related to initiating money movement out of the FinancialAccount to someone else's bucket of money.",
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH transfers via the OutboundPayments API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
								us_domestic_wire: {
									type: 'object',
									description:
										'Enables US domestic wire transfers via the OutboundPayments API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						outbound_transfers: {
							type: 'object',
							description:
								'Contains a Feature and settings related to moving money out of the FinancialAccount into another Account with the same owner.',
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH transfers via the OutboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
								us_domestic_wire: {
									type: 'object',
									description:
										'Enables US domestic wire transfers via the OutboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				nickname: {
					description: 'The nickname for the FinancialAccount.',
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				platform_restrictions: {
					type: 'object',
					description:
						'The set of functionalities that the platform can restrict on the FinancialAccount.',
					properties: {
						inbound_flows: {
							type: 'string',
							description: 'Restricts all inbound money movement.',
							enum: ['restricted', 'unrestricted'],
						},
						outbound_flows: {
							type: 'string',
							description: 'Restricts all outbound money movement.',
							enum: ['restricted', 'unrestricted'],
						},
					},
				},
				supported_currencies: {
					type: 'array',
					description:
						'The currencies the FinancialAccount can hold a balance in.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['supported_currencies'],
		},
		output: { $ref: 'treasury.financial_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.get': () => ({
		id: 'treasury.financialAccounts.get',
		method: 'GET',
		path: '/v1/treasury/financial_accounts/{financial_account}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['financial_account', 'path', 'financial_account'],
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
				financial_account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['financial_account'],
		},
		output: { $ref: 'treasury.financial_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.getFeatures': () => ({
		id: 'treasury.financialAccounts.getFeatures',
		method: 'GET',
		path: '/v1/treasury/financial_accounts/{financial_account}/features',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['financial_account', 'path', 'financial_account'],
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
				financial_account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['financial_account'],
		},
		output: { $ref: 'treasury.financial_account_features' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.list': () => ({
		id: 'treasury.financialAccounts.list',
		method: 'GET',
		path: '/v1/treasury/financial_accounts',
		request: 'none',
		response: 'json',
		fields: [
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
						'Only return FinancialAccounts that were created during the given date interval.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description: 'An object ID cursor for use in pagination.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description: 'A limit ranging from 1 to 100 (defaults to 10).',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description: 'An object ID cursor for use in pagination.',
				},
				status: {
					type: 'string',
					enum: ['closed', 'open'],
					description:
						'Only return FinancialAccounts that have the given status: `open` or `closed`',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'treasury.financial_account' } },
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
					pattern: '^/v1/treasury/financial_accounts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.update': () => ({
		id: 'treasury.financialAccounts.update',
		method: 'POST',
		path: '/v1/treasury/financial_accounts/{financial_account}',
		request: 'form',
		response: 'json',
		fields: [
			['financial_account', 'path', 'financial_account'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
			['forwarding_settings', 'body', 'forwarding_settings'],
			['metadata', 'body', 'metadata'],
			['nickname', 'body', 'nickname'],
			['platform_restrictions', 'body', 'platform_restrictions'],
		],
		input: {
			type: 'object',
			properties: {
				financial_account: {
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
				features: {
					type: 'object',
					description:
						'Encodes whether a FinancialAccount has access to a particular feature, with a status enum and associated `status_details`. Stripe or the platform may control features via the requested field.',
					properties: {
						card_issuing: {
							type: 'object',
							description:
								"Encodes the FinancialAccount's ability to be used with the Issuing product, including attaching cards to and drawing funds from the FinancialAccount.",
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						deposit_insurance: {
							type: 'object',
							description:
								'Represents whether this FinancialAccount is eligible for deposit insurance. Various factors determine the insurance amount.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						financial_addresses: {
							type: 'object',
							description:
								'Contains Features that add FinancialAddresses to the FinancialAccount.',
							properties: {
								aba: {
									type: 'object',
									description:
										'Adds an ABA FinancialAddress to the FinancialAccount.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						inbound_transfers: {
							type: 'object',
							description:
								'Contains settings related to adding funds to a FinancialAccount from another Account with the same owner.',
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH Debits via the InboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						intra_stripe_flows: {
							type: 'object',
							description:
								'Represents the ability for the FinancialAccount to send money to, or receive money from other FinancialAccounts (for example, via OutboundPayment).',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						outbound_payments: {
							type: 'object',
							description:
								"Includes Features related to initiating money movement out of the FinancialAccount to someone else's bucket of money.",
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH transfers via the OutboundPayments API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
								us_domestic_wire: {
									type: 'object',
									description:
										'Enables US domestic wire transfers via the OutboundPayments API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
						outbound_transfers: {
							type: 'object',
							description:
								'Contains a Feature and settings related to moving money out of the FinancialAccount into another Account with the same owner.',
							properties: {
								ach: {
									type: 'object',
									description:
										'Enables ACH transfers via the OutboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
								us_domestic_wire: {
									type: 'object',
									description:
										'Enables US domestic wire transfers via the OutboundTransfers API.',
									required: ['requested'],
									properties: {
										requested: {
											type: 'boolean',
											description:
												'Whether the FinancialAccount should have the Feature.',
										},
									},
								},
							},
						},
					},
				},
				forwarding_settings: {
					type: 'object',
					description:
						"A different bank account where funds can be deposited/debited in order to get the closing FA's balance to $0",
					required: ['type'],
					properties: {
						financial_account: {
							type: 'string',
							description: 'The financial_account id',
						},
						payment_method: {
							type: 'string',
							description:
								'The payment_method or bank account id. This needs to be a verified bank account.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description:
								'The type of the bank account provided. This can be either "financial_account" or "payment_method"',
							enum: ['financial_account', 'payment_method'],
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				nickname: {
					description: 'The nickname for the FinancialAccount.',
					anyOf: [
						{ type: 'string', maxLength: 5000 },
						{ type: 'string', enum: [''] },
					],
				},
				platform_restrictions: {
					type: 'object',
					description:
						'The set of functionalities that the platform can restrict on the FinancialAccount.',
					properties: {
						inbound_flows: {
							type: 'string',
							description: 'Restricts all inbound money movement.',
							enum: ['restricted', 'unrestricted'],
						},
						outbound_flows: {
							type: 'string',
							description: 'Restricts all outbound money movement.',
							enum: ['restricted', 'unrestricted'],
						},
					},
				},
			},
			required: ['financial_account'],
		},
		output: { $ref: 'treasury.financial_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.financialAccounts.updateFeatures': () => ({
		id: 'treasury.financialAccounts.updateFeatures',
		method: 'POST',
		path: '/v1/treasury/financial_accounts/{financial_account}/features',
		request: 'form',
		response: 'json',
		fields: [
			['financial_account', 'path', 'financial_account'],
			['card_issuing', 'body', 'card_issuing'],
			['deposit_insurance', 'body', 'deposit_insurance'],
			['expand', 'body', 'expand'],
			['financial_addresses', 'body', 'financial_addresses'],
			['inbound_transfers', 'body', 'inbound_transfers'],
			['intra_stripe_flows', 'body', 'intra_stripe_flows'],
			['outbound_payments', 'body', 'outbound_payments'],
			['outbound_transfers', 'body', 'outbound_transfers'],
		],
		input: {
			type: 'object',
			properties: {
				financial_account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				card_issuing: {
					type: 'object',
					description:
						"Encodes the FinancialAccount's ability to be used with the Issuing product, including attaching cards to and drawing funds from the FinancialAccount.",
					required: ['requested'],
					properties: {
						requested: {
							type: 'boolean',
							description:
								'Whether the FinancialAccount should have the Feature.',
						},
					},
				},
				deposit_insurance: {
					type: 'object',
					description:
						'Represents whether this FinancialAccount is eligible for deposit insurance. Various factors determine the insurance amount.',
					required: ['requested'],
					properties: {
						requested: {
							type: 'boolean',
							description:
								'Whether the FinancialAccount should have the Feature.',
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_addresses: {
					type: 'object',
					description:
						'Contains Features that add FinancialAddresses to the FinancialAccount.',
					properties: {
						aba: {
							type: 'object',
							description:
								'Adds an ABA FinancialAddress to the FinancialAccount.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
					},
				},
				inbound_transfers: {
					type: 'object',
					description:
						'Contains settings related to adding funds to a FinancialAccount from another Account with the same owner.',
					properties: {
						ach: {
							type: 'object',
							description: 'Enables ACH Debits via the InboundTransfers API.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
					},
				},
				intra_stripe_flows: {
					type: 'object',
					description:
						'Represents the ability for the FinancialAccount to send money to, or receive money from other FinancialAccounts (for example, via OutboundPayment).',
					required: ['requested'],
					properties: {
						requested: {
							type: 'boolean',
							description:
								'Whether the FinancialAccount should have the Feature.',
						},
					},
				},
				outbound_payments: {
					type: 'object',
					description:
						"Includes Features related to initiating money movement out of the FinancialAccount to someone else's bucket of money.",
					properties: {
						ach: {
							type: 'object',
							description:
								'Enables ACH transfers via the OutboundPayments API.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						us_domestic_wire: {
							type: 'object',
							description:
								'Enables US domestic wire transfers via the OutboundPayments API.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
					},
				},
				outbound_transfers: {
					type: 'object',
					description:
						'Contains a Feature and settings related to moving money out of the FinancialAccount into another Account with the same owner.',
					properties: {
						ach: {
							type: 'object',
							description:
								'Enables ACH transfers via the OutboundTransfers API.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
						us_domestic_wire: {
							type: 'object',
							description:
								'Enables US domestic wire transfers via the OutboundTransfers API.',
							required: ['requested'],
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Whether the FinancialAccount should have the Feature.',
								},
							},
						},
					},
				},
			},
			required: ['financial_account'],
		},
		output: { $ref: 'treasury.financial_account_features' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.inboundTransfers.cancel': () => ({
		id: 'treasury.inboundTransfers.cancel',
		method: 'POST',
		path: '/v1/treasury/inbound_transfers/{inbound_transfer}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['inbound_transfer', 'path', 'inbound_transfer'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				inbound_transfer: {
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
			},
			required: ['inbound_transfer'],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.inboundTransfers.create': () => ({
		id: 'treasury.inboundTransfers.create',
		method: 'POST',
		path: '/v1/treasury/inbound_transfers',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			['metadata', 'body', 'metadata'],
			['origin_payment_method', 'body', 'origin_payment_method'],
			['statement_descriptor', 'body', 'statement_descriptor'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount (in cents) to be transferred.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_account: {
					type: 'string',
					description: 'The FinancialAccount to send funds to.',
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				origin_payment_method: {
					type: 'string',
					description:
						'The origin payment method to be debited for the InboundTransfer.',
					maxLength: 5000,
				},
				statement_descriptor: {
					type: 'string',
					description:
						"The complete description that appears on your customers' statements. Maximum 10 characters. Can only include -#.$&*, spaces, and alphanumeric characters.",
					maxLength: 10,
				},
			},
			required: [
				'amount',
				'currency',
				'financial_account',
				'origin_payment_method',
			],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.inboundTransfers.get': () => ({
		id: 'treasury.inboundTransfers.get',
		method: 'GET',
		path: '/v1/treasury/inbound_transfers/{id}',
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
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.inbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.inboundTransfers.list': () => ({
		id: 'treasury.inboundTransfers.list',
		method: 'GET',
		path: '/v1/treasury/inbound_transfers',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['financial_account', 'query', 'financial_account'],
			['limit', 'query', 'limit'],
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
				financial_account: {
					type: 'string',
					description: 'Returns objects associated with this FinancialAccount.',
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
					enum: ['canceled', 'failed', 'processing', 'succeeded'],
					description:
						'Only return InboundTransfers that have the given status: `processing`, `succeeded`, `failed` or `canceled`.',
				},
			},
			required: ['financial_account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'treasury.inbound_transfer' },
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
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundPayments.cancel': () => ({
		id: 'treasury.outboundPayments.cancel',
		method: 'POST',
		path: '/v1/treasury/outbound_payments/{id}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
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
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundPayments.create': () => ({
		id: 'treasury.outboundPayments.create',
		method: 'POST',
		path: '/v1/treasury/outbound_payments',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['customer', 'body', 'customer'],
			['description', 'body', 'description'],
			['destination_payment_method', 'body', 'destination_payment_method'],
			[
				'destination_payment_method_data',
				'body',
				'destination_payment_method_data',
			],
			[
				'destination_payment_method_options',
				'body',
				'destination_payment_method_options',
			],
			['end_user_details', 'body', 'end_user_details'],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			['metadata', 'body', 'metadata'],
			['statement_descriptor', 'body', 'statement_descriptor'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount (in cents) to be transferred.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				customer: {
					type: 'string',
					description:
						'ID of the customer to whom the OutboundPayment is sent. Must match the Customer attached to the `destination_payment_method` passed in.',
					maxLength: 5000,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				destination_payment_method: {
					type: 'string',
					description:
						'The PaymentMethod to use as the payment instrument for the OutboundPayment. Exclusive with `destination_payment_method_data`.',
					maxLength: 5000,
				},
				destination_payment_method_data: {
					type: 'object',
					description:
						'Hash used to generate the PaymentMethod to be used for this OutboundPayment. Exclusive with `destination_payment_method`.',
					required: ['type'],
					properties: {
						billing_details: {
							type: 'object',
							description:
								'Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.',
							properties: {
								address: {
									description: 'Billing address.',
									anyOf: [
										{
											type: 'object',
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
										{ type: 'string', enum: [''] },
									],
								},
								email: {
									description: 'Email address.',
									anyOf: [
										{ type: 'string', maxLength: 800 },
										{ type: 'string', enum: [''] },
									],
								},
								name: {
									description: 'Full name.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								phone: {
									description: 'Billing phone number (including extension).',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						financial_account: {
							type: 'string',
							description:
								'Required if type is set to `financial_account`. The FinancialAccount ID to send funds to.',
						},
						metadata: {
							type: 'object',
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							additionalProperties: { type: 'string' },
						},
						type: {
							type: 'string',
							description:
								'The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.',
							enum: ['financial_account', 'us_bank_account'],
						},
						us_bank_account: {
							type: 'object',
							description: 'Required hash if type is set to `us_bank_account`.',
							properties: {
								account_holder_type: {
									type: 'string',
									description: 'Account holder type: individual or company.',
									enum: ['company', 'individual'],
								},
								account_number: {
									type: 'string',
									description: 'Account number of the bank account.',
									maxLength: 5000,
								},
								account_type: {
									type: 'string',
									description:
										'Account type: checkings or savings. Defaults to checking if omitted.',
									enum: ['checking', 'savings'],
								},
								financial_connections_account: {
									type: 'string',
									description:
										'The ID of a Financial Connections Account to use as a payment method.',
									maxLength: 5000,
								},
								routing_number: {
									type: 'string',
									description: 'Routing number of the bank account.',
									maxLength: 5000,
								},
							},
						},
					},
				},
				destination_payment_method_options: {
					type: 'object',
					description:
						'Payment method-specific configuration for this OutboundPayment.',
					properties: {
						us_bank_account: {
							description: 'Optional fields for `us_bank_account`.',
							anyOf: [
								{
									type: 'object',
									properties: {
										network: {
											type: 'string',
											description:
												"Specifies the network rails to be used. If not set, will default to the PaymentMethod's preferred network. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
											enum: ['ach', 'us_domestic_wire'],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				end_user_details: {
					type: 'object',
					description: 'End user details.',
					required: ['present'],
					properties: {
						ip_address: {
							type: 'string',
							description:
								'IP address of the user initiating the OutboundPayment. Must be supplied if `present` is set to `true`.',
						},
						present: {
							type: 'boolean',
							description:
								'`True` if the OutboundPayment creation request is being made on behalf of an end user by a platform. Otherwise, `false`.',
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				financial_account: {
					type: 'string',
					description: 'The FinancialAccount to pull funds from.',
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				statement_descriptor: {
					type: 'string',
					description:
						'The description that appears on the receiving end for this OutboundPayment (for example, bank statement for external bank transfer). Maximum 10 characters for `ach` payments, 140 characters for `us_domestic_wire` payments, or 500 characters for `stripe` network transfers. Can only include -#.$&*, spaces, and alphanumeric characters. The default value is "payment".',
					maxLength: 5000,
				},
			},
			required: ['amount', 'currency', 'financial_account'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundPayments.get': () => ({
		id: 'treasury.outboundPayments.get',
		method: 'GET',
		path: '/v1/treasury/outbound_payments/{id}',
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
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'treasury.outbound_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundPayments.list': () => ({
		id: 'treasury.outboundPayments.list',
		method: 'GET',
		path: '/v1/treasury/outbound_payments',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['financial_account', 'query', 'financial_account'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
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
						'Only return OutboundPayments that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return OutboundPayments sent to this customer.',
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
				financial_account: {
					type: 'string',
					description: 'Returns objects associated with this FinancialAccount.',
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
					enum: ['canceled', 'failed', 'posted', 'processing', 'returned'],
					description:
						'Only return OutboundPayments that have the given status: `processing`, `failed`, `posted`, `returned`, or `canceled`.',
				},
			},
			required: ['financial_account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'treasury.outbound_payment' },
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
					pattern: '^/v1/treasury/outbound_payments',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundTransfers.cancel': () => ({
		id: 'treasury.outboundTransfers.cancel',
		method: 'POST',
		path: '/v1/treasury/outbound_transfers/{outbound_transfer}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['outbound_transfer', 'path', 'outbound_transfer'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				outbound_transfer: {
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
			},
			required: ['outbound_transfer'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
	'treasury.outboundTransfers.create': () => ({
		id: 'treasury.outboundTransfers.create',
		method: 'POST',
		path: '/v1/treasury/outbound_transfers',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['description', 'body', 'description'],
			['destination_payment_method', 'body', 'destination_payment_method'],
			[
				'destination_payment_method_data',
				'body',
				'destination_payment_method_data',
			],
			[
				'destination_payment_method_options',
				'body',
				'destination_payment_method_options',
			],
			['expand', 'body', 'expand'],
			['financial_account', 'body', 'financial_account'],
			['metadata', 'body', 'metadata'],
			['statement_descriptor', 'body', 'statement_descriptor'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description: 'Amount (in cents) to be transferred.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the object. Often useful for displaying to users.',
					maxLength: 5000,
				},
				destination_payment_method: {
					type: 'string',
					description:
						'The PaymentMethod to use as the payment instrument for the OutboundTransfer.',
					maxLength: 5000,
				},
				destination_payment_method_data: {
					type: 'object',
					description:
						'Hash used to generate the PaymentMethod to be used for this OutboundTransfer. Exclusive with `destination_payment_method`.',
					required: ['type'],
					properties: {
						financial_account: {
							type: 'string',
							description:
								'Required if type is set to `financial_account`. The FinancialAccount ID to send funds to.',
						},
						type: {
							type: 'string',
							description: 'The type of the destination.',
							enum: ['financial_account'],
						},
					},
				},
				destination_payment_method_options: {
					type: 'object',
					description: 'Hash describing payment method configuration details.',
					properties: {
						us_bank_account: {
							description: 'Optional fields for `us_bank_account`.',
							anyOf: [
								{
									type: 'object',
									properties: {
										network: {
											type: 'string',
											description:
												"Specifies the network rails to be used. If not set, will default to the PaymentMethod's preferred network. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
											enum: ['ach', 'us_domestic_wire'],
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
				financial_account: {
					type: 'string',
					description: 'The FinancialAccount to pull funds from.',
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				statement_descriptor: {
					type: 'string',
					description:
						'Statement descriptor to be shown on the receiving end of an OutboundTransfer. Maximum 10 characters for `ach` transfers or 140 characters for `us_domestic_wire` transfers. The default value is "transfer". Can only include -#.$&*, spaces, and alphanumeric characters.',
					maxLength: 5000,
				},
			},
			required: ['amount', 'currency', 'financial_account'],
		},
		output: { $ref: 'treasury.outbound_transfer' },
		empty: false,
		bodyAlternatives: [],
	}),
};
