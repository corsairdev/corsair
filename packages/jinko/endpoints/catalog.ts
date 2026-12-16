// Generated with endpoints/operation-types.ts from Jinko's OpenAPI spec:
// one entry per operation in jinko-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jinkoSchemaEntry } from './openapi-schema';
import { createJinkoOperation as op } from './operations';

export const jinkoEndpointsNested = {
	account: {
		health: op('account.health'),
	},
	bookings: {
		commitExchange: op('bookings.commitExchange'),
		commitFlightRefund: op('bookings.commitFlightRefund'),
		commitHotelCancellation: op('bookings.commitHotelCancellation'),
		get: op('bookings.get'),
		getExchange: op('bookings.getExchange'),
		getFlightRefund: op('bookings.getFlightRefund'),
		getHotelCancellation: op('bookings.getHotelCancellation'),
		listAncillaries: op('bookings.listAncillaries'),
		previewFlightRefund: op('bookings.previewFlightRefund'),
		previewHotelCancellation: op('bookings.previewHotelCancellation'),
		priceExchange: op('bookings.priceExchange'),
		shopExchange: op('bookings.shopExchange'),
	},
	cars: {
		commitCancellation: op('cars.commitCancellation'),
		getCancellation: op('cars.getCancellation'),
		previewCancellation: op('cars.previewCancellation'),
		search: op('cars.search'),
	},
	demand: {
		getAudienceTrend: op('demand.getAudienceTrend'),
		getDestinationTrend: op('demand.getDestinationTrend'),
		getMarketTrend: op('demand.getMarketTrend'),
		getTrend: op('demand.getTrend'),
		listAudiences: op('demand.listAudiences'),
		listDestinations: op('demand.listDestinations'),
		listMarkets: op('demand.listMarkets'),
	},
	discovery: {
		cancelFlightAiSearch: op('discovery.cancelFlightAiSearch'),
		findDates: op('discovery.findDates'),
		findDestinations: op('discovery.findDestinations'),
		flightCalendar: op('discovery.flightCalendar'),
		flightPriceAdvice: op('discovery.flightPriceAdvice'),
		flightSchedule: op('discovery.flightSchedule'),
		getFlightAiSearch: op('discovery.getFlightAiSearch'),
		lowestFare: op('discovery.lowestFare'),
		monitorPrice: op('discovery.monitorPrice'),
		startFlightAiSearch: op('discovery.startFlightAiSearch'),
	},
	hotels: {
		cancelAiSearch: op('hotels.cancelAiSearch'),
		get: op('hotels.get'),
		getAiSearch: op('hotels.getAiSearch'),
		getPriceGuarantee: op('hotels.getPriceGuarantee'),
		listReviews: op('hotels.listReviews'),
		requestPriceGuarantee: op('hotels.requestPriceGuarantee'),
		search: op('hotels.search'),
		startAiSearch: op('hotels.startAiSearch'),
	},
	trips: {
		checkout: op('trips.checkout'),
		get: op('trips.get'),
		getPaymentAttempt: op('trips.getPaymentAttempt'),
		listAncillaries: op('trips.listAncillaries'),
		searchFlights: op('trips.searchFlights'),
		selectAncillaries: op('trips.selectAncillaries'),
		update: op('trips.update'),
	},
} as const;

export const jinkoEndpointSchemas = {
	'account.health': jinkoSchemaEntry('account.health'),
	'bookings.commitExchange': jinkoSchemaEntry('bookings.commitExchange'),
	'bookings.commitFlightRefund': jinkoSchemaEntry(
		'bookings.commitFlightRefund',
	),
	'bookings.commitHotelCancellation': jinkoSchemaEntry(
		'bookings.commitHotelCancellation',
	),
	'bookings.get': jinkoSchemaEntry('bookings.get'),
	'bookings.getExchange': jinkoSchemaEntry('bookings.getExchange'),
	'bookings.getFlightRefund': jinkoSchemaEntry('bookings.getFlightRefund'),
	'bookings.getHotelCancellation': jinkoSchemaEntry(
		'bookings.getHotelCancellation',
	),
	'bookings.listAncillaries': jinkoSchemaEntry('bookings.listAncillaries'),
	'bookings.previewFlightRefund': jinkoSchemaEntry(
		'bookings.previewFlightRefund',
	),
	'bookings.previewHotelCancellation': jinkoSchemaEntry(
		'bookings.previewHotelCancellation',
	),
	'bookings.priceExchange': jinkoSchemaEntry('bookings.priceExchange'),
	'bookings.shopExchange': jinkoSchemaEntry('bookings.shopExchange'),
	'cars.commitCancellation': jinkoSchemaEntry('cars.commitCancellation'),
	'cars.getCancellation': jinkoSchemaEntry('cars.getCancellation'),
	'cars.previewCancellation': jinkoSchemaEntry('cars.previewCancellation'),
	'cars.search': jinkoSchemaEntry('cars.search'),
	'demand.getAudienceTrend': jinkoSchemaEntry('demand.getAudienceTrend'),
	'demand.getDestinationTrend': jinkoSchemaEntry('demand.getDestinationTrend'),
	'demand.getMarketTrend': jinkoSchemaEntry('demand.getMarketTrend'),
	'demand.getTrend': jinkoSchemaEntry('demand.getTrend'),
	'demand.listAudiences': jinkoSchemaEntry('demand.listAudiences'),
	'demand.listDestinations': jinkoSchemaEntry('demand.listDestinations'),
	'demand.listMarkets': jinkoSchemaEntry('demand.listMarkets'),
	'discovery.cancelFlightAiSearch': jinkoSchemaEntry(
		'discovery.cancelFlightAiSearch',
	),
	'discovery.findDates': jinkoSchemaEntry('discovery.findDates'),
	'discovery.findDestinations': jinkoSchemaEntry('discovery.findDestinations'),
	'discovery.flightCalendar': jinkoSchemaEntry('discovery.flightCalendar'),
	'discovery.flightPriceAdvice': jinkoSchemaEntry(
		'discovery.flightPriceAdvice',
	),
	'discovery.flightSchedule': jinkoSchemaEntry('discovery.flightSchedule'),
	'discovery.getFlightAiSearch': jinkoSchemaEntry(
		'discovery.getFlightAiSearch',
	),
	'discovery.lowestFare': jinkoSchemaEntry('discovery.lowestFare'),
	'discovery.monitorPrice': jinkoSchemaEntry('discovery.monitorPrice'),
	'discovery.startFlightAiSearch': jinkoSchemaEntry(
		'discovery.startFlightAiSearch',
	),
	'hotels.cancelAiSearch': jinkoSchemaEntry('hotels.cancelAiSearch'),
	'hotels.get': jinkoSchemaEntry('hotels.get'),
	'hotels.getAiSearch': jinkoSchemaEntry('hotels.getAiSearch'),
	'hotels.getPriceGuarantee': jinkoSchemaEntry('hotels.getPriceGuarantee'),
	'hotels.listReviews': jinkoSchemaEntry('hotels.listReviews'),
	'hotels.requestPriceGuarantee': jinkoSchemaEntry(
		'hotels.requestPriceGuarantee',
	),
	'hotels.search': jinkoSchemaEntry('hotels.search'),
	'hotels.startAiSearch': jinkoSchemaEntry('hotels.startAiSearch'),
	'trips.checkout': jinkoSchemaEntry('trips.checkout'),
	'trips.get': jinkoSchemaEntry('trips.get'),
	'trips.getPaymentAttempt': jinkoSchemaEntry('trips.getPaymentAttempt'),
	'trips.listAncillaries': jinkoSchemaEntry('trips.listAncillaries'),
	'trips.searchFlights': jinkoSchemaEntry('trips.searchFlights'),
	'trips.selectAncillaries': jinkoSchemaEntry('trips.selectAncillaries'),
	'trips.update': jinkoSchemaEntry('trips.update'),
} satisfies RequiredPluginEndpointSchemas<typeof jinkoEndpointsNested>;

export const jinkoEndpointMeta = {
	'account.health': {
		riskLevel: 'read',
		description: 'Service health.',
	},
	'bookings.commitExchange': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Commit a flight exchange.',
	},
	'bookings.commitFlightRefund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Refund or void a booked flight (every ticket on the item) against a quote the customer accepted.',
	},
	'bookings.commitHotelCancellation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel a hotel booking against a quote the customer accepted.',
	},
	'bookings.get': {
		riskLevel: 'read',
		description:
			'Retrieve booked item IDs and per-item servicing eligibility using the Jinko booking reference.',
	},
	'bookings.getExchange': {
		riskLevel: 'read',
		description: 'Check the status of an exchange.',
	},
	'bookings.getFlightRefund': {
		riskLevel: 'read',
		description: 'Check how a flight refund or void ended.',
	},
	'bookings.getHotelCancellation': {
		riskLevel: 'read',
		description: 'Check how a hotel cancellation ended.',
	},
	'bookings.listAncillaries': {
		riskLevel: 'read',
		description:
			'List the seats, bags and special requests that can be added to a ticketed booking.',
	},
	'bookings.previewFlightRefund': {
		riskLevel: 'destructive',
		description:
			'Preview what cancelling a booked flight (every ticket on the item) would return to the customer.',
	},
	'bookings.previewHotelCancellation': {
		riskLevel: 'destructive',
		description: 'Preview what cancelling a hotel booking would cost.',
	},
	'bookings.priceExchange': {
		riskLevel: 'destructive',
		description: 'Price a specific exchange offer.',
	},
	'bookings.shopExchange': {
		riskLevel: 'destructive',
		description: 'Shop for flight exchange alternatives.',
	},
	'cars.commitCancellation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Commit the previous preview’s quote_id after customer authorization. Set manual_ok when the preview requires manual handling.',
	},
	'cars.getCancellation': {
		riskLevel: 'read',
		description: 'Check the status of a car rental cancellation.',
	},
	'cars.previewCancellation': {
		riskLevel: 'destructive',
		description: 'Preview the cost of cancelling a car rental booking.',
	},
	'cars.search': {
		riskLevel: 'read',
		description: 'Search live car rental offers.',
	},
	'demand.getAudienceTrend': {
		riskLevel: 'read',
		description: 'Demand time series per traveler-type segment.',
	},
	'demand.getDestinationTrend': {
		riskLevel: 'read',
		description: 'Demand time series for the top-N destinations.',
	},
	'demand.getMarketTrend': {
		riskLevel: 'read',
		description: 'Demand time series for the top-N source markets.',
	},
	'demand.getTrend': {
		riskLevel: 'read',
		description: 'Demand time series for explicit origin/destination pairs.',
	},
	'demand.listAudiences': {
		riskLevel: 'read',
		description: 'Rank traveler audiences for a destination.',
	},
	'demand.listDestinations': {
		riskLevel: 'read',
		description: 'Rank the top destinations by travel demand.',
	},
	'demand.listMarkets': {
		riskLevel: 'read',
		description: 'Rank origin markets feeding a destination.',
	},
	'discovery.cancelFlightAiSearch': {
		riskLevel: 'destructive',
		description: 'Cancel a flight AI search task.',
	},
	'discovery.findDates': {
		riskLevel: 'destructive',
		description: 'Best date options for a route.',
	},
	'discovery.findDestinations': {
		riskLevel: 'read',
		description:
			'Discover travel destinations accessible from your departure airports.',
	},
	'discovery.flightCalendar': {
		riskLevel: 'destructive',
		description:
			'Search flights between a known origin and destination for flexible dates.',
	},
	'discovery.flightPriceAdvice': {
		riskLevel: 'read',
		description: 'Accept a flight with its current price for price advice.',
	},
	'discovery.flightSchedule': {
		riskLevel: 'read',
		description:
			'Flights observed between two places on exact dates (no price).',
	},
	'discovery.getFlightAiSearch': {
		riskLevel: 'read',
		description: 'Read a flight AI search task.',
	},
	'discovery.lowestFare': {
		riskLevel: 'read',
		description: 'Cheapest fares for a fixed route + date.',
	},
	'discovery.monitorPrice': {
		riskLevel: 'destructive',
		description:
			'Monitor price for a specific origin, destination, and dates pair.',
	},
	'discovery.startFlightAiSearch': {
		riskLevel: 'destructive',
		description: 'Search flights from one sentence, with follow-ups.',
	},
	'hotels.cancelAiSearch': {
		riskLevel: 'destructive',
		description: 'Cancel a hotel AI search task.',
	},
	'hotels.get': {
		riskLevel: 'read',
		description:
			'Fetch rich metadata (gallery, facilities, policies, per-room details) for a single hotel.',
	},
	'hotels.getAiSearch': {
		riskLevel: 'read',
		description: 'Read a hotel AI search task.',
	},
	'hotels.getPriceGuarantee': {
		riskLevel: 'read',
		description: 'Best Price Guarantee: read the result of a request.',
	},
	'hotels.listReviews': {
		riskLevel: 'read',
		description: 'Guest review summary and recent reviews for a single hotel.',
	},
	'hotels.requestPriceGuarantee': {
		riskLevel: 'destructive',
		description:
			'Best Price Guarantee: ask for a hotel offer at a lower price found elsewhere.',
	},
	'hotels.search': {
		riskLevel: 'read',
		description: 'Search live hotel inventory and rates.',
	},
	'hotels.startAiSearch': {
		riskLevel: 'destructive',
		description: 'Search hotels from one sentence, with follow-ups.',
	},
	'trips.checkout': {
		riskLevel: 'destructive',
		description:
			'Create a hosted checkout link for the traveler to review and pay.',
	},
	'trips.get': {
		riskLevel: 'read',
		description: 'Fetch the full lifecycle state of a trip.',
	},
	'trips.getPaymentAttempt': {
		riskLevel: 'read',
		description: 'Read a payment attempt outcome.',
	},
	'trips.listAncillaries': {
		riskLevel: 'read',
		description: 'List purchasable ancillaries for a trip (no checkout).',
	},
	'trips.searchFlights': {
		riskLevel: 'destructive',
		description: 'Get live flight pricing.',
	},
	'trips.selectAncillaries': {
		riskLevel: 'write',
		description: 'Select ancillaries (baggage, seats, meals) for a trip item.',
	},
	'trips.update': {
		riskLevel: 'write',
		description:
			'Create and manage a trip: add or remove items and set travelers.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jinkoEndpointsNested>;
