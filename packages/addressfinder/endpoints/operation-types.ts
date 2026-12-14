// Generated from Addressfinder's OpenAPI spec (https://addressfinder.com/au/docs/assets/files/api-174237973efe0029adf9ef3d0a75868d.yaml,
// fetched 2026-12-08); addressfinder-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AddressfinderJsonValue =
	| null
	| boolean
	| number
	| string
	| AddressfinderJsonValue[]
	| { [key: string]: AddressfinderJsonValue | undefined };

export const ADDRESSFINDER_OPERATION_IDS = [
	'auAddresses.autocomplete',
	'auAddresses.get',
	'auAddresses.verify',
	'auLocations.autocomplete',
	'auLocations.get',
	'emails.verify',
	'internationalAddresses.autocomplete',
	'internationalAddresses.get',
	'nzAddresses.autocomplete',
	'nzAddresses.get',
	'nzAddresses.reverseGeocode',
	'nzAddresses.verify',
	'nzLocations.autocomplete',
	'nzLocations.get',
	'nzPointsOfInterest.autocomplete',
	'nzPointsOfInterest.get',
	'phones.verify',
] as const;

export type AddressfinderOperationId =
	(typeof ADDRESSFINDER_OPERATION_IDS)[number];

/** The API response will contain all the addresses and associated IDs (pxid) in the format requested in the API request. */
export type AddressfinderAUAddressAutocomplete = {
	/** Full address string. */
	full_address?: string | null;
	/** The unique address identifier. This ID will change following a data refresh. */
	id?: string | null;
	/** The ID of the canonical or official address associated with this search result. Note The ID and Canonical Address ID will be identical when the search result is canonical. */
	canonical_address_id?: string | null;
	/** When highlighting is enabled, contains the full address string with highlighted matching terms. */
	highlighted_full_address?: string | null;
};

/** All the addresses and associated IDs (pxid) in the format requested in the API request. */
export type AddressfinderAUAddressMetadata = {
	/** Full address string. */
	full_address?: string | null;
	/** The unique address identifier. This ID will change following a data refresh. */
	id?: string | null;
	/** The canonical or official full address string associated with this address. Can differ from the full_address in either street number, locality name or state name. */
	canonical_address?: string | null;
	/** The ID of the canonical or official address associated with this search result. Note The ID and Canonical Address ID will be identical when the search result is canonical. */
	canonical_address_id?: string | null;
	/** Latitude coordinate (in WGS84 format) from the G-NAF dataset, or PAF dataset (for PAF-only addresses). */
	latitude?: string | null;
	/** Longitude coordinate (in WGS84 format) from the G-NAF dataset, or PAF dataset (for PAF-only addresses). */
	longitude?: string | null;
	/** Identifies a specific lot on a site. Can be an alpha, number or a combination. */
	lot_identifier?: string | null;
	/** The number portion of a PO Box address */
	box_identifier?: string | null;
	/** The type portion of a PO Box address, including `PO Box`, `Locked Bag`, `GPO Box`, `CMB`, `RMS`, `Care PO`, `MS`, `RSD`, `Parcel Locker` and `Parcel Collect` */
	box_type?: string | null;
	/** Holds the address element that identifies the name of a site or building. */
	site_name?: string | null;
	/** Describes the level type within a multi-level building. */
	level_type?: string | null;
	/** Identifies a specific level within a multi-level building. Can be an alpha, number or a combination. */
	level_number?: string | null;
	/** Describes the category of a sub-dwelling. */
	unit_type?: string | null;
	/** Identifies a specific sub-dwelling. Can be an alpha, number or a combination. */
	unit_identifier?: string | null;
	/** The number of the building on the street. */
	street_number_1?: string | null;
	/** Holds the upper bound when this is a ranged address. For single number addresses this field is `null` */
	street_number_2?: string | null;
	/** Holds the full name of the street. This attribute is a composite of the street name, the street type, and the street suffix if present. */
	street?: string | null;
	/** Holds the name of the street. Note This attribute does not include the street type or suffix. */
	street_name?: string | null;
	/** The type of street. */
	street_type?: string | null;
	/** The suffix of the street. Typically contains a compass direction. */
	street_suffix?: string | null;
	/** A combination of the first and second lines of the non-locality/state/postcode portion of the address. */
	address_line_combined?: string | null;
	/** The locality/suburb of this address. */
	locality_name?: string | null;
	/** The Australian state or territory where the address is located. */
	state_territory?: string | null;
	/** Holds the four digit postcode. */
	postcode?: string | null;
	/** First line of the non-locality/state/postcode portion of the address */
	address_line_1?: string | null;
	/** Second line of the non-locality/state/postcode portion of the address. This will be `null` for addresses without a unit/level/etc number. */
	address_line_2?: string | null;
	/** Indicates if the request was successful or not. */
	success?: boolean | null;
	/** Australia Post delivery point identifier. Only returned on canonical addresses from Australia Post when parameter `paf=1` supplied. */
	dpid?: string | null;
	/** The unique persistent identifier of the G-NAF address. Only returned when parameter `gnaf=1` supplied. */
	gnaf_id?: string | null;
	/** Government legal property description. Only returned when parameter `gnaf=1` supplied. */
	legal_parcel_id?: string | null;
	/** The meshblock identifier in which the address is located. These values are provided by the Australian Bureau of Statistics and are updated for each census. The format is `MB`, followed by a 2 digit year identifier, followed by the 11 digit meshblock identifier. Use the `census` parameter to… */
	meshblock?: string | null;
	/** The statistical area (SA1) identifier in which the address is located. These values are provided by the Australian Bureau of Statistics and are updated for each census. Use the `census` parameter to select from either the `2016` and `2021` census. Defaults to `2016` if not provided. Only… */
	sa1_id?: string | null;
	/** The statistical area (SA2) identifier in which the address is located. These values are provided by the Australian Bureau of Statistics and are updated for each census. Use the `census` parameter to select from either the `2016` and `2021` census. Defaults to `2016` if not provided. Only… */
	sa2_id?: string | null;
	/** The name of the Local Government Area in which the address is located.<br />**The `source` must be set to `gnaf`.** */
	lga_name?: string | null;
	/** The code relating to the type (or status) of the Local Government Area (Area `A`, Aboriginal Council `AC`, Borough `B`, City `C`, District Council `DC`, Municipality / Municipal Council `M`, Regional Council `R` or `RegC`, Rural City `RC`, Shire `S`, and Town `T`).<br />**The `source` must be… */
	lga_type_code?: string | null;
};

/** All the addresses metadata associated in the format requested in the API request. */
export type AddressfinderAUAddressVerification = {
	/** Indicates if the address has been matched or not. */
	matched?: boolean | null;
	/** Indicates if the request was successful or not. */
	success?: boolean | null;
	/** description text */
	address?: {
		/** The unique address identifier. This ID will change following a data refresh. */
		id?: string | null;
		/** Full address string. */
		full_address?: string | null;
		/** First line of the non-locality/state/postcode portion of the address. */
		address_line_1?: string | null;
		/** Second line of the non-locality/state/postcode portion of the address. This will be null for addresses without a unit/level/etc number. */
		address_line_2?: string | null;
		/** A combination of the first and second lines of the non-locality/state/postcode portion of the address. */
		address_line_combined?: string | null;
		/** The locality/suburb of this address. */
		locality_name?: string | null;
		/** The Australian state or territory where the address is located. */
		state_territory?: string | null;
		/** Holds the four digit postcode. */
		postcode?: string | null;
		/** Latitude coordinate (in WGS84 format). */
		latitude?: string | null;
		/** Longitude coordinate (in WGS84 format). */
		longitude?: string | null;
		/** Identifies a specific box. Can be an alpha, number or a combination. */
		box_identifier?: string | null;
		/** Describes the type of box. */
		box_type?: string | null;
		/** The number of the building on the street. */
		street_number_1?: string | null;
		/** Holds the upper bound when this is a ranged address. For single number addresses this field is `null` */
		street_number_2?: string | null;
		/** Identifies a specific sub-dwelling. Can be an alpha, number or a combination. */
		unit_identifier?: string | null;
		/** Describes the category of a sub-dwelling. */
		unit_type?: string | null;
		/** Identifies a specific level within a multi-level building. Can be an alpha, number or a combination. */
		level_number?: string | null;
		/** Describes the level type within a multi-level building. */
		level_type?: string | null;
		/** Identifies a specific lot on a site. Can be an alpha, number or a combination. */
		lot_identifier?: string | null;
		/** Holds the address element that identifies the name of a site or building. */
		site_name?: string | null;
		/** Holds the name of the street. */
		street_name?: string | null;
		/** The type of street. */
		street_type?: string | null;
		/** The suffix of the street. Typically contains a compass direction. */
		street_suffix?: string | null;
		/** Holds the full name of the street. */
		street?: string | null;
		/** The meshblock identifier in which the address is located. */
		meshblock?: string | null;
		/** The statistical area (SA1) identifier in which the address is located. */
		sa1_id?: string | null;
		/** The statistical area (SA2) identifier in which the address is located. */
		sa2_id?: string | null;
		/** The name of the Local Government Area in which the address is located.<br />**The `source` must be set to `gnaf`.** */
		lga_name?: string | null;
		/** The code relating to the type (or status) of the Local Government Area (Area `A`, Aboriginal Council `AC`, Borough `B`, City `C`, District Council `DC`, Municipality / Municipal Council `M`, Regional Council `R` or `RegC`, Rural City `RC`, Shire `S`, and Town `T`).<br />**The `source` must be… */
		lga_type_code?: string | null;
		/** The unique persistent identifier of the G-NAF address. */
		gnaf_id?: string | null;
		/** Government legal property description. */
		legal_parcel_id?: string | null;
	} | null;
};

/** A successful email verification response. */
export type AddressfinderEmailAddressVerification = {
	/** The first part of an email address, before the `@` */
	email_account?: string | null;
	/** The second part of the email address, after the `@` */
	email_domain?: string | null;
	/** The underlying provider of the email service. Only populated if the features=provider parameter is provided. */
	email_provider_domain?: string | null;
	/** The full verified email address */
	verified_email?: string | null;
	/** We did not find any reason to believe an email sent to the address provided would fail to reach the associated mailbox */
	is_verified?: boolean | null;
	/** Identified as a disposable email address. Returned as `null` for format-only checks (`features=format`), which do not evaluate this attribute. */
	is_disposable?: boolean | null;
	/** The email account is for a group email. For example info@addressfinder.com. Returned as `null` for format-only checks (`features=format`), which do not evaluate this attribute. */
	is_role?: boolean | null;
	/** Identified as a public email provider. For example john.doe@gmail.com. Returned as `null` for format-only checks (`features=format`), which do not evaluate this attribute. */
	is_public?: boolean | null;
	/** `true` if the email domain has a catch all policy and will accept mail sent to any address at that domain, `false` if the domain only accepts mail addressed to a specific mailbox. Returned as `null` when the status could not be determined, for example if the upstream mail server refused the… */
	is_catch_all?: boolean | null;
	/** A short human-readable description of why the email did not verify, corresponding to `not_verified_code`. `null` when the email verified. */
	not_verified_reason?: string | null;
	/** A machine-readable code identifying why the email did not verify. `null` when the email verified. One of:<br /><br />`FORMAT_INVALID`: the email address syntax is invalid.<br />`DNS_RECORD_MISSING`: the domain has no MX record, so it cannot receive email.<br />`SMTP_INVALID`: the domain has no… */
	not_verified_code?: string | null;
	/** A graded confidence level for whether mail sent to this address will arrive, where `is_verified` is a single boolean. One of:<br /><br />`DELIVERABLE`: the mailbox exists and can receive mail.<br />`LIKELY_DELIVERABLE`: probably deliverable, for example the domain accepts all addresses… */
	deliverability?: string | null;
	/** Indicates if the request was successful or not */
	success?: boolean | null;
};

/** A closely matching addresses to the partial address being searched. The pxid can be used to obtain the metadata associated with the address. */
export type AddressfinderNZAddressAutocomplete = {
	/** Canonical address as supplied by Land Information New Zealand or NZ Post. */
	a?: string | null;
	/** The unique address identifier. */
	pxid?: string | null;
	/** The value of this field indicates if this address is the postal or the physical version of the address. * `1` indicates this is the postal version of the address. * `0` indicates this is the physical version of the address. This field can be used to determine the version of the address that was… */
	v?: number | null;
	/** When highlighting is enabled, contains the full address string with highlighted matching terms. */
	highlighted_a?: string | null;
};

/** All the addresses and associated IDs (pxid) in the format requested in the API request. */
export type AddressfinderNZAddressMetadata = {
	/** Canonical address as supplied by Land Information New Zealand or NZ Post. */
	a?: string | null;
	/** Associated postal address when supplied by NZ Post. Field will be omitted if this address is not delivered to by NZ Post. */
	postal?: string | null;
	/** Holds the building or property name. */
	building_name?: string | null;
	/** Describes the category of a sub-dwelling. */
	unit_type?: string | null;
	/** Identifies a specific sub dwelling. Can be alpha, number or a combination. */
	unit_identifier?: string | null;
	/** The level number and level type in a multi-story building. */
	floor?: string | null;
	/** The street number of the address. Also populated with the box number for PO Box type addresses. */
	number?: string | null;
	/** Holds the alpha component of a street number. In the address 1B High Street, B is the alpha. */
	alpha?: string | null;
	/** Holds the full name of the street. Note The street attribute also includes the Street Type. */
	street?: string | null;
	/** Holds the name of the street. */
	street_name?: string | null;
	/** Holds the street name and type from NZ Post, it will be omitted if the address is not delivered to by NZ Post. */
	post_street?: string | null;
	/** Holds the street name from NZ Post, it will be omitted if the address is not delivered to by NZ Post. */
	post_street_name?: string | null;
	/** The type of street. */
	street_type?: string | null;
	/** The suffix of the street. Typically contains a compass direction. */
	street_suffix?: string | null;
	/** The suburb or locality of the address as assigned by Land Information New Zealand. */
	suburb?: string | null;
	/** The city, town or locality name as assigned by Land Information New Zealand. */
	city?: string | null;
	/** The type of PO Box/CMB/Private Bag/Counter Delivery. */
	box_type?: string | null;
	/** The name of the NZ Post outlet or Agency outlet where the PO Box, Private Bag or Counter Delivery is located. */
	lobby_name?: string | null;
	/** The rural delivery number assigned by NZ Post to a rural address. */
	rd_number?: string | null;
	/** Name of the suburb when supplied by NZ Post. */
	post_suburb?: string | null;
	/** Name of the town/city when supplied by NZ Post. */
	mailtown?: string | null;
	/** Holds the four digit postcode. */
	postcode?: string | null;
	/** A unique reference number assigned to each delivery address by NZ Post. */
	dpid?: string | null;
	/** The unique identifier of the portion of land associated with the selected address. */
	primary_parcel_id?: string | null;
	/** Longitude coordinate (in WGS84 format). */
	x?: string | null;
	/** Latitude coordinate (in WGS84 format). */
	y?: string | null;
	/** The meshblock identifier for the requested census dataset (see census parameter). If not specified, the meshblock returned is from the 2023 census. */
	meshblock?: string | null;
	/** Statistical area 1 */
	sa1_id?: string | null;
	/** Statistical area 2 ID */
	sa2_id?: string | null;
	/** Statistical area 2 name */
	sa2?: string | null;
	/** An indicator to help determine if this address is located in a rural setting. Note Different courier companies have different rural/urban boundaries so this determination should be confirmed by your delivery agent. */
	rural?: boolean | null;
	/** Urban rural name (2018 census only) */
	ur?: string | null;
	/** Urban rural ID (2018 census only) */
	ur_id?: string | null;
	/** Urban rural indicator name (2018 census only) */
	iur?: string | null;
	/** Urban rural indicator ID (2018 census only) */
	iur_id?: string | null;
	/** The unique road section identifier from Land Information New Zealand (LINZ). */
	aims_road_section_id?: string | null;
	/** Postal address line 1 */
	postal_line_1?: string | null;
	/** Postal address line 2 */
	postal_line_2?: string | null;
	/** Postal address line 3 */
	postal_line_3?: string | null;
	/** Postal address line 4 */
	postal_line_4?: string | null;
	/** Postal address line 5 */
	postal_line_5?: string | null;
	/** The Regional Authority in which this address exists. Note Regional Authorities are the top tier of local government in New Zealand. */
	region?: string | null;
	/** Region ID (2018 census only) */
	region_id?: string | null;
	/** The Territorial Authority in which this address exists. Territorial authorities are the second tier of local government in New Zealand. */
	ta?: string | null;
	/** Territorial Authority ID (2018 census only) */
	ta_id?: string | null;
	/** Same as `aims_address_id`, returned as integer. */
	sufi?: number | null;
	/** Constituency name (2018 census only) */
	con?: string | null;
	/** Constituency ID (2018 census only) */
	con_id?: string | null;
	/** Maori Constituency name (2018 census only) */
	maoricon?: string | null;
	/** Maori Constituency ID (2018 census only) */
	maoricon_id?: string | null;
	/** Ward name (2018 census only) */
	ward?: string | null;
	/** Ward ID (2018 census only) */
	ward_id?: string | null;
	/** Community Board name (2018 census only) */
	cb?: string | null;
	/** Community Board ID (2018 census only) */
	cb_id?: string | null;
	/** Territorial Authority Subdivision name (2018 census only) */
	tasub?: string | null;
	/** Territorial Authority Subdivision ID (2018 census only) */
	tasub_id?: string | null;
	/** Land/Water description (2018 census only) */
	landwater?: string | null;
	/** Land/Water ID (2018 census only) */
	landwater_id?: string | null;
	/** First line of the non-suburb/city/postcode portion of the address */
	address_line_1?: string | null;
	/** Second line of the non-suburb/city/postcode portion of the address. */
	address_line_2?: string | null;
	/** Unique address identifier. */
	pxid?: string | null;
	/** Indicates if the request was successful or not. */
	success?: boolean | null;
};

/** All the addresses verification metadata associated in the format requested in the API request. */
export type AddressfinderNZAddressVerification = {
	/** Unique address identifier. */
	pxid?: string | null;
	/** Canonical address as supplied by Land Information New Zealand or NZ Post. */
	a?: string | null;
	/** The unique identifier from Land Information New Zealand (LINZ). */
	aims_address_id?: string | null;
	/** Territorial Authority ID (2018 census only) */
	ta_id?: string | null;
	/** The Territorial Authority in which this address exists. Territorial authorities are the second tier of local government in New Zealand. */
	ta?: string | null;
	/** Territorial Authority Subdivision ID (2018 census only) */
	tasub_id?: string | null;
	/** Territorial Authority Subdivision name (2018 census only) */
	tasub?: string | null;
	/** The street number of the address. Also populated with the box number for PO Box type addresses. */
	number?: string | null;
	/** The level number and level type in a multi-story building. */
	floor?: string | null;
	/** The type portion of a PO Box address, including `PO Box`, `Locked Bag`, `GPO Box`, `CMB`, `RMS`, `Care PO`, `MS` and `RSD` */
	box_type?: string | null;
	/** Holds the building or property name. */
	building_name?: string | null;
	/** Holds the street name and type from NZ Post, it will be omitted if the address is not delivered to by NZ Post. */
	post_street?: string | null;
	/** Holds the street name from NZ Post, it will be omitted if the address is not delivered to by NZ Post. */
	post_street_name?: string | null;
	/** Postal suburb (if available). */
	post_suburb?: string | null;
	/** Postal address (if NZ Post delivers here). */
	postal?: string | null;
	/** The suffix of the street. Typically contains a compass direction. */
	street_suffix?: string | null;
	/** Same as `aims_address_id`, returned as integer. */
	sufi?: number | null;
	/** Identifies a specific sub-dwelling. Can be an alpha, number or a combination. */
	unit_identifier?: string | null;
	/** Describes the category of a sub-dwelling. */
	unit_type?: string | null;
	/** Longitude coordinate (in WGS84 format). */
	x?: string | null;
	/** Latitude coordinate (in WGS84 format). */
	y?: string | null;
	/** Holds the four digit postcode. */
	postcode?: string | null;
	/** Alpha suffix from address (e.g. "B" in "1B"). */
	alpha?: string | null;
	/** Holds the full name of the street. Note The street attribute also includes the Street Type. */
	street?: string | null;
	/** Holds the name of the street. */
	street_name?: string | null;
	/** The type of street. */
	street_type?: string | null;
	/** The city, town or locality name as assigned by Land Information New Zealand. */
	city?: string | null;
	/** The suburb or locality of the address as assigned by Land Information New Zealand. */
	suburb?: string | null;
	/** Unique identifier from NZ Post. */
	dpid?: string | null;
	/** Region ID (2018 census only) */
	region_id?: string | null;
	/** The Regional Authority in which this address exists. Note Regional Authorities are the top tier of local government in New Zealand. */
	region?: string | null;
	/** Postal address line 1 */
	postal_line_1?: string | null;
	/** Postal address line 2 */
	postal_line_2?: string | null;
	/** Postal address line 3 */
	postal_line_3?: string | null;
	/** NZ Post Line 4 */
	postal_line_4?: string | null;
	/** NZ Post Line 5 */
	postal_line_5?: string | null;
	/** NZ Post rural delivery number. */
	rd_number?: string | null;
	/** An indicator to help determine if this address is located in a rural setting. Note Different courier companies have different rural/urban boundaries so this determination should be confirmed by your delivery agent. */
	rural?: boolean | null;
	/** First line of the non-suburb/city/postcode portion of the address */
	address_line_1?: string | null;
	/** The unique identifier of the portion of land associated with the selected address. */
	primary_parcel_id?: string | null;
	/** The meshblock identifier for the requested census dataset (see census parameter). If not specified, the meshblock returned is from the 2023 census. */
	meshblock?: string | null;
	/** Statistical area 1 (2018 census only) */
	sa1_id?: string | null;
	/** Statistical area 2 ID (2018 census only) */
	sa2_id?: string | null;
	/** Statistical area 2 name (2018 census only) */
	sa2?: string | null;
	/** Community Board ID (2018 census only) */
	cb_id?: string | null;
	/** Community Board name (2018 census only) */
	cb?: string | null;
	/** Ward ID (2018 census only) */
	ward_id?: string | null;
	/** Ward name (2018 census only) */
	ward?: string | null;
	/** Constituency ID (2018 census only) */
	con_id?: string | null;
	/** Constituency name (2018 census only) */
	con?: string | null;
	/** Maori Constituency ID (2018 census only) */
	maoricon_id?: string | null;
	/** Maori Constituency name (2018 census only) */
	maoricon?: string | null;
	/** Urban rural indicator ID (2018 census only) */
	iur_id?: string | null;
	/** Urban rural indicator name (2018 census only) */
	iur?: string | null;
	/** Urban rural ID (2018 census only) */
	ur_id?: string | null;
	/** Urban rural name (2018 census only) */
	ur?: string | null;
	/** Land/Water ID (2018 census only) */
	landwater_id?: string | null;
	/** Land/Water description (2018 census only) */
	landwater?: string | null;
	/** Additional words such as addressee, recipient or building name that are included in the queried address string but are not part of the official verified address. You may wish to save the supplementary value and include it when printing delivery labels. */
	supplementary?: string | null;
	/** Indicates if the request was successful or not. */
	success?: boolean | null;
	/** Indicates if the address has been matched or not. */
	matched?: boolean | null;
};

/** A successful phone verification response */
export type AddressfinderPhoneVerification = {
	/** Indicates if the phone number is verified. */
	is_verified?: boolean | null;
	/** The type of phone line the number is connected to. */
	line_type?: string | null;
	/** The connection status of the supplied number. Returned as `null` when `verified_format_only` is set to `true`. */
	line_status?: string | null;
	/** Insights of the line_status result. */
	line_status_reason?: string | null;
	/** The two character ISO code of the country of the phone number. */
	country_code?: string | null;
	/** The country calling code of the phone number. */
	calling_code?: string | null;
	/** The national phone number without any whitespace or punctuation. */
	raw_national?: string | null;
	/** The formatted national phone number including country-specific whitespace and punctuation. */
	formatted_national?: string | null;
	/** The international phone number in E.164 format. */
	raw_international?: string | null;
	/** The formatted international phone number including country-specific whitespace. */
	formatted_international?: string | null;
	/** A code indicating why the number did not verify. */
	not_verified_code?: string | null;
	/** If the number did not verify, this will contain a short description of the failure reason. */
	not_verified_reason?: string | null;
	/** Indicates if the request was successful or not */
	success?: boolean | null;
};

type RequireOne<T, K extends keyof T> = T &
	{ [P in K]-?: Required<Pick<T, P>> }[K];

export type AddressfinderOperationInputs = {
	'auAddresses.autocomplete': {
		/** The partial address being searched */
		q: string;
		/** Determines the source of the addresses being searched and returned. * `GNAF` - Returns physical addresses from the GNAF address dataset. * `PAF` - Returns postal addresses, including PO Box type addresses, from the Australia Post postal address file. * `GNAF,PAF` - Returns addresses from either… */
		source?: 'GNAF,PAF' | 'GNAF' | 'PAF';
		/** Return PO Box style addresses. This includes PO Box, Locked Bag, GPO Box, CMB, RMS, Care PO, MS, RSD, Parcel Locker and Parcel Collect. Used with the `source` filter above: * `0` - Set this option to exclude PO Box style addresses from your search results * `1` - Returns only PO Box style… */
		post_box?: '0' | '1';
		/** Return canonical and/or alias addresses - this allows for vanity suburbs, historic street names, and more: * `1` - Alias addresses are not included in the search results * Omit to return canonical and alias addresses are returned (most common option) */
		canonical?: '1';
		/** Filter the results according to the states or territories. Use a comma to separate multiple values: * `ACT` - Only returns addresses from Australian Capital Territory * `NSW` - Only returns addresses from New South Wales * `NT` - Only returns addresses from Northern Territory * `QLD` - Only… */
		state_codes?: string;
		/** The maximum number of results to return. The default is 10 results. */
		max?: number;
		/** Returns an additional attribute in the response called `highlighted_full_address`. This attribute wraps the matching terms in the address with `<span class='af_hl'></span>` in order to highlight those terms: * `1` - Matching terms in the returned addresses are highlighted. * Omit to not return… */
		highlight?: '1';
		/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
		ascii?: '1';
	};
	'auAddresses.get': RequireOne<
		{
			/** Unique address identifier obtained from the Address Autocomplete API. You must supply either an id, or a gnaf_id, or a dpid field. */
			id?: string;
			/** Unique id from the G-NAF dataset. You must supply either an id, or a gnaf_id, or a dpid field. */
			gnaf_id?: string;
			/** Australia Post delivery point identifier. You must supply either an id, or a gnaf_id, or a dpid field. */
			dpid?: string;
			/** Determines the source of the address and metadata returned.. * `GNAF` - Returns physical addresses from the GNAF address dataset. * `PAF` - Returns postal addresses, including PO Box type addresses, from the Australia Post postal address file. * `GNAF,PAF` - Returns addresses from either of the… */
			source?: 'GNAF,PAF' | 'GNAF' | 'PAF';
			/** Request GPS coordinates for `latitude` and `longitude` be returned when available: * `1` - GPS coordinates wil be included in the response * Omit to GPS coordinates */
			gps?: '1';
			/** Used to determine which census year’s statistical area identifiers (Meshblock, SA1 & SA2) will be returned in the response. Defaults to `2016` if omitted. */
			census?: 2016 | 2021;
			/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
			ascii?: '1';
		},
		'id' | 'gnaf_id' | 'dpid'
	>;
	'auAddresses.verify': {
		/** The address to be verified. */
		q: string;
		/** Returns physical addresses from the GNAF database. One or both of GNAF or PAF databases need to be selected. * `1` - Queries the GNAF database */
		gnaf?: '1';
		/** Returns postal addresses from the PAF database. One or both of GNAF or PAF databases need to be selected. * `1` - queries the AU PAF database */
		paf?: '1';
		/** Box type addresses are included by default (only available from PAF database). Box type addresses include PO Box, Locked Bag, GPO Box, CMB, RMS, Care PO, MS, RSD, Parcel Locker and Parcel Collect. Use this attribute to exclude them. * `0` - Excludes Box type addresses from the verification results. */
		post_box?: '0';
		/** Returns gps coordinates from the datasource specified (when available). * `1` - Returns latitude and longitude. */
		gps?: '1';
		/** Returns `lga_name`, `lga_type_code`, `gnaf_id` and `legal_parcel_id` from the GNAF database. * `1` - Returns additional data available from GNAF. */
		extended?: '1';
		/** Returns statistical area identifiers (Meshblock, SA1 & SA2) from the specified census year. These attributes are only available from the GNAF database and are not returned if census is omitted. */
		census?: 2016 | 2021;
		/** Filter the results according to the states or territories. Use a comma to separate multiple values: * `ACT` - Only returns addresses from Australian Capital Territory * `NSW` - Only returns addresses from New South Wales * `NT` - Only returns addresses from Northern Territory * `QLD` - Only… */
		state_codes?: string;
		/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
		ascii?: '1';
	};
	'auLocations.autocomplete': {
		/** The query string to be matched with the location. */
		q: string;
		/** A comma-separated list of location types to filter the results. Leave empty to allow any location type. Options are `street`, `locality` (suburb), and `state`. */
		location_types?: string;
		/** A comma-separated list of states or territories to filter results. Options: ACT, NSW, NT, QLD, SA, TAS, VIC, WA, OT. */
		state_codes?: string;
		/** Maximum number of results to return (1–100). */
		max?: number;
		/** Set to `1` to include a `highlighted_full_location` field in results, wrapping matching terms with `<span class='af_hl'></span>`. */
		highlight?: 0 | 1;
	};
	'auLocations.get': {
		/** Unique location identifier obtained from the Location Autocomplete API. */
		id: string;
	};
	'emails.verify': {
		/** The email to be verified. */
		email?: string;
		/** A comma-separated list of parameters that controls the methods of verification to be completed. This will impact the query processing time and data returned in the response. Options: * `domain` checks if the domain is configured to receive emails; * `connection` checks if the email account… */
		features?: string;
	};
	'internationalAddresses.autocomplete': {
		/** Identifies the calling service in the Addressfinder portal. */
		domain?: string;
		/** ISO 3166 alpha-2 country code. */
		country: string;
		/** The partial address being searched. Max length 200 characters. */
		q: string;
		/** The maximum number of results to return. Between 1 and 15 (inclusive). */
		max?: number;
	};
	'internationalAddresses.get': {
		/** ISO 3166 alpha-2 country code. */
		country: string;
		/** Unique address identifier obtained from the Address Autocomplete API. */
		id: string;
		/** Include GPS coordinates in the results if available (0 or 1). */
		gps?: 0 | 1;
	};
	'nzAddresses.autocomplete': {
		/** Identifies the calling service in the Addressfinder portal. */
		domain?: string;
		/** The partial address being searched */
		q: string;
		/** This filter determines if the results are either delivered or not delivered by NZ Post: * `0` A rarely used option that excludes addresses that NZ Post deliver to. * `1` - Only returns addresses that are delivered to by NZ Post. * Omit to not filter. Returns delivered and non-delivered addresses… */
		delivered?: '0' | '1';
		/** This filter includes/excludes PO Box style addresses. * `0` - Excludes PO Box type addresses from being returned in the response. * `1` - Returns only PO Box, Private Bag, Community Mailbox and Counter Delivery address types. * Omit to not filter. Returns PO Box type and standard addresses in… */
		post_box?: '0' | '1';
		/** This filter includes/excludes rural/urban addresses: * `0` - Excludes addresses likely to be considered rural by a courier company. * `1` - A rarely used option that returns rural addresses only. * Omit to not filter. Returns rural and urban addresses in the response */
		rural?: '0' | '1';
		/** Determines how closely matched the results should be to the `q` parameter: * `0` - Normal search - Allows some address elements to be omitted but does not allow spelling errors. * `1` - Strict search - Requires all address elements entered in `q` to be ordered and spelt correctly. * `2` - Fuzzy… */
		strict?: '0' | '1' | '2';
		/** Only return addresses within the boundary of the selected region (Regional Authority): * `1` - Only returns addresses from the Auckland Region * `2` - Only returns addresses from the Bay of Plenty Region * `3` - Only returns addresses from the Canterbury Region * `4` - Only returns addresses… */
		region_code?:
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| 'A'
			| 'B'
			| 'C'
			| 'D'
			| 'E'
			| 'F'
			| 'G'
			| 'H';
		/** The maximum number of results to return. The default is 10 results. */
		max?: number;
		/** Returns an additional attribute in the response called highlighted_a. This attribute wraps the matching terms in the address with `<span class='af_hl'></span>` in order to highlight those terms: * `1` - Highlighted. * Omit to not return additional `highlighted_a` property */
		highlight?: '1';
		/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
		ascii?: '1';
	};
	'nzAddresses.get': RequireOne<
		{
			/** Unique address identifier obtained from the NZ Address Autocomplete or NZ Address Bounding Box APIs. You must supply either a pxid or dpid field. */
			pxid?: string;
			/** Unique reference number assigned to a delivery address by NZ Post. You must supply either a pxid or dpid field. */
			dpid?: string;
			/** Desired data source for Statistics NZ metadata. */
			census?: 2018 | 2023;
			/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
			ascii?: '1';
		},
		'pxid' | 'dpid'
	>;
	'nzAddresses.reverseGeocode': {
		/** Longitude in WGS84 format. */
		x: string;
		/** Latitude in WGS84 format. */
		y: string;
		/** Maximum number of results to return (1–100). */
		max?: number;
	};
	'nzAddresses.verify': {
		/** The address to be verified. */
		q: string;
		/** This filter includes/excludes PO Box style addresses. * `0` - Excludes PO Box type addresses from being returned in the response. * `1` - Returns only PO Box, Private Bag, Community Mailbox and Counter Delivery address types. * Omit to not filter. Returns PO Box type and standard addresses in… */
		post_box?: '0' | '1';
		/** Will only match and return an address if exists within the selected region (Regional Authority). Including a region can improve your match success rate as it removes the possibility of matching addresses outside the selected region. * `1` - Only returns addresses from the Auckland Region * `2` -… */
		region_code?:
			| '1'
			| '2'
			| '3'
			| '4'
			| '5'
			| '6'
			| '7'
			| '8'
			| '9'
			| 'A'
			| 'B'
			| 'C'
			| 'D'
			| 'E'
			| 'F'
			| 'G'
			| 'H';
		/** Desired data source for Statistics NZ metadata. */
		census?: 2018 | 2023;
		/** Set to `1` to reformat special characters like macrons and other accents characters with their ASCII equivalent (e.g. *Pōneke* and *Café* will be returned as *Poneke* and *Cafe*). */
		ascii?: '1';
	};
	'nzLocations.autocomplete': {
		/** The query string to be matched with the location. */
		q: string;
		/** Set to 0 to exclude streets, 1 to include only streets. */
		street?: '0' | '1';
		/** Set to 0 to exclude suburbs, 1 to include only suburbs. */
		suburb?: '0' | '1';
		/** Set to 0 to exclude cities, 1 to include only cities. */
		city?: '0' | '1';
		/** Set to 0 to exclude regions, 1 to include only regions. */
		region?: '0' | '1';
		/** Restricts results to a region. Valid codes include: Auckland `1`, Bay of Plenty `2`, Canterbury `3`, Gisborne `4`, Hawke's Bay `5`, Manawatū-Whanganui `6`, Marlborough `7`, Nelson `8`, Northland `9`, Otago `A`, Southland `B`, Taranaki `C`, Tasman `D`, Waikato `E`, Wellington `F`, West Coast `G`,… */
		region_code?: string;
		/** Match strictness: - `0`: normal (no spelling errors) - `1`: strict (must be ordered and spelled correctly) - `2`: fuzzy (allows misspelling) */
		strict?: '0' | '1' | '2';
		/** Max results to return (1–100). */
		max?: number;
		/** Set to 1 to return an attribute `highlighted_a` which wraps matched text with `<span class='af_hl'></span>`. */
		highlight?: 0 | 1;
	};
	'nzLocations.get': {
		/** Unique address identifier from the Location Autocomplete API. */
		pxid: string;
	};
	'nzPointsOfInterest.autocomplete': {
		/** The query string to match against POI names and addresses. */
		q: string;
		/** Maximum number of results to return (1–100). */
		max?: number;
		/** Set to `1` to include `highlighted_name_and_address` in results, wrapping matched text with `<span class='af_hl'></span>`. */
		highlight?: 0 | 1;
	};
	'nzPointsOfInterest.get': {
		/** Unique POI identifier from the autocomplete API. */
		id: string;
	};
	'phones.verify': {
		/** The phone number to be verified. */
		phone_number: string;
		/** The iso2 country code to be used by default when the phone number does not include a country calling code. */
		default_country_code: string;
		/** Require that the supplied number is a mobile phone. */
		mobile_only?: boolean;
		/** Maximum wait time permitted when verifying the number. If exceeded, will return a status of indeterminate. */
		timeout?: number;
		/** Require that the supplied phone number is registered in one of these supplied countries (comma separated using iso2 codes). */
		allowed_country_codes?: string;
		/** Set to `true` to validate the syntax and number range of the phone number only. The network check for a connection status is skipped, so `line_status` is not returned and `line_type` is derived from the number range alone. */
		verify_format_only?: boolean;
	};
};

export type AddressfinderOperationOutputs = {
	'auAddresses.autocomplete': {
		completions?: Array<AddressfinderAUAddressAutocomplete> | null;
		/** if the request completed successfully */
		success?: boolean | null;
	};
	'auAddresses.get': AddressfinderAUAddressMetadata;
	'auAddresses.verify': AddressfinderAUAddressVerification;
	'auLocations.autocomplete': {
		completions?: Array<{
			/** The unique location identifier. */
			id?: string | null;
			/** Full location as supplied by data sources. */
			full_location?: string | null;
			/** Australian state or territory. */
			state_territory?: string | null;
			/** Type of location. Values are `street`, `locality` (suburb), or `state`. */
			location_type?: string | null;
			/** When highlighting is enabled, contains the full location string with highlighted matching terms. */
			highlighted_full_location?: string | null;
		}> | null;
		/** True if the service ran successfully. */
		success?: boolean | null;
	};
	'auLocations.get': {
		/** Full location string. */
		full_location?: string | null;
		/** Type of location. Values are `street`, `locality` (suburb), or `state`. */
		location_type?: string | null;
		/** Latitude coordinate in WGS84 format. */
		latitude?: string | null;
		/** Longitude coordinate in WGS84 format. */
		longitude?: string | null;
		/** Name of the street without type or suffix. */
		street_name?: string | null;
		/** The street type. */
		street_type?: string | null;
		/** The full name of the street. */
		street?: string | null;
		/** The suffix of the street. Typically contains a compass direction. */
		street_suffix?: string | null;
		/** The locality or suburb of this address. */
		locality_name?: string | null;
		/** The state or territory where the address is located. */
		state_territory?: string | null;
		/** The 4 digits postcode. */
		postcode?: string | null;
		/** Returns true if the service ran successfully. */
		success?: boolean | null;
	};
	'emails.verify': AddressfinderEmailAddressVerification;
	'internationalAddresses.autocomplete': {
		completions?: Array<{
			/** The unique address identifier. */
			id?: string | null;
			/** Canonical address as supplied by our data sources. */
			full_address?: string | null;
		}> | null;
		/** Returns true if the service ran successfully. */
		success?: boolean | null;
	};
	'internationalAddresses.get': {
		/** The unique address identifier. */
		id?: string | null;
		address?: {
			/** Full address in the country-specific format. */
			full_address?: string | null;
			/** First address line. */
			address_line_1?: string | null;
			/** Second address line. */
			address_line_2?: string | null;
			/** Combined address lines 1 and 2. */
			address_line_combined?: string | null;
			/** City, town or locality name. */
			city?: string | null;
			/** City formatted for postal services. */
			city_line?: string | null;
			/** Country-specific state or region. */
			state?: string | null;
			/** Country-specific postcode or zipcode. */
			postcode?: string | null;
			/** Country name. */
			country_name?: string | null;
			/** ISO 3166 alpha-2 country code. */
			country_code?: string | null;
		} | null;
		metadata?: {
			/** Full street name. */
			street?: string | null;
			/** Street number. */
			street_number?: string | null;
		} | null;
		position?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		/** Returns true if the service ran successfully. */
		success?: boolean | null;
	};
	'nzAddresses.autocomplete': {
		/** The API response will contain all the addresses and associated IDs (pxid) in the format requested in the API request. */
		completions?: Array<AddressfinderNZAddressAutocomplete> | null;
		/** Indicates if the request was successful or not. */
		success?: boolean | null;
	};
	'nzAddresses.get': AddressfinderNZAddressMetadata;
	'nzAddresses.reverseGeocode': {
		/** True if the query completed successfully. */
		success?: boolean | null;
		completions?: Array<{
			/** Canonical address. */
			a?: string | null;
			/** Unique address identifier. */
			pxid?: string | null;
		}> | null;
	};
	'nzAddresses.verify': AddressfinderNZAddressVerification;
	'nzLocations.autocomplete': {
		completions?: Array<{
			/** Canonical location as supplied by data sources. */
			a?: string | null;
			/** Unique identifier for the location. */
			pxid?: string | null;
			/** When highlighting is enabled, contains the full location string with highlighted matching terms. */
			highlighted_a?: string | null;
		}> | null;
		/** True if the request completed successfully. */
		success?: boolean | null;
	};
	'nzLocations.get': {
		/** The unique location identifier. */
		pxid?: string | null;
		/** Canonical location string. */
		a?: string | null;
		/** Longitude in WGS84. */
		x?: number | null;
		/** Latitude in WGS84. */
		y?: number | null;
		/** Whether the request completed successfully. */
		success?: boolean | null;
		/** Street name and type (from LINZ). */
		street?: string | null;
		/** Suburb or locality name (from LINZ). */
		suburb?: string | null;
		/** City, town, or locality (from LINZ). */
		city?: string | null;
		/** Regional Authority (from LINZ). */
		region?: string | null;
	};
	'nzPointsOfInterest.autocomplete': {
		completions?: Array<{
			/** Full name of the POI followed by its address. */
			name_and_address?: string | null;
			/** The unique POI identifier. */
			id?: string | null;
			/** Highlighted string (if `highlight=1`). */
			highlighted_name_and_address?: string | null;
		}> | null;
		/** True if the request was successful. */
		success?: boolean | null;
	};
	'nzPointsOfInterest.get': {
		/** The unique point of interest identifier. */
		pxid?: string | null;
		/** Name of the point of interest. */
		name?: string | null;
		/** Longitude (WGS84). */
		x?: string | null;
		/** Latitude (WGS84). */
		y?: string | null;
		/** Unique identifier for the associated address. */
		address_pxid?: string | null;
		/** Street number (or PO box number). */
		number?: string | null;
		/** Alpha suffix from address (e.g. "B" in "1B"). */
		alpha?: string | null;
		/** Four-digit postcode. */
		postcode?: string | null;
		/** NZ Post rural delivery number. */
		rd_number?: string | null;
		/** Canonical full address. */
		a?: string | null;
		/** Postal address (if NZ Post delivers here). */
		postal?: string | null;
		/** Mailtown from NZ Post (if available). */
		mailtown?: string | null;
		/** Postal suburb (if available). */
		post_suburb?: string | null;
		/** Territorial Authority (LINZ). */
		ta?: string | null;
		/** LINZ AIMS Address ID. */
		aims_address_id?: number | null;
		/** Same as `aims_address_id`, returned as integer. */
		sufi?: number | null;
		/** Street type (e.g. Road, Avenue). */
		street_type?: string | null;
		/** Building name if available. */
		building_name?: string | null;
		/** City, town or locality. */
		city?: string | null;
		/** Suburb or locality. */
		suburb?: string | null;
		/** Regional Authority. */
		region?: string | null;
		/** Full street name and type. */
		street?: string | null;
		/** NZ Post Line 1 */
		postal_line_1?: string | null;
		/** NZ Post Line 2 */
		postal_line_2?: string | null;
		/** NZ Post Line 3 */
		postal_line_3?: string | null;
		/** NZ Post Line 4 */
		postal_line_4?: string | null;
		/** NZ Post Line 5 */
		postal_line_5?: string | null;
		/** Meshblock identifier for census. */
		meshblock?: string | null;
		/** Unique identifier from NZ Post. */
		dpid?: string | null;
		/** Whether the request was successful. */
		success?: boolean | null;
	};
	'phones.verify': AddressfinderPhoneVerification;
};
