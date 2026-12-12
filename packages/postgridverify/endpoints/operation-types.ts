// Generated from PostGridVerify's OpenAPI spec (https://github.com/postgrid/postgrid-node/tree/main/src/resources,
// fetched 2026-12-12); postgridverify-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type PostGridVerifyJsonValue =
	| null
	| boolean
	| number
	| string
	| PostGridVerifyJsonValue[]
	| { [key: string]: PostGridVerifyJsonValue | undefined };

export const POSTGRIDVERIFY_OPERATION_IDS = [
	'addresses.complete',
	'addresses.parse',
	'addresses.preview',
	'addresses.suggest',
	'addresses.verify',
	'addresses.verifyBatch',
	'bulkLists.get',
	'bulkLists.list',
	'bulkLists.upload',
	'international.complete',
	'international.preview',
	'international.verify',
	'international.verifyBatch',
	'postalCodes.listCities',
	'postalCodes.listZipCodes',
	'usage.get',
] as const;

export type PostGridVerifyOperationId =
	(typeof POSTGRIDVERIFY_OPERATION_IDS)[number];

export type PostGridVerifyAddressVerificationBatchVerificationParamsStandardFreeformAddressInputInput =
	{
		address: string;
	};

export type PostGridVerifyAddressVerificationBatchVerificationParamsStandardStructuredAddressInputInput =
	{
		address: PostGridVerifyAddressVerificationBatchVerificationParamsStandardStructuredAddressInputAddressInput;
	};

export type PostGridVerifyAddressVerificationBatchVerificationParamsStandardStructuredAddressInputAddressInput =
	{
		city: string;
		country: 'ca' | 'us';
		line1: string;
		postalOrZip: string;
		provinceOrState: string;
		line2?: string;
		recipient?: string;
	};

export type PostGridVerifyAddressVerificationSuggestAddressesParamsStandardStructuredAddressInputAddressInput =
	{
		city: string;
		country: 'ca' | 'us';
		line1: string;
		postalOrZip: string;
		provinceOrState: string;
		line2?: string;
		recipient?: string;
	};

export type PostGridVerifyAddressVerificationVerifyParamsStandardStructuredAddressInputAddressInput =
	{
		city: string;
		country: 'ca' | 'us';
		line1: string;
		postalOrZip: string;
		provinceOrState: string;
		line2?: string;
		recipient?: string;
	};

export type PostGridVerifyBulkVerificationUploadParamsMappingsInput = {
	line1: string;
	city?: string;
	country?: string;
	firstName?: string;
	fullName?: string;
	lastName?: string;
	line2?: string;
	postalOrZip?: string;
	provinceOrState?: string;
};

export type PostGridVerifyIntlAddressVerificationBatchVerificationParamsFreeformAddressInputInput =
	{
		address: string;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationParamsStructuredAddressInputInput =
	{
		address: PostGridVerifyIntlAddressVerificationBatchVerificationParamsStructuredAddressInputAddressInput;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationParamsStructuredAddressInputAddressInput =
	{
		country: string;
		line1: string;
		postalOrZip: string;
		provinceOrState: string;
		city?: string;
		line2?: string;
		line3?: string;
		line4?: string;
	};

export type PostGridVerifyIntlAddressVerificationVerifyParamsStructuredAddressInputAddressInput =
	{
		country: string;
		line1: string;
		postalOrZip: string;
		provinceOrState: string;
		city?: string;
		line2?: string;
		line3?: string;
		line4?: string;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponse = {
	data?:
		| (
				| PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItem
				| Array<PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1>
				| PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddress
		  )
		| null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItem =
	{
		address?: PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemAddress | null;
		errors?: PostGridVerifyErrors | null;
		geocodeResult?: PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemGeocodeResult | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemAddress =
	{
		address?: string | null;
		address2?: string | null;
		city?: string | null;
		country?: string | null;
		pc?: string | null;
		prov?: string | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemGeocodeResult =
	{
		accuracy?: number | null;
		accuracyType?: string | null;
		location?: PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemGeocodeResultLocation | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseCompletedAddressItemGeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddress =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		postalOrZip?: string | null;
		provinceOrState?: string | null;
		countryName?: string | null;
		details?: PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressDetails | null;
		errors?: PostGridVerifyErrors | null;
		firmName?: string | null;
		geocodeResult?: PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressGeocodeResult | null;
		line2?: string | null;
		provinceOrStateName?: string | null;
		status?: PostGridVerifyStatus | null;
		zipPlus4?: string | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressDetails =
	{
		boxID?: string | null;
		county?: string | null;
		countyNum?: string | null;
		deliveryInstallationAreaName?: string | null;
		deliveryInstallationQualifier?: string | null;
		deliveryInstallationType?: string | null;
		extraInfo?: string | null;
		postDirection?: string | null;
		preDirection?: string | null;
		residential?: boolean | null;
		ruralRouteNumber?: string | null;
		ruralRouteType?: string | null;
		streetDirection?: string | null;
		streetName?: string | null;
		streetNumber?: string | null;
		streetType?: string | null;
		suiteID?: string | null;
		suiteKey?: string | null;
		usCensusBlockNumber?: string | null;
		usCensusCMSA?: string | null;
		usCensusFIPS?: string | null;
		usCensusMA?: string | null;
		usCensusMSA?: string | null;
		usCensusPMSA?: string | null;
		usCensusTractNumber?: string | null;
		usCongressionalDistrictNumber?: string | null;
		usHasDaylightSavings?: boolean | null;
		usMailingCheckDigit?: string | null;
		usMailingsCarrierRoute?: string | null;
		usMailingsDefaultFlag?: boolean | null;
		usMailingsDeliveryPoint?: string | null;
		usMailingsDpvConfirmationIndicator?: string | null;
		usMailingsDpvCrmaIndicator?: string | null;
		usMailingsDpvFootnote1?: string | null;
		usMailingsDpvFootnote2?: string | null;
		usMailingsDpvFootnote3?: string | null;
		usMailingsElotAscDesc?: string | null;
		usMailingsElotSequenceNumber?: string | null;
		usMailingsEWSFlag?: string | null;
		usMailingsLACSFlag?: string | null;
		usMailingsLACSReturnCode?: string | null;
		usMailingsRecordTypeCode?: string | null;
		usMailingsSuiteLinkReturnCode?: string | null;
		usPostnetBarcode?: string | null;
		usStateLegislativeLower?: string | null;
		usStateLegislativeUpper?: string | null;
		usTimeZone?: string | null;
		vacant?: boolean | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressGeocodeResult =
	{
		accuracy?: number | null;
		accuracyType?: string | null;
		location?: PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressGeocodeResultLocation | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseStandardVerifiedAddressGeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1 =
	{
		address?: PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1Address | null;
		errors?: PostGridVerifyErrors | null;
		geocodeResult?: PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1GeocodeResult | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1Address =
	{
		address?: string | null;
		address2?: string | null;
		city?: string | null;
		country?: string | null;
		pc?: string | null;
		prov?: string | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1GeocodeResult =
	{
		accuracy?: number | null;
		accuracyType?: string | null;
		location?: PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1GeocodeResultLocation | null;
	};

export type PostGridVerifyAddressVerificationAutocompleteResponseUnionMember1GeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddressVerificationBatchVerificationResponse = {
	data?: PostGridVerifyAddressVerificationBatchVerificationResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationBatchVerificationResponseData = {
	results?: Array<PostGridVerifyAddressVerificationBatchVerificationResponseDataResult> | null;
};

export type PostGridVerifyAddressVerificationBatchVerificationResponseDataResult =
	{
		error?: string | null;
		verifiedAddress?: PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddress | null;
	};

export type PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddress =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		postalOrZip?: string | null;
		provinceOrState?: string | null;
		countryName?: string | null;
		details?: PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressDetails | null;
		errors?: PostGridVerifyErrors | null;
		firmName?: string | null;
		geocodeResult?: PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeocodeResult | null;
		line2?: string | null;
		provinceOrStateName?: string | null;
		status?: PostGridVerifyStatus | null;
		zipPlus4?: string | null;
	};

export type PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressDetails =
	{
		boxID?: string | null;
		county?: string | null;
		countyNum?: string | null;
		deliveryInstallationAreaName?: string | null;
		deliveryInstallationQualifier?: string | null;
		deliveryInstallationType?: string | null;
		extraInfo?: string | null;
		postDirection?: string | null;
		preDirection?: string | null;
		residential?: boolean | null;
		ruralRouteNumber?: string | null;
		ruralRouteType?: string | null;
		streetDirection?: string | null;
		streetName?: string | null;
		streetNumber?: string | null;
		streetType?: string | null;
		suiteID?: string | null;
		suiteKey?: string | null;
		usCensusBlockNumber?: string | null;
		usCensusCMSA?: string | null;
		usCensusFIPS?: string | null;
		usCensusMA?: string | null;
		usCensusMSA?: string | null;
		usCensusPMSA?: string | null;
		usCensusTractNumber?: string | null;
		usCongressionalDistrictNumber?: string | null;
		usHasDaylightSavings?: boolean | null;
		usMailingCheckDigit?: string | null;
		usMailingsCarrierRoute?: string | null;
		usMailingsDefaultFlag?: boolean | null;
		usMailingsDeliveryPoint?: string | null;
		usMailingsDpvConfirmationIndicator?: string | null;
		usMailingsDpvCrmaIndicator?: string | null;
		usMailingsDpvFootnote1?: string | null;
		usMailingsDpvFootnote2?: string | null;
		usMailingsDpvFootnote3?: string | null;
		usMailingsElotAscDesc?: string | null;
		usMailingsElotSequenceNumber?: string | null;
		usMailingsEWSFlag?: string | null;
		usMailingsLACSFlag?: string | null;
		usMailingsLACSReturnCode?: string | null;
		usMailingsRecordTypeCode?: string | null;
		usMailingsSuiteLinkReturnCode?: string | null;
		usPostnetBarcode?: string | null;
		usStateLegislativeLower?: string | null;
		usStateLegislativeUpper?: string | null;
		usTimeZone?: string | null;
		vacant?: boolean | null;
	};

export type PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeocodeResult =
	{
		accuracy?: number | null;
		accuracyType?: string | null;
		location?: PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeocodeResultLocation | null;
	};

export type PostGridVerifyAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddressVerificationGetAutocompletePreviewsResponse = {
	data?: Array<PostGridVerifyAddressVerificationGetAutocompletePreviewsResponseData> | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationGetAutocompletePreviewsResponseData =
	{
		preview?: PostGridVerifyAddressVerificationGetAutocompletePreviewsResponseDataPreview | null;
	};

export type PostGridVerifyAddressVerificationGetAutocompletePreviewsResponseDataPreview =
	{
		address?: string | null;
		city?: string | null;
		pc?: string | null;
		prov?: string | null;
	};

export type PostGridVerifyAddressVerificationGetLookupInfoResponse = {
	data?: PostGridVerifyAddressVerificationGetLookupInfoResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationGetLookupInfoResponseData = {
	freeLimit?: number | null;
	subscribed?: boolean | null;
	used?: number | null;
};

export type PostGridVerifyAddressVerificationLookupCityOrStateFromPostalOrZipCodeResponse =
	{
		data?: Array<PostGridVerifyAddressVerificationLookupCityOrStateFromPostalOrZipCodeResponseData> | null;
		message?: string | null;
		status?: string | null;
	};

export type PostGridVerifyAddressVerificationLookupCityOrStateFromPostalOrZipCodeResponseData =
	{
		city?: string | null;
		country?: string | null;
		provinceOrState?: string | null;
		county?: string | null;
		countyFIPS?: string | null;
		mailable?: boolean | null;
		preferredCity?: string | null;
		zipClass?: string | null;
	};

export type PostGridVerifyAddressVerificationLookupZipCodeFromCityOrStateResponse =
	{
		data?: PostGridVerifyAddressVerificationLookupZipCodeFromCityOrStateResponseData | null;
		message?: string | null;
		status?: string | null;
	};

export type PostGridVerifyAddressVerificationLookupZipCodeFromCityOrStateResponseData =
	{
		zipCodes?: Array<string> | null;
	};

export type PostGridVerifyAddressVerificationParseAnAddressResponse = {
	data?: PostGridVerifyAddressVerificationParseAnAddressResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationParseAnAddressResponseData = {
	category?: string | null;
	city?: string | null;
	cityDistrict?: string | null;
	country?: string | null;
	house?: string | null;
	houseNumber?: string | null;
	island?: string | null;
	level?: string | null;
	near?: string | null;
	poBox?: string | null;
	postcode?: string | null;
	road?: string | null;
	state?: string | null;
	stateDistrict?: string | null;
	suburb?: string | null;
	unit?: string | null;
};

export type PostGridVerifyAddressVerificationSuggestAddressesResponse = {
	data?: Array<PostGridVerifyAddressVerificationSuggestAddressesResponseData> | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationSuggestAddressesResponseData = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	postalOrZip?: string | null;
	provinceOrState?: string | null;
	countryName?: string | null;
	details?: PostGridVerifyAddressVerificationSuggestAddressesResponseDataDetails | null;
	errors?: PostGridVerifyErrors | null;
	firmName?: string | null;
	geocodeResult?: PostGridVerifyAddressVerificationSuggestAddressesResponseDataGeocodeResult | null;
	line2?: string | null;
	provinceOrStateName?: string | null;
	status?: PostGridVerifyStatus | null;
	zipPlus4?: string | null;
};

export type PostGridVerifyAddressVerificationSuggestAddressesResponseDataDetails =
	{
		boxID?: string | null;
		county?: string | null;
		countyNum?: string | null;
		deliveryInstallationAreaName?: string | null;
		deliveryInstallationQualifier?: string | null;
		deliveryInstallationType?: string | null;
		extraInfo?: string | null;
		postDirection?: string | null;
		preDirection?: string | null;
		residential?: boolean | null;
		ruralRouteNumber?: string | null;
		ruralRouteType?: string | null;
		streetDirection?: string | null;
		streetName?: string | null;
		streetNumber?: string | null;
		streetType?: string | null;
		suiteID?: string | null;
		suiteKey?: string | null;
		usCensusBlockNumber?: string | null;
		usCensusCMSA?: string | null;
		usCensusFIPS?: string | null;
		usCensusMA?: string | null;
		usCensusMSA?: string | null;
		usCensusPMSA?: string | null;
		usCensusTractNumber?: string | null;
		usCongressionalDistrictNumber?: string | null;
		usHasDaylightSavings?: boolean | null;
		usMailingCheckDigit?: string | null;
		usMailingsCarrierRoute?: string | null;
		usMailingsDefaultFlag?: boolean | null;
		usMailingsDeliveryPoint?: string | null;
		usMailingsDpvConfirmationIndicator?: string | null;
		usMailingsDpvCrmaIndicator?: string | null;
		usMailingsDpvFootnote1?: string | null;
		usMailingsDpvFootnote2?: string | null;
		usMailingsDpvFootnote3?: string | null;
		usMailingsElotAscDesc?: string | null;
		usMailingsElotSequenceNumber?: string | null;
		usMailingsEWSFlag?: string | null;
		usMailingsLACSFlag?: string | null;
		usMailingsLACSReturnCode?: string | null;
		usMailingsRecordTypeCode?: string | null;
		usMailingsSuiteLinkReturnCode?: string | null;
		usPostnetBarcode?: string | null;
		usStateLegislativeLower?: string | null;
		usStateLegislativeUpper?: string | null;
		usTimeZone?: string | null;
		vacant?: boolean | null;
	};

export type PostGridVerifyAddressVerificationSuggestAddressesResponseDataGeocodeResult =
	{
		accuracy?: number | null;
		accuracyType?: string | null;
		location?: PostGridVerifyAddressVerificationSuggestAddressesResponseDataGeocodeResultLocation | null;
	};

export type PostGridVerifyAddressVerificationSuggestAddressesResponseDataGeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddressVerificationVerifyResponse = {
	data?: PostGridVerifyAddressVerificationVerifyResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyAddressVerificationVerifyResponseData = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	postalOrZip?: string | null;
	provinceOrState?: string | null;
	countryName?: string | null;
	details?: PostGridVerifyAddressVerificationVerifyResponseDataDetails | null;
	errors?: PostGridVerifyErrors | null;
	firmName?: string | null;
	geocodeResult?: PostGridVerifyAddressVerificationVerifyResponseDataGeocodeResult | null;
	line2?: string | null;
	provinceOrStateName?: string | null;
	status?: PostGridVerifyStatus | null;
	zipPlus4?: string | null;
};

export type PostGridVerifyAddressVerificationVerifyResponseDataDetails = {
	boxID?: string | null;
	county?: string | null;
	countyNum?: string | null;
	deliveryInstallationAreaName?: string | null;
	deliveryInstallationQualifier?: string | null;
	deliveryInstallationType?: string | null;
	extraInfo?: string | null;
	postDirection?: string | null;
	preDirection?: string | null;
	residential?: boolean | null;
	ruralRouteNumber?: string | null;
	ruralRouteType?: string | null;
	streetDirection?: string | null;
	streetName?: string | null;
	streetNumber?: string | null;
	streetType?: string | null;
	suiteID?: string | null;
	suiteKey?: string | null;
	usCensusBlockNumber?: string | null;
	usCensusCMSA?: string | null;
	usCensusFIPS?: string | null;
	usCensusMA?: string | null;
	usCensusMSA?: string | null;
	usCensusPMSA?: string | null;
	usCensusTractNumber?: string | null;
	usCongressionalDistrictNumber?: string | null;
	usHasDaylightSavings?: boolean | null;
	usMailingCheckDigit?: string | null;
	usMailingsCarrierRoute?: string | null;
	usMailingsDefaultFlag?: boolean | null;
	usMailingsDeliveryPoint?: string | null;
	usMailingsDpvConfirmationIndicator?: string | null;
	usMailingsDpvCrmaIndicator?: string | null;
	usMailingsDpvFootnote1?: string | null;
	usMailingsDpvFootnote2?: string | null;
	usMailingsDpvFootnote3?: string | null;
	usMailingsElotAscDesc?: string | null;
	usMailingsElotSequenceNumber?: string | null;
	usMailingsEWSFlag?: string | null;
	usMailingsLACSFlag?: string | null;
	usMailingsLACSReturnCode?: string | null;
	usMailingsRecordTypeCode?: string | null;
	usMailingsSuiteLinkReturnCode?: string | null;
	usPostnetBarcode?: string | null;
	usStateLegislativeLower?: string | null;
	usStateLegislativeUpper?: string | null;
	usTimeZone?: string | null;
	vacant?: boolean | null;
};

export type PostGridVerifyAddressVerificationVerifyResponseDataGeocodeResult = {
	accuracy?: number | null;
	accuracyType?: string | null;
	location?: PostGridVerifyAddressVerificationVerifyResponseDataGeocodeResultLocation | null;
};

export type PostGridVerifyAddressVerificationVerifyResponseDataGeocodeResultLocation =
	{
		lat?: number | null;
		lng?: number | null;
	};

export type PostGridVerifyAddverList = {
	id?: string | null;
	cost?: number | null;
	count?: number | null;
	createdAt?: string | null;
	mappings?: PostGridVerifyAddverListMappings | null;
	name?: string | null;
	organization?: string | null;
	status?: string | null;
	updatedAt?: string | null;
	useGeocode?: boolean | null;
	useIntlVerification?: boolean | null;
	useProperCase?: boolean | null;
	user?: string | null;
	defaultCountry?: string | null;
	metadata?: PostGridVerifyAddverListMetadata | null;
	numInvalidRows?: number | null;
	runCCOA?: boolean | null;
	runNCOA?: boolean | null;
	/** The processed CSV is available in the PostGrid dashboard. */
	resultAvailable?: boolean | null;
};

export type PostGridVerifyAddverListMappings = {
	line1?: string | null;
	city?: string | null;
	country?: string | null;
	firstName?: string | null;
	fullName?: string | null;
	lastName?: string | null;
	line2?: string | null;
	postalOrZip?: string | null;
	provinceOrState?: string | null;
};

export type PostGridVerifyAddverListMetadata = {
	statusCount?: PostGridVerifyAddverListMetadataStatusCount | null;
};

export type PostGridVerifyAddverListMetadataStatusCount = {
	corrected?: number | null;
	failed?: number | null;
	verified?: number | null;
};

export type PostGridVerifyBulkVerificationListResponse = {
	data?: PostGridVerifyBulkVerificationListResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyBulkVerificationListResponseData = {
	count?: number | null;
	data?: Array<PostGridVerifyAddverList> | null;
};

export type PostGridVerifyBulkVerificationRetrieveResponse = {
	data?: PostGridVerifyAddverList | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyBulkVerificationUploadResponse = {
	data?: PostGridVerifyAddverList | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyErrors = {
	city?: Array<string> | null;
	generic?: Array<string> | null;
	line1?: Array<string> | null;
	line2?: Array<string> | null;
	postalOrZip?: Array<string> | null;
	provinceOrState?: Array<string> | null;
};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponse = {
	data?:
		| (
				| PostGridVerifyIntlAddressVerificationAutocompleteResponseIntlAddressCompletion
				| PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddress
		  )
		| null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponseIntlAddressCompletion =
	{
		building?: string | null;
		city?: string | null;
		company?: string | null;
		country?: string | null;
		countryCode?: string | null;
		department?: string | null;
		error?: string | null;
		formattedAddress?: string | null;
		line1?: string | null;
		line2?: string | null;
		line3?: string | null;
		line4?: string | null;
		postalOrZip?: string | null;
		provinceCode?: string | null;
		provinceOrState?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddress =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		postalOrZip?: string | null;
		provinceOrState?: string | null;
		countryName?: string | null;
		details?: PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressDetails | null;
		errors?: PostGridVerifyErrors | null;
		firmName?: string | null;
		formattedAddress?: string | null;
		geoData?: PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressGeoData | null;
		line2?: string | null;
		line3?: string | null;
		status?: PostGridVerifyStatus | null;
		summary?: PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressSummary | null;
		zipPlus4?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressDetails =
	{
		building?: string | null;
		buildingType?: string | null;
		cityName?: string | null;
		citySecondary?: string | null;
		cityType?: string | null;
		deliveryAddress?: string | null;
		dependentLocality?: string | null;
		doubleDependentLocality?: string | null;
		organization?: string | null;
		postalOrZipPrimary?: string | null;
		postalOrZipSecondary?: string | null;
		postBox?: string | null;
		premise?: string | null;
		premiseNumber?: string | null;
		premiseSecondary?: string | null;
		premiseType?: string | null;
		provinceOrStateName?: string | null;
		provinceOrStateType?: string | null;
		street?: string | null;
		streetPostDirection?: string | null;
		streetPreDirection?: string | null;
		streetType?: string | null;
		subAdministrativeArea?: string | null;
		subBuilding?: string | null;
		SubBuildingFloor?: string | null;
		subBuildingNumber?: string | null;
		subBuildingType?: string | null;
		subStreet?: string | null;
		subStreetPostDirection?: string | null;
		subStreetPreDirection?: string | null;
		subStreetType?: string | null;
		superAdministrativeArea?: string | null;
		telephone?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressGeoData =
	{
		geoAccuracy?: string | null;
		latitude?: string | null;
		longitude?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationAutocompleteResponseVerifiedAddressSummary =
	{
		contextIdentificationMatchLevel?: string | null;
		lexiconIdentificationMatchLevel?: string | null;
		matchScore?: number | null;
		message?: string | null;
		parsingStatus?: string | null;
		postCodeStatus?: string | null;
		postProcessedVerificationMatchLevel?: string | null;
		preProcessedVerificationMatchLevel?: string | null;
		verificationStatus?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponse = {
	data?: PostGridVerifyIntlAddressVerificationBatchVerificationResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseData =
	{
		results?: Array<PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResult> | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResult =
	{
		error?: string | null;
		verifiedAddress?: PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddress | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddress =
	{
		city?: string | null;
		country?: string | null;
		line1?: string | null;
		postalOrZip?: string | null;
		provinceOrState?: string | null;
		countryName?: string | null;
		details?: PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressDetails | null;
		errors?: PostGridVerifyErrors | null;
		firmName?: string | null;
		formattedAddress?: string | null;
		geoData?: PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeoData | null;
		line2?: string | null;
		line3?: string | null;
		status?: PostGridVerifyStatus | null;
		summary?: PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressSummary | null;
		zipPlus4?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressDetails =
	{
		building?: string | null;
		buildingType?: string | null;
		cityName?: string | null;
		citySecondary?: string | null;
		cityType?: string | null;
		deliveryAddress?: string | null;
		dependentLocality?: string | null;
		doubleDependentLocality?: string | null;
		organization?: string | null;
		postalOrZipPrimary?: string | null;
		postalOrZipSecondary?: string | null;
		postBox?: string | null;
		premise?: string | null;
		premiseNumber?: string | null;
		premiseSecondary?: string | null;
		premiseType?: string | null;
		provinceOrStateName?: string | null;
		provinceOrStateType?: string | null;
		street?: string | null;
		streetPostDirection?: string | null;
		streetPreDirection?: string | null;
		streetType?: string | null;
		subAdministrativeArea?: string | null;
		subBuilding?: string | null;
		SubBuildingFloor?: string | null;
		subBuildingNumber?: string | null;
		subBuildingType?: string | null;
		subStreet?: string | null;
		subStreetPostDirection?: string | null;
		subStreetPreDirection?: string | null;
		subStreetType?: string | null;
		superAdministrativeArea?: string | null;
		telephone?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressGeoData =
	{
		geoAccuracy?: string | null;
		latitude?: string | null;
		longitude?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationBatchVerificationResponseDataResultVerifiedAddressSummary =
	{
		contextIdentificationMatchLevel?: string | null;
		lexiconIdentificationMatchLevel?: string | null;
		matchScore?: number | null;
		message?: string | null;
		parsingStatus?: string | null;
		postCodeStatus?: string | null;
		postProcessedVerificationMatchLevel?: string | null;
		preProcessedVerificationMatchLevel?: string | null;
		verificationStatus?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationGetAutocompletePreviewsResponse =
	{
		data?: Array<PostGridVerifyIntlAddressVerificationGetAutocompletePreviewsResponseData> | null;
		message?: string | null;
		status?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationGetAutocompletePreviewsResponseData =
	{
		id?: string | null;
		description?: string | null;
		error?: string | null;
		highlight?: string | null;
		text?: string | null;
		type?: string | null;
	};

export type PostGridVerifyIntlAddressVerificationVerifyResponse = {
	data?: PostGridVerifyIntlAddressVerificationVerifyResponseData | null;
	message?: string | null;
	status?: string | null;
};

export type PostGridVerifyIntlAddressVerificationVerifyResponseData = {
	city?: string | null;
	country?: string | null;
	line1?: string | null;
	postalOrZip?: string | null;
	provinceOrState?: string | null;
	countryName?: string | null;
	details?: PostGridVerifyIntlAddressVerificationVerifyResponseDataDetails | null;
	errors?: PostGridVerifyErrors | null;
	firmName?: string | null;
	formattedAddress?: string | null;
	geoData?: PostGridVerifyIntlAddressVerificationVerifyResponseDataGeoData | null;
	line2?: string | null;
	line3?: string | null;
	status?: PostGridVerifyStatus | null;
	summary?: PostGridVerifyIntlAddressVerificationVerifyResponseDataSummary | null;
	zipPlus4?: string | null;
};

export type PostGridVerifyIntlAddressVerificationVerifyResponseDataDetails = {
	building?: string | null;
	buildingType?: string | null;
	cityName?: string | null;
	citySecondary?: string | null;
	cityType?: string | null;
	deliveryAddress?: string | null;
	dependentLocality?: string | null;
	doubleDependentLocality?: string | null;
	organization?: string | null;
	postalOrZipPrimary?: string | null;
	postalOrZipSecondary?: string | null;
	postBox?: string | null;
	premise?: string | null;
	premiseNumber?: string | null;
	premiseSecondary?: string | null;
	premiseType?: string | null;
	provinceOrStateName?: string | null;
	provinceOrStateType?: string | null;
	street?: string | null;
	streetPostDirection?: string | null;
	streetPreDirection?: string | null;
	streetType?: string | null;
	subAdministrativeArea?: string | null;
	subBuilding?: string | null;
	SubBuildingFloor?: string | null;
	subBuildingNumber?: string | null;
	subBuildingType?: string | null;
	subStreet?: string | null;
	subStreetPostDirection?: string | null;
	subStreetPreDirection?: string | null;
	subStreetType?: string | null;
	superAdministrativeArea?: string | null;
	telephone?: string | null;
};

export type PostGridVerifyIntlAddressVerificationVerifyResponseDataGeoData = {
	geoAccuracy?: string | null;
	latitude?: string | null;
	longitude?: string | null;
};

export type PostGridVerifyIntlAddressVerificationVerifyResponseDataSummary = {
	contextIdentificationMatchLevel?: string | null;
	lexiconIdentificationMatchLevel?: string | null;
	matchScore?: number | null;
	message?: string | null;
	parsingStatus?: string | null;
	postCodeStatus?: string | null;
	postProcessedVerificationMatchLevel?: string | null;
	preProcessedVerificationMatchLevel?: string | null;
	verificationStatus?: string | null;
};

export type PostGridVerifyStatus = string;

export type PostGridVerifyOperationInputs = {
	'addresses.complete': {
		filterExact?: boolean;
		geocode?: boolean;
		includeDetails?: boolean;
		index?: number;
		limit?: number;
		properCase?: boolean;
		verifiedOnly?: boolean;
		verify?: boolean;
		partialStreet: string;
		cityFilter?: string;
		countryFilter?: string;
		pcFilter?: string;
		stateFilter?: string;
		bodyVerifiedOnly?: boolean;
	};
	'addresses.parse': {
		address: string;
	};
	'addresses.preview': {
		partialStreet: string;
		cityFilter?: string;
		countryFilter?: string;
		filterExact?: boolean;
		limit?: number;
		pcFilter?: string;
		properCase?: boolean;
		provInsteadOfPC?: boolean;
		stateFilter?: string;
		verifiedOnly?: boolean;
	};
	'addresses.suggest': {
		geocode?: boolean;
		includeDetails?: boolean;
		properCase?: boolean;
		address:
			| string
			| PostGridVerifyAddressVerificationSuggestAddressesParamsStandardStructuredAddressInputAddressInput;
	};
	'addresses.verify': {
		geocode?: boolean;
		includeDetails?: boolean;
		properCase?: boolean;
		address:
			| string
			| PostGridVerifyAddressVerificationVerifyParamsStandardStructuredAddressInputAddressInput;
	};
	'addresses.verifyBatch': {
		geocode?: boolean;
		includeDetails?: boolean;
		properCase?: boolean;
		addresses: Array<
			| PostGridVerifyAddressVerificationBatchVerificationParamsStandardFreeformAddressInputInput
			| PostGridVerifyAddressVerificationBatchVerificationParamsStandardStructuredAddressInputInput
		>;
	};
	'bulkLists.get': {
		id: string;
	};
	'bulkLists.list': {
		limit?: number;
		skip?: number;
	};
	'bulkLists.upload': {
		file: FileInput;
		mappings: PostGridVerifyBulkVerificationUploadParamsMappingsInput;
		name: string;
		defaultCountry?: string;
		runCCOA?: boolean;
		runNCOA?: boolean;
		useGeocode?: boolean;
		useIntlVerification?: boolean;
		useProperCase?: boolean;
	};
	'international.complete': {
		includeDetails?: boolean;
		properCase?: boolean;
		useEnhancedChinaDataset?: boolean;
		verify?: boolean;
		id: string;
	};
	'international.preview': {
		advanced?: boolean;
		cityFilter?: string;
		container?: string;
		countriesFilter?: string;
		disableIPBiasing?: boolean;
		language?: string;
		limit?: number;
		partialStreet?: string;
		postalOrZipFilter?: string;
		standardFallback?: boolean;
		streetFilter?: string;
		useEnhancedChinaDataset?: boolean;
	};
	'international.verify': {
		geoData?: boolean;
		includeDetails?: boolean;
		properCase?: boolean;
		address:
			| PostGridVerifyIntlAddressVerificationVerifyParamsStructuredAddressInputAddressInput
			| string;
	};
	'international.verifyBatch': {
		geoData?: boolean;
		includeDetails?: boolean;
		properCase?: boolean;
		useEnhancedChinaDataset?: boolean;
		addresses: Array<
			| PostGridVerifyIntlAddressVerificationBatchVerificationParamsStructuredAddressInputInput
			| PostGridVerifyIntlAddressVerificationBatchVerificationParamsFreeformAddressInputInput
		>;
	};
	'postalCodes.listCities': {
		postalOrZip: string;
	};
	'postalCodes.listZipCodes': {
		city: string;
		countryCode: string;
		state: string;
	};
	'usage.get': Record<string, never>;
};

export type PostGridVerifyOperationOutputs = {
	'addresses.complete': PostGridVerifyAddressVerificationAutocompleteResponse;
	'addresses.parse': PostGridVerifyAddressVerificationParseAnAddressResponse;
	'addresses.preview': PostGridVerifyAddressVerificationGetAutocompletePreviewsResponse;
	'addresses.suggest': PostGridVerifyAddressVerificationSuggestAddressesResponse;
	'addresses.verify': PostGridVerifyAddressVerificationVerifyResponse;
	'addresses.verifyBatch': PostGridVerifyAddressVerificationBatchVerificationResponse;
	'bulkLists.get': PostGridVerifyBulkVerificationRetrieveResponse;
	'bulkLists.list': PostGridVerifyBulkVerificationListResponse;
	'bulkLists.upload': PostGridVerifyBulkVerificationUploadResponse;
	'international.complete': PostGridVerifyIntlAddressVerificationAutocompleteResponse;
	'international.preview': PostGridVerifyIntlAddressVerificationGetAutocompletePreviewsResponse;
	'international.verify': PostGridVerifyIntlAddressVerificationVerifyResponse;
	'international.verifyBatch': PostGridVerifyIntlAddressVerificationBatchVerificationResponse;
	'postalCodes.listCities': PostGridVerifyAddressVerificationLookupCityOrStateFromPostalOrZipCodeResponse;
	'postalCodes.listZipCodes': PostGridVerifyAddressVerificationLookupZipCodeFromCityOrStateResponse;
	'usage.get': PostGridVerifyAddressVerificationGetLookupInfoResponse;
};
