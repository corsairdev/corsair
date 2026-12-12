// Generated from Trestleiq's OpenAPI spec (https://github.com/TrestleIQ/docs/tree/9d21c505804e2c9f21c24010466922a126984699/openapi,
// fetched 2026-12-12); trestleiq-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TrestleiqJsonValue =
	| null
	| boolean
	| number
	| string
	| TrestleiqJsonValue[]
	| { [key: string]: TrestleiqJsonValue | undefined };

export const TRESTLEIQ_OPERATION_IDS = [
	'addresses.findResidents',
	'addresses.validate',
	'contacts.verify',
	'identity.getSignals',
	'phones.findOwners',
	'phones.getCallerName',
	'phones.identifyCaller',
	'phones.submitFeedback',
	'phones.validate',
	'usage.getKeyDetails',
] as const;

export type TrestleiqOperationId = (typeof TRESTLEIQ_OPERATION_IDS)[number];

export type TrestleiqAddressValidationAddressValidationResponse = {
	/** Persistent ID of the validated address. Format `Location.<uuid>`. Only present when the address is valid; null otherwise. */
	id?: string | null;
	/** True if the address is valid. False if the address is invalid or `street_line_1` is missing. Null when validation could not be completed or the address is outside the US. */
	is_valid?: boolean | null;
	/** The first line of the street part of the address, normalized by USPS CASS standards. Unit information from `street_line_2` is included here. Null when the address is not valid. */
	street_line_1?: string | null;
	/** Always null for this API — unit information is incorporated into `street_line_1` during normalization. */
	street_line_2?: string | null;
	/** The name of the city. Null when the address is not valid. */
	city?: string | null;
	/** The 5-digit postal code. Null when the address is not valid. */
	postal_code?: string | null;
	/** The 4-digit ZIP+4 extension of the address. Null when the address is not valid. */
	zip4?: string | null;
	/** The state code. Null when the address is not valid. */
	state_code?: string | null;
	/** ISO-3166 alpha-2 country code of the address. Always `US` for a valid address; null otherwise. */
	country_code?: string | null;
	/** Coordinates of the address. Only present when the address is valid and CASS returns coordinates; null otherwise. */
	lat_long?: {
		/** The latitude coordinate of the location. */
		latitude?: number | null;
		/** The longitude coordinate of the location. */
		longitude?: number | null;
		/** How precisely the coordinates locate the address, based on the most specific address part that was matched: `RoofTop` (street address), `PostalCode`, `CityState`, `State`, or `Country`. */
		accuracy?: string | null;
	} | null;
	/** An error message if a partial error occurred during processing, otherwise null. */
	error?: string | null;
	/** Warnings about the input or the result. Empty when there are none. Known values: `Missing Input` (no `street_line_1`), `Invalid address`, `Invalid house/building number`, `Missing unit/apt/suite number`, `Invalid unit/apt/suite number`, `Non-US country address validation is not supported.`, and… */
	warnings?: Array<string> | null;
	/** The Response-ID header used when reporting phone feedback. */
	response_id?: string | null;
};

export type TrestleiqCallerIdentificationCallerIdResponse = {
	/** Persistent ID of the phone number. Format `Phone.<uuid>`. Null when the phone number is missing or invalid, or the response is suppressed. */
	id?: string | null;
	/** The phone number, always in E.164 format, for example `+12069735100`. Null when the phone number is missing or invalid. */
	phone_number?: string | null;
	/** True if the phone number is valid. False when it is missing or invalid. Null when validity could not be determined, for example when the response is suppressed. */
	is_valid?: boolean | null;
	/** The country calling code of the phone number, for example `1`. */
	country_calling_code?: string | null;
	line_type?: TrestleiqCallerIdentificationLineType | null;
	/** The company that provides voice and/or data services for the phone number. Carriers are returned at the MVNO level. */
	carrier?: string | null;
	/** True if the phone is associated with a prepaid account. */
	is_prepaid?: boolean | null;
	/** True if the phone number is registered to a business. */
	is_commercial?: boolean | null;
	belongs_to?: TrestleiqCallerIdentificationOwner | null;
	current_address?: TrestleiqCallerIdentificationCurrentAddress | null;
	/** Results of the add-ons requested in `add_ons`. Present only when an add-on was requested and is enabled for the API key. */
	add_ons?: {
		/** Present when `add_ons=litigator_checks` was requested and the add-on is enabled for the API key. Omitted for non-US numbers, invalid numbers and suppressed results. */
		litigator_checks?: {
			/** True if the phone subscriber is a TCPA litigator. Null when the check could not be completed (a warning is added). */
			'phone.is_litigator_risk'?: boolean | null;
		} | null;
		/** Present when `add_ons=spam_checks` was requested and the add-on is enabled for the API key. */
		spam_checks?: {
			/** True if the phone number is identified as a spam, scam, or fraudulent caller. Null for invalid, suppressed, or non-US numbers, and when the spam check times out or fails (a warning is added). */
			'phone.is_spam'?: boolean | null;
		} | null;
	} | null;
	error?: TrestleiqCallerIdentificationPartialError | null;
	/** Warnings about the request or response. Empty when there are none; a 200 with warnings still carries usable data. Known values: `Missing Input` (no phone number sent), `Invalid Input` (the phone number is not valid), `International data unavailable for this product.` (non-US number), `Canadian… */
	warnings?: Array<string> | null;
	/** The `source_id` sent in the request. Only present when a valid `source_id` was sent. */
	source_id?: string | null;
};

/** The current address of the owner in `belongs_to`, the most relevant one if there are several. When no owner address is found, an approximate location based on the phone's area code may be returned instead. Null when no location is available or the phone number is invalid. */
export type TrestleiqCallerIdentificationCurrentAddress = {
	/** Persistent ID of the address. Format `Location.<uuid>`. */
	id?: string | null;
	/** The most specific level the address is known to: `Address` (street address), `PostalCode`, `City`, `State`, or `Country`. */
	location_type?: string | null;
	/** The first line of the street part of the address. */
	street_line_1?: string | null;
	/** The second line of the street part of the address. */
	street_line_2?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The postal code. */
	postal_code?: string | null;
	/** The 4-digit ZIP+4 extension of the address, for example `4286`. */
	zip4?: string | null;
	/** The state code. */
	state_code?: string | null;
	/** ISO-3166 alpha-2 country code of the address. */
	country_code?: string | null;
	lat_long?: TrestleiqCallerIdentificationLatLong | null;
	/** True if the address is currently receiving mail. */
	is_active?: boolean | null;
	/** The type of delivery point: `SingleUnit` (single-unit building), `MultiUnit` (building with several units), `POBox`, or `PartialAddress`. */
	delivery_point?: string | null;
	/** The date the address was first linked to the owner, as `YYYY-MM-DD`. Null when unknown. */
	link_to_person_start_date?: string | null;
} | null;

/** The coordinates of the geographical location of the address. */
export type TrestleiqCallerIdentificationLatLong = {
	/** The latitude coordinate of the location. */
	latitude?: number | null;
	/** The longitude coordinate of the location. */
	longitude?: number | null;
	/** How precisely the coordinates locate the address, based on the most specific address part available: `RoofTop` (street address), `PostalCode`, `CityState`, `State`, or `Country`. */
	accuracy?: string | null;
} | null;

/** The line type of the phone number: `Landline` (traditional wired line), `Mobile` (wireless line), `FixedVOIP` (VOIP number connected to a physical address), `NonFixedVOIP` (VOIP number not connected to a fixed physical address), `Premium` (caller pays a premium for the call), `TollFree` (callee… */
export type TrestleiqCallerIdentificationLineType = string | null;

/** The top-ranked owner of the phone number, a person or a business. Null when the phone number is invalid or no owner name was found. */
export type TrestleiqCallerIdentificationOwner = {
	/** Persistent ID of the owner. Format `Person.<uuid>`. */
	id?: string | null;
	/** Full name of the person, or the business name. */
	name?: string | null;
	/** First name of the person. Null for a business. */
	firstname?: string | null;
	/** Middle name or middle initial of the person. Null for a business. */
	middlename?: string | null;
	/** Last name of the person. Null for a business. */
	lastname?: string | null;
	/** Other names the owner is known by. Empty when there are none. */
	alternate_names?: Array<string> | null;
	/** The age of the person as a 5-year range, for example `25-29`. */
	age_range?: string | null;
	/** The gender of the person, `M` or `F`. Null when unknown or for a business. */
	gender?: string | null;
	/** The type of legal entity: `Person` for a person, `Business` for a company. */
	type?: string | null;
	/** Industry classification of the business. Null for a person. */
	industry?: Array<string> | null;
	/** The date the owner was first linked to the phone number, as `YYYY-MM-DD`. Null when unknown. */
	link_to_phone_start_date?: string | null;
} | null;

/** Returned inside a 200 response when partial data could not be retrieved due to an upstream timeout or internal issue. The remaining fields in the response are still usable. Null when the response is complete. */
export type TrestleiqCallerIdentificationPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

/** Null only when no address input was submitted. A partial address (no street line) still returns the block, with `is_valid`, `name_match`, `type`, and `is_forwarder` set to null. */
export type TrestleiqDecisionSignalsAddressChecks = {
	/** True if validated to at least the street level, false if validated but not deliverable, null if unresolved or partial. */
	is_valid?: boolean | null;
	/** True if the address is a business address. */
	is_commercial?: boolean | null;
	/** True if the address is a known freight-forwarding or reshipping location. Null when `is_valid` is not true. */
	is_forwarder?: boolean | null;
	/** Address type. Null when `is_valid` is not true. */
	type?: string | null;
	/** True if the resident name matches the input name, false if not, null if no name data was found or the address is partial. */
	name_match?: boolean | null;
} | null;

export type TrestleiqDecisionSignalsDecisionSignalsResponse = {
	/** The Response-ID header used when reporting phone feedback. */
	response_id?: string | null;
	/** Composite trust score, 100 safest and 0 riskiest, starting from a neutral baseline of 50. Never null. Requires a name plus at least one phone, address, email, or IP input; a name alone returns 50. */
	identity_score?: number | null;
	/** Reserved for a forthcoming score model. Always `null`. */
	upcoming_identity_score?: null;
	primary_phone_checks?: TrestleiqDecisionSignalsPhoneChecks | null;
	secondary_phone_checks?: TrestleiqDecisionSignalsPhoneChecks | null;
	primary_address_checks?: TrestleiqDecisionSignalsAddressChecks | null;
	secondary_address_checks?: TrestleiqDecisionSignalsSecondaryAddressChecks | null;
	primary_email_address_checks?: TrestleiqDecisionSignalsEmailChecks | null;
	secondary_email_address_checks?: TrestleiqDecisionSignalsEmailChecks | null;
	ip_address_checks?: TrestleiqDecisionSignalsIpAddressChecks | null;
	/** Warnings from every check plus root-level warnings, each prefixed by its component, e.g. `Primary Phone: Invalid Phone`. */
	warnings?: Array<string> | null;
	/** Errors from every check, aggregated. */
	errors?: Array<string> | null;
};

/** Null when the corresponding email was not submitted. */
export type TrestleiqDecisionSignalsEmailChecks = {
	/** True if the email address is syntactically valid. */
	is_valid?: boolean | null;
	/** True if the domain is a known disposable or temporary provider. */
	is_disposable?: boolean | null;
	/** How established the email is; 100 is the oldest and most trusted. */
	email_age_score?: number | null;
	/** Days since the email domain was first registered (whois). */
	email_domain_creation_days?: number | null;
	/** True if the registered email owner matches the input name, false if not, null if no name data was found. */
	name_match?: boolean | null;
} | null;

/** Null when no IP address was submitted. */
export type TrestleiqDecisionSignalsIpAddressChecks = {
	/** True if the IP is a valid, publicly routable address. Private and loopback addresses return false. */
	is_valid?: boolean | null;
	/** IP trust score; 100 is the most trusted, 0 the most suspicious. */
	trust_score?: number | null;
	/** Connection type of the IP. Not a closed list; observed values include `Residential`, `Mobile`, `Hosting`, `VPN`, `Business VPN`, `Government VPN`, `Education VPN`, `Hosting VPN`, `Proxy`, `Tor`, `Anycast`, `Privacy Relay`, and `Satellite`. */
	connection_type?: string | null;
	geolocation?: TrestleiqDecisionSignalsIpGeolocation | null;
	/** Miles between the IP geolocation and the primary address. */
	distance_from_primary_address?: number | null;
	/** Miles between the IP geolocation and the secondary address. */
	distance_from_secondary_address?: number | null;
	/** Miles between the IP geolocation and the address of the primary phone's owner. */
	distance_from_primary_phone?: number | null;
	/** Miles between the IP geolocation and the address of the secondary phone's owner. */
	distance_from_secondary_phone?: number | null;
} | null;

/** Geographic location of the IP. Null sub-fields are omitted. */
export type TrestleiqDecisionSignalsIpGeolocation = {
	postal_code?: string | null;
	city_name?: string | null;
	/** State, province, or region. */
	subdivision?: string | null;
	country_name?: string | null;
	/** ISO-3166 alpha-2 country code. */
	country_code?: string | null;
	continent_code?: string | null;
} | null;

/** Null when the corresponding phone was not submitted. */
export type TrestleiqDecisionSignalsPhoneChecks = {
	/** True if the phone number is valid and associated with a carrier. */
	is_valid?: boolean | null;
	/** ISO-3166 alpha-2 country code of the phone number. */
	country_code?: string | null;
	/** True if the phone number is registered to a business. */
	is_commercial?: boolean | null;
	line_type?: string | null;
	/** Carrier name at the MVNO level. */
	carrier?: string | null;
	is_prepaid?: boolean | null;
	/** True if the subscriber name matches the input name, false if not, null if no name data was found. */
	name_match?: boolean | null;
	/** Match status between the phone's registered location and the input address. */
	address_match?: string | null;
} | null;

/** Address checks for the secondary address, plus fields comparing it with the primary input. Null when no secondary address was submitted. */
export type TrestleiqDecisionSignalsSecondaryAddressChecks =
	| (TrestleiqDecisionSignalsAddressChecks & {
			/** Distance in miles from the primary address. Omitted when null. */
			distance_from_primary_address?: number | null;
			/** Reserved. True if the secondary address is associated with the primary resident. Omitted when null. */
			linked_to_primary_resident?: boolean | null;
	  })
	| null;

/** Error details in case of an error, otherwise null. */
export type TrestleiqPhoneFeedbackPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

export type TrestleiqPhoneFeedbackPhoneFeedbackResponse = {
	/** `success` if the feedback was received and stored; `failed` if the request was rejected. A rejected request still returns HTTP 200. */
	status?: string | null;
	/** Present only when `status` is `failed`. `Missing Input` when the body or `phone` is missing; `Invalid Input` when the phone number, `phone_status`, or `phone_right_party_contact` is not valid. */
	name?: string | null;
	/** Present only when `status` is `failed`. Explains what was rejected, for example `Invalid phone status in request body`. */
	message?: string | null;
	error?: TrestleiqPhoneFeedbackPartialError | null;
};

/** The line type of the phone number: `Landline` (traditional wired line), `Mobile` (wireless line), `FixedVOIP` (VOIP number connected to a physical address), `NonFixedVOIP` (VOIP number not connected to a fixed physical address), `Premium` (caller pays a premium for the call), `TollFree` (callee… */
export type TrestleiqPhoneValidationLineType = string | null;

/** Returned inside a 200 response when partial data could not be retrieved due to an upstream timeout or internal issue. The remaining fields in the response are still usable. Null when the response is complete. */
export type TrestleiqPhoneValidationPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

export type TrestleiqPhoneValidationPhoneValidationResponse = {
	/** Persistent ID of the phone number. Format `Phone.<uuid>`. Null when the phone number is missing or invalid. */
	id?: string | null;
	/** The phone number, always in E.164 format, for example `+12069735100`. Null when the phone number is missing or invalid. */
	phone_number?: string | null;
	/** True if the phone number is valid. False when it is missing or invalid. Null when validity could not be determined, for example when the response is suppressed. */
	is_valid?: boolean | null;
	/** Trestle's phone activity score, from 0 to 100. 100 means consistent activity in the last 12 months; 0 means a disconnected number or no activity seen in the past year. 70 or above: high confidence the phone is connected, assigned to a subscriber, and someone has been taking calls consistently.… */
	activity_score?: number | null;
	/** The country calling code of the phone number, for example `1`. */
	country_calling_code?: string | null;
	/** ISO-3166 alpha-2 country code of the phone number. */
	country_code?: string | null;
	/** The name of the country associated with the phone number. */
	country_name?: string | null;
	line_type?: TrestleiqPhoneValidationLineType | null;
	/** The company that provides voice and/or data services for the phone number. */
	carrier?: string | null;
	/** True if the phone is associated with a prepaid account. */
	is_prepaid?: boolean | null;
	/** Results of the add-ons requested in `add_ons`. `litigator_checks` runs only for US numbers, and only when it is enabled on the API key. Otherwise `add_ons` is not included in the response. One exception: `add_ons` is `{}` when `add_ons` was sent without `litigator_checks` for a +1 number on a… */
	add_ons?: {
		/** Present when `add_ons=litigator_checks` was requested and the add-on is enabled for the API key. US numbers only. */
		litigator_checks?: {
			/** True if the phone subscriber is a TCPA litigator. Null when the check could not be completed (a warning is added). */
			'phone.is_litigator_risk'?: boolean | null;
		} | null;
	} | null;
	error?: TrestleiqPhoneValidationPartialError | null;
	/** The `source_id` sent in the request. Only present when a valid `source_id` was sent. */
	source_id?: string | null;
	/** Warnings about the request or response. Empty when there are none; a 200 with warnings still carries usable data. Known values: `Missing Input` (no phone number sent), `Invalid Input` (the phone number is not valid), `Canadian phone number. Please contact us for full access.` (Canadian number… */
	warnings?: Array<string> | null;
	/** The Response-ID header used when reporting phone feedback. */
	response_id?: string | null;
};

/** An A-F grade of the lead's quality and whether it is contactable. A Grade-A lead is real and contactable and should be prioritized; a Grade-F lead is a bad lead and should be deprioritized. Values: `A`, `B`, `C`, `D`, `F`. See https://trestleiq.com/knowledge-base/explain-real-contact-api-grading/ */
export type TrestleiqRealContactContactGrade = string | null;

/** Error details in case of a partial error, or null if no errors occurred. The remaining fields in the response are still usable. */
export type TrestleiqRealContactPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

export type TrestleiqRealContactRealContactResponse = {
	/** Phone verification and grading results. */
	phone?: {
		contact_grade?: TrestleiqRealContactContactGrade | null;
		/** True if the phone number is valid. */
		is_valid?: boolean | null;
		/** Trestle's phone activity score, from 0 to 100. 100 means consistent activity in the last 12 months; 0 means a disconnected number or no activity seen in the past year. 70 or above: high confidence the phone is connected, assigned to a subscriber, and someone has been taking calls consistently.… */
		activity_score?: number | null;
		/** The line type of the phone number: `Landline` (traditional wired line), `Mobile` (wireless line), `FixedVOIP` (VOIP number connected to a physical address), `NonFixedVOIP` (VOIP number not connected to a fixed physical address), `Premium` (caller pays a premium for the call), `TollFree` (callee… */
		line_type?: string | null;
		/** Whether the name provided on the lead form matches the input phone number according to Trestle's database. A match is a positive indicator that the lead is real and is who they say they are. */
		name_match?: boolean | null;
	} | null;
	/** Email verification and grading results. */
	email?: {
		contact_grade?: TrestleiqRealContactContactGrade | null;
		/** True if the email is valid. */
		is_valid?: boolean | null;
		/** Whether the name provided on the lead form matches the input email address according to Trestle's database. */
		name_match?: boolean | null;
	} | null;
	/** Address verification results. */
	address?: {
		/** True if the address is valid. */
		is_valid?: boolean | null;
		/** Whether the name provided on the lead form matches the input address according to Trestle's database. */
		name_match?: boolean | null;
	} | null;
	/** IP Trust Score and IP distance results. The fields are null when no IP address was sent. */
	ip_address?: {
		/** A 0-100 score of how legitimate the interaction appears based on the user's IP address; higher is more trusted. It factors in network type (VPN, proxy, data center vs. residential), IP reuse/sharing patterns, and geographic signals. */
		trust_score?: number | null;
		/** Approximate distance in miles between the user's IP location and the provided address. Null when confidence in the IP location is low. */
		ip_distance_to_address?: number | null;
	} | null;
	/** Results of the add-ons requested in `add_ons`. Null when no add-on applies; `{}` when add-ons were requested but none returned a result. Litigator results are returned only for a valid phone. */
	add_ons?: {
		/** Present when `add_ons=litigator_checks` was requested. */
		litigator_checks?: {
			/** True if the phone subscriber is a TCPA litigator. Named `phone.is_litigator_risk` in Caller ID, Phone Validation and Real Contact 1.1. 2.0 keeps this name because renaming it would break existing clients. */
			phone_is_litigator_risk?: boolean | null;
		} | null;
		/** Present when `email_checks_deliverability` or `email_checks_age` was requested. */
		email_checks?: {
			/** True if the email is valid and deliverable. Returned for `email_checks_deliverability`. */
			email_is_deliverable?: boolean | null;
			/** A 0-100 score of the longevity and activity level of the email address. Returned for `email_checks_age`. */
			email_age_score?: number | null;
		} | null;
	} | null;
	/** Warnings about the input or the result. Empty when there are none; a 200 with warnings still carries usable data. Known values: `Missing Input`; phone: `Invalid Phone`, `International data unavailable for this product.`, `Canadian phone number. Please contact us for full access.`; address:… */
	warnings?: Array<string> | null;
	errors?: TrestleiqRealContactPartialError | null;
	/** The `source_id` sent in the request. Only present when a valid `source_id` was sent. */
	source_id?: string | null;
	/** The Response-ID header used when reporting phone feedback. */
	response_id?: string | null;
};

/** A person associated with the resident. */
export type TrestleiqReverseAddressAssociatedPerson = {
	/** Persistent ID of the person. Format `Person.<uuid>`. */
	id?: string | null;
	/** Full name of the associated person. */
	name?: string | null;
	/** First name of the associated person. */
	firstname?: string | null;
	/** Middle name of the associated person. */
	middlename?: string | null;
	/** Last name of the associated person. */
	lastname?: string | null;
	/** The relationship between the address owner and the associated person. */
	relation?: string | null;
};

/** A past address of the resident. */
export type TrestleiqReverseAddressHistoricalAddress = {
	/** Persistent ID of the address. Format `Location.<uuid>`. */
	id?: string | null;
	/** The most specific level the address is known to: `Address` (street address), `PostalCode`, `City`, `State`, or `Country`. */
	location_type?: string | null;
	/** The first line of the street part of the address. */
	street_line_1?: string | null;
	/** The second line of the street part of the address. */
	street_line_2?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The postal code. */
	postal_code?: string | null;
	/** The 4-digit ZIP+4 extension of the address, for example `4286`. */
	zip4?: string | null;
	/** The state code. */
	state_code?: string | null;
	/** ISO-3166 alpha-2 country code of the address. */
	country_code?: string | null;
	lat_long?: TrestleiqReverseAddressLatLong | null;
	/** True if the address is currently receiving mail. */
	is_active?: boolean | null;
	/** The type of delivery point: `SingleUnit`, `MultiUnit`, `POBox`, or `PartialAddress`. */
	delivery_point?: string | null;
	/** The date the address was first linked to the person, as `YYYY-MM-DD`. Null when unknown. */
	link_to_person_start_date?: string | null;
	/** The date the address was last linked to the person, as `YYYY-MM-DD`. Null when unknown. */
	link_to_person_end_date?: string | null;
};

/** The coordinates of the geographical location of the address. */
export type TrestleiqReverseAddressLatLong = {
	/** The latitude coordinate of the location. */
	latitude?: number | null;
	/** The longitude coordinate of the location. */
	longitude?: number | null;
	/** How precisely the coordinates locate the address, based on the most specific address part available: `RoofTop` (street address), `PostalCode`, `CityState`, `State`, or `Country`. */
	accuracy?: string | null;
} | null;

/** Returned inside a 200 response when partial data could not be retrieved due to an upstream timeout or internal issue. The remaining fields in the response are still usable. Null when the response is complete. */
export type TrestleiqReverseAddressPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

/** A person or business currently linked to the address. */
export type TrestleiqReverseAddressResident = {
	/** Persistent ID of the resident. Format `Person.<uuid>`. */
	id?: string | null;
	/** Full name of the person, or the business name. */
	name?: string | null;
	/** First name of the person. Null for a business. */
	firstname?: string | null;
	/** Middle name or middle initial of the person. Null for a business. */
	middlename?: string | null;
	/** Last name of the person. Null for a business. */
	lastname?: string | null;
	/** Other names the resident is known by. Empty when there are none. */
	alternate_names?: Array<string> | null;
	/** The age of the person as a 5-year range, for example `25-29`. */
	age_range?: string | null;
	/** The gender of the person, `M` or `F`. Null when unknown or for a business. */
	gender?: string | null;
	/** The type of legal entity: `Person` for a person, `Business` for a company. */
	type?: string | null;
	/** Industry classification of the business. Null for a person. */
	industry?: Array<string> | null;
	/** The date the resident was first linked to this address, as `YYYY-MM-DD`. Null when unknown. */
	link_to_address_start_date?: string | null;
	/** Past addresses of the resident. Empty unless historical addresses are enabled for the API key. */
	historical_addresses?: Array<TrestleiqReverseAddressHistoricalAddress> | null;
	/** People associated with the resident, such as relatives. Empty when none were found. */
	associated_people?: Array<TrestleiqReverseAddressAssociatedPerson> | null;
};

export type TrestleiqReverseAddressReverseAddressResponse = {
	/** Persistent ID of the address. Format `Location.<uuid>`. Null when the address is not valid. */
	id?: string | null;
	/** True if the address is valid. False if the address is invalid or the required inputs are missing. Null when validation could not be completed or the address is outside the US. */
	is_valid?: boolean | null;
	/** The first line of the street part of the address, normalized. Null when the address is not valid. */
	street_line_1?: string | null;
	/** The second line of the street part of the address. */
	street_line_2?: string | null;
	/** The name of the city. Null when the address is not valid. */
	city?: string | null;
	/** The postal code. Null when the address is not valid. */
	postal_code?: string | null;
	/** The 4-digit ZIP+4 extension of the address, for example `4286`. Null when the address is not valid. */
	zip4?: string | null;
	/** The state code. Null when the address is not valid. */
	state_code?: string | null;
	/** ISO-3166 alpha-2 country code of the address. Null when the address is not valid. */
	country_code?: string | null;
	lat_long?: TrestleiqReverseAddressLatLong | null;
	/** True if the address is currently receiving mail. */
	is_active?: boolean | null;
	/** `true` when a resident at this address is a business. Not derived from address data. Null when validation could not be completed or the address is outside the US. */
	is_commercial?: boolean | null;
	/** The type of delivery point: `SingleUnit` (single-unit building), `MultiUnit` (building with several units), `POBox`, or `PartialAddress`. Null when the address is not valid. */
	delivery_point?: string | null;
	/** The people and businesses currently linked to the address. Empty when the address is valid but no residents were found. Null when the address is not valid. */
	current_residents?: Array<TrestleiqReverseAddressResident> | null;
	error?: TrestleiqReverseAddressPartialError | null;
	/** Warnings about the input or the result. Null when there are no warnings, and on suppressed responses. Known values: `Missing Input` (no `street_line_1`, or neither `postal_code` nor `state_code`), `Invalid address`, `Invalid house/building number`, `Missing unit/apt/suite number`, `Invalid… */
	warnings?: Array<string> | null;
	/** The Response-ID header used when reporting phone feedback. */
	response_id?: string | null;
};

/** A current address of the owner. */
export type TrestleiqReversePhoneCurrentAddress = {
	/** Persistent ID of the address. Format `Location.<uuid>`. */
	id?: string | null;
	/** The most specific level the address is known to: `Address` (street address), `PostalCode`, `City`, `State`, or `Country`. */
	location_type?: string | null;
	/** The first line of the street part of the address. */
	street_line_1?: string | null;
	/** The second line of the street part of the address. */
	street_line_2?: string | null;
	/** The name of the city. */
	city?: string | null;
	/** The postal code. */
	postal_code?: string | null;
	/** The 4-digit ZIP+4 extension of the address, for example `4286`. */
	zip4?: string | null;
	/** The state code. */
	state_code?: string | null;
	/** ISO-3166 alpha-2 country code of the address. */
	country_code?: string | null;
	lat_long?: TrestleiqReversePhoneLatLong | null;
	/** The type of delivery point: `SingleUnit` (single-unit building), `MultiUnit` (building with several units), `POBox`, or `PartialAddress`. */
	delivery_point?: string | null;
	/** The date the address was first linked to the owner, as `YYYY-MM-DD`. Null when unknown. */
	link_to_person_start_date?: string | null;
};

/** The coordinates of the geographical location of the address. */
export type TrestleiqReversePhoneLatLong = {
	/** The latitude coordinate of the location. */
	latitude?: number | null;
	/** The longitude coordinate of the location. */
	longitude?: number | null;
	/** How precisely the coordinates locate the address, based on the most specific address part available: `RoofTop` (street address), `PostalCode`, `CityState`, `State`, or `Country`. */
	accuracy?: string | null;
} | null;

/** The line type of the phone number: `Landline` (traditional wired line), `Mobile` (wireless line), `FixedVOIP` (VOIP number connected to a physical address), `NonFixedVOIP` (VOIP number not connected to a fixed physical address), `Premium` (caller pays a premium for the call), `TollFree` (callee… */
export type TrestleiqReversePhoneLineType = string | null;

/** A person or business linked to the phone number. */
export type TrestleiqReversePhoneOwner = {
	/** Persistent ID of the owner. Format `Person.<uuid>`. */
	id?: string | null;
	/** Full name of the person, or the business name. */
	name?: string | null;
	/** First name of the person. Null for a business. */
	firstname?: string | null;
	/** Middle name or middle initial of the person. Null for a business. */
	middlename?: string | null;
	/** Last name of the person. Null for a business. */
	lastname?: string | null;
	/** Other names the owner is known by. Empty when there are none. */
	alternate_names?: Array<string> | null;
	/** The age of the person as a 5-year range, for example `25-29`. Null for a business. */
	age_range?: string | null;
	/** The gender of the person, `M` or `F`. Null when unknown or for a business. */
	gender?: string | null;
	/** The type of legal entity: `Person` for a person, `Business` for a company. */
	type?: string | null;
	/** The date the owner was first linked to the phone number, as `YYYY-MM-DD`. Null when unknown. */
	link_to_phone_start_date?: string | null;
	/** Industry classification of the business. Null for a person. */
	industry?: Array<string> | null;
	/** The owner's current addresses, most relevant first. Empty when none were found. */
	current_addresses?: Array<TrestleiqReversePhoneCurrentAddress> | null;
};

/** Returned inside a 200 response when partial data could not be retrieved due to an upstream timeout or internal issue. The remaining fields in the response are still usable. Null when the response is complete. */
export type TrestleiqReversePhonePartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

export type TrestleiqReversePhoneReversePhoneResponse = {
	/** Persistent ID of the phone number. Format `Phone.<uuid>`. Null when the phone number is missing or invalid. */
	id?: string | null;
	/** The phone number, always in E.164 format, for example `+12069735100`. Null when the phone number is missing or invalid. */
	phone_number?: string | null;
	/** True if the phone number is valid. False when it is missing or invalid. Null when validity could not be determined, for example when the response is suppressed. */
	is_valid?: boolean | null;
	/** The country calling code of the phone number, for example `1`. */
	country_calling_code?: string | null;
	line_type?: TrestleiqReversePhoneLineType | null;
	/** The company that provides voice and/or data services for the phone number. Carriers are returned at the MVNO level. */
	carrier?: string | null;
	/** True if the phone is associated with a prepaid account. */
	is_prepaid?: boolean | null;
	/** True if the phone number is registered to a business. */
	is_commercial?: boolean | null;
	/** The people and businesses linked to the phone, top-ranked first. Empty when no owner was found or the phone number is invalid. */
	owners?: Array<TrestleiqReversePhoneOwner> | null;
	error?: TrestleiqReversePhonePartialError | null;
	/** Warnings about the request or response. Empty when there are none; a 200 with warnings still carries usable data. Known values: `Missing Input` (no phone number sent; an empty `phone=` also returns `Missing Input`), `Invalid Input` (the phone number is not valid), `International phone number.… */
	warnings?: Array<string> | null;
};

/** Returned inside a 200 response when partial data could not be retrieved due to an upstream timeout or internal issue. The remaining fields in the response are still usable. Null when the response is complete. */
export type TrestleiqSmartCnamPartialError = {
	/** Error type. Incomplete response due to external timeouts. */
	name?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
} | null;

export type TrestleiqSmartCnamSmartCnamResponse = {
	/** Persistent ID of the phone number. Format `Phone.<uuid>`. Null when the phone number is invalid or the response is suppressed. */
	id?: string | null;
	/** True if the phone number is valid. Null when validity could not be determined, for example when the response is suppressed. */
	is_valid?: boolean | null;
	/** The phone number, always in E.164 format, for example `+12069735100`. Null when the phone number is invalid. */
	phone_number?: string | null;
	/** The top-ranked owner of the phone number, a person or a business. Null when the phone number is invalid or no owner name was found. */
	belongs_to?: {
		/** Persistent ID of the owner. Format `Person.<uuid>`. */
		id?: string | null;
		/** Full name of the person, or the business name. */
		name?: string | null;
		/** First name of the person. Null for a business. */
		firstname?: string | null;
		/** Middle name or middle initial of the person. Null for a business. */
		middlename?: string | null;
		/** Last name of the person. Null for a business. */
		lastname?: string | null;
	} | null;
	error?: TrestleiqSmartCnamPartialError | null;
	/** Results of the add-ons requested in `add_ons`. Present only when an add-on was requested and is enabled for the API key. */
	add_ons?: {
		/** Present when `add_ons=spam_checks` was requested and the add-on is enabled for the API key. */
		spam_checks?: {
			/** True if the phone number is identified as a spam, scam, or fraudulent caller. Null for invalid, suppressed, or non-US numbers, and when the spam check times out or fails (a warning is added). */
			'phone.is_spam'?: boolean | null;
		} | null;
	} | null;
	/** Warnings about the request or response. Empty when there are none; a 200 with warnings still carries usable data. Known values: `Missing Input` (no phone number sent), `Invalid Input` (the phone number is not valid), `International data unavailable for this product.` (non-US number), `Canadian… */
	warnings?: Array<string> | null;
};

export type TrestleiqUsageKeyDetailsResponse = {
	/** Status of the API key. Null if the status is unknown. */
	status?: string | null;
	/** When the API key was created, ISO 8601 in UTC. */
	created_at?: string | null;
	/** Monthly Limit of the key's current usage plan. Null if the plan has no monthly limit. */
	quota?: number | null;
	/** Rate limit of the key's current usage plan in queries per second, rounded to the nearest whole number. Null if the plan has no rate limit. */
	qps?: number | null;
	/** Successful query counts per product in the date range. Empty when no valid date range was sent (see `warnings`) or when the key made no successful queries in the range. */
	usage?: Array<{
		/** Name of the product, for example `Phone Validation API`. Versions of the same product share one name, so their queries are counted together. The Usage API itself appears as `Usage API 1.0`. */
		product_name?: string | null;
		/** Number of successful queries the key made to this product in the range. Rejected requests (for example 403 or 429) are not counted. */
		query_count?: number | null;
	}> | null;
	/** Warnings about the request. When not empty, `usage` is empty but the key details are still returned. Known values: `Invalid date range` (`date_from` or `date_to` missing), `Invalid date format` (not `YYYY-MM-DD`), `Invalid date range : date_from after date_to`, `Invalid date range : date_from… */
	warnings?: Array<string> | null;
};

export type TrestleiqOperationInputs = {
	'addresses.findResidents': {
		/** The first line of the street part of the address. Needed, together with `postal_code` or `state_code`, for a lookup. Example `100 Syrws St` */
		street_line_1?: string;
		/** The second line of the street part of the address, for example a suite or apartment number. Example `Ste 1` */
		street_line_2?: string;
		/** The name of the city. Example `Seattle` */
		city?: string;
		/** Two-letter state code, any case. Either `state_code` or `postal_code` is needed for a lookup. Example `WA` */
		state_code?: string;
		/** The postal code: a 5-digit ZIP (`98101`) or a ZIP+4, with or without the dash (`98101-1234` or `981011234`). The response always returns the 5-digit ZIP in `postal_code` and the 4-digit extension in `zip4`. Either `postal_code` or `state_code` is needed for a lookup. Example `98101` */
		postal_code?: string;
		/** ISO-3166 alpha-2 country code of the address. Example `US` */
		country_code?: string;
	};
	'addresses.validate': {
		/** The first line of the street part of the address. If it is missing, the response has `is_valid: false` and the `Missing Input` warning. Example `800 Bellevue Way NE` */
		street_line_1?: string;
		/** The second line of the street part of the address, for example an apartment or suite number. Example `Ste 100` */
		street_line_2?: string;
		/** The name of the city. Example `Bellevue` */
		city?: string;
		/** Two-letter state code, any case. Example `WA` */
		state_code?: string;
		/** The postal code: a 5-digit ZIP (`98004`) or a ZIP+4, with or without the dash (`98004-4286` or `980044286`). The response always returns the 5-digit ZIP in `postal_code` and the 4-digit extension in `zip4`. Example `98004` */
		postal_code?: string;
	};
	'contacts.verify': {
		/** The name of the person to search. Example `John Doe` */
		name: string;
		/** The first name of the person to search. Example `John` */
		first_name?: string;
		/** The last name of the person to search. Example `Doe` */
		last_name?: string;
		/** The business name to search. Example `The Golden Company` The request sends this dotted name as a literal query parameter. */
		'business.name'?: string;
		/** The phone number provided by the lead on the web form. Example `4259853735` */
		phone: string;
		/** The email provided by the lead on the web form. Example `john.doe@example.com` */
		email?: string;
		/** The first line of the street part of the address. Example `100 Syrws St` The request sends this dotted name as a literal query parameter. */
		'address.street_line_1'?: string;
		/** The second line of the street part of the address. Example `Apt 4B` The request sends this dotted name as a literal query parameter. */
		'address.street_line_2'?: string;
		/** The name of the city. Example `Lynden` The request sends this dotted name as a literal query parameter. */
		'address.city'?: string;
		/** Two-letter state code, any case, or the full state name (for example `Washington`). Example `WA` The request sends this dotted name as a literal query parameter. */
		'address.state_code'?: string;
		/** The postal code: a 5-digit ZIP (`98229`) or a ZIP+4, with or without the dash (`98229-1234` or `982291234`). Example `98229` The request sends this dotted name as a literal query parameter. */
		'address.postal_code'?: string;
		/** ISO-3166 alpha-2 country code of the address. Example `US` The request sends this dotted name as a literal query parameter. */
		'address.country_code'?: string;
		/** The IPv4 or IPv6 address captured at the time of interaction (web form, sign up, etc.). Example `192.0.0.1` */
		ip_address?: string;
		/** Comma-separated add-ons to enable. Options: `email_checks_deliverability` (email deliverability), `email_checks_age` (email age score), and `litigator_checks` (TCPA litigator detection). Additional charges apply. Example `litigator_checks,email_checks_deliverability` */
		add_ons?: Array<
			'email_checks_deliverability' | 'email_checks_age' | 'litigator_checks'
		>;
		/** Optional identifier used to group queries by source, campaign, channel, or cohort. Maximum length is 255 characters. Use only letters, numbers, spaces, and `. _ - : / | #`; the value cannot begin with `-`. An invalid value does not fail the request: it is dropped and a warning is added. */
		source_id?: string;
	};
	'identity.getSignals': {
		/** Caller-supplied correlation ID for the transaction. Example `txn_123` */
		transaction_id: string;
		/** UTC timestamp for the transaction, in `YYYY-MM-DD HH:MM` or ISO 8601 format. Positive UTC offsets and compact formats such as `YYYYMMDDTHHMM` are rejected. Example `2026-06-15T10:00` */
		transaction_time: string;
		/** Full legal name of the primary person. Either `primary.name` or `primary.business_name` is required. Example `Robin Cooke` The request sends this dotted name as a literal query parameter. */
		'primary.name'?: string;
		/** Full legal name of the primary business. Either `primary.name` or `primary.business_name` is required. Example `The Golden Company` The request sends this dotted name as a literal query parameter. */
		'primary.business_name'?: string;
		/** Full legal name of the secondary person. Example `Vicky Kunal` The request sends this dotted name as a literal query parameter. */
		'secondary.name'?: string;
		/** Full legal name of the secondary business. Example `The Silver Company` The request sends this dotted name as a literal query parameter. */
		'secondary.business_name'?: string;
		/** Primary phone number. Accepted formats: `+12065551234`, `12065551234`, `2065551234`, `(206) 555-1234`, `206-555-1234`. E.164 is recommended. The request sends this dotted name as a literal query parameter. */
		'primary.phone'?: string;
		/** ISO-3166 alpha-2 country code for the primary phone. Defaults to `US`. The request sends this dotted name as a literal query parameter. */
		'primary.phone.country_hint'?: string;
		/** Secondary phone number. Same accepted formats as `primary.phone`. The request sends this dotted name as a literal query parameter. */
		'secondary.phone'?: string;
		/** ISO-3166 alpha-2 country code for the secondary phone. The request sends this dotted name as a literal query parameter. */
		'secondary.phone.country_hint'?: string;
		/** First line of the primary street address. Example `12843 NE 91st St` The request sends this dotted name as a literal query parameter. */
		'primary.address.street_line_1'?: string;
		/** Second line of the primary street address. Example `Apt 4B` The request sends this dotted name as a literal query parameter. */
		'primary.address.street_line_2'?: string;
		/** City of the primary address. Example `Bellingham` The request sends this dotted name as a literal query parameter. */
		'primary.address.city'?: string;
		/** Two-letter state or province code of the primary address. Example `WA` The request sends this dotted name as a literal query parameter. */
		'primary.address.state_code'?: string;
		/** Postal or ZIP code of the primary address. Example `98033` The request sends this dotted name as a literal query parameter. */
		'primary.address.postal_code'?: string;
		/** ISO-3166 alpha-2 country code of the primary address. Example `US` The request sends this dotted name as a literal query parameter. */
		'primary.address.country_code'?: string;
		/** First line of the secondary street address. Example `4492 163rd Pl SE` The request sends this dotted name as a literal query parameter. */
		'secondary.address.street_line_1'?: string;
		/** Second line of the secondary street address. Example `Suite 200` The request sends this dotted name as a literal query parameter. */
		'secondary.address.street_line_2'?: string;
		/** City of the secondary address. Example `Bellevue` The request sends this dotted name as a literal query parameter. */
		'secondary.address.city'?: string;
		/** Two-letter state or province code of the secondary address. Example `WA` The request sends this dotted name as a literal query parameter. */
		'secondary.address.state_code'?: string;
		/** Postal or ZIP code of the secondary address. Example `98006` The request sends this dotted name as a literal query parameter. */
		'secondary.address.postal_code'?: string;
		/** ISO-3166 alpha-2 country code of the secondary address. Example `US` The request sends this dotted name as a literal query parameter. */
		'secondary.address.country_code'?: string;
		/** Primary email address. Example `john.doe@example.com` The request sends this dotted name as a literal query parameter. */
		'primary.email_address'?: string;
		/** Secondary email address. Example `jane.doe@example.com` The request sends this dotted name as a literal query parameter. */
		'secondary.email_address'?: string;
		/** IPv4 or IPv6 address associated with the transaction. Private and loopback ranges return `is_valid: false`. Example `73.25.97.8` */
		ip_address?: string;
		/** When `true`, returns a pre-stored response for a sandbox scenario without live enrichment. See the Sandbox section of the API reference for the inputs that select each scenario. */
		is_sandbox?: boolean;
	} & ({ 'primary.name': string } | { 'primary.business_name': string });
	'phones.findOwners': {
		/** Phone number in E.164 or local format. The default country calling code is +1 (USA). Example `2069735100` */
		phone: string;
		/** ISO-3166 alpha-2 country code of the phone number, any case. Example `US` The request sends this dotted name as a literal query parameter. */
		'phone.country_hint'?: string;
		/** Person or business name associated with the phone number. If multiple names are associated with the phone in Trestle's database, this name is ranked higher. Example `John Doe` The request sends this dotted name as a literal query parameter. */
		'phone.name_hint'?: string;
		/** Postal code of the subscriber address associated with the phone number. If multiple names or addresses are associated with the phone in Trestle's database, this postal code is used to rank the matching name and address higher. Example `98264` The request sends this dotted name as a literal query… */
		'phone.postal_code_hint'?: string;
	};
	'phones.getCallerName': {
		/** Phone number in E.164 or local format. Example `2069735100` */
		phone: string;
		/** Person or business name associated with the phone number. If multiple names are associated with the phone in the Trestle database, this name is ranked higher. Example `Waidong Syrws` The request sends this dotted name as a literal query parameter. */
		'phone.name_hint'?: string;
		/** Postal code of the subscriber address associated with the phone number. If multiple names or addresses are associated with the phone in the Trestle database, this postal code is used to rank the matching name higher. Example `98264` The request sends this dotted name as a literal query parameter. */
		'phone.postal_code_hint'?: string;
		/** Comma-separated add-ons to enable. Options: `spam_checks` (spam and scam detection, returned under `add_ons.spam_checks`). Additional charges apply. Example `spam_checks` */
		add_ons?: Array<'spam_checks'>;
	};
	'phones.identifyCaller': {
		/** Phone number in E.164 or local format. The default country calling code is +1 (USA). Example `2069735100` */
		phone: string;
		/** ISO-3166 alpha-2 country code of the phone number, any case. Example `US` The request sends this dotted name as a literal query parameter. */
		'phone.country_hint'?: string;
		/** Person or business name associated with the phone number. If multiple names are associated with the phone in the Trestle database, this name is ranked higher. Example `Waidong Syrws` The request sends this dotted name as a literal query parameter. */
		'phone.name_hint'?: string;
		/** Postal code of the subscriber address associated with the phone number. If multiple names or addresses are associated with the phone in the Trestle database, this postal code is used to rank the matching name and address higher. Example `98264` The request sends this dotted name as a literal… */
		'phone.postal_code_hint'?: string;
		/** Comma-separated add-ons to enable. Options: `litigator_checks` (TCPA litigator detection, returned under `add_ons.litigator_checks`) and `spam_checks` (spam and scam detection, returned under `add_ons.spam_checks`). Additional charges apply. Example `litigator_checks,spam_checks` */
		add_ons?: Array<'litigator_checks' | 'spam_checks'>;
		/** Optional identifier used to group queries by source, campaign, channel, or cohort. Maximum length is 255 characters. Use only letters, numbers, spaces, and `. _ - : / | #`; the value cannot begin with `-`. An invalid value does not fail the request: it is dropped and a warning is added. */
		source_id?: string;
	};
	'phones.submitFeedback': {
		/** The value of the `Response-ID` header (format `T_<uuid>`) returned by the prior Trestle API call this feedback is about. Returned by Address Validation, Reverse Address, Phone Validation, Real Contact 1.1 and 2.0, and Decision Signals. Smart CNAM, Caller Identification, and Reverse Phone do not… */
		response_id?: string;
		/** The phone number in E.164 or local format. The default country calling code is +1 (USA). Example `2069735100` */
		phone: string;
		/** Person or business name associated with the phone number. Optional. Example `Waidong Syrws` */
		name?: string;
		/** Live-call status for the phone number: `Connected` or `Disconnected` (case-insensitive). Optional. Any other value is rejected with `status: failed`. */
		phone_status?: string;
		/** True if the call confirmed the number belongs to the right party. Optional. Any value other than true or false is rejected with `status: failed`. */
		phone_right_party_contact?: boolean;
	};
	'phones.validate': {
		/** Phone number in E.164 or local format. Example `2069735100` */
		phone: string;
		/** ISO-3166 alpha-2 country code of the phone number, any case, used to read a number given in local format. Example `US` The request sends this dotted name as a literal query parameter. */
		'phone.country_hint'?: string;
		/** Comma-separated add-ons to enable. Options: `litigator_checks` (TCPA litigator detection, returned under `add_ons.litigator_checks`). Additional charges apply. Example `litigator_checks` */
		add_ons?: Array<'litigator_checks'>;
		/** Optional identifier used to group queries by source, campaign, channel, or cohort. Maximum length is 255 characters. Use only letters, numbers, spaces, and `. _ - : / | #`; the value cannot begin with `-`. An invalid value does not fail the request: it is dropped and a warning is added. */
		source_id?: string;
	};
	'usage.getKeyDetails': {
		/** First day of the usage period (UTC, `YYYY-MM-DD`). Counts start at 00:00:00 UTC. Cannot be more than 2 years before today. Required to get `usage`. Example `2026-11-01` */
		date_from?: string;
		/** Last day of the usage period (UTC, `YYYY-MM-DD`). Counts run to the end of the day. Cannot be in the future. The range from `date_from` to `date_to` cannot exceed 366 days, both days included. Required to get `usage`. Example `2026-11-30` */
		date_to?: string;
	};
};

export type TrestleiqOperationOutputs = {
	'addresses.findResidents': TrestleiqReverseAddressReverseAddressResponse;
	'addresses.validate': TrestleiqAddressValidationAddressValidationResponse;
	'contacts.verify': TrestleiqRealContactRealContactResponse;
	'identity.getSignals': TrestleiqDecisionSignalsDecisionSignalsResponse;
	'phones.findOwners': TrestleiqReversePhoneReversePhoneResponse;
	'phones.getCallerName': TrestleiqSmartCnamSmartCnamResponse;
	'phones.identifyCaller': TrestleiqCallerIdentificationCallerIdResponse;
	'phones.submitFeedback': TrestleiqPhoneFeedbackPhoneFeedbackResponse;
	'phones.validate': TrestleiqPhoneValidationPhoneValidationResponse;
	'usage.getKeyDetails': TrestleiqUsageKeyDetailsResponse;
};
