// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const economyOperations: Record<string, () => unknown> = {
	'economy.getConsumerSpend': () => ({
		vendorId: 'economy.consumer_spend.get',
		method: 'GET',
		path: '/v1/economy/consumer-spend',
		fields: [
			['country', 'query', 'country', 'comma'],
			['category', 'query', 'category', 'comma'],
			['unit', 'query', 'unit'],
			['fromYear', 'query', 'fromYear'],
			['toYear', 'query', 'toYear'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 10,
							items: {
								anyOf: [
									{
										type: 'string',
										enum: [
											'EU27',
											'EA',
											'AL',
											'AT',
											'BA',
											'BE',
											'BG',
											'CH',
											'CY',
											'CZ',
											'DE',
											'DK',
											'EE',
											'ES',
											'FI',
											'FR',
											'GB',
											'GR',
											'HR',
											'HU',
											'IE',
											'IS',
											'IT',
											'LT',
											'LU',
											'LV',
											'ME',
											'MK',
											'MT',
											'NL',
											'NO',
											'PL',
											'PT',
											'RO',
											'RS',
											'SE',
											'SI',
											'SK',
											'TR',
											'XK',
										],
									},
									{ type: 'string', minLength: 1 },
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Up to 10 countries, comma-separated: ISO 3166-1 alpha-2 codes of EU and EFTA members and candidate countries, e.g. `DE,FR,GR`, or `EU27` (European Union) and `EA` (euro area). `EL` (Greece) and `UK` are accepted too.',
				},
				category: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'total',
									'food',
									'alcohol_tobacco',
									'clothing',
									'housing',
									'furnishings',
									'health',
									'transport',
									'information_communication',
									'recreation',
									'education',
									'restaurants_hotels',
									'insurance_financial_services',
									'personal_care_miscellaneous',
									'personal_care',
									'insurance',
									'financial_services',
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Spending categories, comma-separated: `total`, `food`, `alcohol_tobacco`, `clothing`, `housing`, `furnishings`, `health`, `transport`, `information_communication`, `recreation`, `education`, `restaurants_hotels`, `insurance_financial_services`, `personal_care_miscellaneous`, `personal_care`, `insurance`, `financial_services`. Without it: `total` and the 13 main categories.',
				},
				unit: {
					type: 'string',
					enum: [
						'eur_millions',
						'eur_per_capita',
						'share_of_total',
						'share_of_gdp',
						'national_currency_millions',
						'national_currency_per_capita',
						'real_growth_percent',
					],
					description:
						'`eur_millions` (default), `eur_per_capita`, `share_of_total` (percent of all household spending), `share_of_gdp`, `national_currency_millions`, `national_currency_per_capita` or `real_growth_percent` (change on the previous year in volume terms).',
				},
				fromYear: {
					type: 'integer',
					minimum: 1975,
					maximum: 2100,
					description:
						'First year, e.g. `2015`. Default: five years before the current year.',
				},
				toYear: {
					type: 'integer',
					minimum: 1975,
					maximum: 2100,
					description:
						'Last year, e.g. `2024`. Default: the latest year published.',
				},
			},
			required: ['country'],
		},
		output: {
			type: 'object',
			properties: {
				unit: {
					type: 'string',
					enum: [
						'eur_millions',
						'eur_per_capita',
						'share_of_total',
						'share_of_gdp',
						'national_currency_millions',
						'national_currency_per_capita',
						'real_growth_percent',
					],
				},
				unitLabel: { type: 'string', nullable: true },
				fromYear: { type: 'integer', nullable: true },
				toYear: { type: 'integer', nullable: true },
				series: {
					type: 'array',
					description:
						'One series per country and category that has data, in the order you asked.',
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							countryName: { type: 'string', nullable: true },
							category: {
								type: 'string',
								enum: [
									'total',
									'food',
									'alcohol_tobacco',
									'clothing',
									'housing',
									'furnishings',
									'health',
									'transport',
									'information_communication',
									'recreation',
									'education',
									'restaurants_hotels',
									'insurance_financial_services',
									'personal_care_miscellaneous',
									'personal_care',
									'insurance',
									'financial_services',
								],
							},
							categoryCode: { type: 'string' },
							categoryName: { type: 'string', nullable: true },
							points: { type: 'array', items: { $ref: 'economy.Point' } },
						},
					},
				},
				countriesWithoutData: {
					type: 'array',
					description:
						"Countries you asked for that the dataset doesn't cover for this unit and years.",
					items: { type: 'string' },
				},
				source: {
					$ref: 'economy.Source',
					description:
						'Where the data comes from and how to credit it when you reuse it.',
				},
			},
		},
	}),
	'economy.getGovernmentSpend': () => ({
		vendorId: 'economy.government_spend.get',
		method: 'GET',
		path: '/v1/economy/government-spend',
		fields: [
			['level', 'query', 'level'],
			['scope', 'query', 'scope'],
			['state', 'query', 'state'],
			['awardType', 'query', 'awardType'],
			['naics', 'query', 'naics', 'comma'],
			['psc', 'query', 'psc', 'comma'],
			['keyword', 'query', 'keyword'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
		],
		input: {
			type: 'object',
			properties: {
				level: {
					type: 'string',
					enum: ['state', 'county', 'country'],
					description:
						'What to sum by: `state` (default), `county` or `country` (spending abroad included).',
				},
				scope: {
					type: 'string',
					enum: ['place_of_performance', 'recipient_location'],
					description:
						'`place_of_performance` (default, where the work is done) or `recipient_location` (where the recipient is based).',
				},
				state: {
					type: 'string',
					enum: [
						'AL',
						'AK',
						'AZ',
						'AR',
						'CA',
						'CO',
						'CT',
						'DE',
						'DC',
						'FL',
						'GA',
						'HI',
						'ID',
						'IL',
						'IN',
						'IA',
						'KS',
						'KY',
						'LA',
						'ME',
						'MD',
						'MA',
						'MI',
						'MN',
						'MS',
						'MO',
						'MT',
						'NE',
						'NV',
						'NH',
						'NJ',
						'NM',
						'NY',
						'NC',
						'ND',
						'OH',
						'OK',
						'OR',
						'PA',
						'RI',
						'SC',
						'SD',
						'TN',
						'TX',
						'UT',
						'VT',
						'VA',
						'WA',
						'WV',
						'WI',
						'WY',
						'AS',
						'GU',
						'MP',
						'PR',
						'VI',
					],
					description:
						'Only this state, as a two-letter USPS code, e.g. `CA`. With `level=county`, its counties.',
				},
				awardType: {
					type: 'string',
					enum: [
						'contracts',
						'grants',
						'loans',
						'direct_payments',
						'other',
						'all',
					],
					description:
						'`contracts` (default), `grants`, `loans`, `direct_payments`, `other` or `all`.',
				},
				naics: {
					anyOf: [
						{ type: 'array', maxItems: 20, items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'NAICS industry codes, comma-separated, up to 20. Each has 2, 4 or 6 digits; a shorter code covers its whole family, e.g. `4811` (scheduled air transport) or `54`.',
				},
				psc: {
					anyOf: [
						{ type: 'array', maxItems: 20, items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Federal product and service codes (PSC), comma-separated, up to 20. 1 to 4 characters; a shorter code covers its family, e.g. `D3` (IT services) or `R425`.',
				},
				keyword: {
					type: 'string',
					minLength: 3,
					maxLength: 120,
					description:
						'Text matched against award descriptions, e.g. `cybersecurity`. 3 to 120 characters.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window, `YYYY-MM-DD`, not before `2007-10-01`. Without `from` and `to`: the latest US federal fiscal year (1 October to 30 September) that ended at least 90 days ago. With only `from`: to today.',
				},
				to: {
					type: 'string',
					description:
						'End of the window, `YYYY-MM-DD`. With only `to`: the year up to that day.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				level: { type: 'string', enum: ['state', 'county', 'country'] },
				scope: {
					type: 'string',
					enum: ['place_of_performance', 'recipient_location'],
				},
				awardType: {
					type: 'string',
					enum: [
						'contracts',
						'grants',
						'loans',
						'direct_payments',
						'other',
						'all',
					],
				},
				from: { type: 'string' },
				to: { type: 'string' },
				totalAmount: { type: 'number' },
				regions: {
					type: 'array',
					description:
						'Every region with spending in the window, largest amount first. Empty when nothing matched.',
					items: {
						type: 'object',
						properties: {
							code: {
								type: 'string',
								description:
									'Region code: USPS state code, 5-digit county FIPS code or ISO 3166-1 alpha-3 country code. `unknown` holds obligations with no recorded location.',
							},
							name: { type: 'string', nullable: true },
							amount: {
								type: 'number',
								description:
									'US dollars obligated in the window. Can be negative where de-obligations exceed new awards.',
							},
							population: { type: 'integer', nullable: true },
							perCapita: { type: 'number', nullable: true },
						},
					},
				},
				source: {
					$ref: 'economy.Source',
					description:
						'Where the data comes from and how to credit it when you reuse it.',
				},
			},
		},
	}),
	'economy.getImports': () => ({
		vendorId: 'economy.imports.get',
		method: 'GET',
		path: '/v1/economy/imports',
		fields: [['company', 'query', 'company']],
		input: {
			type: 'object',
			properties: {
				company: {
					type: 'string',
					minLength: 2,
					maxLength: 200,
					description:
						'The importer: a brand, e.g. `Nike`, a name as it appears on shipping documents, e.g. `Nike Usa`, or the `company.id` of an earlier answer, e.g. `nike-usa`. Endings such as Inc, LLC and USA are ignored when matching.',
				},
			},
			required: ['company'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				selection: {
					type: 'string',
					nullable: true,
					enum: [
						'id_match',
						'name_match',
						'partial_match',
						'largest_match',
						null,
					],
					description:
						'How the importer was chosen: its id, an exact name, a name starting with yours, or the largest importer among the matches.',
				},
				matches: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							address: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							totalShipments: { type: 'integer', nullable: true },
							lastShipmentDate: { type: 'string', nullable: true },
							selected: { type: 'boolean' },
						},
					},
				},
				company: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						address: { type: 'string', nullable: true },
						city: { type: 'string', nullable: true },
						county: { type: 'string', nullable: true },
						state: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						countryName: { type: 'string', nullable: true },
						website: { type: 'string', nullable: true },
						otherNames: { type: 'array', items: { type: 'string' } },
						otherAddressesCount: { type: 'integer', nullable: true },
						totalShipments: { type: 'integer', nullable: true },
						shipmentsLast12Months: { type: 'integer', nullable: true },
						firstShipmentDate: { type: 'string', nullable: true },
						lastShipmentDate: { type: 'string', nullable: true },
						dataUpdatedAt: { type: 'string', nullable: true },
						estimatedShippingCostUsd: { type: 'number', nullable: true },
						shippingCostCoveragePercent: { type: 'number', nullable: true },
						avgTeuPerShipment: {
							type: 'number',
							nullable: true,
							description:
								'Average twenty-foot container units per shipment, last 12 months.',
						},
						avgTeuPerMonth: {
							type: 'number',
							nullable: true,
							description:
								'Average twenty-foot container units a month, last 12 months.',
						},
						fullContainerShipments: { type: 'integer', nullable: true },
						lessThanContainerShipments: { type: 'integer', nullable: true },
					},
				},
				shipmentsByMonth: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							month: { type: 'string' },
							shipments: { type: 'integer' },
							weightKg: { type: 'number', nullable: true },
							teu: { type: 'number', nullable: true },
						},
					},
				},
				suppliers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							address: { type: 'string', nullable: true },
							city: { type: 'string', nullable: true },
							country: { type: 'string', nullable: true },
							countryName: { type: 'string', nullable: true },
							shippedFrom: { type: 'string', nullable: true },
							shipments: { type: 'integer', nullable: true },
							shipmentsLast12Months: { type: 'integer', nullable: true },
							weightKg: { type: 'number', nullable: true },
							teu: { type: 'number', nullable: true },
							hsCodes: { type: 'array', items: { type: 'string' } },
							productChapters: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										chapter: { type: 'string', nullable: true },
										name: { type: 'string', nullable: true },
										shipments: { type: 'integer' },
										percent: { type: 'number', nullable: true },
									},
								},
							},
							productDescription: { type: 'string', nullable: true },
							otherCustomers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										shipments: { type: 'integer', nullable: true },
										shipmentsLast12Months: { type: 'integer', nullable: true },
									},
								},
							},
						},
					},
				},
				suppliersTruncated: { type: 'boolean' },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							hsCode: { type: 'string' },
							description: { type: 'string', nullable: true },
							shipments: { type: 'integer' },
							weightKg: { type: 'number', nullable: true },
							teu: { type: 'number', nullable: true },
							headings: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										hsCode: { type: 'string' },
										description: { type: 'string', nullable: true },
										shipments: { type: 'integer' },
										weightKg: { type: 'number', nullable: true },
										teu: { type: 'number', nullable: true },
										subheadings: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													hsCode: { type: 'string' },
													description: { type: 'string', nullable: true },
													shipments: { type: 'integer' },
													weightKg: { type: 'number', nullable: true },
													teu: { type: 'number', nullable: true },
												},
											},
										},
									},
								},
							},
						},
					},
				},
				importsByCountry: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							continent: { type: 'string', nullable: true },
							shipments: { type: 'integer' },
						},
					},
				},
				shippingLanes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							exitPort: { type: 'string', nullable: true },
							exitCountry: { type: 'string', nullable: true },
							entryPort: { type: 'string', nullable: true },
							entryRegion: { type: 'string', nullable: true },
							shipments: { type: 'integer' },
							weightKg: { type: 'number', nullable: true },
							teu: { type: 'number', nullable: true },
							estimatedShippingCostUsd: { type: 'number', nullable: true },
						},
					},
				},
				carriers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							code: { type: 'string', nullable: true },
							name: { type: 'string', nullable: true },
							shipments: { type: 'integer' },
							shipmentsLast12Months: { type: 'integer', nullable: true },
						},
					},
				},
				recentShipments: {
					type: 'array',
					items: { $ref: 'economy.RecentShipment' },
				},
				recentShipmentsTotal: {
					type: 'integer',
					nullable: true,
					description:
						'All its shipments on record; `recentShipments` lists only the latest 50.',
				},
				valuedShipments: {
					type: 'array',
					items: { $ref: 'economy.RecentShipment' },
				},
				source: {
					$ref: 'economy.Source',
					description:
						'Where the data comes from and how to credit it when you reuse it.',
				},
			},
		},
	}),
	'economy.getTourismSpend': () => ({
		vendorId: 'economy.tourism_spend.get',
		method: 'GET',
		path: '/v1/economy/tourism-spend',
		fields: [
			['country', 'query', 'country', 'comma'],
			['category', 'query', 'category', 'comma'],
			['purpose', 'query', 'purpose'],
			['destination', 'query', 'destination'],
			['measure', 'query', 'measure'],
			['tripLength', 'query', 'tripLength'],
			['fromYear', 'query', 'fromYear'],
			['toYear', 'query', 'toYear'],
		],
		input: {
			type: 'object',
			properties: {
				country: {
					anyOf: [
						{
							type: 'array',
							minItems: 1,
							maxItems: 10,
							items: {
								anyOf: [
									{
										type: 'string',
										enum: [
											'EU27',
											'EA',
											'AL',
											'AT',
											'BA',
											'BE',
											'BG',
											'CH',
											'CY',
											'CZ',
											'DE',
											'DK',
											'EE',
											'ES',
											'FI',
											'FR',
											'GB',
											'GR',
											'HR',
											'HU',
											'IE',
											'IS',
											'IT',
											'LT',
											'LU',
											'LV',
											'ME',
											'MK',
											'MT',
											'NL',
											'NO',
											'PL',
											'PT',
											'RO',
											'RS',
											'SE',
											'SI',
											'SK',
											'TR',
											'XK',
										],
									},
									{ type: 'string', minLength: 1 },
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						"The travellers' home countries, up to 10, comma-separated: ISO 3166-1 alpha-2 codes of EU and EFTA members and candidate countries, e.g. `DE,FR`, or `EU27` for the European Union. `EL` (Greece) and `UK` are accepted too.",
				},
				category: {
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'string',
								enum: [
									'total',
									'transport',
									'restaurants',
									'accommodation',
									'package',
									'other',
									'durables',
								],
							},
						},
						{ type: 'string', minLength: 1 },
					],
					description:
						'Spending categories, comma-separated: `total` (everything except durables), `transport`, `restaurants`, `accommodation`, `package` (package holidays), `other`, `durables` (valuables and durable goods). Without it: all seven.',
				},
				purpose: {
					type: 'string',
					enum: ['total', 'personal', 'business'],
					description:
						'Why people travelled: `total` (default), `personal` or `business`.',
				},
				destination: {
					type: 'string',
					enum: ['world', 'domestic', 'foreign', 'eu', 'non_eu'],
					description:
						'Where they went: `world` (default), `domestic`, `foreign`, `eu` (other EU countries) or `non_eu`.',
				},
				measure: {
					type: 'string',
					enum: ['total', 'per_trip', 'per_night'],
					description:
						'`total` (default, all spending in euro), `per_trip` (average per trip) or `per_night` (average per night).',
				},
				tripLength: {
					type: 'string',
					enum: ['any', 'short', 'long'],
					description:
						'Trip length: `any` (default, one night or more), `short` (1 to 3 nights) or `long` (4 nights or more).',
				},
				fromYear: {
					type: 'integer',
					minimum: 1975,
					maximum: 2100,
					description:
						'First year, e.g. `2015`. Default: five years before the current year.',
				},
				toYear: {
					type: 'integer',
					minimum: 1975,
					maximum: 2100,
					description:
						'Last year, e.g. `2024`. Default: the latest year published.',
				},
			},
			required: ['country'],
		},
		output: {
			type: 'object',
			properties: {
				purpose: { type: 'string', enum: ['total', 'personal', 'business'] },
				destination: {
					type: 'string',
					enum: ['world', 'domestic', 'foreign', 'eu', 'non_eu'],
				},
				measure: { type: 'string', enum: ['total', 'per_trip', 'per_night'] },
				tripLength: { type: 'string', enum: ['any', 'short', 'long'] },
				currency: { type: 'string', enum: ['EUR'] },
				fromYear: { type: 'integer', nullable: true },
				toYear: { type: 'integer', nullable: true },
				series: {
					type: 'array',
					description:
						'One series per country and category that has data, in the order you asked.',
					items: {
						type: 'object',
						properties: {
							country: { type: 'string' },
							countryName: { type: 'string', nullable: true },
							category: {
								type: 'string',
								enum: [
									'total',
									'transport',
									'restaurants',
									'accommodation',
									'package',
									'other',
									'durables',
								],
							},
							categoryName: { type: 'string', nullable: true },
							points: { type: 'array', items: { $ref: 'economy.Point' } },
						},
					},
				},
				countriesWithoutData: {
					type: 'array',
					description:
						"Countries you asked for that the dataset doesn't cover for these filters and years.",
					items: { type: 'string' },
				},
				source: {
					$ref: 'economy.Source',
					description:
						'Where the data comes from and how to credit it when you reuse it.',
				},
			},
		},
	}),
	'economy.searchGovernmentContracts': () => ({
		vendorId: 'economy.government_contracts.search',
		method: 'GET',
		path: '/v1/economy/government-contracts',
		fields: [
			['recipient', 'query', 'recipient'],
			['keyword', 'query', 'keyword'],
			['naics', 'query', 'naics', 'comma'],
			['psc', 'query', 'psc', 'comma'],
			['state', 'query', 'state'],
			['type', 'query', 'type'],
			['from', 'query', 'from'],
			['to', 'query', 'to'],
			['sort', 'query', 'sort'],
			['order', 'query', 'order'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				recipient: {
					type: 'string',
					minLength: 2,
					maxLength: 120,
					description:
						"Company or organisation name, matched as text against the recipient's legal name, e.g. `Lockheed Martin`. Contracts are filed under legal names: `Space Exploration Technologies` finds SpaceX, `SpaceX` does not.",
				},
				keyword: {
					type: 'string',
					minLength: 3,
					maxLength: 120,
					description:
						'Text matched against award descriptions, e.g. `cybersecurity`. 3 to 120 characters.',
				},
				naics: {
					anyOf: [
						{ type: 'array', maxItems: 20, items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'NAICS industry codes, comma-separated, up to 20. Each has 2, 4 or 6 digits; a shorter code covers its whole family, e.g. `4811` (scheduled air transport) or `54`.',
				},
				psc: {
					anyOf: [
						{ type: 'array', maxItems: 20, items: { type: 'string' } },
						{ type: 'string', minLength: 1 },
					],
					description:
						'Federal product and service codes (PSC), comma-separated, up to 20. 1 to 4 characters; a shorter code covers its family, e.g. `D3` (IT services) or `R425`.',
				},
				state: {
					type: 'string',
					enum: [
						'AL',
						'AK',
						'AZ',
						'AR',
						'CA',
						'CO',
						'CT',
						'DE',
						'DC',
						'FL',
						'GA',
						'HI',
						'ID',
						'IL',
						'IN',
						'IA',
						'KS',
						'KY',
						'LA',
						'ME',
						'MD',
						'MA',
						'MI',
						'MN',
						'MS',
						'MO',
						'MT',
						'NE',
						'NV',
						'NH',
						'NJ',
						'NM',
						'NY',
						'NC',
						'ND',
						'OH',
						'OK',
						'OR',
						'PA',
						'RI',
						'SC',
						'SD',
						'TN',
						'TX',
						'UT',
						'VT',
						'VA',
						'WA',
						'WV',
						'WI',
						'WY',
						'AS',
						'GU',
						'MP',
						'PR',
						'VI',
					],
					description:
						'Only contracts performed in this state, as a two-letter USPS code, e.g. `VA`.',
				},
				type: {
					type: 'string',
					enum: [
						'all',
						'bpa_call',
						'purchase_order',
						'delivery_order',
						'definitive_contract',
					],
					description:
						'`all` (default), `definitive_contract`, `purchase_order`, `delivery_order` or `bpa_call`.',
				},
				from: {
					type: 'string',
					description:
						'Start of the window, `YYYY-MM-DD`, not before `2007-10-01`. A contract matches when it had activity in the window. Without `from` and `to`: the latest US federal fiscal year (1 October to 30 September) that ended at least 90 days ago. With only `from`: to today.',
				},
				to: {
					type: 'string',
					description:
						'End of the window, `YYYY-MM-DD`. With only `to`: the year up to that day.',
				},
				sort: {
					type: 'string',
					enum: ['amount', 'start_date', 'end_date', 'recipient'],
					description:
						'`amount` (default), `start_date`, `end_date` or `recipient`.',
				},
				order: {
					type: 'string',
					enum: ['desc', 'asc'],
					description: '`desc` (default) or `asc`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Contracts per page, 1 to 100. Default 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters, sort and order.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				from: { type: 'string' },
				to: { type: 'string' },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Contracts matching the search; null when the count could not be read this time.',
				},
				awards: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								description:
									'Unique award id, e.g. `CONT_AWD_N0001917C0001_9700_-NONE-_-NONE-`.',
							},
							awardId: { type: 'string', nullable: true },
							url: { type: 'string' },
							type: {
								type: 'string',
								nullable: true,
								enum: [
									'definitive_contract',
									'purchase_order',
									'delivery_order',
									'bpa_call',
									'other',
									null,
								],
							},
							recipientName: { type: 'string', nullable: true },
							recipientUei: { type: 'string', nullable: true },
							amount: {
								type: 'number',
								nullable: true,
								description:
									'Total obligated to the award so far, in US dollars (not only within the window).',
							},
							outlays: { type: 'number', nullable: true },
							description: { type: 'string', nullable: true },
							startDate: { type: 'string', nullable: true },
							endDate: { type: 'string', nullable: true },
							signedDate: { type: 'string', nullable: true },
							lastModifiedAt: { type: 'string', nullable: true },
							awardingAgency: { type: 'string', nullable: true },
							awardingSubAgency: { type: 'string', nullable: true },
							fundingAgency: { type: 'string', nullable: true },
							fundingSubAgency: { type: 'string', nullable: true },
							naics: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
							psc: {
								type: 'object',
								nullable: true,
								properties: {
									code: { type: 'string' },
									description: { type: 'string', nullable: true },
								},
							},
							placeOfPerformance: {
								$ref: 'economy.PlaceOfPerformance',
								nullable: true,
							},
							recipientLocation: {
								$ref: 'economy.PlaceOfPerformance',
								nullable: true,
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				source: {
					$ref: 'economy.Source',
					description:
						'Where the data comes from and how to credit it when you reuse it.',
				},
			},
		},
	}),
};
export const economyDefinitions: Record<string, () => unknown> = {
	'economy.PlaceOfPerformance': () => ({
		type: 'object',
		properties: {
			city: { type: 'string', nullable: true },
			county: { type: 'string', nullable: true },
			state: { type: 'string', nullable: true },
			stateName: { type: 'string', nullable: true },
			zip: { type: 'string', nullable: true },
			country: { type: 'string', nullable: true },
			countryName: { type: 'string', nullable: true },
			congressionalDistrict: { type: 'string', nullable: true },
		},
	}),
	'economy.Point': () => ({
		type: 'object',
		properties: {
			year: { type: 'integer' },
			value: { type: 'number', nullable: true },
			status: {
				type: 'string',
				nullable: true,
				description:
					'Flag the statistics office sets on the value, e.g. `provisional`, `estimated`, `break in time series`; null when none.',
			},
		},
	}),
	'economy.RecentShipment': () => ({
		type: 'object',
		properties: {
			date: { type: 'string', nullable: true },
			billOfLading: { type: 'string', nullable: true },
			masterBillOfLading: { type: 'string', nullable: true },
			houseBillOfLading: { type: 'string', nullable: true },
			billType: {
				type: 'string',
				nullable: true,
				enum: ['house', 'master', 'regular', null],
			},
			supplierId: { type: 'string', nullable: true },
			supplierName: { type: 'string', nullable: true },
			supplierCountry: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			weightKg: { type: 'number', nullable: true },
			quantity: { type: 'number', nullable: true },
			quantityUnit: { type: 'string', nullable: true },
			containers: { type: 'integer', nullable: true },
			route: { type: 'string', nullable: true },
			estimatedShippingCostUsd: { type: 'number', nullable: true },
			declaredValueUsd: {
				type: 'number',
				nullable: true,
				description:
					'Cost, insurance and freight value declared on the manifest, when declared.',
			},
		},
	}),
	'economy.Source': () => ({
		type: 'object',
		properties: {
			publisher: { type: 'string' },
			dataset: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			licence: { type: 'string' },
			attribution: {
				type: 'string',
				description:
					'Credit line the licence asks for when you reuse or publish the data.',
			},
		},
	}),
};
