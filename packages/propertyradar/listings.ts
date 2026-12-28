/** Listing data can come from an MLS, and PropertyRadar's agreement keeps that away from AI. It does not say which fields do, so all of them are left out. */
const LISTING = [
	'isListedForSale',
	'isListedForSaleByOwner',
	'isExpiredListing',
	'wasListed',
	'ListedOn',
	'ListingPrice',
	'ListingPricePerSqFt',
	'ListingDate',
	'ListingStatus',
	'ListingStatusDate',
	'ListingType',
	'DaysOnMarket',
	'LikelyListingScore',
	'CompsListingsForSale',
];
/** The estimated value and what is calculated from it. */
const VALUE = [
	'AVM',
	'AVMPerSqFt',
	'AVMAsOf',
	'AVMReliability',
	'ValuePerSF',
	'AssessedValueDividedByAVM',
	'OpeningBidDividedByAVM',
	'OpeningBidDiscountToAVMPercent',
	'PublishedBidDiscountToAVMPercent',
	'WinningBidDiscountToAVMPercent',
	'AvailableEquity',
	'EquityPercent',
	'EquityBand',
	'isHighEquity',
	'isUnderwater',
	'CLTV',
];
/** The fieldset Overview without either. */
const PLAIN = [
	'AssessedValue',
	'TotalLoanBalance',
	'RadarID',
	'PType',
	'AdvancedPropertyType',
	'Address',
	'City',
	'State',
	'ZipFive',
	'Latitude',
	'Longitude',
	'inTaxDelinquency',
	'StatusLevel',
	'InterestLevel',
	'YearBuilt',
	'Beds',
	'Baths',
	'SqFt',
	'LotSize',
	'LotSizeAcres',
	'isSiteVacant',
	'inForeclosure',
	'isSameMailingOrExempt',
	'isSameMailing',
	'isNotSameMailingOrExempt',
	'isFreeAndClear',
	'isRecentSale',
	'isRecentFlip',
	'isCashBuyer',
	'isDeceasedProperty',
	'LastTransferValue',
	'LastTransferRecDate',
	'inDivorce',
	'inBankruptcyProperty',
	'PropertyHasOpenPersonLiens',
	'PropertyHasOpenLiens',
	'isPreforeclosure',
	'isAuction',
	'isBankOwned',
	'DistressScore',
	'hasRecentEviction',
	'inProbateProperty',
];
/** Fieldsets that hold listing fields next to others. */
const MIXED = [
	'Grid',
	'GridOptional',
	'Card',
	'Mobile',
	'Overview',
	'LimitedREI',
];
/** The listing fields a request can leave out by name. */
const MINUS = [
	'-isListedForSale',
	'-isListedForSaleByOwner',
	'-isExpiredListing',
	'-ListingPrice',
	'-ListingPricePerSqFt',
	'-ListingDate',
	'-DaysOnMarket',
	'-LikelyListingScore',
	'-CompsListingsForSale',
];

/** What to ask for, so that no listing is sent in the first place. */
export function plainFields(asked: readonly string[] | undefined) {
	if (!asked) return PLAIN;
	return asked.some((name) => MIXED.includes(name))
		? [...asked, ...MINUS]
		: asked;
}

/** A reply without listings, and with only the estimates that were asked for by name. true keeps them all. */
// Replies have passed no schema yet, so anything can come in.
export function withoutListings(
	value: unknown,
	estimates: true | readonly string[],
): unknown {
	if (Array.isArray(value))
		return value.map((item) => withoutListings(item, estimates));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!LISTING.includes(name) &&
					(estimates === true ||
						estimates.includes(name) ||
						!VALUE.includes(name)),
			)
			.map(([name, item]) => [name, withoutListings(item, estimates)]),
	);
}
