// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type PlaceOfPerformance = {
	city?: string | null;
	county?: string | null;
	state?: string | null;
	stateName?: string | null;
	zip?: string | null;
	country?: string | null;
	countryName?: string | null;
	congressionalDistrict?: string | null;
};
export type Point = {
	year?: number | null;
	value?: number | null;
	status?: string | null;
};
export type RecentShipment = {
	date?: string | null;
	billOfLading?: string | null;
	masterBillOfLading?: string | null;
	houseBillOfLading?: string | null;
	billType?: 'house' | 'master' | 'regular' | (string & {}) | null | null;
	supplierId?: string | null;
	supplierName?: string | null;
	supplierCountry?: string | null;
	description?: string | null;
	weightKg?: number | null;
	quantity?: number | null;
	quantityUnit?: string | null;
	containers?: number | null;
	route?: string | null;
	estimatedShippingCostUsd?: number | null;
	declaredValueUsd?: number | null;
};
export type Source = {
	publisher?: string | null;
	dataset?: string | null;
	title?: string | null;
	updatedAt?: string | null;
	url?: string | null;
	licence?: string | null;
	attribution?: string | null;
};
export type EconomyInputs = {
	'economy.getConsumerSpend': {
		country:
			| Array<
					| (
							| 'EU27'
							| 'EA'
							| 'AL'
							| 'AT'
							| 'BA'
							| 'BE'
							| 'BG'
							| 'CH'
							| 'CY'
							| 'CZ'
							| 'DE'
							| 'DK'
							| 'EE'
							| 'ES'
							| 'FI'
							| 'FR'
							| 'GB'
							| 'GR'
							| 'HR'
							| 'HU'
							| 'IE'
							| 'IS'
							| 'IT'
							| 'LT'
							| 'LU'
							| 'LV'
							| 'ME'
							| 'MK'
							| 'MT'
							| 'NL'
							| 'NO'
							| 'PL'
							| 'PT'
							| 'RO'
							| 'RS'
							| 'SE'
							| 'SI'
							| 'SK'
							| 'TR'
							| 'XK'
					  )
					| string
			  >
			| string;
		category?:
			| Array<
					| 'total'
					| 'food'
					| 'alcohol_tobacco'
					| 'clothing'
					| 'housing'
					| 'furnishings'
					| 'health'
					| 'transport'
					| 'information_communication'
					| 'recreation'
					| 'education'
					| 'restaurants_hotels'
					| 'insurance_financial_services'
					| 'personal_care_miscellaneous'
					| 'personal_care'
					| 'insurance'
					| 'financial_services'
			  >
			| string;
		unit?:
			| 'eur_millions'
			| 'eur_per_capita'
			| 'share_of_total'
			| 'share_of_gdp'
			| 'national_currency_millions'
			| 'national_currency_per_capita'
			| 'real_growth_percent';
		fromYear?: number;
		toYear?: number;
	};
	'economy.getGovernmentSpend': {
		level?: 'state' | 'county' | 'country';
		scope?: 'place_of_performance' | 'recipient_location';
		state?:
			| 'AL'
			| 'AK'
			| 'AZ'
			| 'AR'
			| 'CA'
			| 'CO'
			| 'CT'
			| 'DE'
			| 'DC'
			| 'FL'
			| 'GA'
			| 'HI'
			| 'ID'
			| 'IL'
			| 'IN'
			| 'IA'
			| 'KS'
			| 'KY'
			| 'LA'
			| 'ME'
			| 'MD'
			| 'MA'
			| 'MI'
			| 'MN'
			| 'MS'
			| 'MO'
			| 'MT'
			| 'NE'
			| 'NV'
			| 'NH'
			| 'NJ'
			| 'NM'
			| 'NY'
			| 'NC'
			| 'ND'
			| 'OH'
			| 'OK'
			| 'OR'
			| 'PA'
			| 'RI'
			| 'SC'
			| 'SD'
			| 'TN'
			| 'TX'
			| 'UT'
			| 'VT'
			| 'VA'
			| 'WA'
			| 'WV'
			| 'WI'
			| 'WY'
			| 'AS'
			| 'GU'
			| 'MP'
			| 'PR'
			| 'VI';
		awardType?:
			| 'contracts'
			| 'grants'
			| 'loans'
			| 'direct_payments'
			| 'other'
			| 'all';
		naics?: Array<string> | string;
		psc?: Array<string> | string;
		keyword?: string;
		from?: string;
		to?: string;
	};
	'economy.getImports': {
		company: string;
	};
	'economy.getTourismSpend': {
		country:
			| Array<
					| (
							| 'EU27'
							| 'EA'
							| 'AL'
							| 'AT'
							| 'BA'
							| 'BE'
							| 'BG'
							| 'CH'
							| 'CY'
							| 'CZ'
							| 'DE'
							| 'DK'
							| 'EE'
							| 'ES'
							| 'FI'
							| 'FR'
							| 'GB'
							| 'GR'
							| 'HR'
							| 'HU'
							| 'IE'
							| 'IS'
							| 'IT'
							| 'LT'
							| 'LU'
							| 'LV'
							| 'ME'
							| 'MK'
							| 'MT'
							| 'NL'
							| 'NO'
							| 'PL'
							| 'PT'
							| 'RO'
							| 'RS'
							| 'SE'
							| 'SI'
							| 'SK'
							| 'TR'
							| 'XK'
					  )
					| string
			  >
			| string;
		category?:
			| Array<
					| 'total'
					| 'transport'
					| 'restaurants'
					| 'accommodation'
					| 'package'
					| 'other'
					| 'durables'
			  >
			| string;
		purpose?: 'total' | 'personal' | 'business';
		destination?: 'world' | 'domestic' | 'foreign' | 'eu' | 'non_eu';
		measure?: 'total' | 'per_trip' | 'per_night';
		tripLength?: 'any' | 'short' | 'long';
		fromYear?: number;
		toYear?: number;
	};
	'economy.searchGovernmentContracts': {
		recipient?: string;
		keyword?: string;
		naics?: Array<string> | string;
		psc?: Array<string> | string;
		state?:
			| 'AL'
			| 'AK'
			| 'AZ'
			| 'AR'
			| 'CA'
			| 'CO'
			| 'CT'
			| 'DE'
			| 'DC'
			| 'FL'
			| 'GA'
			| 'HI'
			| 'ID'
			| 'IL'
			| 'IN'
			| 'IA'
			| 'KS'
			| 'KY'
			| 'LA'
			| 'ME'
			| 'MD'
			| 'MA'
			| 'MI'
			| 'MN'
			| 'MS'
			| 'MO'
			| 'MT'
			| 'NE'
			| 'NV'
			| 'NH'
			| 'NJ'
			| 'NM'
			| 'NY'
			| 'NC'
			| 'ND'
			| 'OH'
			| 'OK'
			| 'OR'
			| 'PA'
			| 'RI'
			| 'SC'
			| 'SD'
			| 'TN'
			| 'TX'
			| 'UT'
			| 'VT'
			| 'VA'
			| 'WA'
			| 'WV'
			| 'WI'
			| 'WY'
			| 'AS'
			| 'GU'
			| 'MP'
			| 'PR'
			| 'VI';
		type?:
			| 'all'
			| 'bpa_call'
			| 'purchase_order'
			| 'delivery_order'
			| 'definitive_contract';
		from?: string;
		to?: string;
		sort?: 'amount' | 'start_date' | 'end_date' | 'recipient';
		order?: 'desc' | 'asc';
		limit?: number;
		cursor?: string;
	};
};
export type EconomyOutputs = {
	'economy.getConsumerSpend': SocialfetchResult<{
		unit?:
			| 'eur_millions'
			| 'eur_per_capita'
			| 'share_of_total'
			| 'share_of_gdp'
			| 'national_currency_millions'
			| 'national_currency_per_capita'
			| 'real_growth_percent'
			| (string & {})
			| null;
		unitLabel?: string | null;
		fromYear?: number | null;
		toYear?: number | null;
		series?: Array<{
			country?: string | null;
			countryName?: string | null;
			category?:
				| 'total'
				| 'food'
				| 'alcohol_tobacco'
				| 'clothing'
				| 'housing'
				| 'furnishings'
				| 'health'
				| 'transport'
				| 'information_communication'
				| 'recreation'
				| 'education'
				| 'restaurants_hotels'
				| 'insurance_financial_services'
				| 'personal_care_miscellaneous'
				| 'personal_care'
				| 'insurance'
				| 'financial_services'
				| (string & {})
				| null;
			categoryCode?: string | null;
			categoryName?: string | null;
			points?: Array<Point> | null;
		}> | null;
		countriesWithoutData?: Array<string> | null;
		source?: Source | null;
	}>;
	'economy.getGovernmentSpend': SocialfetchResult<{
		level?: 'state' | 'county' | 'country' | (string & {}) | null;
		scope?:
			| 'place_of_performance'
			| 'recipient_location'
			| (string & {})
			| null;
		awardType?:
			| 'contracts'
			| 'grants'
			| 'loans'
			| 'direct_payments'
			| 'other'
			| 'all'
			| (string & {})
			| null;
		from?: string | null;
		to?: string | null;
		totalAmount?: number | null;
		regions?: Array<{
			code?: string | null;
			name?: string | null;
			amount?: number | null;
			population?: number | null;
			perCapita?: number | null;
		}> | null;
		source?: Source | null;
	}>;
	'economy.getImports': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		selection?:
			| 'id_match'
			| 'name_match'
			| 'partial_match'
			| 'largest_match'
			| (string & {})
			| null
			| null;
		matches?: Array<{
			id?: string | null;
			name?: string | null;
			address?: string | null;
			country?: string | null;
			totalShipments?: number | null;
			lastShipmentDate?: string | null;
			selected?: boolean | null;
		}> | null;
		company?: {
			id?: string | null;
			name?: string | null;
			address?: string | null;
			city?: string | null;
			county?: string | null;
			state?: string | null;
			country?: string | null;
			countryName?: string | null;
			website?: string | null;
			otherNames?: Array<string> | null;
			otherAddressesCount?: number | null;
			totalShipments?: number | null;
			shipmentsLast12Months?: number | null;
			firstShipmentDate?: string | null;
			lastShipmentDate?: string | null;
			dataUpdatedAt?: string | null;
			estimatedShippingCostUsd?: number | null;
			shippingCostCoveragePercent?: number | null;
			avgTeuPerShipment?: number | null;
			avgTeuPerMonth?: number | null;
			fullContainerShipments?: number | null;
			lessThanContainerShipments?: number | null;
		} | null;
		shipmentsByMonth?: Array<{
			month?: string | null;
			shipments?: number | null;
			weightKg?: number | null;
			teu?: number | null;
		}> | null;
		suppliers?: Array<{
			id?: string | null;
			name?: string | null;
			address?: string | null;
			city?: string | null;
			country?: string | null;
			countryName?: string | null;
			shippedFrom?: string | null;
			shipments?: number | null;
			shipmentsLast12Months?: number | null;
			weightKg?: number | null;
			teu?: number | null;
			hsCodes?: Array<string> | null;
			productChapters?: Array<{
				chapter?: string | null;
				name?: string | null;
				shipments?: number | null;
				percent?: number | null;
			}> | null;
			productDescription?: string | null;
			otherCustomers?: Array<{
				name?: string | null;
				shipments?: number | null;
				shipmentsLast12Months?: number | null;
			}> | null;
		}> | null;
		suppliersTruncated?: boolean | null;
		products?: Array<{
			hsCode?: string | null;
			description?: string | null;
			shipments?: number | null;
			weightKg?: number | null;
			teu?: number | null;
			headings?: Array<{
				hsCode?: string | null;
				description?: string | null;
				shipments?: number | null;
				weightKg?: number | null;
				teu?: number | null;
				subheadings?: Array<{
					hsCode?: string | null;
					description?: string | null;
					shipments?: number | null;
					weightKg?: number | null;
					teu?: number | null;
				}> | null;
			}> | null;
		}> | null;
		importsByCountry?: Array<{
			country?: string | null;
			continent?: string | null;
			shipments?: number | null;
		}> | null;
		shippingLanes?: Array<{
			exitPort?: string | null;
			exitCountry?: string | null;
			entryPort?: string | null;
			entryRegion?: string | null;
			shipments?: number | null;
			weightKg?: number | null;
			teu?: number | null;
			estimatedShippingCostUsd?: number | null;
		}> | null;
		carriers?: Array<{
			code?: string | null;
			name?: string | null;
			shipments?: number | null;
			shipmentsLast12Months?: number | null;
		}> | null;
		recentShipments?: Array<RecentShipment> | null;
		recentShipmentsTotal?: number | null;
		valuedShipments?: Array<RecentShipment> | null;
		source?: Source | null;
	}>;
	'economy.getTourismSpend': SocialfetchResult<{
		purpose?: 'total' | 'personal' | 'business' | (string & {}) | null;
		destination?:
			| 'world'
			| 'domestic'
			| 'foreign'
			| 'eu'
			| 'non_eu'
			| (string & {})
			| null;
		measure?: 'total' | 'per_trip' | 'per_night' | (string & {}) | null;
		tripLength?: 'any' | 'short' | 'long' | (string & {}) | null;
		currency?: 'EUR' | (string & {}) | null;
		fromYear?: number | null;
		toYear?: number | null;
		series?: Array<{
			country?: string | null;
			countryName?: string | null;
			category?:
				| 'total'
				| 'transport'
				| 'restaurants'
				| 'accommodation'
				| 'package'
				| 'other'
				| 'durables'
				| (string & {})
				| null;
			categoryName?: string | null;
			points?: Array<Point> | null;
		}> | null;
		countriesWithoutData?: Array<string> | null;
		source?: Source | null;
	}>;
	'economy.searchGovernmentContracts': SocialfetchResult<{
		from?: string | null;
		to?: string | null;
		total?: number | null;
		awards?: Array<{
			id?: string | null;
			awardId?: string | null;
			url?: string | null;
			type?:
				| 'definitive_contract'
				| 'purchase_order'
				| 'delivery_order'
				| 'bpa_call'
				| 'other'
				| (string & {})
				| null
				| null;
			recipientName?: string | null;
			recipientUei?: string | null;
			amount?: number | null;
			outlays?: number | null;
			description?: string | null;
			startDate?: string | null;
			endDate?: string | null;
			signedDate?: string | null;
			lastModifiedAt?: string | null;
			awardingAgency?: string | null;
			awardingSubAgency?: string | null;
			fundingAgency?: string | null;
			fundingSubAgency?: string | null;
			naics?: {
				code?: string | null;
				description?: string | null;
			} | null;
			psc?: {
				code?: string | null;
				description?: string | null;
			} | null;
			placeOfPerformance?: PlaceOfPerformance | null;
			recipientLocation?: PlaceOfPerformance | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		source?: Source | null;
	}>;
};
