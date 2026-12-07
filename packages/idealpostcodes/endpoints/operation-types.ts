// Generated from IdealPostcodes's OpenAPI spec (https://openapi.ideal-postcodes.co.uk/openapi.json,
// fetched 2026-12-08); idealpostcodes-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type IdealPostcodesJsonValue =
	| null
	| boolean
	| number
	| string
	| IdealPostcodesJsonValue[]
	| { [key: string]: IdealPostcodesJsonValue | undefined };

export const IDEALPOSTCODES_OPERATION_IDS = [
	'addresses.autocomplete',
	'addresses.cleanse',
	'addresses.getByUdprn',
	'addresses.getByUmprn',
	'addresses.resolve',
	'addresses.search',
	'configs.create',
	'configs.delete',
	'configs.get',
	'configs.list',
	'configs.update',
	'emails.validate',
	'keys.availability',
	'keys.details',
	'keys.downloadLogs',
	'keys.update',
	'keys.usage',
	'phones.validate',
	'places.resolve',
	'places.search',
	'postcodes.lookup',
] as const;

export type IdealPostcodesOperationId =
	(typeof IDEALPOSTCODES_OPERATION_IDS)[number];

/** Indicates the provenance of an address. */
export type IdealPostcodesDatasetInput =
	| 'paf'
	| 'pafw'
	| 'pafa'
	| 'mr'
	| 'nyb'
	| 'usps'
	| 'ecaf'
	| 'ecad'
	| 'ab'
	| 'abp'
	| 'herewe'
	| 'heret'
	| 'heresa'
	| 'hereo'
	| 'herena'
	| 'heremeas'
	| 'heremea'
	| 'herem'
	| 'herei'
	| 'herehk'
	| 'hereee'
	| 'hereap'
	| 'gnaf'
	| 'kadaster'
	| 'kartverket'
	| 'sdfi'
	| 'cannar'
	| 'fodbosa'
	| 'mois'
	| 'upujp'
	| 'bev'
	| 'ban'
	| 'swt';

/** An address from Ordnance Survey's AddressBase Core, a flat cut of the approved addresses in Great Britain. Each record is one UPRN drawn from the local authority gazetteers: the National Land and Property Gazetteer for England and Wales, the One Scotland Address Gazetteer for Scotland. It… */
export type IdealPostcodesAbAddress = {
	id?: IdealPostcodesID | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** Indicates the provenance of an address */
	dataset?: string | null;
	language?: IdealPostcodesLanguage | null;
	/** First Address Line. Often contains premise and thoroughfare information. In the case of a commercial premise, the first line is always the full name of the registered organisation. Never empty. */
	line_1?: string | null;
	/** Second Address Line. Often contains thoroughfare and locality information. May be empty */
	line_2?: string | null;
	/** Third address line. Takes the address elements left after `line_1` and `line_2` are filled; where the address needs more than three lines the remaining elements are joined into `line_3`, comma separated. May be empty. */
	line_3?: string | null;
	/** A pre-computed string which sensibly combines the building name, sub-building and building number fields into a single, simple premise string. Ideal if you want to pull premise information and thoroughfare information separately instead of using the address lines. */
	premise?: string | null;
	/** Unique Property Reference Number (UPRN) assigned by the LLPG Custodian or Ordnance Survey. */
	uprn?: string | null;
	/** Royal Mail's Unique Delivery Point Reference Number (UDPRN). `0` where the record has no matching PAF delivery point. */
	udprn?: number | null;
	/** UPRN of the parent record where a parent-child relationship exists. Empty where the record has no parent. */
	parent_uprn?: string | null;
	/** Unique Street Reference Number assigned by the Street Name and Numbering Custodian or by Ordnance Survey, depending on the address record. */
	usrn?: number | null;
	/** The Topographic Identifier taken from OS MasterMap Topography Layer. This TOID is assigned to the UPRN by performing a spatial intersection between the two identifiers. It consists of the letters 'osgb' followed by up to sixteen digits. May be empty. */
	toid?: string | null;
	/** A code that describes the classification of the address record to a maximum of a secondary level. The first letter is the primary class (e.g. `R` residential, `C` commercial, `L` land), the second the secondary class (e.g. `RD` dwelling). */
	classification_code?: string | null;
	/** A value in metres defining the x location in accordance with the British National Grid. */
	eastings?: number | null;
	/** A value in metres defining the y location in accordance with the British National Grid. */
	northings?: number | null;
	/** A value defining the Latitude location in accordance with the ETRS89 coordinate reference system. */
	latitude?: number | null;
	/** A value defining the Longitude location in accordance with the ETRS89 coordinate reference system. */
	longitude?: number | null;
	/** A single attribute containing text concatenation of the address elements separated by a comma. */
	single_address_line?: string | null;
	/** Street / Road name for the address record. */
	street_name?: string | null;
	/** A locality defines an area or geographical identifier within a town, village or hamlet. Locality represents the lower level geographical area. The locality field should be used in conjunction with the town name and street description fields to uniquely identify geographic area where there may be… */
	locality?: string | null;
	/** Geographical town name assigned by the Local Authority. Note this can differ from the post town assigned by Royal Mail. */
	town_name?: string | null;
	/** A two-character code uniquely identifying an individual delivery point within a postcode, assigned by Royal Mail. May be empty. */
	delivery_point_suffix?: string | null;
	/** The town or city in which the Royal Mail sorting office servicing this address record is located. AddressBase populates `POST_TOWN` only where it differs from `TOWN_NAME`, so this field falls back to the town name when the raw value is empty. */
	post_town?: string | null;
	/** The Office for National Statistics Governmental Statistical Service (GSS) code representing the contributing Local Authority. */
	gss_code?: string | null;
	/** Representative Point Code describes the accuracy of the coordinate that has been allocated to the UPRN as indicated by the Local Authority and enhanced using large scale OS data. */
	rpc?: number | null;
	/** The latest date on which any of the attributes on this record were last changed. */
	last_update_date?: string | null;
	/** Third level of geographic area name to record island names where appropriate. May be empty. */
	island?: string | null;
	/** The type of change last applied to the record. `I` insert, `U` update, `D` delete. */
	change_code?: string | null;
	/** The building name is a description applied to a single address or a group of addresses. May be empty. */
	building_name?: string | null;
	/** The building number is a number or range of numbers given to a single address or a group of addresses. May be empty. */
	building_number?: string | null;
	/** The sub-building name and/or number for the address record. May be empty. */
	sub_building?: string | null;
	/** A postcode assigned by Royal Mail for the address record. */
	postcode?: string | null;
	/** Text concatenation of 'PO BOX' and the Post Office Box (PO Box) number or 'BFPO' and the British Forces Post Office number. May be empty. */
	po_box?: string | null;
	/** The organisation name is the business name given, when appropriate, to an address record. May be empty. */
	organisation?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** Since postal, administrative or traditional counties may not apply to some addresses, the county field is designed to return whatever county data is available. Normally, the postal county is returned. If this is not present, the county field will fall back to the administrative county. If the… */
	county?: string | null;
	/** The current district/unitary authority to which the postcode has been assigned. */
	district?: string | null;
	/** The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses. */
	ward?: string | null;
	/** Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty. */
	traditional_county?: string | null;
	/** The current administrative county to which the postcode has been assigned. A Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Source: ONS.… */
	administrative_county?: string | null;
	/** Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty. */
	postal_county?: string | null;
};

/** A property record from Ordnance Survey's AddressBase Premium, Ordnance Survey's most detailed address dataset for Great Britain. Each record is a Basic Land and Property Unit (BLPU) keyed by its UPRN. Alongside the Royal Mail delivery point it carries the local authority address (`pao_*`,… */
export type IdealPostcodesAbpAddress = {
	/** Unique Property Reference Number - a persistent identifier for a Basic Land and Property Unit (BLPU). Up to 12 digits. Primary key for the BLPU spine. Carried as a string to preserve precision (12-digit values can exceed Number.MAX_SAFE_INTEGER). */
	uprn?: string | null;
	/** UPRN of the parent record where a parent-child relationship exists (flats sharing a building entrance, sub-units of a parent property). */
	parent_uprn?: string | null;
	/** Logical lifecycle status of the BLPU. `1` Approved, `6` Provisional, `8` Historical. BLPU records do not take value `3` (alternative). */
	logical_status?: number | null;
	/** Physical state of the BLPU. `1` Under construction, `2` In use, `3` Unoccupied / vacant / derelict, `4` No longer existing, `6` Planning permission granted. */
	blpu_state?: string | null;
	/** Date the BLPU achieved its current state. */
	blpu_state_date?: string | null;
	/** Country containing the BLPU, determined by intersection with OS Boundary-Line. `E` England, `W` Wales, `S` Scotland, `N` Northern Ireland, `L` Channel Islands, `M` Isle of Man, `J` not assigned to a country. */
	country?: string | null;
	/** Latitude coordinate in the ETRS89 coordinate reference system. */
	latitude?: number | null;
	/** Longitude coordinate in the ETRS89 coordinate reference system. */
	longitude?: number | null;
	/** X location in metres on the OSGB36 British National Grid (precision 8, scale 2). */
	x_coordinate?: number | null;
	/** Y location in metres on the OSGB36 British National Grid (precision 9, scale 2). */
	y_coordinate?: number | null;
	/** Representative Point Code - reliability of the BLPU's coordinate, as assessed by the local authority custodian. `1` Central internal, `2` General internal, `3` Transitional, `4` Street location, `5` Postcode unit, `9` Low accuracy. */
	rpc?: number | null;
	/** 4-digit identifier of the Local Authority responsible for maintaining the record. */
	local_custodian_code?: number | null;
	/** Whether the address can receive mail per AddressBase rules. `D` linked to PAF, `N` not a postal address, `C` postal with a PAF-linked parent, `L` postal based on Local Authority information. */
	addressbase_postal?: string | null;
	/** Royal Mail PAF postcode, locally assigned by the custodian, or spatially derived where no PAF match exists. Up to 8 characters. */
	postcode_locator?: string | null;
	/** Count of child UPRNs for this record where parent-child relationships exist. */
	multi_occ_count?: number | null;
	/** Date the address record was inserted into the database. */
	blpu_start_date?: string | null;
	/** Date the address record was closed in the database. */
	blpu_end_date?: string | null;
	/** Date of the most recent attribute change on the BLPU record. */
	blpu_last_update_date?: string | null;
	/** Date the record was inserted into the Local Authority database. */
	blpu_entry_date?: string | null;
	/** Royal Mail's Unique Delivery Point Reference Number - primary key for the Delivery Point Address (DPA) record. Up to 8 digits. NULL for non-postal UPRNs. */
	udprn?: string | null;
	/** Royal Mail-recognised organisation name from DPA, falling back to the AddressBase Organisation record's `organisation` when DPA is absent. Title-cased. */
	organisation_name?: string | null;
	/** Registered legal name from the AddressBase Organisation record. */
	legal_name?: string | null;
	/** Subdivision of an organisation that receives mail at a distinct delivery point. Requires `organisation_name` to be present. Title-cased. */
	department_name?: string | null;
	/** Property subdivision identifier (e.g. flat number). Requires `building_name` or `building_number`. Title-cased. Falls back to the LPI's `sao_text` when there is no delivery point. */
	sub_building_name?: string | null;
	/** Descriptive name applied to a single building or small group of buildings. Title-cased. Falls back to the LPI's SAO number/range plus `pao_text` when there is no delivery point. */
	building_name?: string | null;
	/** Numeric identifier for a single building or small group of buildings. Complex number formats (e.g. "12A") go in `building_name` or `sub_building_name`. Falls back to the LPI's `pao_start_number` when there is no delivery point and that number is a bare integer - a suffixed or ranged PAO number… */
	building_number?: number | null;
	/** Named thoroughfare within another named thoroughfare. Requires `thoroughfare` to be present. Title-cased. */
	dependent_thoroughfare?: string | null;
	/** Road, track or named access route with Royal Mail delivery points. Title-cased. Falls back to the LPI street's `street_description` (with a suffixed or ranged PAO number prefixed) when there is no delivery point. */
	thoroughfare?: string | null;
	/** Estate or area name used to distinguish similar thoroughfares within a dependent locality. Requires `dependent_locality`. Title-cased. */
	double_dependent_locality?: string | null;
	/** Subdivision of a post town to differentiate same-name thoroughfares. Title-cased. Falls back to the LPI street's `street_locality` when there is no delivery point. */
	dependent_locality?: string | null;
	/** Town or city of the Royal Mail sorting office serving this record. Capitalised. Falls back to the LPI street's `street_town` when there is no delivery point; NULL when neither is present. */
	post_town?: string | null;
	/** Royal Mail postcode from DPA, falling back to BLPU's `postcode_locator` when no Royal Mail delivery point exists. Uppercased, with single space between outward and inward portions. */
	postcode?: string | null;
	/** Royal Mail postal-user category. `S` Small user (e.g. a residential property), `L` Large user (e.g. a large commercial company). */
	postcode_type?: string | null;
	/** Two-character code uniquely identifying an individual delivery point within a postcode (Royal Mail DPS). */
	delivery_point_suffix?: string | null;
	/** Post Office Box number. */
	po_box_number?: string | null;
	/** Welsh translation of `dependent_thoroughfare`. Requires `welsh_thoroughfare`. */
	welsh_dependent_thoroughfare?: string | null;
	/** Welsh translation of `thoroughfare`. */
	welsh_thoroughfare?: string | null;
	/** Welsh translation of `double_dependent_locality`. Requires `welsh_dependent_locality`. */
	welsh_double_dependent_locality?: string | null;
	/** Welsh translation of `dependent_locality`. */
	welsh_dependent_locality?: string | null;
	/** Welsh translation of `post_town`. */
	welsh_post_town?: string | null;
	/** Date the PAF record was processed into the database. */
	dpa_process_date?: string | null;
	/** Date the address record was matched to the Delivery Point Address. */
	dpa_start_date?: string | null;
	/** Date the PAF record no longer existed in the database. */
	dpa_end_date?: string | null;
	/** Date any attribute on the DPA record was last changed. */
	dpa_last_update_date?: string | null;
	/** Date the PAF record was first loaded by GeoPlace. */
	dpa_entry_date?: string | null;
	/** Current AddressBase classification code, passed through verbatim at whatever level the custodian recorded. Usually tertiary (e.g. `RD03` semi-detached, `RD04` terraced, `RD06` self-contained flat, `CR01` retail), but can be quaternary (`LP03PA`), secondary (`RD`) or primary (`C`). Match on… */
	classification_code?: string | null;
	/** Name of the classification scheme applied to this record. */
	class_scheme?: string | null;
	/** Version number of the classification scheme in use (e.g. `1.0`). */
	scheme_version?: number | null;
	/** Date the classification record was first loaded into the database. */
	classification_start_date?: string | null;
	/** Date the classification record ceased to exist. */
	classification_end_date?: string | null;
	/** Date of the most recent attribute change on the classification record. */
	classification_last_update_date?: string | null;
	/** Date the associated address record was inserted into the Local Authority database. */
	classification_entry_date?: string | null;
	/** Date the organisation record was initially loaded into the database. */
	organisation_start_date?: string | null;
	/** Date the organisation record ceased to exist. */
	organisation_end_date?: string | null;
	/** Date of the most recent attribute change on the organisation record. */
	organisation_last_update_date?: string | null;
	/** Date the UPRN was entered into the Local Authority database. */
	organisation_entry_date?: string | null;
	/** Unique identifier and primary key for the LPI record. */
	lpi_key?: string | null;
	/** Language used for this LPI record. `ENG` English, `CYM` Welsh, `GAE` Gaelic (Scottish), `BIL` Bilingual. */
	lpi_language?: string | null;
	/** Logical status of the LPI record. `1` Approved, `3` Alternative, `6` Provisional, `8` Historical. */
	lpi_logical_status?: number | null;
	/** Date the LPI was first loaded into the database. */
	lpi_start_date?: string | null;
	/** Date the LPI record ceased to exist. */
	lpi_end_date?: string | null;
	/** Date of the most recent attribute change on the LPI record. */
	lpi_last_update_date?: string | null;
	/** Date the LPI record was inserted into the Local Authority database. */
	lpi_entry_date?: string | null;
	/** Number of the Secondary Addressable Object, or range start. Requires `pao_start_number` or `pao_text` to be present. */
	sao_start_number?: number | null;
	/** Suffix appended to `sao_start_number`. Requires `sao_start_number`. */
	sao_start_suffix?: string | null;
	/** End number of the SAO range. Requires `sao_start_number`. */
	sao_end_number?: number | null;
	/** Suffix appended to `sao_end_number`. Requires `sao_end_number`. */
	sao_end_suffix?: string | null;
	/** Building name or description for the Secondary Addressable Object (e.g. "FLAT 1", "UNIT B"). Requires `pao_start_number` or `pao_text`. */
	sao_text?: string | null;
	/** Number of the Primary Addressable Object, or range start. Mandatory if `pao_text` is absent. */
	pao_start_number?: number | null;
	/** Suffix appended to `pao_start_number`. Requires `pao_start_number`. */
	pao_start_suffix?: string | null;
	/** End number of the PAO range. Requires `pao_start_number`. */
	pao_end_number?: number | null;
	/** Suffix appended to `pao_end_number`. Requires `pao_end_number`. */
	pao_end_suffix?: string | null;
	/** Building name or description for the Primary Addressable Object. Mandatory if `pao_start_number` is absent. */
	pao_text?: string | null;
	/** Unique Street Reference Number linking this LPI to its Street record. Up to 8 digits. */
	usrn?: string | null;
	/** Confidence of the LPI to Street linkage. `1` Matched manually to the nearest accessible Street, `2` Matched spatially to the nearest USRN. */
	usrn_match_indicator?: string | null;
	/** Third-level geographic area name such as island or property group. */
	area_name?: string | null;
	/** Vertical position of the property (e.g. "GROUND FLOOR"). */
	level?: string | null;
	/** Whether the LPI corresponds to an entry in the official Street Name and Numbering register. `Y` Official address, `N` Unofficial address. */
	official_flag?: string | null;
	/** Description of the street record type. `1` Official designated Street Name, `2` Street Description, `3` Numbered Street, `4` Unofficial Street Description, `9` Description used for LLPG Access. */
	street_record_type?: number | null;
	/** Code identifying the Street Naming and Numbering Authority or Local Highway Authority (DfT-allocated). */
	swa_org_ref_naming?: number | null;
	/** Current state of the street. `1` Under construction, `2` Open, `4` Permanently closed. */
	street_state?: string | null;
	/** Date when the street achieved its current state. */
	street_state_date?: string | null;
	/** Surface finish of the street. `1` Metalled, `2` Unmetalled, `3` Mixed. */
	street_surface?: string | null;
	/** Primary classification of the street record. `4` Pedestrian way or footpath, `6` Cycletrack or cycleway, `8` All vehicles, `9` Restricted byway, `10` Bridleway. */
	street_classification?: string | null;
	/** Date this street record or version was inserted into the database. */
	street_start_date?: string | null;
	/** Date when any attribute of the street record was last changed. */
	street_last_update_date?: string | null;
	/** Date the street record was entered into the Local Authority database. */
	street_record_entry_date?: string | null;
	/** X coordinate (BNG) for the street start point. */
	street_start_x?: number | null;
	/** Y coordinate (BNG) for the street start point. */
	street_start_y?: number | null;
	/** Latitude (ETRS89) for the street start point. */
	street_start_lat?: number | null;
	/** Longitude (ETRS89) for the street start point. */
	street_start_long?: number | null;
	/** X coordinate (BNG) for the street end point. */
	street_end_x?: number | null;
	/** Y coordinate (BNG) for the street end point. */
	street_end_y?: number | null;
	/** Latitude (ETRS89) for the street end point. */
	street_end_lat?: number | null;
	/** Longitude (ETRS89) for the street end point. */
	street_end_long?: number | null;
	/** Accuracy of street-coordinate data capture, in metres. */
	street_tolerance?: number | null;
	/** Street name, description or street number. */
	street_description?: string | null;
	/** Geographical area within a town. */
	street_locality?: string | null;
	/** Name of the town. Required for Street Record Types `1` and `2`; optional for types `3`, `4` and `9`. */
	street_town?: string | null;
	/** Local Highway Authority name (administrative area / county / unitary authority). Field name spelling preserved verbatim from OS (`ADMINSTRATIVE_AREA`). */
	adminstrative_area?: string | null;
	/** Language of the street descriptor. `ENG` English, `CYM` Welsh, `GAE` Gaelic (Scottish), `BIL` Bilingual. */
	sd_language?: string | null;
	/** Date the street descriptor record was first created in the database. */
	sd_start_date?: string | null;
	/** Date the street descriptor record ceased to exist. */
	sd_end_date?: string | null;
	/** Date of the most recent attribute change on the street descriptor record. */
	sd_last_update_date?: string | null;
	/** Date the street descriptor record was entered into the Local Authority database. */
	sd_entry_date?: string | null;
	/** OS MasterMap Topography Layer TOID (cross-reference source `7666MT`) linked to the UPRN. */
	toid?: string | null;
	/** OS MasterMap Address Layer 2 TOID (cross-reference source `7666MA`) linked to the UPRN. */
	toid_address?: string | null;
	/** OS MasterMap Highways TOID (cross-reference source `7666MI`) linked to the UPRN. */
	toid_highways?: string | null;
	/** Centrally created Valuation Office Agency council tax reference (cross-reference source `7666VC`) linked to the UPRN. */
	council_tax_ref?: string | null;
	/** Centrally created Valuation Office Agency non-domestic rates reference (cross-reference source `7666VN`) linked to the UPRN. */
	ndr_ref?: string | null;
	/** Office for National Statistics ward code (cross-reference source `7666OW`) linked to the UPRN. */
	ons_ward_code?: string | null;
	/** Office for National Statistics parish code (cross-reference source `7666OP`) linked to the UPRN. */
	ons_parish_code?: string | null;
	/** Stable identifier for the record, `abp_` prefixed to the UPRN. Accepted by the resolve endpoints. */
	id?: string | null;
	/** Dataset this record belongs to. */
	dataset?: string | null;
	/** ISO 3166-1 alpha-3 code for the country covered by the dataset. Always `GBR` - use `country` for the England / Wales / Scotland split. */
	country_iso?: string | null;
	/** Single-line address used for autocomplete suggestions: the address line components, then the post town, then the outward half of the postcode, comma separated. Repeated components are collapsed. */
	suggestion_line?: string | null;
};

/** The standard Ideal Postcodes address, which maps both UK and International addresses. Its fields follow the layout UK address databases typically use, and much of it reflects Royal Mail's Postcode Address File, the UK's primary address database. The API converts non-UK addresses into the same UK… */
export type IdealPostcodesAddress = {
	id?: IdealPostcodesID | null;
	dataset?: IdealPostcodesDataset | null;
	country_iso?: IdealPostcodesCountryISO | null;
	country_iso_2?: IdealPostcodesCountryISO2 | null;
	country?: IdealPostcodesCountry | null;
	language?: IdealPostcodesLanguage | null;
	/** First address line. Often contains premise and thoroughfare information. For a commercial premise the first line is the full name of the registered organisation. Never empty. */
	line_1?: string | null;
	/** Second address line. Often contains thoroughfare and locality information. May be empty. */
	line_2?: string | null;
	/** Third address line. Takes the address elements left after `line_1` and `line_2` are filled; where the address needs more than three lines the remaining elements are joined into `line_3`, comma separated. May be empty. */
	line_3?: string | null;
	/** The town or city used to route mail to the address. For UK addresses this is the Royal Mail post town, which is a routing instruction rather than the nearest town geographically. Present on every address. */
	post_town?: string | null;
	/** Correctly formatted postcode. Capitalised and spaced. Empty (`""`) where the address has no postcode. */
	postcode?: string | null;
	/** Whatever county data is available for the address. Normally the postal county. If that is not present it falls back to the administrative county, then to the traditional county. May be empty where none of the three is present. */
	county?: string | null;
	/** Short code representing the county or province. May be empty (`""`) */
	county_code?: string | null;
	/** UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property. Up to 12 digits in length. Multiple Residence premises currently share the same UPRN as the parent premise. May… */
	uprn?: string | null;
	/** UDPRN stands for 'Unique Delivery Point Reference Number'. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires. Up to 8-digit numeric code. A new UDPRN is automatically assigned to… */
	udprn?: (number | string) | null;
	/** A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.… */
	umprn?: (string | number) | null;
	/** The first part of a postcode is known as the outward code. e.g. The outward code of BR8 7RE is BR8. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. 'PO1', 'SW1A' or 'B23'. Empty… */
	postcode_outward?: string | null;
	/** The second part of a postcode is known as the inward code. e.g. The inward code of BR8 7RE is 7RE. The number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector. Empty (`""`) where the address has no UK… */
	postcode_inward?: string | null;
	/** A locality that qualifies the thoroughfare. Used where the same thoroughfare name occurs more than once in a post town and no dependant thoroughfare distinguishes them. May be empty. */
	dependant_locality?: string | null;
	/** Supplements dependant locality. Supplied where the dependant locality itself occurs twice in the same locality. May be empty. */
	double_dependant_locality?: string | null;
	/** Also known as the street or road name. May be empty. */
	thoroughfare?: string | null;
	/** Supplements thoroughfare. Used where a thoroughfare name occurs twice in the same post town, to identify the address uniquely. May be empty. */
	dependant_thoroughfare?: string | null;
	/** Number identifying the premise on a thoroughfare or dependant thoroughfare. May be empty. */
	building_number?: string | null;
	/** Name of a residential or commercial premise. May be empty. Examples: - The Manor - 1-2 - A - 12A - K - Victoria House */
	building_name?: string | null;
	/** Identifies a unit where a premise is split into flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B. May be empty. */
	sub_building_name?: string | null;
	/** PO Box number for the address, occasionally a combination of numbers and letters. Allocated to Large User postcodes only. May be empty. */
	po_box?: string | null;
	/** Supplements organisation name to identify a department within the organisation. May be empty. */
	department_name?: string | null;
	/** Name of the business or organisation at this address. May be empty. */
	organisation_name?: string | null;
	/** Royal Mail postcode user type. UK addresses only. - `S` small user. The postcode identifies a group of delivery points. There are on average 19 delivery points per postcode, and never more than 100 - `L` large user. The postcode is assigned to a single address, either because of the volume of… */
	postcode_type?: string | null;
	/** `Y` where an organisation is present at a small user postcode. Empty (`""`) otherwise. UK addresses only. */
	su_organisation_indicator?: string | null;
	/** Two-character code (the first numeric, the second alphabetical) which, added to the postcode, uniquely identifies a delivery point. May be reused once a delivery point is deleted, though not until every remaining code in the range has been allocated. Always `1A` for a large user postcode, since… */
	delivery_point_suffix?: string | null;
	/** A pre-computed string which sensibly combines building_number, building_name and sub_building_name. Those three fields hold raw dataset values and can be difficult to parse if you are unaware of how they work together, so we also provide this single, simple premise string. Ideal if you want to… */
	premise?: string | null;
	/** The current administrative county to which the postcode has been assigned. A Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Source: ONS.… */
	administrative_county?: string | null;
	/** Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty. */
	postal_county?: string | null;
	/** Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty. */
	traditional_county?: string | null;
	/** The current district/unitary authority to which the postcode has been assigned. May be empty. */
	district?: string | null;
	/** The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses. */
	ward?: string | null;
	longitude?: IdealPostcodesLongitude | null;
	latitude?: IdealPostcodesLatitude | null;
	eastings?: IdealPostcodesEastings | null;
	northings?: IdealPostcodesNorthings | null;
	native?: IdealPostcodesNativeRecord | null;
};

/** A single address, as returned by the postcode and address list endpoints. Every other endpoint returns `Address`, the same set of fields with `native` on every record. The standard Ideal Postcodes address. Its fields follow the layout UK address databases typically use, and much of it reflects… */
export type IdealPostcodesAddressListItem = {
	id?: IdealPostcodesID | null;
	dataset?: IdealPostcodesDataset | null;
	country_iso?: IdealPostcodesCountryISO | null;
	country_iso_2?: IdealPostcodesCountryISO2 | null;
	country?: IdealPostcodesCountry | null;
	language?: IdealPostcodesLanguage | null;
	/** First address line. Often contains premise and thoroughfare information. For a commercial premise the first line is the full name of the registered organisation. Never empty. */
	line_1?: string | null;
	/** Second address line. Often contains thoroughfare and locality information. May be empty. */
	line_2?: string | null;
	/** Third address line. Takes the address elements left after `line_1` and `line_2` are filled; where the address needs more than three lines the remaining elements are joined into `line_3`, comma separated. May be empty. */
	line_3?: string | null;
	/** The town or city used to route mail to the address. For UK addresses this is the Royal Mail post town, which is a routing instruction rather than the nearest town geographically. Present on every address. */
	post_town?: string | null;
	/** Correctly formatted postcode. Capitalised and spaced. Empty (`""`) where the address has no postcode. */
	postcode?: string | null;
	/** Whatever county data is available for the address. Normally the postal county. If that is not present it falls back to the administrative county, then to the traditional county. May be empty where none of the three is present. */
	county?: string | null;
	/** Short code representing the county or province. May be empty (`""`) */
	county_code?: string | null;
	/** UPRN stands for Unique Property Reference Number and is maintained by the Ordnance Survey (OS). Local governments in the UK have allocated a unique number for each land or property. Up to 12 digits in length. Multiple Residence premises currently share the same UPRN as the parent premise. May… */
	uprn?: string | null;
	/** UDPRN stands for 'Unique Delivery Point Reference Number'. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires. Up to 8-digit numeric code. A new UDPRN is automatically assigned to… */
	udprn?: (number | string) | null;
	/** A small minority of individual premises (as identified by a UDPRN) may have multiple occupants behind the same letterbox. These are known as Multiple Residence occupants and can be queried via the Multiple Residence dataset. Simple, unique reference number for each Multiple Residence occupant.… */
	umprn?: (string | number) | null;
	/** The first part of a postcode is known as the outward code. e.g. The outward code of BR8 7RE is BR8. Enables mail to be sorted to the correct local area for delivery. This part of the code contains the area and the district to which the mail is to be delivered, e.g. 'PO1', 'SW1A' or 'B23'. Empty… */
	postcode_outward?: string | null;
	/** The second part of a postcode is known as the inward code. e.g. The inward code of BR8 7RE is 7RE. The number identifies the sector in the postal district. The number is followed by 2 letters. The letters then define one or more properties in that sector. Empty (`""`) where the address has no UK… */
	postcode_inward?: string | null;
	/** A locality that qualifies the thoroughfare. Used where the same thoroughfare name occurs more than once in a post town and no dependant thoroughfare distinguishes them. May be empty. */
	dependant_locality?: string | null;
	/** Supplements dependant locality. Supplied where the dependant locality itself occurs twice in the same locality. May be empty. */
	double_dependant_locality?: string | null;
	/** Also known as the street or road name. May be empty. */
	thoroughfare?: string | null;
	/** Supplements thoroughfare. Used where a thoroughfare name occurs twice in the same post town, to identify the address uniquely. May be empty. */
	dependant_thoroughfare?: string | null;
	/** Number identifying the premise on a thoroughfare or dependant thoroughfare. May be empty. */
	building_number?: string | null;
	/** Name of a residential or commercial premise. May be empty. Examples: - The Manor - 1-2 - A - 12A - K - Victoria House */
	building_name?: string | null;
	/** Identifies a unit where a premise is split into flats, apartments or business units. Cannot be present without either building_name or building_number. E.g. Flat 1, A, 10B. May be empty. */
	sub_building_name?: string | null;
	/** PO Box number for the address, occasionally a combination of numbers and letters. Allocated to Large User postcodes only. May be empty. */
	po_box?: string | null;
	/** Supplements organisation name to identify a department within the organisation. May be empty. */
	department_name?: string | null;
	/** Name of the business or organisation at this address. May be empty. */
	organisation_name?: string | null;
	/** Royal Mail postcode user type. UK addresses only. - `S` small user. The postcode identifies a group of delivery points. There are on average 19 delivery points per postcode, and never more than 100 - `L` large user. The postcode is assigned to a single address, either because of the volume of… */
	postcode_type?: string | null;
	/** `Y` where an organisation is present at a small user postcode. Empty (`""`) otherwise. UK addresses only. */
	su_organisation_indicator?: string | null;
	/** Two-character code (the first numeric, the second alphabetical) which, added to the postcode, uniquely identifies a delivery point. May be reused once a delivery point is deleted, though not until every remaining code in the range has been allocated. Always `1A` for a large user postcode, since… */
	delivery_point_suffix?: string | null;
	/** A pre-computed string which sensibly combines building_number, building_name and sub_building_name. Those three fields hold raw dataset values and can be difficult to parse if you are unaware of how they work together, so we also provide this single, simple premise string. Ideal if you want to… */
	premise?: string | null;
	/** The current administrative county to which the postcode has been assigned. A Unitary Authority name, where one is present. If there is no Unitary Authority, the County name is used. This information is not static, because County boundaries may change due to administrative changes. Source: ONS.… */
	administrative_county?: string | null;
	/** Postal counties were used for the distribution of mail before the Postcode system was introduced in the 1970s. The Former Postal County was the Administrative County at the time. This data rarely changes. May be empty. */
	postal_county?: string | null;
	/** Traditional counties are provided by the Association of British Counties. It is historical data, and can date from the 1800s. May be empty. */
	traditional_county?: string | null;
	/** The current district/unitary authority to which the postcode has been assigned. May be empty. */
	district?: string | null;
	/** The current administrative/electoral area to which the postcode has been assigned. May be empty for a small number of addresses. */
	ward?: string | null;
	longitude?: IdealPostcodesLongitude | null;
	latitude?: IdealPostcodesLatitude | null;
	eastings?: IdealPostcodesEastings | null;
	northings?: IdealPostcodesNorthings | null;
	/** The raw dataset record backing this address. On these two endpoints it is returned for AddressBase (`ab`, `abp`) and non-UK datasets only, never for the PAF family. Use any other endpoint for a PAF native record. */
	native?:
		| (
				| IdealPostcodesAbAddress
				| IdealPostcodesAbpAddress
				| IdealPostcodesUspsAddress
				| IdealPostcodesEcadAddress
				| IdealPostcodesEcafAddress
				| IdealPostcodesHereAddress
				| IdealPostcodesGnafAddress
				| IdealPostcodesKadasterAddress
				| IdealPostcodesKartverketAddress
				| IdealPostcodesSdfiAddress
				| IdealPostcodesCannarAddress
				| IdealPostcodesFodbosaAddress
				| IdealPostcodesMoisAddress
				| IdealPostcodesUpujpAddress
				| IdealPostcodesBevAddress
				| IdealPostcodesBanAddress
				| IdealPostcodesSwtAddress
		  )
		| null;
};

export type IdealPostcodesAddressResponse = {
	code?: number | null;
	message?: string | null;
	result?: {
		/** List of matching addresses */
		hits?: Array<IdealPostcodesAddressListItem> | null;
		total?: number | null;
		limit?: number | null;
		page?: number | null;
	} | null;
};

/** Represents an address suggestion for any address in the world */
export type IdealPostcodesAddressSuggestion = {
	id?: IdealPostcodesID | null;
	/** Address Suggestion to be displayed to the user */
	suggestion?: string | null;
	/** Always an empty object (`{}`). Retrieve the full address with `id` */
	urls?: Record<string, IdealPostcodesJsonValue> | null;
};

export type IdealPostcodesApiKey = {
	contexts?: IdealPostcodesAvailableContexts | null;
	/** Returns current context if it is in the list of available contexts for this key. */
	context?: (IdealPostcodesContext | IdealPostcodesNoContext) | null;
	/** Determines whether the key can be used by the requesting agent. Returns false if one of the following conditions is met: - Key has no lookups remaining - Daily limit has been reached on the key - Daily individual limit has been reached - Key is not being used via an authorised URL - (Sublicensed… */
	available?: boolean | null;
};

/** Automated topup status */
export type IdealPostcodesApiKeyAutomatedTopup = {
	/** Indicates whether automated top-ups are enabled */
	enabled?: boolean | null;
};

export type IdealPostcodesApiKeyCurrentPurchase = {
	/** `string` or `null` The date when this purchase will expire in simplified extended ISO format (ISO 8601). This is typically 365 days from the time of first use. This field will be `null` if the purchase has not yet been used. */
	expires?: string | null;
	/** Number of procured lookups from this purchase. */
	purchased?: number | null;
	/** Number of consumed lookups off this purchase. */
	consumed?: number | null;
};

export type IdealPostcodesApiKeyDailyLimit = {
	/** `number` or `null`. The daily lookup limit currently set on your key. `null` means the limit is currently disabled. */
	limit?: number | null;
	/** Number of lookups performed today which count towards your daily limit. */
	consumed?: number | null;
};

/** Indicates which datasets are available and added by default to the address responses */
export type IdealPostcodesApiKeyDatasets = {
	/** UK Main Address File (Postcode Address File) */
	paf?: boolean | null;
	/** UK Property Alias dataset */
	pafa?: boolean | null;
	/** UK Welsh Language Dataset */
	pafw?: boolean | null;
	/** UK Multiple Residence Dataset */
	mr?: boolean | null;
	/** UK Not Yet Built Dataset */
	nyb?: boolean | null;
	/** UK AddressBase dataset */
	ab?: boolean | null;
	/** UK AddressBase Premium dataset */
	abp?: boolean | null;
	/** Northern Ireland Pointer Dataset */
	nip?: boolean | null;
	/** US Address Dataset */
	usps?: boolean | null;
	/** Republic of Ireland: Eircode Address Database */
	ecad?: boolean | null;
	/** Republic of Ireland: Eircode Address File */
	ecaf?: boolean | null;
	/** Australia: Geocoded National Address File */
	gnaf?: boolean | null;
	/** Asia Pacific Address File */
	hereap?: boolean | null;
	/** Hong Kong Address File */
	herehk?: boolean | null;
	/** India Address File */
	herei?: boolean | null;
	/** Macau Address File */
	herem?: boolean | null;
	/** Middle East and Africa Address File */
	heremea?: boolean | null;
	/** Middle East and Africa Standalone Intermediate Maps Address File */
	heremeas?: boolean | null;
	/** North America Address File */
	herena?: boolean | null;
	/** Oceania Address File */
	hereo?: boolean | null;
	/** South America Address File */
	heresa?: boolean | null;
	/** Taiwan Address File */
	heret?: boolean | null;
	/** Eastern Europe Address File */
	hereee?: boolean | null;
	/** Western Europe Address File */
	herewe?: boolean | null;
	/** Phone validation is enabled */
	phone?: boolean | null;
	/** Email validation is enabled */
	email?: boolean | null;
	/** Netherlands: Kadaster BAG 2.0 Address File */
	kadaster?: boolean | null;
	/** Norway: Kartverket Address File */
	kartverket?: boolean | null;
	/** South Korea: MOIS Address File */
	mois?: boolean | null;
	/** Denmark: Danmarks Adresseregister (DAR) */
	sdfi?: boolean | null;
	/** Canada: Statistics Canada National Address Register */
	cannar?: boolean | null;
	/** Belgium: FOD BOSA Address File */
	fodbosa?: boolean | null;
	/** Japan: UPU Address File */
	upujp?: boolean | null;
	/** Austria: BEV Address File */
	bev?: boolean | null;
	/** France: BAN (Base Adresse Nationale) */
	ban?: boolean | null;
	/** Switzerland and Liechtenstein: Swisstopo Address File */
	swt?: boolean | null;
	/** UK GBR Cleanse */
	gbrcleanse?: boolean | null;
	/** US CASS Cleanse */
	uspscleanse?: boolean | null;
};

export type IdealPostcodesApiKeyDetails = {
	/** A name for the key */
	name?: string | null;
	contexts?: IdealPostcodesAvailableContexts | null;
	lookups_remaining?: number | null;
	daily_limit?: IdealPostcodesApiKeyDailyLimit | null;
	monthly_limit?: IdealPostcodesApiKeyMonthlyLimit | null;
	individual_limit?: IdealPostcodesApiKeyIndividualLimit | null;
	/** A list of allowed URLs. An empty list disables the check. A request is allowed when its `Origin` or `Referer` header matches an entry. Use one of these formats: - `https://www.example.com` allows one site. Scheme and host must match - `*.example.com` allows the domain and all its subdomains See… */
	allowed_urls?: Array<string> | null;
	/** Number of days to preserve personal data stored in your key usage history. Set to 0 to prevent personal data storage */
	redact_days?: number | null;
	notifications?: IdealPostcodesApiKeyNotifications | null;
	datasets?: IdealPostcodesApiKeyDatasets | null;
	automated_topups?: IdealPostcodesApiKeyAutomatedTopup | null;
	/** Current balance purchases attached to key. */
	current_purchases?: Array<IdealPostcodesApiKeyCurrentPurchase> | null;
	/** Accept IP addresses forwarded in the `IDPC-Source-IP` header */
	ip_forwarding?: boolean | null;
	/** Whether the key is enrolled in the premier support programme and monitored closely by our devops team. Read-only; managed by our team. */
	premier_support?: boolean | null;
};

export type IdealPostcodesApiKeyDetailsResponse = {
	result?: IdealPostcodesApiKeyDetails | null;
	code?: number | null;
	message?: string | null;
};

export type IdealPostcodesApiKeyIndividualLimit = {
	/** `number` or `null` Limit set on the number of lookups that can be performed from a single IP address. `null` means the limit is currently disabled. */
	limit?: number | null;
};

export type IdealPostcodesApiKeyMonthlyLimit = {
	/** `number` or `null`. The monthly lookup limit currently set on your key. `null` means the limit is currently disabled. */
	limit?: number | null;
	/** Number of lookups performed this month which count towards your monthly limit. */
	consumed?: number | null;
};

export type IdealPostcodesApiKeyNotifications = {
	/** A list of email addresses designated by you to receive notifications about this key. */
	emails?: Array<string> | null;
	/** Indicates whether email notifications are enabled. */
	enabled?: boolean | null;
	/** Balance threshold that triggers a reminder email. null means disabled. */
	balance_threshold?: number | null;
	/** Send notice when balance hits zero. */
	no_balance?: boolean | null;
	/** Send notice when rate limit is reached. */
	limit_reached?: boolean | null;
};

export type IdealPostcodesApiKeyResponse = {
	result?: IdealPostcodesApiKey | null;
	message?: string | null;
	code?: number | null;
};

export type IdealPostcodesApiKeyUsageResponse = {
	result?: IdealPostcodesKeyUsageResult | null;
	code?: number | null;
	message?: string | null;
};

export type IdealPostcodesAutocompleteResponse = {
	result?: {
		/** UK hits (the default `GBR` context) take the UK Address Suggestion shape, with `udprn`, optional `umprn` and populated `urls`. Hits in other contexts take the Address Suggestion shape, whose `urls` is empty. */
		hits?: Array<
			IdealPostcodesUkAddressSuggestion | IdealPostcodesAddressSuggestion
		> | null;
	} | null;
	code?: number | null;
	message?: string | null;
};

/** A list of available contexts for a key */
export type IdealPostcodesAvailableContexts = Array<{
	/** 3 letter ISO code */
	iso_3?: string | null;
	/** 2 letter ISO code */
	iso_2?: string | null;
	/** Country descriptor to show in Address Finder */
	description?: string | null;
	/** Emoji text icon */
	emoji?: string | null;
	/** Indicates availability of reverse geolocation search */
	rgeo?: boolean | null;
}>;

/** Address from France's Base Adresse Nationale (BAN), the official open national address database published via Etalab. BAN reaches house-number level only (`numero` + street + commune) - it carries no sub-premise (unit, floor, building) data. */
export type IdealPostcodesBanAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** The house number of the address (`numero`), without any suffix. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line (house number, suffix, and street name). Can be `null` if not present. */
	line_1?: string | null;
	/** Second address line (postcode and municipality name). Can be `null` if not present. */
	line_2?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** FANTOIR street identifier */
	id_fantoir?: string | null;
	/** House number */
	numero?: number | null;
	/** House number suffix / répétition (`bis`, `ter`, `quater`, etc.) */
	rep?: string | null;
	/** Street name */
	nom_voie?: string | null;
	/** 5-digit postal code */
	code_postal?: string | null;
	/** INSEE commune code (2-digit département + 3-digit commune) */
	code_insee?: string | null;
	/** Municipality name */
	nom_commune?: string | null;
	/** INSEE code of the pre-fusion commune (for merged municipalities) */
	code_insee_ancienne_commune?: string | null;
	/** Name of the pre-fusion commune (for merged municipalities) */
	nom_ancienne_commune?: string | null;
	/** Lambert 93 easting coordinate */
	x?: string | null;
	/** Lambert 93 northing coordinate */
	y?: string | null;
	/** Longitude (WGS84) as returned from source data */
	lon?: string | null;
	/** Latitude (WGS84) as returned from source data */
	lat?: string | null;
	/** Positional accuracy type (`entrée`, `bâtiment`, `parcelle`, `délivrance postale`, etc.) */
	type_position?: string | null;
	/** Address alias */
	alias?: string | null;
	/** Lieu-dit (named place) label */
	nom_ld?: string | null;
	/** Postal routing label */
	libelle_acheminement?: string | null;
	/** AFNOR-normalised street name */
	nom_afnor?: string | null;
	/** Source of position data (`commune`, `IGN`, etc.) */
	source_position?: string | null;
	/** Source of street name data */
	source_nom_voie?: string | null;
	/** Whether the municipality has certified this address */
	certification_commune?: boolean | null;
	/** Cadastral parcel reference(s) */
	cad_parcelles?: string | null;
};

/** An address from the Adressregister, Austria's official address register published by the Bundesamt für Eich- und Vermessungswesen (BEV) under Open Government Data Austria. One record per building at an address: the address (`adrcd`) is joined to its building (`subcd`, `objektnummer`),… */
export type IdealPostcodesBevAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Complete house number: `hnr_adr_zusammen` combined with `hnr_geb_zusammen`. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line. The building or farmstead name (`hofname`) where one is present, otherwise the street line (street name plus `address`). Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. The street line (street name plus `address`) where `line_1` holds the building name. Empty string `""` where the address has no building name. */
	line_2?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** Unique identifier of the address */
	adrcd?: string | null;
	/** Comma-separated cadastral numbers (Katastralgemeindenummer) of the land parcels associated with the address */
	kgnr?: string | null;
	/** Municipality unique identifier */
	gkz?: string | null;
	/** Locality unique identifier */
	okz?: string | null;
	/** Postal code */
	plz?: string | null;
	/** Street unique identifier */
	skz?: string | null;
	/** Census district unique identifier */
	zaehlsprengel?: string | null;
	/** Text before house number Can be empty string `""` if not present. */
	hausnrtext?: string | null;
	/** House number part 1 */
	hausnrzahl1?: number | null;
	/** House letter part 1 Can be empty string `""` if not present. */
	hausnrbuchstabe1?: string | null;
	/** House number connector 1. `-` indicates `hausnrzahl1` to `hausnrzahl2` is a range. Can be empty string `""` if not present. */
	hausnrverbindung1?: string | null;
	hausnrzahl2?: (string | number) | null;
	/** House letter part 2 Can be empty string `""` if not present. */
	hausnrbuchstabe2?: string | null;
	/** House number range scheme (even, odd, all or not specified), as German source text */
	hausnrbereich?: string | null;
	/** Complete house number of the address (combination of house number parts and letters) Can be empty string `""` if not present. */
	hnr_adr_zusammen?: string | null;
	/** Parcel number used as an address when no house number is present. `0` where unused. */
	gnradresse?: number | null;
	/** Name of building or building complex (e.g. farmstead), title cased Can be empty string `""` if not present. */
	hofname?: string | null;
	/** Easting / X coordinate in the coordinate reference system given by `epsg` */
	rw?: string | null;
	/** Northing / Y coordinate in the coordinate reference system given by `epsg` */
	hw?: string | null;
	/** Coordinate reference system identifier for `rw` and `hw` */
	epsg?: number | null;
	/** Coordinate accuracy level (building level, parcel level, etc.) */
	quelladresse?: string | null;
	/** Coordinate determination method (DKM, surveying office, municipality, etc.) */
	bestimmungsart?: string | null;
	/** Subcode to distinguish multiple buildings at the same address */
	subcd?: string | null;
	/** Object number of the building */
	objektnummer?: string | null;
	/** Comma-separated building function codes for the building (e.g. `01` pharmacy, `04` fire department, `08` school, `99` no function assigned) Can be empty string `""` if not present. */
	objfunktkennziffer?: string | null;
	/** `1` where this is the primary address for the associated building, `0` otherwise */
	hauptadresse?: number | null;
	/** House number connector 2 Can be empty string `""` if not present. */
	hausnrverbindung2?: string | null;
	hausnrzahl3?: (string | number) | null;
	/** House letter part 3 Can be empty string `""` if not present. */
	hausnrbuchstabe3?: string | null;
	/** House number connector 3 Can be empty string `""` if not present. */
	hausnrverbindung3?: string | null;
	hausnrzahl4?: (string | number) | null;
	/** House letter part 4 Can be empty string `""` if not present. */
	hausnrbuchstabe4?: string | null;
	/** Building description Can be empty string `""` if not present. */
	hausnrgebaeudebez?: string | null;
	/** Complete building designation (combination of house number and building designation) Can be empty string `""` if not present. */
	hnr_geb_zusammen?: string | null;
	/** Code indicating the primary use or function of the building (e.g. `01` one apartment, `02` two or more apartments, `05` office building) */
	eigenschaft?: string | null;
	/** Name of the municipality */
	gemeindename?: string | null;
	/** Name of the locality */
	ortsname?: string | null;
	/** Name of the street */
	strassenname?: string | null;
	/** Street type (e.g. "Allee", "Strasse") Can be empty string `""` if not present. */
	strassennamenzusatz?: string | null;
	/** Indicates whether the street type is included in the street name */
	szusadrbest?: number | null;
	/** Postal town name */
	zustellort?: string | null;
	/** Postal town identifier */
	zustellort_id?: string | null;
	/** Name of the census district */
	zaehlsprengelname?: string | null;
};

/** A Canadian civic address from the National Address Register (NAR), published by Statistics Canada under the Statistics Canada Open Licence. Each address carries its civic number, street, municipality, province and postal code, a point coordinate, and its census subdivision, federal electoral… */
export type IdealPostcodesCannarAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** House number, prefixed with the apartment or suite number and a hyphen where one is present. E.g. `1425` or `10-123 1/2`. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line. House number and street. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. Carries the PO Box or Rural Route delivery information where present. Can be empty string `""` if not present. */
	line_2?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** Globally unique identifier for location. */
	loc_guid?: string | null;
	/** Globally unique identifier for address. */
	addr_guid?: string | null;
	/** Apartment or suite number. Can be empty string `""` if not present. */
	apt_no_label?: string | null;
	/** The building number assigned to the address. Can be empty string `""` if not present. */
	civic_no?: string | null;
	/** A suffix attached to the civic number. E.g. `A` or `1/2`. Can be empty string `""` if not present. */
	civic_no_suffix?: string | null;
	/** Official street name. Can be empty string `""` if not present. */
	official_street_name?: string | null;
	/** Official street designator. E.g. `St`, `Ave`. Can be empty string `""` if not present. */
	official_street_type?: string | null;
	/** Official street direction. E.g. `N`, `SE`. Can be empty string `""` if not present. */
	official_street_dir?: string | null;
	/** Province code. E.g. `59` for British Columbia. */
	prov_code?: string | null;
	/** Census subdivision English name. Can be empty string `""` if not present. */
	csd_eng_name?: string | null;
	/** Census subdivision French name. Can be empty string `""` if not present. */
	csd_fre_name?: string | null;
	/** English code indicating the type of Census Subdivision. Can be empty string `""` if not present. */
	csd_type_eng_code?: string | null;
	/** French code indicating the type of Census Subdivision. Can be empty string `""` if not present. */
	csd_type_fre_code?: string | null;
	/** Name of the street used in the mailing address. Can be empty string `""` if not present. */
	mail_street_name?: string | null;
	/** Designator of the street used in the mailing address. Can be empty string `""` if not present. */
	mail_street_type?: string | null;
	/** Direction of the street used in the mailing address. Can be empty string `""` if not present. */
	mail_street_dir?: string | null;
	/** Municipality name used in the mailing address. Can be empty string `""` if not present. */
	mail_mun_name?: string | null;
	/** Province abbreviation used in the mailing address. Can be empty string `""` if not present. */
	mail_prov_abvn?: string | null;
	/** Postal code used in the mailing address. Returned as supplied by the provider, without a space between the forward sortation area and local delivery unit. Can be empty string `""` if not present. */
	mail_postal_code?: string | null;
	/** Legal Subdivision number within the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_lsd?: string | null;
	/** Quarter section within a section of the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_qtr?: string | null;
	/** Section number within a township of the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_sctn?: string | null;
	/** Township number within the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_twnshp?: string | null;
	/** Range number within a meridian of the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_rng?: string | null;
	/** Meridian number within the Dominion Land Survey system for the address location. Can be empty string `""` if not present. */
	bg_dls_mrd?: string | null;
	/** X coordinate of the building in the EPSG:3347 projected grid, in metres, returned as a string. Can be empty string `""` if not present. */
	bg_x?: string | null;
	/** Y coordinate of the building in the EPSG:3347 projected grid, in metres, returned as a string. Can be empty string `""` if not present. */
	bg_y?: string | null;
	/** Additional delivery information for the mailing address, such as a PO Box or Rural Route. Upper cased, with the first `BOX` token recased to `Box` (`PO Box 377`). Can be empty string `""` if not present. */
	bu_n_civic_add?: string | null;
	/** Building usage code. Can be empty string `""` if not present. */
	bu_use?: string | null;
	/** Unique identifier code for a Census Subdivision (CSD). Can be empty string `""` if not present. */
	csd_code?: string | null;
	/** Unique identifier code for a federal electoral district. Can be empty string `""` if not present. */
	fed_code?: string | null;
	/** Name of the federal electoral district in English. Can be empty string `""` if not present. */
	fed_eng_name?: string | null;
	/** Name of the federal electoral district in French. Can be empty string `""` if not present. */
	fed_fre_name?: string | null;
	/** Unique identifier code for an economic region. Can be empty string `""` if not present. */
	er_code?: string | null;
	/** Name of the economic region in English. Can be empty string `""` if not present. */
	er_eng_name?: string | null;
	/** Name of the economic region in French. Can be empty string `""` if not present. */
	er_fre_name?: string | null;
	reppoint_latitude?: IdealPostcodesLatitude | null;
	reppoint_longitude?: IdealPostcodesLongitude | null;
};

export type IdealPostcodesCarrier = {
	/** The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) for the carrier. */
	network_code?: string | null;
	/** The full name of the carrier that number is associated with. */
	name?: string | null;
	/** Country that number is associated with. In ISO 3166-1 alpha-2 format. */
	country?: string | null;
	/** Type of network that number is associated with. */
	network_type?: string | null;
} | null;

export type IdealPostcodesCleanseResponse = {
	code?: number | null;
	message?: string | null;
	result?:
		| (IdealPostcodesGbrCleanseMatch | IdealPostcodesGbrCleanseNoMatch)
		| null;
};

export type IdealPostcodesConfig = {
	/** Timestamp for when the config was last updated */
	updatedAt?: string | null;
	/** Timestamp for when the config was created */
	createdAt?: string | null;
	/** A unique name to identify the configuration payload */
	name?: string | null;
	/** A serialised payload of up to `65536` characters */
	payload?: string | null;
};

export type IdealPostcodesConfigResponse = {
	result?: IdealPostcodesConfig | null;
	code?: number | null;
	message?: string | null;
};

export type IdealPostcodesConfigsResponse = {
	/** List of configurations */
	result?: {
		configs?: Array<IdealPostcodesConfig> | null;
	} | null;
	message?: string | null;
	code?: number | null;
};

/** Limits search results within a geographical boundary or country. */
export type IdealPostcodesContext = string;

/** Full country names (ISO 3166) */
export type IdealPostcodesCountry = string;

/** 3 letter country code (ISO 3166-1) */
export type IdealPostcodesCountryISO = string;

/** 2 letter country code (ISO 3166-1) */
export type IdealPostcodesCountryISO2 = string;

/** Indicates the provenance of an address. */
export type IdealPostcodesDataset = string;

/** Eastings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid). Northern Ireland Eastings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system). Metres from origin. E.g.… */
export type IdealPostcodesEastings = string | number;

/** ECAD is the Eircode Address Database. It carries every ECAF postal address element plus GeoDirectory identifiers, building and organisation attributes, administrative area references and An Post sorting information. English and Irish language versions of each address are indexed separately and… */
export type IdealPostcodesEcadAddress = IdealPostcodesEircBase & {
	dataset?: string | null;
	/** Unique ECAD identifier for the postal address. Up to 10 digits. */
	ecad_id?: string | null;
	/** GeoDirectory identifier for the organisation. Empty string if the address has no organisation. */
	organisation_id?: string | null;
	/** GeoDirectory identifier for the address point. */
	address_point_id?: string | null;
	/** GeoDirectory identifier for the building. */
	building_id?: string | null;
	/** GeoDirectory identifier for the building group. Empty string if the address has no building group. */
	building_group_id?: string | null;
	/** GeoDirectory identifier for the primary thoroughfare. */
	primary_thoroughfare_id?: string | null;
	/** GeoDirectory identifier for the secondary thoroughfare. Empty string if the address has no secondary thoroughfare. */
	secondary_thoroughfare_id?: string | null;
	/** GeoDirectory identifier for the primary locality. Empty string if the address has no primary locality. */
	primary_locality_id?: string | null;
	/** GeoDirectory identifier for the secondary locality. Empty string if the address has no secondary locality. */
	secondary_locality_id?: string | null;
	/** The name of the post town associated with the premises for postal delivery purposes. Returned in the language given by `language`, and mirrors `tertiary_locality` for this dataset. The post town is a significant element of the Postal Address, however it is not always populated in an address. The… */
	post_town?: string | null;
	/** GeoDirectory identifier for the post town. */
	post_town_id?: string | null;
	/** GeoDirectory identifier for the post county. Empty string if the address has no post county. */
	post_county_id?: string | null;
	/** NUA means "non-unique address". The NUA field contains `true` when the address is a non-unique address, and `false` when it is a unique address. Ireland has a very high level of non-unique addresses (NUA), i.e. the address does not contain a unique building number or name. Approximately 35% of… */
	nua?: boolean | null;
	/** Gaeltacht refers to a district where the Irish government recognises that the Irish language is the predominant language. Returns `true` if address is in a Gaeltacht area and `false` if not. */
	gaeltacht?: boolean | null;
	/** Addresses points can assume one of the following values: - Residential Address Point. This type of address point has one residential addresses associated with it. - Non-Residential Address Point. This type of address point has one or more non-residential address (business, club or other… */
	address_type?: string | null;
	/** The building type can assume one of the following values: - Single Occupancy Residential Building. This type of building contains one residential address. - Multi Occupancy Residential Building. This type of building contains multiple residential addresses. - Single Occupancy Non-Residential… */
	building_address_type?: string | null;
	/** The building group type can be: - Residential Building Group. This type of building group contains buildings with residential addresses only. - Non-Residential Building Group This type of building group contains buildings with non-residential addresses (business, club or other organisation)… */
	building_group_address_type?: string | null;
	/** The locality type can be: - Rural Locality. This is generally a townland. - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc. - Shopping District. Shopping Centre. - Housing Estate. Residential Housing Estate. - Village. Based on Census 2011 population < 1,500. - Town.… */
	primary_locality_address_type?: string | null;
	/** The locality type can be: - Rural Locality. This is generally a townland. - Industrial Estate. Industrial Estate, Industrial Park, Business Campus, etc. - Shopping District. Shopping Centre. - Housing Estate. Residential Housing Estate. - Village. Based on Census 2011 population < 1,500. - Town.… */
	secondary_locality_address_type?: string | null;
	/** Describes the type of building, e.g. detached, semi-detached, bungalow. */
	building_type?: string | null;
	/** A Yes/No field, indicating whether or not the building is a holiday home. Empty string if unknown. */
	holiday_home?: string | null;
	/** A Yes/No field, indicating whether or not the building is under construction. Empty string if unknown. */
	under_construction?: string | null;
	/** Can be one of: - `R` Residential - `C` Commercial - `B` Both - `U` Unknown Empty string if the building carries no use information. */
	building_use?: string | null;
	/** A Yes/No field, indicating whether the building is vacant. Empty string if unknown. */
	vacant?: string | null;
	/** A Yes/No field, indicating whether the organisation is vacant. Empty string if unknown or the address has no organisation. */
	org_vacant?: string | null;
	/** The NACE Code for the Category. */
	nace_code?: string | null;
	/** Name of the NACE Category */
	nace_category?: string | null;
	/** Name of local authority */
	local_authority?: string | null;
	/** Unique Identifier for the Electoral Division, from the 2017 data. Electoral Divisions are legally defined administrative areas in Ireland. There are 3,441 Electoral Divisions, each a sub-division of a County. Note that this field is subject to breaking changes if a new generation of government… */
	ded_id?: string | null;
	/** Unique Identifier for the Small Area, from the 2017 data. Small Area boundaries are sub-divisions of Electoral Divisions. A normal Small Area comprises approximately 80-120 dwellings, created by the National Institute of Regional and Spatial Analysis (NIRSA) on behalf of Ordnance Survey Ireland… */
	small_area_id?: string | null;
	/** Unique Identifier for the townland, from the 2017 data. A townland is a small geographical division of land commonly used in Ireland, and the building block for higher-level Electoral Divisions. Townland names may not be unique within a County. Note that this field is subject to breaking changes… */
	townland_id?: string | null;
	/** Unique Identifier for the Gaeltacht area, from the 2017 data. There are 7 Gaeltacht areas. Empty string if the address is not in a Gaeltacht. Note that this field is subject to breaking changes if a new generation of government data IDs is released. Currently this uses 2017 IDs. Contact us to be… */
	gaeltacht_id?: string | null;
	/** An Post sorting information. */
	postaim_presort_61?: string | null;
	/** An Post sorting information. */
	postaim_presort_152?: string | null;
	/** An Post publicity post zone information. */
	publicity_post_zone?: string | null;
};

/** ECAF is the Eircode Address File, which holds one record per Irish postal address. English and Irish language versions of each address are indexed separately and distinguished by `language`. Unavailable elements are returned as an empty string, never `null`. ECAF carries no coordinates, so… */
export type IdealPostcodesEcafAddress = IdealPostcodesEircBase & {
	dataset?: string | null;
	/** The unique identifier in the ECAF is the `ecaf_id`. This unique identifier allows each address in the ECAF to be uniquely identified. It can also be used as index once the data has been imported into a relational database. This is a numeric field that can store values from 0 to 2,147,483,647. It… */
	ecaf_id?: string | null;
};

/** Address elements shared by every Eircode (GeoDirectory) dataset. Not returned on its own - see `EcafAddress` and `EcadAddress`. Unavailable elements are returned as an empty string, never `null`. */
export type IdealPostcodesEircBase = {
	id?: IdealPostcodesID | null;
	/** Source of address */
	dataset?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Address Line 1 */
	line_1?: string | null;
	/** Address Line 2 */
	line_2?: string | null;
	/** Address Line 3 */
	line_3?: string | null;
	/** Address Line 4 */
	line_4?: string | null;
	/** Address Line 5 */
	line_5?: string | null;
	/** Address Line 6 */
	line_6?: string | null;
	/** Address Line 7 */
	line_7?: string | null;
	/** Address Line 8 */
	line_8?: string | null;
	/** Address Line 9 */
	line_9?: string | null;
	/** The department or division within an organisation, e.g. `Accounts Department`. If the department element exists, then the organisation must also exist. */
	department?: string | null;
	/** Organisation name, e.g. `Oak Tree Limited`. */
	organisation?: string | null;
	/** The sub-building refers to an apartment, flat or unit within a building, e.g. `Flat 1`. */
	sub_building_name?: string | null;
	/** The name given to the building, e.g. `Rose Cottage`. Prepended by sub building, if any, when the sub building does not appear on a line to itself. The building name is omitted if it is the same as either the Organisation or Building Group. */
	building_name?: string | null;
	/** A number associated with the whole building. The building number may have a numeric and an alphanumeric component, which are concatenated e.g. 2A, or alternatively will have a simple building number or a complex building number. The building number always relates to the whole building and not a… */
	building_number?: string | null;
	/** A building group is a collection of buildings with a collective name, located on or near the same thoroughfare, e.g. `Marrian Terrace`. */
	building_group?: string | null;
	/** The name of the thoroughfare on which premises are located, e.g. `Griffith Road`. It may appear on a line by itself or be appended to either a sub building or building number. Addresses with thoroughfares can sometimes have the thoroughfare excluded where a Building Group exists, such as a… */
	primary_thoroughfare?: string | null;
	/** It is never present without a primary thoroughfare. The primary thoroughfare is dependent on the secondary thoroughfare and appears before the secondary thoroughfare in any address. Secondary thoroughfare are generally used to assist locating a primary thoroughfare. */
	secondary_thoroughfare?: string | null;
	/** First locality elements which can refer to areas, districts, industrial estates, towns, etc. The primary locality refers to the specific place the address is. In urban areas, the primary locality can be required to distinguish between two thoroughfares of the same name in the same district or… */
	primary_locality?: string | null;
	/** Never present without a primary locality. The secondary locality has a wider geographic scope than the primary locality. It is the secondary locality therefore which differentiates addresses with the same primary locality name within the same county. Secondary localities are more likely to be… */
	secondary_locality?: string | null;
	/** Also known as the Post Town. The name of the post town associated with the premises for postal delivery purposes. This includes Dublin Postal Districts "Dublin 1" to "Dublin 24". The post town is a significant element of the Postal Address, however it is not always populated in an address. The… */
	tertiary_locality?: string | null;
	/** One of the 26 Counties in the Republic of Ireland. These counties are sub-national divisions used for the purposes of administrative, geographical and political demarcation. Post County is the County associated with the Post Town, not the geographic county in which the building is located. The… */
	post_county?: string | null;
	/** The seven character Eircode has an A65 F4E2 format. The Eircode is a mandatory address element. The last line of a Postal Address will contain the Eircode, displayed with a space. e.g. `A65 F4E2`. The Eircode is always the last line of a Postal Address generated within the state, e.g. if an… */
	eircode?: string | null;
	/** The address reference is the An Post GeoDirectory address reference identifier used by the Universal Service Provider. */
	address_reference?: string | null;
	longitude?: IdealPostcodesLongitude | null;
	latitude?: IdealPostcodesLatitude | null;
};

export type IdealPostcodesEmail = {
	result?: string | null;
	/** Returns `true` if the email can be delivered */
	deliverable?: boolean | null;
	/** Returns `true` if email comes from a disposable email service like temp-mail */
	disposable?: boolean | null;
	/** Returns `true` if the email originates from a free service like Outlook or Gmail. */
	free?: boolean | null;
	/** Returns `true` if email address represents an organisational role like `admin`, `support`, `postmaster` etc */
	role?: boolean | null;
	/** Returns `true` if this domain accepts all emails regardless of username */
	catchall?: boolean | null;
	/** Returns an array of suggested email addresses if the email address is not deliverable. The suggested emails are not validated. */
	suggestions?: Array<string> | null;
};

export type IdealPostcodesEmailResponse = {
	code?: number | null;
	message?: string | null;
	result?: (IdealPostcodesEmail | IdealPostcodesUnknownEmail) | null;
};

/** A Belgian address from BeSt Address, the open address register published by FOD BOSA (Federal Public Service Policy and Support), covering Flanders, Wallonia and the Brussels Capital Region. Each address carries its street, house number and, where one exists, box number, the municipality… */
export type IdealPostcodesFodbosaAddress = {
	id?: IdealPostcodesID | null;
	/** Dataset the address originates from. */
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** House number, duplicated from `house_number` for consistency with other datasets. It does not identify the address on its own: boxes on the same number differ only by `box_number`. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line. Street name, house number and, where present, box number, rendered in the address language. Can be empty string `""` if not present. */
	line_1?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** X coordinate of the address in the BD72 / Belgian Lambert 72 (EPSG:31370) coordinate system. */
	epsg_31370_x?: string | null;
	/** Y coordinate of the address in the BD72 / Belgian Lambert 72 (EPSG:31370) coordinate system. */
	epsg_31370_y?: string | null;
	/** Latitude of the address in the WGS84 (EPSG:4326) coordinate system. String form of `latitude`. */
	epsg_4326_lat?: string | null;
	/** Longitude of the address in the WGS84 (EPSG:4326) coordinate system. String form of `longitude`. */
	epsg_4326_lon?: string | null;
	/** Address local identifier assigned by the data supplier. Not unique on its own - the three regional files each number from scratch, so the same identifier can appear once per region. Use `id`, or `(address_id, street_id, municipality_id)`, to identify an address. */
	address_id?: string | null;
	/** Box or apartment number. Can be empty string `""` if not present. */
	box_number?: string | null;
	/** House number. Can be empty string `""` if not present. */
	house_number?: string | null;
	/** Municipality local identifier (NIS code) assigned by the data supplier. */
	municipality_id?: string | null;
	/** Municipality name in German. Can be empty string `""` if not present. */
	municipality_name_de?: string | null;
	/** Municipality name in French. Can be empty string `""` if not present. */
	municipality_name_fr?: string | null;
	/** Municipality name in Dutch. Can be empty string `""` if not present. */
	municipality_name_nl?: string | null;
	/** Postal code. 4 digits, first digit non-zero. */
	postcode?: string | null;
	/** Post town name in French. Can be empty string `""` if not present. Brussels Capital Region addresses carry no post names - use `municipality_name_fr` instead. */
	postname_fr?: string | null;
	/** Post town name in Dutch. Can be empty string `""` if not present. Brussels Capital Region addresses carry no post names - use `municipality_name_nl` instead. */
	postname_nl?: string | null;
	/** Street local identifier assigned by the data supplier. */
	street_id?: string | null;
	/** Street name in German. Can be empty string `""` if not present. */
	streetname_de?: string | null;
	/** Street name in French. Can be empty string `""` if not present. */
	streetname_fr?: string | null;
	/** Street name in Dutch. Can be empty string `""` if not present. */
	streetname_nl?: string | null;
	/** ISO 3166-2 code of the region in which the address is located. One of `BE-BRU` (Brussels Capital Region), `BE-VLG` (Flanders) or `BE-WAL` (Wallonia). */
	region_code?: string | null;
	/** Address lifecycle status assigned by the data supplier. Only `current` addresses are indexed and served, so this is always `current`. The supplier's remaining codes (`proposed`, `reserved`, `retired`, `rejected`) are filtered out. */
	status?: string | null;
};

export type IdealPostcodesGbrCleanseMatch = {
	/** Originally submitted query */
	query?: string | null;
	/** Nearest matching address */
	match?: IdealPostcodesAddress | null;
	/** The number of addresses we matched to the input. We return the closest match by default. */
	count?: number | null;
	/** A score represented as a number between 1 and 0. Fit compares the address elements present in your query against the matching address elements. It does not incorporate elements you have not presented in the score. Fit and `confidence` are usually equal. Base decisions on `confidence`. */
	fit?: number | null;
	/** A confidence score represented as a number between 1 and 0. 1 indicates a full match. 0 indicates no complete matching elements. */
	confidence?: number | null;
	/** Match indicator for the organisation */
	organisation_match?: string | null;
	/** Match indicator for the premise */
	premise_match?: string | null;
	/** Match indicator for the postcode */
	postcode_match?: string | null;
	/** Match indicator for the street */
	thoroughfare_match?: string | null;
	/** Match indicator for the locality */
	locality_match?: string | null;
	/** Match indicator for the post_town */
	post_town_match?: string | null;
};

export type IdealPostcodesGbrCleanseNoMatch = {
	/** Originally submitted query */
	query?: string | null;
	/** Nearest matching address */
	match?: IdealPostcodesJsonValue | null;
	count?: number | null;
	fit?: number | null;
	confidence?: number | null;
	organisation_match?: string | null;
	premise_match?: string | null;
	postcode_match?: string | null;
	thoroughfare_match?: string | null;
	locality_match?: string | null;
	post_town_match?: string | null;
};

export type IdealPostcodesGbrResolveAddressResponse = {
	code?: number | null;
	message?: string | null;
	result?: IdealPostcodesAddress | null;
};

/** The GeoNames record backing a place, as indexed. Only administrative divisions (feature class `A`) and capital or seat-of-administration cities (feature codes `PPLC` and `PPLA*`) are indexed. Historical features (feature codes ending in `H`) are excluded. */
export type IdealPostcodesGeonamesPlace = {
	/** Unique place ID */
	id?: string | null;
	/** Indicates the provenance of a place */
	dataset?: string | null;
	/** Unique identifier for GeoNames place */
	geonameid?: number | null;
	/** Place name (UTF8) */
	name?: string | null;
	/** Place name (ASCII). Empty string if not available */
	asciiname?: string | null;
	/** List of alternate names for the place */
	alternatenames?: Array<string> | null;
	language?: IdealPostcodesLanguage | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** GeoNames single letter feature class (http://www.geonames.org/export/codes.html). Only two are indexed - `A` Country, state, region - `P` City, village */
	feature_class?: string | null;
	/** Full GeoNames feature code (http://www.geonames.org/export/codes.html) */
	feature_code?: string | null;
	/** 2 letter ISO country code. Empty string if not available */
	country_code?: string | null;
	/** 3 letter ISO country code derived from `country_code`. Empty string if the country cannot be resolved */
	country_iso?: string | null;
	/** List of other country codes mapping to this place */
	cc2?: Array<string> | null;
	/** Name of first administrative area. Empty string if not available */
	admin1_name?: string | null;
	/** GeoName ID for first administrative area */
	admin1_geonameid?: number | null;
	/** Fipscode (subject to change to iso code) */
	admin1_code?: string | null;
	/** Name of second administrative area. Empty string if not available */
	admin2_name?: string | null;
	/** GeoName ID for second administrative area */
	admin2_geonameid?: number | null;
	/** Code for the second administrative division */
	admin2_code?: string | null;
	/** Code for third level administrative division */
	admin3_code?: string | null;
	/** Code for fourth level administrative division */
	admin4_code?: string | null;
	/** Population at place. Represented as a string as it can be larger than a 32 bit integer */
	population?: string | null;
	/** Elevation in metres. `null` if not available */
	elevation?: number | null;
	/** Digital elevation model (srtm3 or gtopo30), average elevation in metres */
	dem?: number | null;
	/** The IANA timezone ID. Empty string if not available */
	timezone?: string | null;
	/** Date the GeoNames record was last modified */
	modification_date?: string | null;
};

/** An Australian address from the Geocoded National Address File (G-NAF), published by Geoscape. Covers Australia and the external territories of Cocos (Keeling) Islands, Christmas Island and Norfolk Island. Every attribute is always present. The API returns fields with no value as an empty string… */
export type IdealPostcodesGnafAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** First address line. The building name where one is recorded, otherwise the street line. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. The street line where `line_1` carries a building name. Can be empty string `""` if not present. */
	line_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Address / House Number uniquely identifying the address along the specified street. For a ranged address this is the number matched from the query, not the whole range. Can be empty string `""` if not present. */
	address?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** The Persistent Identifier is unique to the real world feature this record represents. */
	address_detail_pid?: string | null;
	/** ISO 8601 date-time this record was created. */
	date_created?: string | null;
	/** ISO 8601 date-time this record was last modified (not retired/recreated in line with ICSM standard). Empty string `""` if the record has never been modified. */
	date_last_modified?: string | null;
	/** ISO 8601 date-time this record was retired. Empty string `""` if the record is current. */
	date_retired?: string | null;
	/** Combines both building/property name fields. Field length: up to 200 alphanumeric characters (AS4590:2006 5.7). */
	building_name?: string | null;
	/** Lot number prefix. Field length: up to two alphanumeric characters (AS4590:2006 5.8.1). */
	lot_number_prefix?: string | null;
	/** Lot number. Field length: up to five alphanumeric characters (AS4590:2006 5.8.1). */
	lot_number?: string | null;
	/** Lot number suffix. Field length: up to two alphanumeric characters (AS4590:2006 5.8.1). */
	lot_number_suffix?: string | null;
	/** Specification of the type of a separately identifiable portion within a building/complex. Field Length: up to seven upper case alpha characters (AS4590:2006 5.5.1.1). */
	flat_type_code?: string | null;
	/** Flat/unit number prefix. Field length: up to two alphanumeric characters (AS4590:2006 5.5.1.2). */
	flat_number_prefix?: string | null;
	flat_number?: (string | number) | null;
	/** Flat/unit number suffix. Field length: up to two alphanumeric characters (AS4590:2006 5.5.1.2). */
	flat_number_suffix?: string | null;
	/** Level type. Field length: up to four alphanumeric characters (AS4590:2006 5.5.2.1). */
	level_type_code?: string | null;
	/** Level number prefix. Field length: up to two alphanumeric characters (AS4590:2006 5.5.2.2). */
	level_number_prefix?: string | null;
	level_number?: (string | number) | null;
	/** Level number suffix. Field length: up to two alphanumeric characters (AS4590:2006 5.5.2.2). */
	level_number_suffix?: string | null;
	/** Prefix for the first (or only) number in range. Field length: up to three uppercase alphanumeric characters (AS4590:2006 5.5.3.1). */
	number_first_prefix?: string | null;
	number_first?: (string | number) | null;
	/** Suffix for the first (or only) number in range. Field length: up to two uppercase alphanumeric characters (AS4590:2006 5.5.3.1). */
	number_first_suffix?: string | null;
	/** Prefix for the last number in range. Field length: up to three uppercase alphanumeric characters (AS4590:2006 5.5.3.2). */
	number_last_prefix?: string | null;
	number_last?: (string | number) | null;
	/** Suffix for the last number in range. Field length: up to two uppercase alphanumeric characters (AS4590:2006 5.5.3.2). */
	number_last_suffix?: string | null;
	/** Identifier of the street locality this address sits on. Not mandatory - some G-NAF records do not require a street (e.g. a remote rural property). */
	street_locality_pid?: string | null;
	/** A = Alias record, P = Principal record. */
	alias_principal?: string | null;
	/** Postcodes are optional as prescribed by AS4819 and AS4590:2006 5.13. */
	postcode?: string | null;
	/** Private street information. This is not broken up into name/type/suffix. Field length: up to 75 alphanumeric characters. This is not currently populated. */
	private_street?: string | null;
	/** Generic parcel id field derived from the Geoscape Australia's Cadastre parcel where available. */
	legal_parcel_id?: string | null;
	confidence?: (string | number) | null;
	/** Binary indicator of the level of geocoding this address has. e.g. 0 = 000 = (No geocode), 1 = 001 = (No Locality geocode, No Street geocode, Address geocode), etc. */
	level_geocoded_code?: number | null;
	/** Indicator that identifies if the address is P (Primary) or S (secondary). */
	primary_secondary?: string | null;
	/** Comma separated alias types for this address (e.g. "Synonym"), one per alias record. */
	alias_type_code?: string | null;
	/** Unique abbreviation for the geocode type of the default geocode. */
	geocode_type_code?: string | null;
	default_latitude?: (string | number) | null;
	default_longitude?: (string | number) | null;
	/** The code indicating the type of change, for example, LOC-STN for locality name and street name change. */
	address_change_type_code?: string | null;
	/** Code for the 2016 mesh block match e.g. 1. */
	mb_2016_match_code?: string | null;
	/** Code for the 2021 mesh block match e.g. 1. */
	mb_2021_match_code?: string | null;
	/** Address type (e.g. "Postal", "Physical"). */
	address_type?: string | null;
	/** Address site name. Field length: 200 alphanumeric characters. */
	address_site_name?: string | null;
	/** Comma separated identifiers relating to each geocoded site (e.g. "Transformer 75658"), one per site geocode record. */
	geocode_site_name?: string | null;
	/** Comma separated abbreviations for each site geocode feature (e.g. "PRCL") (SAWG 7.4.1), one per site geocode record. */
	site_geocode_type_code?: string | null;
	/** Comma separated spatial precision of each site geocode, expressed as a number in the range 1 (unique identification of feature) to 6 (feature associated to region i.e. postcode). */
	reliability_code?: string | null;
	/** Comma separated measurements (metres) of each site geocode from other geocodes associated with the same address persistent identifier. */
	site_boundary_extent?: string | null;
	/** Comma separated planimetric accuracy of each site geocode. */
	site_planimetric_accuracy?: string | null;
	/** Comma separated elevation of each site geocode. This field is not currently populated. */
	elevation?: string | null;
	/** Comma separated longitude of each site geocode (GDA2020). */
	site_longitude?: string | null;
	/** Comma separated latitude of each site geocode (GDA2020). */
	site_latitude?: string | null;
	geocode_type_priority_order?: (string | number) | null;
	/** Comma separated priority order of each site geocode type, 1 (most precise) to 29 (least precise), one per site geocode record. */
	site_geocode_priority_order?: string | null;
	/** The name of the locality or suburb. */
	locality_name?: string | null;
	/** Required to differentiate localities of the same name within a state. */
	primary_postcode?: string | null;
	/** Describes the class of locality (e.g. Gazetted, topographic feature etc.). Lookup to locality class. */
	locality_class_code?: string | null;
	locality_gnaf_reliability_code?: (string | number) | null;
	/** Comma separated alias names for the locality or suburb. */
	locality_alias_name?: string | null;
	/** Comma separated postcodes, one per locality alias. */
	locality_alias_postcode?: string | null;
	/** Comma separated alias type codes, one per locality alias. */
	locality_alias_type_code?: string | null;
	locality_planimetric_accuracy?: (string | number) | null;
	locality_latitude?: (string | number) | null;
	locality_longitude?: (string | number) | null;
	/** The 2016 mesh block code. */
	mb_2016_code?: string | null;
	/** The 2021 mesh block code. */
	mb_2021_code?: string | null;
	/** Comma separated join type codes, one per primary/secondary link on this address. Each is 1 OR 2 when the root address:- Code 1: Automatically generated when the primary and secondary addresses share the same street number, street name (and type) and locality name components. Code 2: Manually… */
	ps_join_type_code?: string | null;
	/** The state or territory name, title cased. E.g. Tasmania. */
	state_name?: string | null;
	/** The state or territory abbreviation. */
	state_abbreviation?: string | null;
	/** Defines whether this street represents a confirmed or unconfirmed street. */
	street_class_code?: string | null;
	/** Street name. e.g. "Barney". */
	street_name?: string | null;
	/** The street type code. e.g. "Street". */
	street_type_code?: string | null;
	/** The street suffix code. e.g. "West". */
	street_suffix_code?: string | null;
	gnaf_street_confidence?: (string | number) | null;
	street_locality_gnaf_reliability_code?: (string | number) | null;
	/** Comma separated street alias names. e.g. "Poplar". */
	street_locality_alias_street_name?: string | null;
	/** Comma separated street type codes, one per street alias. e.g. "Place". */
	street_locality_alias_street_type_code?: string | null;
	/** Comma separated street suffix codes, one per street alias. e.g. "West". */
	street_locality_alias_street_suffix_code?: string | null;
	/** Comma separated alias type codes, one per street alias. */
	street_locality_alias_type_code?: string | null;
	street_locality_boundary_extent?: (string | number) | null;
	street_locality_planimetric_accuracy?: (string | number) | null;
	street_locality_latitude?: (string | number) | null;
	street_locality_longitude?: (string | number) | null;
	/** Abbreviation of the street type. e.g. "St". */
	street_type_name?: string | null;
	/** Comma separated abbreviations of the street type, one per street alias. e.g. "St". */
	street_locality_alias_street_type_name?: string | null;
};

/** An address from HERE Technologies' map data, covering 230 countries and territories across twelve regional datasets named in `dataset`. Each address carries its address lines, house number (`address`), street name, HERE's administrative hierarchy (`order1_name`, `order2_name`, `order8_name`,… */
export type IdealPostcodesHereAddress = {
	id?: IdealPostcodesID | null;
	/** Three character country code based on ISO Standard 3166. */
	country_iso?: string | null;
	/** HERE regional dataset the address was sourced from. */
	dataset?: string | null;
	/** ISO 639-1 language code of the record, mapped down from HERE's three-letter code. Taken from the address point, the road for a range, the point of interest or the administrative place for a locality. */
	language?: string | null;
	/** First address line. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. Can be empty string `""` if not present. */
	line_2?: string | null;
	/** Third address line. Always the empty string `""` for HERE records, which produce at most two lines. */
	line_3?: string | null;
	/** Fourth address line. Always the empty string `""` for HERE records, which produce at most two lines. */
	line_4?: string | null;
	/** Fifth address line. Always the empty string `""` for HERE records, which produce at most two lines. */
	line_5?: string | null;
	/** Address / House Number uniquely identifying the address along the specified road link. Can be empty string `""` if not present. */
	address?: string | null;
	delivery_latitude?: (string | number) | null;
	delivery_longitude?: (string | number) | null;
	/** Name of the Building to which the Point Address is associated. Can be empty string `""` if not present. */
	building_name?: string | null;
	latitude?: (string | number) | null;
	longitude?: (string | number) | null;
	/** The full spelling of the street name, including Prefix, Base Name, Suffix, Street Type, and Direction on Sign. Can be empty string `""` if not present. */
	street_name?: string | null;
	/** Full postal code; could be numeric or alphanumeric postal code. Can be empty string `""` if not present. */
	postal_code?: string | null;
	/** Identifies the highest administrative level in which a country can be subdivided. Can be empty string `""` if not present. */
	order1_name?: string | null;
	/** Identifies an intermediate administrative level of a country and is a sub-division of an Order-1 area. Only countries with a five (or more) level administrative hierarchy have Order-2 administrative levels defined. This feature can be used for destination selection and map display. Can be empty… */
	order2_name?: string | null;
	/** Identifies the lowest level of the country's administrative hierarchy that is present country-wide. (No gaps exist in the coverage.) Can be empty string `""` if not present. */
	order8_name?: string | null;
	/** Identifies the lowest administrative level for a country. This level does not cover the entire country, (as opposed to the Order-8 Area level which does cover the entire country). This feature should be used in conjunction with Zone and Order-8 Area for destination selection. The Built-up Area… */
	builtup_name?: string | null;
	/** Name of the point of interest. Populated for point of interest records only. Can be empty string `""` if not present. */
	poi_name?: string | null;
	/** Name of the Building associated with a Micro Point Address. Can be empty string `""` if not present. */
	building_unit_name?: string | null;
	/** Name of floor or level within a building associated with a Micro Point Address. Can be empty string `""` if not present. */
	level_name?: string | null;
	/** Name of the unit (suite, etc) associated with a Micro Point Address. Can be empty string `""` if not present. */
	unit_name?: string | null;
	/** Additional address or building information. Can be empty string `""` if not present. */
	suppl_address_info?: string | null;
	/** Name of the group of buildings with which the address is associated. Can be empty string `""` if not present. */
	building_grp_name?: string | null;
};

/** Globally unique internally generated identifier for an address */
export type IdealPostcodesID = string;

export type IdealPostcodesInvalidPhoneNumber = {
	valid?: boolean | null;
	/** Phone number formatted to local standard */
	national_format?: string | null;
	/** Phone number formatted to international standard */
	international_format?: string | null;
	/** Country code in 3 letter ISO format */
	iso_country?: string | null;
	/** Country code in 2 letter ISO format */
	iso_country_2?: string | null;
	/** Full country name */
	country?: string | null;
	/** Representation of current phone carrier information like network code, name, country, network type */
	current_carrier?: string | null;
	/** Representation of original phone carrier information like network code, name, country, network type */
	original_carrier?: string | null;
};

/** A Netherlands address as recorded in the Kadaster BAG (Basisregistratie Adressen en Gebouwen), the Dutch national register of addresses and buildings. Fields are grouped by the BAG object they originate from: the verblijfsobject (unprefixed) and the related `nummeraanduidingen_`, `pand_`,… */
export type IdealPostcodesKadasterAddress = {
	id?: IdealPostcodesID | null;
	/** Dataset the address originates from. */
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** First address line: street name followed by house number. Empty string `""` if not available. */
	line_1?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** House number, uniquely identifying the address along the specified street. Combines huisnummer, huisletter and huisnummertoevoeging. Empty string `""` if not available. */
	address?: string | null;
	/** The unique identifier of a BAG verblijfsobject. */
	identificatie?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** The purpose of use of the verblijfsobject. E.g. `woonfunctie` (residential), `kantoorfunctie` (office), `winkelfunctie` (retail). */
	gebruiksdoel?: string | null;
	/** The floor area of the verblijfsobject in square metres. */
	oppervlakte?: number | null;
	/** Verblijfsobject status. E.g. `Verblijfsobject in gebruik` (in use). */
	status?: string | null;
	/** Indicates that a verblijfsobject has been included in the registry as a result of an observation, without there being a regular source document for this inclusion at the time of registration. */
	geconstateerd?: boolean | null;
	/** Date on which the verblijfsobject source document was created. */
	documentdatum?: string | null;
	/** The unique identifier of the verblijfsobject source document. */
	documentnummer?: string | null;
	voorkomenidentificatie?: (string | number) | null;
	/** The time at which a version of a verblijfsobject is valid in reality in accordance with the effective date in the source document. ISO 8601 timestamp. Empty string `""` if not available. */
	begin_geldigheid?: string | null;
	/** The time at which a version of a verblijfsobject is no longer valid in reality. ISO 8601 timestamp. Empty string `""` if not available. */
	eind_geldigheid?: string | null;
	/** The time at which a version of a verblijfsobject is registered by the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	tijdstip_registratie?: string | null;
	/** The time at which a version of a verblijfsobject is no longer valid according to the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	eind_registratie?: string | null;
	/** The time at which a version of a verblijfsobject is registered in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	tijdstip_registratie_lv?: string | null;
	/** The time at which a version of a verblijfsobject is no longer valid in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	tijdstip_eind_registratie_lv?: string | null;
	/** The unique identifier of a BAG nummeraanduidingen object. Empty string `""` if not available. */
	nummeraanduidingen_identificatie?: string | null;
	/** The house number assigned to a nummeraanduiding object by or on behalf of the municipal council. Empty string `""` if not available. */
	nummeraanduidingen_huisnummer?: string | null;
	/** A further addition to a house number, or to a combination of house number and house letter, granted by or on behalf of the municipal council with regard to a nummeraanduiding object. Empty string `""` if not available. */
	nummeraanduidingen_huisnummertoevoeging?: string | null;
	/** An addition to a house number in the form of an alphanumeric character assigned by or on behalf of the municipal council with regard to a nummeraanduiding object. Empty string `""` if not available. */
	nummeraanduidingen_huisletter?: string | null;
	/** A code determined by PostNL associated with a specific combination of a street name and a house number. Normalised to `1234 AB`. Empty string `""` if not available. */
	nummeraanduidingen_postcode?: string | null;
	/** The nature of the nummeraanduiding object. Currently always `Verblijfsobject`. Empty string `""` if not available. */
	nummeraanduidingen_type_adresseerbaar_object?: string | null;
	/** The status of the nummeraanduiding object. E.g. `Naamgeving uitgegeven` (name issued), `Naamgeving ingetrokken` (name withdrawn). Empty string `""` if not available. */
	nummeraanduidingen_status?: string | null;
	/** Indicates that a nummeraanduidingen object has been included in the registry as a result of an observation, without there being a regular source document for this inclusion at the time of registration. */
	nummeraanduidingen_geconstateerd?: boolean | null;
	/** Date on which the nummeraanduidingen object source document was created. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_documentdatum?: string | null;
	/** The unique identifier of the nummeraanduidingen object source document. Empty string `""` if not available. */
	nummeraanduidingen_documentnummer?: string | null;
	nummeraanduidingen_voorkomenidentificatie?: (string | number) | null;
	/** The time at which a version of a nummeraanduidingen object is valid in reality in accordance with the effective date in the source document. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_begin_geldigheid?: string | null;
	/** The time at which a version of a nummeraanduidingen object is no longer valid in reality. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_eind_geldigheid?: string | null;
	/** The time at which a version of a nummeraanduidingen object is registered by the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_tijdstip_registratie?: string | null;
	/** The time at which a version of a nummeraanduidingen object is no longer valid according to the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_eind_registratie?: string | null;
	/** The time at which a version of a nummeraanduidingen object is registered in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_tijdstip_registratie_lv?: string | null;
	/** The time at which a version of a nummeraanduidingen object is no longer valid in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	nummeraanduidingen_tijdstip_eind_registratie_lv?: string | null;
	/** The unique identifier of a BAG pand object. Empty string `""` if not available. */
	pand_identificatie?: string | null;
	pand_oorspronkelijk_bouwjaar?: (string | number) | null;
	/** The status of the pand object. E.g. `Pand in gebruik` (building in use). Empty string `""` if not available. */
	pand_status?: string | null;
	/** Indicates that a pand object has been included in the registry as a result of an observation, without there being a regular source document for this inclusion at the time of registration. */
	pand_geconstateerd?: boolean | null;
	/** Date on which the pand object source document was created. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_documentdatum?: string | null;
	/** The unique identifier of the pand object source document. Empty string `""` if not available. */
	pand_documentnummer?: string | null;
	pand_voorkomenidentificatie?: (string | number) | null;
	/** The time at which a version of a pand object is valid in reality in accordance with the effective date in the source document. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_begin_geldigheid?: string | null;
	/** The time at which a version of a pand object is no longer valid in reality. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_eind_geldigheid?: string | null;
	/** The time at which a version of a pand object is registered by the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_tijdstip_registratie?: string | null;
	/** The time at which a version of a pand object is no longer valid according to the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_eind_registratie?: string | null;
	/** The time at which a version of a pand object is registered in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_tijdstip_registratie_lv?: string | null;
	/** The time at which a version of a pand object is no longer valid in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	pand_tijdstip_eind_registratie_lv?: string | null;
	/** The unique identifier of a BAG openbare ruimte object. Empty string `""` if not available. */
	openbare_ruimte_identificatie?: string | null;
	/** The name assigned to an openbare ruimte object by or on behalf of the municipal council. Usually the street name. Empty string `""` if not available. */
	openbare_ruimte_naam?: string | null;
	/** The nature of the openbare ruimte object. E.g. `Weg` (road), `Water`, `Spoorbaan` (railway). Empty string `""` if not available. */
	openbare_ruimte_type?: string | null;
	/** The status of the openbare ruimte object. E.g. `Naamgeving uitgegeven` (name issued). Empty string `""` if not available. */
	openbare_ruimte_status?: string | null;
	/** Indicates that an openbare ruimte object has been included in the registry as a result of an observation, without there being a regular source document for this inclusion at the time of registration. */
	openbare_ruimte_geconstateerd?: boolean | null;
	/** Date on which the openbare ruimte object source document was created. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_documentdatum?: string | null;
	/** The unique identifier of the openbare ruimte object source document. Empty string `""` if not available. */
	openbare_ruimte_documentnummer?: string | null;
	openbare_ruimte_voorkomenidentificatie?: (string | number) | null;
	/** The time at which a version of an openbare ruimte object is valid in reality in accordance with the effective date in the source document. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_begin_geldigheid?: string | null;
	/** The time at which a version of an openbare ruimte object is no longer valid in reality. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_eind_geldigheid?: string | null;
	/** The time at which a version of an openbare ruimte object is registered by the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_tijdstip_registratie?: string | null;
	/** The time at which a version of an openbare ruimte object is no longer valid according to the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_eind_registratie?: string | null;
	/** The time at which a version of an openbare ruimte object is registered in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_tijdstip_registratie_lv?: string | null;
	/** The time at which a version of an openbare ruimte object is no longer valid in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	openbare_ruimte_tijdstip_eind_registratie_lv?: string | null;
	/** An abbreviated name assigned to an openbare ruimte object if its name is longer than 24 characters. Empty string `""` if not available. */
	openbare_ruimte_verkorte_naam?: string | null;
	/** The unique identifier of a BAG woonplaats object. Empty string `""` if not available. */
	woonplaats_identificatie?: string | null;
	/** The name assigned to a woonplaats object by or on behalf of the municipal council. The town or city name. Empty string `""` if not available. */
	woonplaats_naam?: string | null;
	/** The status of the woonplaats object. E.g. `Woonplaats aangewezen` (place of residence designated). Empty string `""` if not available. */
	woonplaats_status?: string | null;
	/** Indicates that a woonplaats object has been included in the registry as a result of an observation, without there being a regular source document for this inclusion at the time of registration. */
	woonplaats_geconstateerd?: boolean | null;
	/** Date on which the woonplaats object source document was created. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_documentdatum?: string | null;
	/** The unique identifier of the woonplaats object source document. Empty string `""` if not available. */
	woonplaats_documentnummer?: string | null;
	woonplaats_voorkomenidentificatie?: (string | number) | null;
	/** The time at which a version of a woonplaats object is valid in reality in accordance with the effective date in the source document. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_begin_geldigheid?: string | null;
	/** The time at which a version of a woonplaats object is no longer valid in reality. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_eind_geldigheid?: string | null;
	/** The time at which a version of a woonplaats object is registered by the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_tijdstip_registratie?: string | null;
	/** The time at which a version of a woonplaats object is no longer valid according to the bronhouder. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_eind_registratie?: string | null;
	/** The time at which a version of a woonplaats object is registered in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_tijdstip_registratie_lv?: string | null;
	/** The time at which a version of a woonplaats object is no longer valid in the Landelijke Voorziening BAG. ISO 8601 timestamp. Empty string `""` if not available. */
	woonplaats_tijdstip_eind_registratie_lv?: string | null;
	/** Province the address falls in, derived from the postcode. Empty string `""` if not available. */
	provincie?: string | null;
};

/** An address from Matrikkelen, Norway's official cadastre and address register, published by Kartverket (the Norwegian Mapping Authority). Covers Norway (`NOR`) and Svalbard and Jan Mayen (`SJM`). Records come from the cadastre address, apartment level and road address files, so the fields… */
export type IdealPostcodesKartverketAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** First address line. `adressetilleggsnavn` where present, otherwise the official address text without it. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. The official address text without `adressetilleggsnavn`, where line 1 carries that name. Can be empty string `""` if not present. */
	line_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Number uniquely identifying the address within its street or farm. `nummer` and `bokstav` for a vegadresse, otherwise the cadastral `gardsnummer`/`bruksnummer`. Any `bruksenhetsnummer_tekst` is appended after a hyphen. Can be empty string `""` if not present. */
	address?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** Local identifier assigned by the data supplier. Can be empty string `""` if not present. */
	lokal_id?: string | null;
	/** Kommune (municipality) number. */
	kommunenummer?: string | null;
	/** Kommune (municipality) name. */
	kommunenavn?: string | null;
	/** `vegadresse` = street address, `matrikkeladresse` = land registry address */
	adressetype?: string | null;
	/** A local place name used in a road address. Can be empty string `""` if not present. */
	adressetilleggsnavn?: string | null;
	/** Code for adressetilleggsnavn origin. Can be empty string `""` if not present. */
	adressetilleggsnavn_kilde?: string | null;
	adressekode?: (string | number) | null;
	/** Name of street, road, path, place or area entered in the land register. Can be empty string `""` if not present. */
	adressenavn?: string | null;
	nummer?: (string | number) | null;
	/** A subsequent letter that may be used in addition to a number. Can be empty string `""` if not present. */
	bokstav?: string | null;
	/** The number of a farm unit in the land register, unique within each municipality. */
	gardsnummer?: number | null;
	/** A unique identification number automatically assigned to each individual unit within a farm. */
	bruksnummer?: number | null;
	festenummer?: (string | number) | null;
	seksjonsnummer?: (string | number) | null;
	undernummer?: (string | number) | null;
	/** Official address text without bruksenhetsnummer, unique within a kommune. Can be empty string `""` if not present. */
	adresse_tekst?: string | null;
	/** Official address text without bruksenhetsnummer and adressetilleggsnavn, unique within a kommune. Can be empty string `""` if not present. */
	adresse_tekst_uten_adressetilleggsnavn?: string | null;
	/** Local identifier for a unit within a building. Can be empty string `""` if not present. */
	bruksenhet_id?: string | null;
	/** Unit number, e.g. an apartment in a multi-dwelling building. Can be empty string `""` if not present. */
	bruksenhetsnummer_tekst?: string | null;
	/** Official address text with bruksenhetsnummer, unique within a kommune. Can be empty string `""` if not present. */
	offisiell_adresse_tekst?: string | null;
	/** Official address text with bruksenhetsnummer and without adressetilleggsnavn, unique within a kommune. Can be empty string `""` if not present. */
	offisiell_adresse_tekst_uten_adressetilleggsnavn?: string | null;
	/** EPSG code of the coordinate reference system used by `nord` and `oest`. `25833` = EUREF89 UTM zone 33. */
	epsg_kode?: number | null;
	/** Northward (northing) coordinate of address, in the coordinate reference system given by `epsg_kode`. */
	nord?: string | null;
	/** Eastward (easting) coordinate of address, in the coordinate reference system given by `epsg_kode`. */
	oest?: string | null;
	/** Postal code. */
	postnummer?: string | null;
	/** Name of postal town according to Posten. */
	poststed?: string | null;
	/** Identifier consisting of 8 digits, where the first four are the kommunenummer, the next two are the delområdenummer and the last two indicate the grunnkrets. Can be empty string `""` if not present. */
	grunnkretsnummer?: string | null;
	/** Official grunnkrets name from Statistics Norway (SSB). Can be empty string `""` if not present. */
	grunnkretsnavn?: string | null;
	/** Unique 8 digit identifier of a parish. Can be empty string `""` if not present. */
	soknenummer?: string | null;
	/** Parish name. Can be empty string `""` if not present. */
	soknenavn?: string | null;
	/** Unique identifier of organisation in the Brønnøysund Register. Can be empty string `""` if not present. */
	organisasjonsnummer?: string | null;
	/** 4 digit code for tettsted (urban settlement). Can be empty string `""` if not present. */
	tettstednummer?: string | null;
	/** Name of tettsted (urban settlement). Can be empty string `""` if not present. */
	tettstednavn?: string | null;
	valgkretsnummer?: (string | number) | null;
	/** Name of constituency. Can be empty string `""` if not present. */
	valgkretsnavn?: string | null;
	/** Date of last change to the object data. */
	oppdateringsdato?: string | null;
	/** Date of extraction from database. */
	datauttaksdato?: string | null;
	/** Address local identifier assigned by the data supplier. */
	adresse_id?: string | null;
	/** Address identifier realised as UUID managed by the cadastral system. */
	uuid_adresse?: string | null;
	/** Unit of usage identifier realised as UUID managed by the cadastral system. Can be empty string `""` if not present. */
	uuid_bruksenhet?: string | null;
	/** Local identifier for means of access to a property. Can be empty string `""` if not present. */
	atkomst_id?: string | null;
	/** Identifier of the means of access to a property realised as UUID in the cadastral system. Can be empty string `""` if not present. */
	uuid_atkomst?: string | null;
	/** Northward coordinate of the means of access to a property. Can be empty string `""` if not present. */
	atkomst_nord?: string | null;
	/** Eastward coordinate of the means of access to a property. Can be empty string `""` if not present. */
	atkomst_oest?: string | null;
	/** Local identifier for means of access to a property in summer. Can be empty string `""` if not present. */
	sommeratkomst_id?: string | null;
	/** Identifier of the means of access to a property in summer realised as UUID in the cadastral system. Can be empty string `""` if not present. */
	uuid_sommeratkomst?: string | null;
	/** Northward coordinate of the means of access to a property in summer. Can be empty string `""` if not present. */
	sommeratkomst_nord?: string | null;
	/** Eastward coordinate of the means of access to a property in summer. Can be empty string `""` if not present. */
	sommeratkomst_oest?: string | null;
	/** Local identifier for means of access to a property in winter. Can be empty string `""` if not present. */
	vinteratkomst_id?: string | null;
	/** Identifier of the means of access to a property in winter realised as UUID in the cadastral system. Can be empty string `""` if not present. */
	uuid_vinteratkomst?: string | null;
	/** Northward coordinate of the means of access to a property in winter. Can be empty string `""` if not present. */
	vinteratkomst_nord?: string | null;
	/** Eastward coordinate of the means of access to a property in winter. Can be empty string `""` if not present. */
	vinteratkomst_oest?: string | null;
	/** Name of county. Derived from `kommunenummer`. Can be empty string `""` if not present. */
	fylke?: string | null;
	/** Name of region. Derived from `fylke`. Can be empty string `""` if not present. */
	landsdel?: string | null;
};

export type IdealPostcodesKeyUsageResult = {
	/** Start date in ISO 8601 format. */
	start?: string | null;
	/** End date in ISO 8601 format. */
	end?: string | null;
	/** Total of paid lookups performed in specified period. */
	total?: number | null;
	/** An array of objects representing number of paid lookups made on specific days, ordered by date. Each object contains a `date` attribute, which represents the day and a `count` attribute, which represents the number of paid lookups made on that day. */
	dailyCount?: Array<{
		date?: string | null;
		count?: number | null;
	}> | null;
};

/** Language represented by 2 letter ISO Code (639-1) */
export type IdealPostcodesLanguage = string;

/** The latitude of the address or postcode (WGS84). Can be a positive or negative decimal. E.g. `51.5083983`. Returns an empty string if no location data is available. */
export type IdealPostcodesLatitude = string | number;

/** The longitude of the address or postcode (WGS84). Can be a positive or negative decimal. E.g. -0.1283983 Returns an empty string if no location data is available. */
export type IdealPostcodesLongitude = string | number;

/** A South Korean road name address (도로명주소) as published by the Ministry of the Interior and Safety (MOIS). Every address is indexed twice, once in Hangul and once in Revised Romanization. `line_1` and `line_2` follow the language of the matched document; the API returns the underlying MOIS fields… */
export type IdealPostcodesMoisAddress = {
	id?: IdealPostcodesID | null;
	/** Dataset the address originates from. */
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Jibeon (land lot) number: `지번본번_번지` and `지번부번_호` joined by a hyphen. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. Can be empty string `""` if not present. */
	line_2?: string | null;
	/** Preferred city name. Can be empty string `""` if not present. */
	city?: string | null;
	/** Preferred province name. Can be empty string `""` if not present. */
	province?: string | null;
	/** Legal town name. Can be empty string `""` if not present. */
	'\ubc95\uc815\uc74d\uba74\ub3d9\uba85'?: string | null;
	/** Legal district code. Can be empty string `""` if not present. */
	'\ubc95\uc815\ub3d9\ucf54\ub4dc'?: string | null;
	/** Legal name. Can be empty string `""` if not present. */
	'\ubc95\uc815\ub9ac\uba85'?: string | null;
	/** Note 1. Can be empty string `""` if not present. */
	'\ube44\uace01'?: string | null;
	/** Note 2. Can be empty string `""` if not present. */
	'\ube44\uace02'?: string | null;
	/** Changed street name address. Can be empty string `""` if not present. */
	'\ubcc0\ub3d9\uc804\ub3c4\ub85c\uba85\uc8fc\uc18c'?: string | null;
	/** Change history information. Can be empty string `""` if not present. */
	'\ubcc0\uacbd\uc774\ub825\uc815\ubcf4'?: string | null;
	/** Change history reason. Can be empty string `""` if not present. */
	'\ubcc0\uacbd\uc774\ub825\uc0ac\uc720'?: string | null;
	/** Previous road name address. Can be empty string `""` if not present. */
	'\ubcc0\uacbd\uc804_\ub3c4\ub85c\uba85\uc8fc\uc18c'?: string | null;
	/** Change reason. Can be empty string `""` if not present. */
	'\ubcc0\uacbd\uc0ac\uc720'?: string | null;
	/** Change reason code. Can be empty string `""` if not present. */
	'\ubcc0\uacbd\uc0ac\uc720\ucf54\ub4dc'?: string | null;
	/** Floor serial number. Can be empty string `""` if not present. */
	'\uce35\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Floor name. Can be empty string `""` if not present. */
	'\uce35\uba85\uce6d'?: string | null;
	/** Is representative address. Can be empty string `""` if not present. */
	'\ub300\ud45c\uc9c0\ubc88\uc5ec\ubd80'?: string | null;
	/** Is representative. Can be empty string `""` if not present. */
	'\ub300\ud45c\uc5ec\ubd80'?: string | null;
	/** Bulk delivery location name. Can be empty string `""` if not present. */
	'\ub2e4\ub7c9\ubc30\ub2ec\ucc98\uba85'?: string | null;
	/** Building serial number. Can be empty string `""` if not present. */
	'\ub3d9\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Building name. Can be empty string `""` if not present. */
	'\ub3d9\uba85\uce6d'?: string | null;
	/** Road name. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85'?: string | null;
	/** Romanised road name. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85_\ub85c\ub9c8\uc790'?: string | null;
	/** Road name number. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85\ubc88\ud638'?: string | null;
	/** Road name code. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85\ucf54\ub4dc'?: string | null;
	/** Road name code creation date. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85\ucf54\ub4dc_\uace0\uc2dc\uc77c\uc790'?: string | null;
	/** Road name code deletion date. Can be empty string `""` if not present. */
	'\ub3c4\ub85c\uba85\ucf54\ub4dc_\ub9d0\uc18c\uc77c\uc790'?: string | null;
	/** Town classification. Can be empty string `""` if not present. */
	'\uc74d\uba74\ub3d9\uad6c\ubd84'?: string | null;
	/** Town serial number. Can be empty string `""` if not present. */
	'\uc74d\uba74\ub3d9\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Town code. Can be empty string `""` if not present. */
	'\uc74d\uba74\ub3d9\ucf54\ub4dc'?: string | null;
	/** Town name. Can be empty string `""` if not present. */
	'\uc74d\uba74\ub3d9\uba85'?: string | null;
	/** Romanised town name. Can be empty string `""` if not present. */
	'\uc74d\uba74\ub3d9\uba85_\ub85c\ub9c8\uc790'?: string | null;
	/** Building name in building register. Can be empty string `""` if not present. */
	'\uac74\ucd95\ubb3c\ub300\uc7a5_\uac74\ubb3c\uba85'?: string | null;
	/** Building number. Can be empty string `""` if not present. */
	'\uac74\ubb3c\ubcf8\ubc88'?: string | null;
	/** Building sub-number. Can be empty string `""` if not present. */
	'\uac74\ubb3c\ubd80\ubc88'?: string | null;
	/** Building management number. Can be empty string `""` if not present. */
	'\uac74\ubb3c\uad00\ub9ac\ubc88\ud638'?: string | null;
	/** Basic area number. Can be empty string `""` if not present. */
	'\uae30\ucd08\uad6c\uc5ed\ubc88\ud638'?: string | null;
	/** Is apartment. Can be empty string `""` if not present. */
	'\uacf5\ub3d9\uc8fc\ud0dd\uc5ec\ubd80'?: string | null;
	/** Creation date. Can be empty string `""` if not present. */
	'\uace0\uc2dc\uc77c\uc790'?: string | null;
	/** Management number. Can be empty string `""` if not present. */
	'\uad00\ub9ac\ubc88\ud638'?: string | null;
	/** Administrative district code. Can be empty string `""` if not present. */
	'\ud589\uc815\ub3d9\ucf54\ub4dc'?: string | null;
	/** Administrative district name. Can be empty string `""` if not present. */
	'\ud589\uc815\ub3d9\uba85'?: string | null;
	/** Unit serial number. Can be empty string `""` if not present. */
	'\ud638\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Unit name. Can be empty string `""` if not present. */
	'\ud638\uba85\uce6d'?: string | null;
	/** Unit suffix serial number. Can be empty string `""` if not present. */
	'\ud638\uc811\ubbf8\uc0ac\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Unit suffix name. Can be empty string `""` if not present. */
	'\ud638\uc811\ubbf8\uc0ac\uba85\uce6d'?: string | null;
	/** Movement reason code. Can be empty string `""` if not present. */
	'\uc774\ub3d9\uc0ac\uc720\ucf54\ub4dc'?: string | null;
	/** Serial number. Can be empty string `""` if not present. */
	'\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Address serial number. Can be empty string `""` if not present. */
	'\uc9c0\ubc88\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Jibeon (land lot) main number. Can be empty string `""` if not present. */
	'\uc9c0\ubc88\ubcf8\ubc88_\ubc88\uc9c0'?: string | null;
	/** Jibeon (land lot) sub-number. Can be empty string `""` if not present. */
	'\uc9c0\ubc88\ubd80\ubc88_\ud638'?: string | null;
	/** Is basement. Can be empty string `""` if not present. */
	'\uc9c0\ud558\uad6c\ubd84'?: string | null;
	/** Level (ground level, underground, aerial). Can be empty string `""` if not present. */
	'\uc9c0\ud558\uc5ec\ubd80'?: string | null;
	/** Is mountain. Can be empty string `""` if not present. */
	'\uc0b0\uc5ec\ubd80'?: string | null;
	/** Upper road name. Can be empty string `""` if not present. */
	'\uc0c1\uc704\ub3c4\ub85c\uba85'?: string | null;
	/** Upper road name number. Can be empty string `""` if not present. */
	'\uc0c1\uc704\ub3c4\ub85c\uba85\ubc88\ud638'?: string | null;
	/** Detailed building name. Can be empty string `""` if not present. */
	'\uc0c1\uc138\uac74\ubb3c\uba85'?: string | null;
	/** Whether detailed address assigned. Can be empty string `""` if not present. */
	'\uc0c1\uc138\uc8fc\uc18c_\ubd80\uc5ec\uc5ec\ubd80'?: string | null;
	/** Whether detailed address exists. Can be empty string `""` if not present. */
	'\uc0c1\uc138\uc8fc\uc18c\uc5ec\ubd80'?: string | null;
	/** In use. Can be empty string `""` if not present. */
	'\uc0ac\uc6a9\uc5ec\ubd80'?: string | null;
	/** City name. Can be empty string `""` if not present. */
	'\uc2dc\ub3c4\uba85'?: string | null;
	/** Romanised city name. Can be empty string `""` if not present. */
	'\uc2dc\ub3c4\uba85_\ub85c\ub9c8\uc790'?: string | null;
	/** District (sigungu) building name, as recorded in the address DB (주소DB). Can be empty string `""` if not present. */
	'\uc2dc\uad70\uad6c_\uac74\ubb3c\uba85'?: string | null;
	/** District code. Can be empty string `""` if not present. */
	'\uc2dc\uad70\uad6c\ucf54\ub4dc'?: string | null;
	/** District name. Can be empty string `""` if not present. */
	'\uc2dc\uad70\uad6c\uba85'?: string | null;
	/** Romanised district name. Can be empty string `""` if not present. */
	'\uc2dc\uad70\uad6c\uba85_\ub85c\ub9c8\uc790'?: string | null;
	/** District (sigungu) building name, as recorded in the building and PO box DBs (건물DB, 사서함주소DB). Can be empty string `""` if not present. */
	'\uc2dc\uad70\uad6c\uc6a9_\uac74\ubb3c\uba85'?: string | null;
	/** Postal sequence number. Can be empty string `""` if not present. */
	'\uc6b0\ud3b8\uc77c\ub828\ubc88\ud638'?: string | null;
	/** Postal code. Can be empty string `""` if not present. */
	'\uc6b0\ud3b8\ubc88\ud638'?: string | null;
	/** Postal code serial number. Can be empty string `""` if not present. */
	'\uc6b0\ud3b8\ubc88\ud638_\uc77c\ub828\ubc88\ud638'?: string | null;
	/** English legal name. Can be empty string `""` if not present. */
	'\uc601\ubb38_\ubc95\uc815\ub9ac\uba85'?: string | null;
	/** English town name. Can be empty string `""` if not present. */
	'\uc601\ubb38\uc74d\uba74\ub3d9\uba85'?: string | null;
	/** English legal town name. Can be empty string `""` if not present. */
	'\uc601\ubb38_\ubc95\uc815\uc74d\uba74\ub3d9\uba85'?: string | null;
	/** English road name. Can be empty string `""` if not present. */
	'\uc601\ubb38\ub3c4\ub85c\uba85'?: string | null;
	/** English city name. Can be empty string `""` if not present. */
	'\uc601\ubb38\uc2dc\ub3c4\uba85'?: string | null;
	/** English district name. Can be empty string `""` if not present. */
	'\uc601\ubb38\uc2dc\uad70\uad6c\uba85'?: string | null;
};

/** Raw Royal Mail Multiple Residence record backing an `mr` address. Multiple Residence holds sub-premises (flats, rooms) that share a parent PAF delivery point. `umprn` keys the residence, `udprn` the parent delivery point. The record has no `po_box`. */
export type IdealPostcodesMrAddress = IdealPostcodesPafRecordBase & {
	dataset?: string | null;
	/** Unique Multiple Residence Reference Number */
	umprn?: number | null;
};

/** The raw dataset record backing an address, exactly as the dataset supplies it. One schema per dataset; `dataset` on the record says which. */
export type IdealPostcodesNativeRecord =
	| IdealPostcodesPafAddress
	| IdealPostcodesMrAddress
	| IdealPostcodesNybAddress
	| IdealPostcodesPafaAddress
	| IdealPostcodesPafwAddress
	| IdealPostcodesAbAddress
	| IdealPostcodesAbpAddress
	| IdealPostcodesUspsAddress
	| IdealPostcodesEcadAddress
	| IdealPostcodesEcafAddress
	| IdealPostcodesHereAddress
	| IdealPostcodesGnafAddress
	| IdealPostcodesKadasterAddress
	| IdealPostcodesKartverketAddress
	| IdealPostcodesSdfiAddress
	| IdealPostcodesCannarAddress
	| IdealPostcodesFodbosaAddress
	| IdealPostcodesMoisAddress
	| IdealPostcodesUpujpAddress
	| IdealPostcodesBevAddress
	| IdealPostcodesBanAddress
	| IdealPostcodesSwtAddress;

/** Empty string if no context is provided or key check has failed */
export type IdealPostcodesNoContext = string;

/** Northings reference using the [Ordnance Survey National Grid reference system](https://en.wikipedia.org/wiki/Ordnance_Survey_National_Grid). Northern Ireland Northings uses the [Irish Grid Reference System](https://en.wikipedia.org/wiki/Irish_grid_reference_system). Metres from origin. E.g.… */
export type IdealPostcodesNorthings = string | number;

/** Raw Royal Mail Not Yet Built record backing an `nyb` address. Delivery points Royal Mail has allocated for addresses under construction, ahead of them appearing in PAF. Same shape as a PAF record. */
export type IdealPostcodesNybAddress = IdealPostcodesPafRecordBase & {
	/** PO Box number. Empty string when not present */
	po_box?: string | null;
	dataset?: string | null;
};

/** Raw Royal Mail Postcode Address File record backing a `paf` address. */
export type IdealPostcodesPafAddress = IdealPostcodesPafRecordBase & {
	/** PO Box number. Empty string when not present */
	po_box?: string | null;
	dataset?: string | null;
};

/** Fields shared by every Royal Mail PAF family native record (`paf`, `mr`, `nyb`, `pafa`, `pafw`). The Royal Mail record as held in Postgres, before any derived fields are added. Formatted lines, `premise`, postcode parts, geocodes, UPRN and county fields belong to the address, not to the native… */
export type IdealPostcodesPafRecordBase = {
	/** Dataset the record belongs to. The only field not taken from the Royal Mail record */
	dataset?: string | null;
	/** Postcode, space separated */
	postcode?: string | null;
	/** Royal Mail post town, title cased */
	post_town?: string | null;
	/** Dependant locality. Empty string when not present */
	dependant_locality?: string | null;
	/** Double dependant locality. Empty string when not present */
	double_dependant_locality?: string | null;
	/** Street name */
	thoroughfare?: string | null;
	/** Dependant street name. Empty string when not present */
	dependant_thoroughfare?: string | null;
	/** Building number. Empty string when not present, or when PAF merges it into the building name */
	building_number?: string | null;
	/** Building name. Empty string when not present */
	building_name?: string | null;
	/** Sub building name. Empty string when not present */
	sub_building_name?: string | null;
	/** Department name within an organisation. Empty string when not present */
	department_name?: string | null;
	/** Organisation name. Empty string when not present */
	organisation_name?: string | null;
	/** Unique Delivery Point Reference Number */
	udprn?: number | null;
	/** Postcode type. - `S` Small user - `L` Large user - `""` where Royal Mail supplies none */
	postcode_type?: string | null;
	/** Small user organisation indicator. `Y` where the small user postcode is held by an organisation */
	su_organisation_indicator?: string | null;
	/** Royal Mail delivery point suffix */
	delivery_point_suffix?: string | null;
};

/** The Royal Mail PAF record backing a `pafa` address, with the alias applied. Alias data holds alternative address details the public uses when addressing mail, which are not required for delivery. This is the parent delivery point, not the alias row: the alias text replaces the building name,… */
export type IdealPostcodesPafaAddress = IdealPostcodesPafRecordBase & {
	/** PO Box number. Empty string when not present */
	po_box?: string | null;
	dataset?: string | null;
};

/** Raw Royal Mail Welsh language record backing a `pafw` address. Welsh alternatives for addresses in the sectors Royal Mail defines as part of the Welsh principality. Same shape as a PAF record, keyed on the same UDPRN. */
export type IdealPostcodesPafwAddress = IdealPostcodesPafRecordBase & {
	/** PO Box number. Empty string when not present */
	po_box?: string | null;
	dataset?: string | null;
};

export type IdealPostcodesPhoneNumber = {
	valid?: boolean | null;
	/** Phone number formatted to local standard */
	national_format?: string | null;
	/** Phone number formatted to international standard */
	international_format?: string | null;
	/** Country code in 3 letter ISO format */
	iso_country?: string | null;
	/** Country code in 2 letter ISO format */
	iso_country_2?: string | null;
	/** Full country name */
	country?: string | null;
	/** Representation of current phone carrier information like network code, name, country, network type */
	current_carrier?: IdealPostcodesCarrier | null;
	/** Representation of original phone carrier information like network code, name, country, network type */
	original_carrier?: IdealPostcodesCarrier | null;
};

export type IdealPostcodesPhoneNumberResponse = {
	code?: number | null;
	message?: string | null;
	result?:
		| (IdealPostcodesPhoneNumber | IdealPostcodesInvalidPhoneNumber)
		| null;
};

/** A geographical place: an administrative division, capital or seat of administration city drawn from GeoNames. `GET /places` returns a suggestion for each match and `GET /places/{place}` resolves a suggestion id to the full place. `native` holds the underlying GeoNames record. */
export type IdealPostcodesPlace = {
	/** Globally unique internally generated identifier for a place */
	id?: string | null;
	/** Indicates the provenance of a place. */
	dataset?: string | null;
	name?: IdealPostcodesPlaceName | null;
	descriptive_name?: IdealPostcodesPlaceDescriptiveName | null;
	country_iso?: IdealPostcodesPlaceCountryIso | null;
	language?: IdealPostcodesLanguage | null;
	longitude?: IdealPostcodesLongitude | null;
	latitude?: IdealPostcodesLatitude | null;
	/** Native representation of a place */
	native?: IdealPostcodesGeonamesPlace | null;
};

export type IdealPostcodesPlaceResponse = {
	code?: number | null;
	message?: string | null;
	result?: {
		/** List of up to 10 matching places */
		hits?: Array<IdealPostcodesPlaceSuggestion> | null;
	} | null;
};

/** Represents a possible place given an autocomplete query. */
export type IdealPostcodesPlaceSuggestion = {
	id?: IdealPostcodesPlaceId | null;
	name?: IdealPostcodesPlaceName | null;
	descriptive_name?: IdealPostcodesPlaceDescriptiveName | null;
	country_iso?: IdealPostcodesPlaceCountryIso | null;
};

export type IdealPostcodesPostcodeResponse = {
	/** All addresses listed at the postcode. If Eircode is enabled, addresses for the Republic of Ireland will be returned in the English format. */
	result?: Array<IdealPostcodesAddressListItem> | null;
	code?: number | null;
	message?: string | null;
	page?: number | null;
	limit?: number | null;
	total?: number | null;
};

export type IdealPostcodesResolvePlaceResponse = {
	code?: number | null;
	message?: string | null;
	result?: IdealPostcodesPlace | null;
};

/** An address from Danmarks Adresseregister (DAR), the official Danish address register maintained by the municipalities and distributed by Styrelsen for Dataforsyning og Infrastruktur (SDFI). Covers both access addresses (`adgangsadresser`, a building entrance) and unit addresses (`adresser`, a… */
export type IdealPostcodesSdfiAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** House number uniquely identifying the address along the street. Same value as `husnr`. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line: street name and house number, followed by floor and door for a unit address. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line: the supplementary city name (`supplerendebynavn`) where present. Can be empty string `""` if not present. */
	line_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** Unique address identifier assigned by the data supplier. */
	adresse_id?: string | null;
	/** Unique composite key for the address, containing codes for the municipality, road section, house number, floor and door. */
	kvhx?: string | null;
	/** Composite key for the address, containing codes for the municipality, road section and house number. Can be empty string `""` if not present. */
	kvh?: string | null;
	/** Indicates whether the address is an access address. */
	adgangsadresse?: boolean | null;
	/** `1` = final address, `3` = provisional address. */
	status?: string | null;
	/** Status of the address indicated by the status code in Danmarks Adresseregister (DAR): `2` = provisional, `3` = valid, `4` = retired, `5` = suspended. */
	darstatus?: string | null;
	/** Date and time of address creation in Danmarks Adresseregister (DAR). Can be empty string `""` if not present. */
	oprettet?: string | null;
	/** Date and time of the last change to the address in Danmarks Adresseregister (DAR). Can be empty string `""` if not present. */
	'\u00e6ndret'?: string | null;
	/** Date and time at which the address became valid. Can be empty string `""` if not present. */
	'ikrafttr\u00e6delse'?: string | null;
	/** Date and time from which the address is retired or suspended (may be in the future). Can be empty string `""` if not present. */
	nedlagt?: string | null;
	/** Four digit street identifier. */
	vejkode?: string | null;
	/** Street name. */
	vejnavn?: string | null;
	/** A possibly shortened version of the street name of no more than 20 characters, used where there is no space for the full street name. */
	adresseringsvejnavn?: string | null;
	/** House number. */
	husnr?: string | null;
	/** Floor designation. Can be empty string `""` if not present. */
	etage?: string | null;
	/** Door designation. Can be empty string `""` if not present. */
	'd\u00f8r'?: string | null;
	/** Unique identifier in Danmarks Administrative Geografiske Inddeling (DAGI) of the supplementary town or city name. Can be empty string `""` if not present. */
	supplerendebynavn_dagi_id?: string | null;
	/** Supplementary city name. Can be empty string `""` if not present. */
	supplerendebynavn?: string | null;
	/** Postal code. */
	postnr?: string | null;
	/** The city or district name associated with the postal code. */
	postnrnavn?: string | null;
	/** Bulk recipient postal code (company postal code) which is associated with the address. Can be empty string `""` if not present. */
	stormodtagerpostnr?: string | null;
	/** The city or district name associated with the bulk recipient postal code. Can be empty string `""` if not present. */
	stormodtagerpostnrnavn?: string | null;
	/** Full text of postal address. */
	betegnelse?: string | null;
	/** Date and time of the last change to the address point. Can be empty string `""` if not present. */
	'adressepunkt\u00e6ndringsdato'?: string | null;
	/** Easting coordinate for the address in the ETRS89 system. */
	'etrs89koordinat_\u00f8st'?: string | null;
	/** Northing coordinate for the address in the ETRS89 system. */
	etrs89koordinat_nord?: string | null;
	/** Latitude of the address in the WGS84 system. Can be empty string `""` if not present. */
	wgs84koordinat_bredde?: (string | number) | null;
	/** Longitude of the address in the WGS84 system. Can be empty string `""` if not present. */
	'wgs84koordinat_l\u00e6ngde'?: (string | number) | null;
	/** Height in metres from the mean water level in the seas on Denmark's coasts to ground level at the address, calculated according to the Danish Vertical Reference 1990 (DVR90). Can be empty string `""` if not present. */
	'h\u00f8jde'?: string | null;
	/** Code indicating the accuracy of the address point. `A` = accurate to within 2 metres, `B` = accurate to within 100 metres, `U` = no address point. */
	'n\u00f8jagtighed'?: string | null;
	/** Code indicating the source of the address point. Can be empty string `""` if not present. */
	kilde?: string | null;
	/** Technical classification code for the location of an address point. */
	tekniskstandard?: string | null;
	/** Orientation for an address in gons, where a full circle is divided into 400 gons. */
	tekstretning?: string | null;
	/** Identifier of the 100m cell in which the address is located in Det Danske Kvadratnet (DDKN). */
	ddkn_m100?: string | null;
	/** Identifier of the 1km cell in which the address is located in Det Danske Kvadratnet (DDKN). */
	ddkn_km1?: string | null;
	/** Identifier of the 10km cell in which the address is located in Det Danske Kvadratnet (DDKN). */
	ddkn_km10?: string | null;
	/** Four digit identifier of the municipality in which the address is located. */
	kommunekode?: string | null;
	/** Name of the municipality in which the address is located. */
	kommunenavn?: string | null;
	/** NUTS 3 code of the province in which the address is located. */
	landsdelsnuts3?: string | null;
	/** Name of the province in which the address is located. */
	landsdelsnavn?: string | null;
	/** Four digit identifier of the region in which the address is located. */
	regionskode?: string | null;
	/** Name of the region in which the address is located. */
	regionsnavn?: string | null;
	/** Identifier of the polling district in which the address is located. */
	'afstemningsomr\u00e5denummer'?: string | null;
	/** Unique name of the polling district in which the address is located. */
	'afstemningsomr\u00e5denavn'?: string | null;
	/** Identifier of the parish council polling district in which the address is located. Can be empty string `""` if not present. */
	'menighedsr\u00e5dsafstemningsomr\u00e5denummer'?: string | null;
	/** Name of the parish council polling district in which the address is located. Can be empty string `""` if not present. */
	'menighedsr\u00e5dsafstemningsomr\u00e5denavn'?: string | null;
	/** Identifier of the local electoral district in which the address is located. */
	opstillingskredskode?: string | null;
	/** Name of the local electoral district in which the address is located. */
	opstillingskredsnavn?: string | null;
	/** Identifier of the regional electoral district in which the address is located. */
	storkredsnummer?: string | null;
	/** Name of the regional electoral district in which the address is located. */
	storkredsnavn?: string | null;
	/** Letter identifier of the national electoral district in which the address is located: `A`, `B` or `C`. */
	valglandsdelsbogstav?: string | null;
	/** Name of the national electoral district in which the address is located. */
	valglandsdelsnavn?: string | null;
	/** Identifier of the parish in which the address is located. */
	sognekode?: string | null;
	/** Name of the parish in which the address is located. */
	sognenavn?: string | null;
	/** Identifier of the police district in which the address is located. */
	politikredskode?: string | null;
	/** Name of the police district in which the address is located. */
	politikredsnavn?: string | null;
	/** Four digit identifier of the judicial district in which the address is located. */
	retskredskode?: string | null;
	/** Name of the judicial district in which the address is located. */
	retskredsnavn?: string | null;
	/** Identifier of a cadastral unit with a single owner. Can be empty string `""` if not present. */
	jordstykke_ejerlavkode?: string | null;
	/** Name of a cadastral unit with a single owner. Can be empty string `""` if not present. */
	jordstykke_ejerlavnavn?: string | null;
	/** Cadastre identifier for the plot of land on which the address is located, consisting of up to 7 characters. Can be empty string `""` if not present. */
	jordstykke_matrikelnr?: string | null;
	/** Identifier for the property from the Ejendomsstamregisteret (ESR) property register, corresponding to the plot of land associated with the address, consisting of up to 7 characters. Can be empty string `""` if not present. */
	jordstykke_esrejendomsnr?: string | null;
	/** Identifier of a cadastral unit with a single owner (deprecated). Can be empty string `""` if not present. */
	ejerlavkode?: string | null;
	/** Name of a cadastral unit with a single owner (deprecated). Can be empty string `""` if not present. */
	ejerlavnavn?: string | null;
	/** Cadastre identifier for the plot of land on which the address is located, consisting of up to 7 characters. Can be empty string `""` if not present. */
	matrikelnr?: string | null;
	/** Identifier for the property from the Ejendomsstamregisteret (ESR) property register, corresponding to the plot of land associated with the address, consisting of up to 7 characters. Can be empty string `""` if not present. */
	esrejendomsnr?: string | null;
	/** Status of the address zone: `Byzone`, `Sommerhusområde` or `Landzone`. */
	zone?: string | null;
	/** Indicates whether the address is connected by a bridge. */
	brofast?: boolean | null;
	/** Identifier of the access address associated with the address. Can be empty string `""` if not present. */
	adgangsadresseid?: string | null;
	/** Identifier of the access point for the address. */
	adgangspunktid?: string | null;
	/** Identifier of the named road on which the access address is located. */
	navngivenvej_id?: string | null;
	/** Status of the access address associated with the address: `1` = final address, `3` = provisional address. Can be empty string `""` if not present. */
	adgangsadresse_status?: string | null;
	/** Status of the access address indicated by the status code in Danmarks Adresseregister (DAR): `2` = provisional, `3` = valid, `4` = retired, `5` = suspended. Can be empty string `""` if not present. */
	adgangsadresse_darstatus?: string | null;
	/** Date and time of the creation of the access address associated with the address. Can be empty string `""` if not present. */
	adgangsadresse_oprettet?: string | null;
	/** Date and time of the last change to the access address associated with the address. Can be empty string `""` if not present. */
	'adgangsadresse_\u00e6ndret'?: string | null;
	/** Date and time at which the access address became valid. Can be empty string `""` if not present. */
	'adgangsadresse_ikrafttr\u00e6delse'?: string | null;
	/** Date and time from which the access address is retired or suspended (may be in the future). Can be empty string `""` if not present. */
	adgangsadresse_nedlagt?: string | null;
	/** Unique identifier of the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. */
	vejpunkt_id?: string | null;
	/** Date and time of the last change in Danmarks Adresseregister (DAR) to the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. Can be empty string `""` if not present. */
	'vejpunkt_\u00e6ndret'?: string | null;
	/** Source of the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. */
	vejpunkt_kilde?: string | null;
	/** Accuracy of the geographic point on the road network that represents the starting point of the access route leading to the access point for the address: `A` = exact, `B` = approximate. */
	'vejpunkt_n\u00f8jagtighed'?: string | null;
	/** Technical classification code for the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. */
	vejpunkt_tekniskstandard?: string | null;
	/** Longitude in the WGS84 system of the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. */
	vejpunkt_x?: string | null;
	/** Latitude in the WGS84 system of the geographic point on the road network that represents the starting point of the access route leading to the access point for the address. */
	vejpunkt_y?: string | null;
};

/** An address in the Swisstopo dataset, which covers Switzerland and Liechtenstein. Fields are grouped by the upstream Swisstopo product they come from: the building address directory (`gebaeudeadressverzeichnis`), the street directory (`strassenverzeichnis`) and the official directory of towns and… */
export type IdealPostcodesSwtAddress = {
	id?: IdealPostcodesID | null;
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** Canton name, in the language of the address (e.g. `"Basel-Stadt"`, `"Grigioni"`, `"Grischun"`). For Liechtenstein addresses this is the district. Can be empty string `""` if not present. */
	canton?: string | null;
	/** House number. Same value as `adr_number`. Can be empty string `""` if not present. */
	address?: string | null;
	/** First address line. The building name where present, otherwise the street name and house number. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Second address line. The street name and house number where `line_1` holds a building name. Can be empty string `""` if not present. */
	line_2?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** Federal building address identifier (Eidgenössischer Gebäudeadressidentifikator). */
	adr_egaid?: number | null;
	/** Federal street identifier (Eidgenössischer Strassenidentifikator). Joins the address to the street directory. */
	str_esid?: number | null;
	/** Federal building identifier (Eidgenössischer Gebäudeidentifikator). */
	bdg_egid?: number | null;
	/** Entrance identifier within the building. */
	adr_edid?: number | null;
	/** Street name label. For French and Italian addresses the leading street type is lowercased (e.g. `"rue de la Gare"`). */
	stn_label?: string | null;
	/** House/address number (e.g. `"12"`, `"12A"`). Can be empty string `""` if not present. */
	adr_number?: string | null;
	/** Building category from the Federal Building and Dwelling Register (GWR), e.g. `"residential"`, `"non_residential"`. */
	bdg_category?: string | null;
	/** Building name. Can be empty string `""` if not present. */
	bdg_name?: string | null;
	/** Postal code and locality label (e.g. `"8001 Zürich"`). */
	zip_label?: string | null;
	/** Federal municipality number assigned by the Federal Statistical Office (FSO/BFS). */
	com_fosnr?: number | null;
	/** Municipality name. */
	com_name?: string | null;
	/** Canton abbreviation (e.g. `"ZH"`, `"BE"`). Can be empty string `""` if not present. */
	com_canton?: string | null;
	/** Address status from the GWR, e.g. `"real"`, `"projected"`. */
	adr_status?: string | null;
	/** Whether the address is an official address. */
	adr_official?: boolean | null;
	/** Date the address record was last modified, formatted `DD.MM.YYYY`. */
	adr_modified?: string | null;
	/** Easting coordinate of the address in the Swiss coordinate system CH1903+/LV95 (EPSG:2056), in metres. */
	adr_easting?: string | null;
	/** Northing coordinate of the address in the Swiss coordinate system CH1903+/LV95 (EPSG:2056), in metres. */
	adr_northing?: string | null;
	/** Street type, e.g. `"Street"`, `"Area"`. */
	str_type?: string | null;
	/** Street status, e.g. `"real"`, `"projected"`. */
	str_status?: string | null;
	/** Whether the street name is official. */
	str_official?: boolean | null;
	/** Date the street record was last modified, formatted `DD.MM.YYYY`. */
	str_modified?: string | null;
	/** Easting coordinate of the street centroid in the Swiss coordinate system CH1903+/LV95 (EPSG:2056), in metres. */
	str_easting?: string | null;
	/** Northing coordinate of the street centroid in the Swiss coordinate system CH1903+/LV95 (EPSG:2056), in metres. */
	str_northing?: string | null;
	/** Locality name from the Official Directory of Towns and Cities (Amtliches Ortschaftenverzeichnis). Can be empty string `""` if the address does not match a locality record. */
	ortschaftsname?: string | null;
	/** 4-digit Swiss postal code, zero padded. Can be empty string `""` if the address does not match a locality record. */
	plz4?: string | null;
	/** 2-digit supplementary code distinguishing localities that share a 4-digit postal code. `null` if the address does not match a locality record. */
	zusatzziffer?: string | null;
	/** Unique identifier for the postal code record. `null` if the address does not match a locality record. */
	zip_id?: number | null;
	/** Municipality name (Gemeindename) from the locality directory. `null` if the address does not match a locality record. */
	gemeindename?: string | null;
	/** Federal municipality number assigned by the Federal Statistical Office (BFS-Nr). `null` if the address does not match a locality record. */
	bfs_nr?: number | null;
	/** Canton abbreviation from the locality directory (e.g. `"ZH"`, `"GE"`). Can be empty string `""` if not present. */
	'kantonsk\u00fcrzel'?: string | null;
	/** Language of the address, mirroring `language`. */
	sprache?: string | null;
	/** Date the postal code record became valid, formatted `YYYY-MM-DD`. */
	validity?: string | null;
};

export type IdealPostcodesUDPRNResponse = {
	result?: IdealPostcodesAddress | null;
	code?: number | null;
	message?: string | null;
};

export type IdealPostcodesUMPRNResponse = {
	result?: IdealPostcodesAddress | null;
	code?: number | null;
	message?: string | null;
};

/** Represents a possible address given an autocomplete query. UK Address Suggestions will return a UDPRN attribute if it references a deliverable endpoint found on Royal Mail's Postcode Address File dataset. UK Address Suggestions will return a UMPRN if it references a multiple occupancy premise… */
export type IdealPostcodesUkAddressSuggestion = {
	id?: IdealPostcodesID | null;
	/** Address suggestion for a given query. */
	suggestion?: string | null;
	/** UDPRN stands for 'Unique Delivery Point Reference Number'. Royal Mail assigns a unique UDPRN code for each premise on PAF. Simple, unique reference number for each Delivery Point. Unlikely to be reused when an address expires. Up to 8-digit numeric code. A new UDPRN is automatically assigned to… */
	udprn?: number | null;
	/** Optionally returned field, representing the UMPRN of a Multiple Residence household */
	umprn?: number | null;
	urls?: {
		/** URL to retrieve the entire details for a given address suggestion by the UDPRN */
		udprn?: string | null;
		/** Optionally returned field, to retrieve the entire details for a suggested Multiple Residence household */
		umprn?: string | null;
	} | null;
};

export type IdealPostcodesUnknownEmail = {
	result?: string | null;
	/** Deliverability is not known */
	deliverable?: boolean | null;
	/** Disposability is not known */
	disposable?: boolean | null;
	/** Free email provider is not known */
	free?: boolean | null;
	/** Role is not known */
	role?: boolean | null;
	/** Catch-all status is not known */
	catchall?: boolean | null;
	/** Suggestions will be empty */
	suggestions?: Array<string> | null;
};

/** A Japanese address from the Universal Postal Union's address file for Japan. Each address carries its postal code, prefecture, city, district and neighbourhood, a block or house number range and, where present, a building and an organisation name, in kanji, hiragana and Hepburn romanisation. -… */
export type IdealPostcodesUpujpAddress = {
	id?: IdealPostcodesID | null;
	/** Indicates the provenance of an address */
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** ISO 15924 script of the address elements. `Hani` = Kanji, `Hira` = Hiragana, `Latn` = Latin. */
	script?: string | null;
	/** Address / House Number uniquely identifying the address along the specified street. Can be empty string `""` if not present. */
	address?: string | null;
	/** The block or house number alone, identical to `address`. There is no `line_2` or `line_3`; build the rest of the address from `prefecture`, `city`, `district`, `neighbourhood` and `building_name`. Can be empty string `""` if not present. */
	line_1?: string | null;
	/** Preferred building name. Can be empty string `""` if not present. */
	building_name?: string | null;
	/** Preferred neighbourhood name. Can be empty string `""` if not present. */
	neighbourhood?: string | null;
	/** Preferred district name. Can be empty string `""` if not present. */
	district?: string | null;
	/** Preferred city name. Can be empty string `""` if not present. */
	city?: string | null;
	/** Preferred prefecture name. Can be empty string `""` if not present. */
	prefecture?: string | null;
	/** Preferred postal code. Can be empty string `""` if not present. */
	postcode?: string | null;
	latitude?: IdealPostcodesLatitude | null;
	longitude?: IdealPostcodesLongitude | null;
	/** The unique identifier of an organisation. Can be empty string `""` if not present. */
	org_id?: string | null;
	/** Indicates the type of organisation. Can be empty string `""` if not present. */
	org_type_ind?: (string | number) | null;
	/** Indicates the sub-type of the organisation. Can be empty string `""` if not present. */
	org_sub_type_ind?: (string | number) | null;
	/** Locality identifier for the organisation. Can be empty string `""` if not present. */
	org_loc_id?: string | null;
	/** District identifier for the organisation. Can be empty string `""` if not present. */
	org_dis_id?: string | null;
	/** Neighbourhood identifier for the organisation. Can be empty string `""` if not present. */
	org_nei_id?: string | null;
	/** Associated organisation identifier for the organisation. Can be empty string `""` if not present. */
	org_org_id?: string | null;
	/** Name of the organisation. Can be empty string `""` if not present. */
	org_name?: string | null;
	/** Translated name of the organisation in Latin script. Can be empty string `""` if not present. */
	org_name_trans?: string | null;
	/** Suffix of the locality for the organisation. Can be empty string `""` if not present. */
	org_loc_sfx?: string | null;
	/** Translated suffix of the locality for the organisation in Latin script. Can be empty string `""` if not present. */
	org_loc_sfx_trans?: string | null;
	/** Address of the organisation. Can be empty string `""` if not present. */
	org_adr?: string | null;
	/** Translated address of the organisation in Latin script. Can be empty string `""` if not present. */
	org_adr_trans?: string | null;
	/** Indicates whether the organisation has a post office box. Can be empty string `""` if not present. */
	org_po_ind?: (string | number) | null;
	/** Post office box number or start of the post office box range associated with the organisation. Can be empty string `""` if not present. */
	org_po_start?: string | null;
	/** End of the post office box range associated with the organisation. Can be empty string `""` if not present. */
	org_po_end?: string | null;
	/** Additional information about the organisation. Can be empty string `""` if not present. */
	org_dsc?: string | null;
	/** Translated additional information about the organisation in Latin script. Can be empty string `""` if not present. */
	org_dsc_trans?: string | null;
	/** Postal code for the organisation. Can be empty string `""` if not present. */
	org_pcode?: string | null;
	/** Final postal code for the organisation. Can be empty string `""` if not present. */
	org_pcode_fin?: string | null;
	/** Script used for the organisation name. `Hani` = Kanji, `Hira` = Hiragana, `Latn` = Latin. Can be empty string `""` if not present. */
	org_script?: string | null;
	/** Language used for the organisation name. Can be empty string `""` if not present. */
	org_language?: string | null;
	/** Identifier of the street (not unique). Can be empty string `""` if not present. */
	str_id?: string | null;
	/** Permanent identifier of the street. Can be empty string `""` if not present. */
	str_key?: string | null;
	/** Locality identifier for the street. Can be empty string `""` if not present. */
	str_loc_id?: string | null;
	/** District identifier for the street. Can be empty string `""` if not present. */
	str_dis_id?: string | null;
	/** Neighbourhood identifier for the street. Can be empty string `""` if not present. */
	str_nei_id?: string | null;
	/** Associated organisation identifier for the street. Can be empty string `""` if not present. */
	str_org_id?: string | null;
	/** Prefix of the street name. Can be empty string `""` if not present. */
	str_pfx?: string | null;
	/** Translated prefix of the street name in Latin script. Can be empty string `""` if not present. */
	str_pfx_trans?: string | null;
	/** Preceding qualifier of the street name. Can be empty string `""` if not present. */
	str_qlf_pre?: string | null;
	/** Translated preceding qualifier of the street name in Latin script. Can be empty string `""` if not present. */
	str_qlf_pre_trans?: string | null;
	/** Succeeding qualifier of the street name. Can be empty string `""` if not present. */
	str_qlf_suc?: string | null;
	/** Translated succeeding qualifier of the street name in Latin script. Can be empty string `""` if not present. */
	str_qlf_suc_trans?: string | null;
	/** Name of the street. Can be empty string `""` if not present. */
	str_name?: string | null;
	/** Translated name of the street in Latin script. Can be empty string `""` if not present. */
	str_name_trans?: string | null;
	/** Suffix of the locality for the street. Can be empty string `""` if not present. */
	str_loc_sfx?: string | null;
	/** Translated suffix of the locality for the street in Latin script. Can be empty string `""` if not present. */
	str_loc_sfx_trans?: string | null;
	/** Type of the street. Can be empty string `""` if not present. */
	str_type?: string | null;
	/** Translated type of the street in Latin script. Can be empty string `""` if not present. */
	str_type_trans?: string | null;
	/** Abbreviation of the street type. Can be empty string `""` if not present. */
	str_type_abv?: string | null;
	/** Translated abbreviation of the street type in Latin script. Can be empty string `""` if not present. */
	str_type_abv_trans?: string | null;
	/** Permanent identifier of the address. Can be empty string `""` if not present. */
	str_adr_num_key?: string | null;
	/** Lowest address number on the street. Can be empty string `""` if not present. */
	str_from_num?: (string | number) | null;
	/** Lowest unit number on the street. Can be empty string `""` if not present. */
	str_from_unit?: string | null;
	/** Extension of the lowest address number on the street. Can be empty string `""` if not present. */
	str_from_alph?: string | null;
	/** Highest address number on the street. Can be empty string `""` if not present. */
	str_to_num?: (string | number) | null;
	/** Highest unit number on the street. Can be empty string `""` if not present. */
	str_to_unit?: string | null;
	/** Extension of the highest address number on the street. Can be empty string `""` if not present. */
	str_to_alph?: string | null;
	/** Indicates whether the address range for this street contains even numbers, odd numbers, or both. Can be empty string `""` if not present. */
	str_evenodd?: (string | number) | null;
	/** Additional information about the street. Can be empty string `""` if not present. */
	str_dsc?: string | null;
	/** Translated additional information about the street in Latin script. Can be empty string `""` if not present. */
	str_dsc_trans?: string | null;
	/** Identifier of the building for the street. Can be empty string `""` if not present. */
	str_blg_id?: string | null;
	/** Name of the building for the street. Can be empty string `""` if not present. */
	str_blg_name?: string | null;
	/** Translated name of the building for the street in Latin script. Can be empty string `""` if not present. */
	str_blg_name_trans?: string | null;
	/** Type of the building for the street. Can be empty string `""` if not present. */
	str_blg_type?: string | null;
	/** Translated type of the building for the street in Latin script. Can be empty string `""` if not present. */
	str_blg_type_trans?: string | null;
	/** Additional information about the building for the street. Can be empty string `""` if not present. */
	str_blg_dsc?: string | null;
	/** Translated additional information about the building for the street in Latin script. Can be empty string `""` if not present. */
	str_blg_dsc_trans?: string | null;
	/** Identifier of the associated street. Can be empty string `""` if not present. */
	str_ref_str_id?: string | null;
	/** Postal code for the street. Can be empty string `""` if not present. */
	str_pcode?: string | null;
	/** Script used for the street name. `Hani` = Kanji, `Hira` = Hiragana, `Latn` = Latin. Can be empty string `""` if not present. */
	str_script?: string | null;
	/** Language used for the street name. Can be empty string `""` if not present. */
	str_language?: string | null;
	/** Unique identifier of the district. Can be empty string `""` if not present. */
	sub_dis_id?: string | null;
	/** Permanent identifier of the district. Can be empty string `""` if not present. */
	sub_dis_key?: string | null;
	/** Locality identifier for the subdivision. Can be empty string `""` if not present. */
	sub_loc_id?: string | null;
	/** Suffix of the locality for the subdivision. Can be empty string `""` if not present. */
	sub_loc_sfx?: string | null;
	/** Translated suffix of the locality for the subdivision in Latin script. Can be empty string `""` if not present. */
	sub_loc_sfx_trans?: string | null;
	/** Name of the district. Can be empty string `""` if not present. */
	sub_dis_name?: string | null;
	/** Translated name of the district in Latin script. Can be empty string `""` if not present. */
	sub_dis_name_trans?: string | null;
	/** Suffix of the district. Can be empty string `""` if not present. */
	sub_dis_sfx?: string | null;
	/** Translated suffix of the district in Latin script. Can be empty string `""` if not present. */
	sub_dis_sfx_trans?: string | null;
	/** Additional information about the district. Can be empty string `""` if not present. */
	sub_dis_dsc?: string | null;
	/** Translated additional information about the district in Latin script. Can be empty string `""` if not present. */
	sub_dis_dsc_trans?: string | null;
	/** Postal code for the district. Can be empty string `""` if not present. */
	sub_dis_pcode?: string | null;
	/** Final postal code for the district. Can be empty string `""` if not present. */
	sub_dis_pcode_fin?: string | null;
	/** Identifier of the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_id?: string | null;
	/** Permanent identifier of the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_key?: string | null;
	/** Name of the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_name?: string | null;
	/** Translated name of the neighbourhood in Latin script. Can be empty string `""` if not present. */
	sub_nei_name_trans?: string | null;
	/** Suffix of the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_sfx?: string | null;
	/** Translated suffix of the neighbourhood in Latin script. Can be empty string `""` if not present. */
	sub_nei_sfx_trans?: string | null;
	/** Start of the range of zone numbers to which the neighbourhood postal code corresponds. Can be empty string `""` if not present. */
	sub_nei_zone_from?: string | null;
	/** End of the range of zone numbers to which the neighbourhood postal code corresponds. Can be empty string `""` if not present. */
	sub_nei_zone_to?: string | null;
	/** Additional information about the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_dsc?: string | null;
	/** Translated additional information about the neighbourhood in Latin script. Can be empty string `""` if not present. */
	sub_nei_dsc_trans?: string | null;
	/** Postal code for the neighbourhood. Can be empty string `""` if not present. */
	sub_nei_pcode?: string | null;
	/** Script used for the subdivision names. `Hani` = Kanji, `Hira` = Hiragana, `Latn` = Latin. Can be empty string `""` if not present. */
	sub_script?: string | null;
	/** Language used for the subdivision names. Can be empty string `""` if not present. */
	sub_language?: string | null;
	/** Unique identifier of the locality. Can be empty string `""` if not present. */
	loc_id?: string | null;
	/** Permanent identifier of the locality. Can be empty string `""` if not present. */
	loc_key?: string | null;
	/** Identifier of administrative division 1. Can be empty string `""` if not present. */
	loc_adm1_id?: string | null;
	/** Permanent identifier of administrative division 1. Can be empty string `""` if not present. */
	loc_adm1_key?: string | null;
	/** Name of administrative division 1. Can be empty string `""` if not present. */
	loc_adm1_name?: string | null;
	/** Translated name of administrative division 1 in Latin script. Can be empty string `""` if not present. */
	loc_adm1_name_trans?: string | null;
	/** Suffix of administrative division 1. Can be empty string `""` if not present. */
	loc_adm1_sfx?: string | null;
	/** Translated suffix of administrative division 1 in Latin script. Can be empty string `""` if not present. */
	loc_adm1_sfx_trans?: string | null;
	/** Abbreviation of administrative division 1. Can be empty string `""` if not present. */
	loc_adm1_abv?: string | null;
	/** Translated abbreviation of administrative division 1 in Latin script. Can be empty string `""` if not present. */
	loc_adm1_abv_trans?: string | null;
	/** Identifier of administrative division 2. Can be empty string `""` if not present. */
	loc_adm2_id?: string | null;
	/** Permanent identifier of administrative division 2. Can be empty string `""` if not present. */
	loc_adm2_key?: string | null;
	/** Name of administrative division 2. Can be empty string `""` if not present. */
	loc_adm2_name?: string | null;
	/** Translated name of administrative division 2 in Latin script. Can be empty string `""` if not present. */
	loc_adm2_name_trans?: string | null;
	/** Suffix of administrative division 2. Can be empty string `""` if not present. */
	loc_adm2_sfx?: string | null;
	/** Translated suffix of administrative division 2 in Latin script. Can be empty string `""` if not present. */
	loc_adm2_sfx_trans?: string | null;
	/** Abbreviation of administrative division 2. Can be empty string `""` if not present. */
	loc_adm2_abv?: string | null;
	/** Translated abbreviation of administrative division 2 in Latin script. Can be empty string `""` if not present. */
	loc_adm2_abv_trans?: string | null;
	/** Identifier of administrative division 3. Can be empty string `""` if not present. */
	loc_adm3_id?: string | null;
	/** Permanent identifier of administrative division 3. Can be empty string `""` if not present. */
	loc_adm3_key?: string | null;
	/** Name of administrative division 3. Can be empty string `""` if not present. */
	loc_adm3_name?: string | null;
	/** Translated name of administrative division 3 in Latin script. Can be empty string `""` if not present. */
	loc_adm3_name_trans?: string | null;
	/** Suffix of administrative division 3. Can be empty string `""` if not present. */
	loc_adm3_sfx?: string | null;
	/** Translated suffix of administrative division 3 in Latin script. Can be empty string `""` if not present. */
	loc_adm3_sfx_trans?: string | null;
	/** Abbreviation of administrative division 3. Can be empty string `""` if not present. */
	loc_adm3_abv?: string | null;
	/** Translated abbreviation of administrative division 3 in Latin script. Can be empty string `""` if not present. */
	loc_adm3_abv_trans?: string | null;
	/** Name of the locality. Can be empty string `""` if not present. */
	loc_name?: string | null;
	/** Translated name of the locality in Latin script. Can be empty string `""` if not present. */
	loc_name_trans?: string | null;
	/** Suffix of the locality. Can be empty string `""` if not present. */
	loc_sfx?: string | null;
	/** Translated suffix of the locality in Latin script. Can be empty string `""` if not present. */
	loc_sfx_trans?: string | null;
	/** Postal code of the locality. Can be empty string `""` if not present. */
	loc_pcode?: string | null;
	/** Final postal code of the locality. Can be empty string `""` if not present. */
	loc_pcode_fin?: string | null;
	/** Additional information about the locality. Can be empty string `""` if not present. */
	loc_dsc?: string | null;
	/** Translated additional information about the locality in Latin script. Can be empty string `""` if not present. */
	loc_dsc_trans?: string | null;
	/** Script used for the locality names. `Hani` = Kanji, `Hira` = Hiragana, `Latn` = Latin. Can be empty string `""` if not present. */
	loc_script?: string | null;
	/** Language used for the locality names. Can be empty string `""` if not present. */
	loc_language?: string | null;
};

/** The USPS ZIP + 4 record backing a `usps` address. Carries the complete USPS field set for the delivery point, including elements the standard address format does not expose. */
export type IdealPostcodesUspsAddress = {
	id?: IdealPostcodesID | null;
	/** Identifies the address as sourced from USPS */
	dataset?: string | null;
	/** Full country names (ISO 3166) */
	country?: string | null;
	/** 3 letter country code (ISO 3166-1) */
	country_iso?: string | null;
	/** 2 letter country code (ISO 3166-1) */
	country_iso_2?: string | null;
	/** Language represented by 2 letter ISO Code (639-1) */
	language?: string | null;
	/** A house, rural route, contract box, or Post Office Box number. The numeric or alphanumeric component of an address preceding the street name. Often referred to as house number. */
	primary_number?: string | null;
	/** Number of the sub unit, apartment, suite etc */
	secondary_number?: string | null;
	/** 4 digit ZIP add-on code. */
	plus_4_code?: string | null;
	/** The primary delivery line (usually the street address) of the address. */
	line_1?: string | null;
	/** Secondary delivery line of the address. Typically populated if the first line is the firm or building name. */
	line_2?: string | null;
	/** Last line of the address comprising of city, state, zip code and zip+4 */
	last_line?: string | null;
	/** A 5-digit code that identifies a specific geographic delivery area. ZIP Codes can represent an area within a state, or a single building or company that has a very high mail volume. */
	zip_code?: string | null;
	/** Nine-digit code that identifies a small geographic delivery area that is serviceable by a single carrier; appears in the last line of the address on a mail piece. */
	zip_plus_4_code?: string | null;
	/** Field that contains a number that uniquely identifies a record; used to identify the base record to which an add or delete transaction is being directed. The Update Key Number field is used only when applying transactions to the base file; it is not used in address matching and remains fixed for… */
	update_key_number?: string | null;
	/** An alphabetic value that identifies the type of data in the record. - G = General delivery (5-Digit ZIP, ZIP + 4, and Carrier Route products) - H = High-rise (ZIP + 4 only) - F = Firm (ZIP + 4 only) - S = Street (5-Digit ZIP, ZIP + 4, and Carrier Route products) - P = PO Box (5-Digit ZIP, ZIP +… */
	record_type_code?: string | null;
	/** A 4 character ID identifying the postal route for the address. The first character indicates the route type. Specifically: - "B" indicates PO Box - "H" indicates highway - "C" indicates city - "G" indicates general - "R" indicates rural */
	carrier_route_id?: string | null;
	/** A geographic direction that precedes the street name. */
	street_pre_directional_abbreviation?: string | null;
	/** The official name of a street as assigned by a local governing authority. The Street Name field contains only the street name and does not include directionals (EAST, WEST, etc.) or suffixes (ST, DR, BLVD, etc.). This element may also contain literals, such as PO BOX, GENERAL DELIVERY, USS, PSC,… */
	street_name?: string | null;
	/** Code that is the standard USPS abbreviation for the trailing designator in a street address. */
	street_suffix_abbreviation?: string | null;
	/** A geographic direction that follows the street name. */
	street_post_directional_abbreviation?: string | null;
	/** The name of a company, building, apartment complex, shopping center, or other distinguishing secondary address information. This field is normally used with firm and highrise records but may also contain literals such as “Postmaster” or “United States Postal Service.” */
	building_or_firm_name?: string | null;
	/** A descriptive code used to identify the type of address secondary range information in the Address Secondary Range field. This code may be useful in address matching, e.g., the secondary address numbers may indicate apartment, suite, or trailer numbers. */
	address_secondary_abbreviation?: string | null;
	/** Code that specifies whether a record is a base (preferred) or alternate record. Base records (represented as "B") can represent a range of addresses or an individual address, such as a firm record, while alternate records (represented as "A") are individual delivery points. Base records are… */
	base_alternate_code?: string | null;
	/** The Locatable Address Conversion Service (LACS) indicator describes records that have been converted to the LACS system (a product/system in a different USPS® product line that allows mailers to identify and convert a rural route address to a city-style address). Rural route and some city… */
	lacs_status_indicator?: string | null;
	/** An alphabetic value that identifies the type of government agency at the delivery point and/or whether a firm is the only delivery at an address. For this purpose, "address" is defined as the complete delivery line (e.g., complete street address and, if included as part of the firm record, the… */
	government_building_indicator?: string | null;
	/** A 2-character abbreviation for the name of a state, U.S. territory, or armed forces ZIP Code designation. If APO/FPO/DPO, then the state abbreviation will be “AA,” “AE,” or “AP.” */
	state_abbreviation?: string | null;
	/** Full name of a state, U.S. territory, or armed forces ZIP Code designation. */
	state?: string | null;
	/** Municipality City State Key. Currently blank. */
	municipality_city_state_key?: string | null;
	/** An index to the City State file that provides the urbanization name for this delivery range. */
	urbanization_city_state_key?: string | null;
	/** In the Carrier Route, Five-Digit ZIP Code, Delivery Statistics, and ZIP + 4 products, an index to the City State product record that provides the preferred last-line name for this address range. In the City State product, the preferred last line city/state key contains the key value of a City… */
	preferred_last_line_city_state_key?: string | null;
	/** The name of the county or parish in which the 5-digit ZIP Code resides. If APO/FPO/DPO, then the county name will be blank. */
	county?: string | null;
	/** A valid city name for mailing purposes; appears in the last line of an address on a mail piece. */
	city?: string | null;
	/** A standard 13-character abbreviation for a city/state name. This field is only used for names that are greater than 13 characters in length and have a city/state mailing name indicator of "Y." If the field is longer than 13 characters and the city/state mailing name indicator is "N," the field… */
	city_abbreviation?: string | null;
	/** Field that contains the default preferred or alternate preferred last-line name for a ZIP Code. */
	preferred_city?: string | null;
	/** The type of locale identified in the city/state name. The facility may be a USPS facility, such as a post office, station, or branch, or it may be a non-postal place name. City/state name facility codes include the following: - B = Branch - C = Community post office (CPO) - N = Non-postal… */
	city_state_name_facility_code?: string | null;
	/** A field that describes the type of ZIP area that a 5-digit ZIP Code serves, e.g., a single educational institution, post office boxes only, or a single address that has unusually high mail volume or many different addresses. - M = Military ZIP Code - P = ZIP Code having only Post Office Boxes -… */
	zip_classification_code?: string | null;
	/** Specifies whether or not the city state name can be used as a last line of address on a mail piece. - "Y = City/state name is a USPS-approved mailing name." - "N = City/state name is not approved for mailing purposes." */
	city_state_mailing_name_indicator?: string | null;
	/** Identifies where automation Carrier Route rates are available and where the commingling of automation and non-automation mail, including Enhanced Carrier Routes and 5-digit presort, on the same pallet or in the same container is allowed. */
	carrier_route_rate_sortation?: string | null;
	/** A code assigned to Postal Service facilities (primarily Post Offices) to collect cost and statistical data and compile revenue and expense data. */
	finance_number?: (string | number) | null;
	/** A standard value identifying a geographic area within the United States served by a member of the U.S. House of Representatives. If Army/Air Force (APO), Fleet Post Office (FPO), or Diplomatic/Defense Post Office (DPO), this field will be blank. If there is only one member of Congress within a… */
	congressional_district_number?: (string | number) | null;
	/** The Federal Information Processing Standard (FIPS) code assigned to a given county or parish within a state. In Alaska, it identifies a region within the state. If APO/FPO/DPO, and the record type is “S,” “H,” or “F,” the county number will be blank. */
	county_number?: (string | number) | null;
};

/** 3 letter country code (ISO 3166-1) */
export type IdealPostcodesPlaceCountryIso = string;

/** Longer form description of the place. */
export type IdealPostcodesPlaceDescriptiveName = string;

/** Unique identifier for place */
export type IdealPostcodesPlaceId = string;

/** Place name */
export type IdealPostcodesPlaceName = string;

export type IdealPostcodesOperationInputs = {
	'addresses.autocomplete': {
		/** **Address Query** The partial address string entered by the user to autocomplete. */
		query?: string;
		/** **Filter by Dataset** Comma-separated list of datasets to search within. Filters results to only include addresses from the specified datasets. Useful for keys with multiple overlapping datasets enabled (e.g. `paf` and `abp`). */
		dataset?: Array<IdealPostcodesDatasetInput>;
		/** **Context** Limits search results, typically within a country. */
		context?: string;
		/** **Limit** Specifies the maximum number of records to retrieve. By default the limit is 10. Requesting a larger result set adds latency. A value above 100 is reduced to 100 without an error. */
		limit?: number;
		/** **Bias by Geolocation** Bias search to a geospatial circle determined by an origin and radius in metres. Max radius is `50000`. Uses the format bias_lonlat=[longitude],[latitude],[radius in metres]. Only one geospatial bias may be provided. */
		bias_lonlat?: string;
		/** **Bias by Geolocation of IP** Biases search based on approximate geolocation of IP address. Set to `true` to enable. */
		bias_ip?: 'true';
		/** **Filter by Bounding Box** Restrict search to a geospatial box determined by the "top-left" and "bottom-right" geolocations. Supply 4 comma separated values ordered `top_left_lon,top_left_lat,bottom_right_lon,bottom_right_lat`. The top-left longitude must be less than the bottom-right longitude,… */
		box?: string;
		/** **Filter by Outward Code** Restrict result set to addresses with a matching outward code. The outward code is the first half of a postcode. E.g. the outward code for `SW1A 2AA` is `SW1A`. */
		postcode_outward?: string;
		/** **Filter by postcode** Restrict result set to matching postcodes only. Can be combined with query to perform a postcode and building number or name search. */
		postcode?: string;
		/** **Filter by Postcode Area** Postcode area represents the first one or two non-numeric characters of a postcode. E.g. the postcode area of `SW1A 2AA` is `SW`. Can be combined with query to perform a postcode and building search. */
		postcode_area?: string;
		/** **Filter by Postcode Sector** Postcode sector is the outward code plus first numeric of the inward code. E.g. postcode sector of `SW1A 2AA` is `SW1A 2` */
		postcode_sector?: string;
		/** **Filter by Town or City** Restrict addresses to matching town, city or other locality identifier. */
		post_town?: string;
		/** **Filter by UPRN** Does not accept comma separated terms. Only a single term is permitted. */
		uprn?: number;
		/** **Filter by country** Filters by country name. In the GBR context, the country is never United Kingdom. It is England, Scotland, Wales, Northern Ireland, Jersey, Guernsey or Isle of Man. */
		country?: string;
		/** **Filter by Postcode Type** Useful for separating organisational and residential addresses. */
		postcode_type?: string;
		/** **Filter by Organisation Indicator** Useful for separating organisational and residential addresses. */
		su_organisation_indicator?: string;
		/** **Bias by Outward Code** Boosts addresses with a matching outward code. The outward code is the first half of a postcode. For instance, the outward code of `SW1A 2AA` is `SW1A`. */
		bias_postcode_outward?: string;
		/** **Bias by postcode** Boost addresses which match postcode. Can be combined with query to perform a postcode and building number or name search. */
		bias_postcode?: string;
		/** **Bias by Postcode Area** Boosts if the first one or two non-numeric characters of a postcode match The postcode areas of SW1A 2AA and N1 6RT are SW and N respectively. */
		bias_postcode_area?: string;
		/** **Bias by Postcode Sector** Boost postcode sector matches. The postcode sector comprises the outward code plus first numeric of the inward code. */
		bias_postcode_sector?: string;
		/** **Bias by Town or City** Biases results to matching town, city or other locality name. */
		bias_post_town?: string;
		/** **Bias by Street** Bias by street or thoroughfare name. */
		bias_thoroughfare?: string;
		/** **Bias by Country** Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man. */
		bias_country?: string;
		/** **Filter by postal code** Restrict results to addresses with a matching full postal code. Case, spaces and hyphens are ignored. For US addresses the full postal code is the nine digit ZIP+4 (`941021234`); filter on `postal_code_3` for a five digit ZIP. */
		postal_code?: string;
		/** **Filter by postal code prefix** Restrict results to addresses whose postal code starts with the given segment. For US addresses this is the three digit ZIP prefix (sectional center), e.g. `941` for San Francisco. */
		postal_code_2?: string;
		/** **Filter by short postal code** Restrict results to addresses with a matching short postal code. For US addresses this is the five digit ZIP code. */
		postal_code_3?: string;
		/** **Filter by city** Restrict results to addresses in the named city, town or locality. Case, spaces and accents are ignored, so `San Francisco` and `sanfrancisco` match the same addresses. */
		city?: string;
		/** **Filter by state** Restrict results to addresses in the named state, province or region, e.g. `California`. Case and spaces are ignored. */
		state?: string;
		/** **Filter by state code** Restrict results to addresses with a matching state or region code, e.g. the two letter USPS state abbreviation `CA`. Case is ignored. */
		state_code?: string;
		/** **Bias by postal code** Boost addresses with a matching full postal code (nine digit ZIP+4 for US addresses). Unmatched addresses still appear, ranked lower. */
		bias_postal_code?: string;
		/** **Bias by postal code prefix** Boost addresses whose postal code starts with the given segment (three digit ZIP prefix for US addresses). */
		bias_postal_code_2?: string;
		/** **Bias by short postal code** Boost addresses with a matching short postal code (five digit ZIP for US addresses). */
		bias_postal_code_3?: string;
		/** **Bias by city** Boost addresses in the named city, town or locality. Case, spaces and accents are ignored. */
		bias_city?: string;
		/** **Bias by state** Boost addresses in the named state, province or region. */
		bias_state?: string;
		/** **Bias by state code** Boost addresses with a matching state or region code, e.g. `CA`. */
		bias_state_code?: string;
		/** **Filter by PO Box** `true` restricts results to PO Box addresses; `false` excludes them. For US addresses this is derived from the USPS record type (`P`). */
		is_pobox?: 'true' | 'false';
		/** **Filter by business address** `true` restricts results to business addresses; `false` excludes them. For US addresses this is derived from the USPS record type (`F`, a firm record). */
		is_business?: 'true' | 'false';
	};
	'addresses.cleanse': {
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
		/** Identify the country of the address to cleanse. Defaults to UK (GBR) */
		context?: string;
		/** Freeform address input to cleanse */
		query: string;
		/** Optionally specify the postal code for the address. */
		postcode?: string;
		/** Optionally specify the city or town of the address. This should be the "post town" of the address. */
		post_town?: string;
		/** Optionally specify the county of the address. We recommend omitting this field as county data is unreliable. */
		county?: string;
	};
	'addresses.getByUdprn': {
		/** UDPRN to retrieve */
		udprn: string;
		/** **Restrict Result Fields** Comma separated whitelist of address elements to return. E.g. `filter=line_1,line_2,line_3` returns only the `line_1`, `line_2` and `line_3` address elements in your response. */
		filter?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
	};
	'addresses.getByUmprn': {
		/** UMPRN to retrieve */
		umprn: string;
		/** **Restrict Result Fields** Comma separated whitelist of address elements to return. E.g. `filter=line_1,line_2,line_3` returns only the `line_1`, `line_2` and `line_3` address elements in your response. */
		filter?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
	};
	'addresses.resolve': {
		/** **ID of address suggestion** ID of address suggestion provided by the API to fully resolve. */
		address: string;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
	};
	'addresses.search': {
		/** Specifies the address to query. */
		query?: string;
		/** **Limit** Specifies the maximum number of records to retrieve. By default the limit is 10. Requesting a larger result set adds latency. A value above 100 is reduced to 100 without an error. */
		limit?: number;
		/** **Page** 0-indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. A small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises). */
		page?: number;
		/** **Restrict Result Fields** Comma separated whitelist of address elements to return. E.g. `filter=line_1,line_2,line_3` returns only the `line_1`, `line_2` and `line_3` address elements in your response. */
		filter?: string;
		/** **Longitude** Longitude query for reverse geocoding. A valid reverse geocode query also needs a latitude (lat=) query. */
		lon?: number;
		/** **Latitude** Latitude query for reverse geocoding. A valid reverse geocode query also needs a longitude (lon=) query. */
		lat?: number;
		/** **Filter by Outward Code** Restrict result set to addresses with a matching outward code. The outward code is the first half of a postcode. E.g. the outward code for `SW1A 2AA` is `SW1A`. */
		postcode_outward?: string;
		/** **Filter by postcode** Restrict result set to matching postcodes only. Can be combined with query to perform a postcode and building number or name search. */
		postcode?: string;
		/** **Filter by Postcode Area** Postcode area represents the first one or two non-numeric characters of a postcode. E.g. the postcode area of `SW1A 2AA` is `SW`. Can be combined with query to perform a postcode and building search. */
		postcode_area?: string;
		/** **Filter by Postcode Sector** Postcode sector is the outward code plus first numeric of the inward code. E.g. postcode sector of `SW1A 2AA` is `SW1A 2` */
		postcode_sector?: string;
		/** **Filter by Town or City** Restrict addresses to matching town, city or other locality identifier. */
		post_town?: string;
		/** **Filter by UPRN** Does not accept comma separated terms. Only a single term is permitted. */
		uprn?: number;
		/** **Filter by country** Filters by country name. In the GBR context, the country is never United Kingdom. It is England, Scotland, Wales, Northern Ireland, Jersey, Guernsey or Isle of Man. */
		country?: string;
		/** **Filter by Postcode Type** Useful for separating organisational and residential addresses. */
		postcode_type?: string;
		/** **Filter by Organisation Indicator** Useful for separating organisational and residential addresses. */
		su_organisation_indicator?: string;
		/** **Filter by Bounding Box** Restrict search to a geospatial box determined by the "top-left" and "bottom-right" geolocations. Supply 4 comma separated values ordered `top_left_lon,top_left_lat,bottom_right_lon,bottom_right_lat`. The top-left longitude must be less than the bottom-right longitude,… */
		box?: string;
		/** **Bias by Outward Code** Boosts addresses with a matching outward code. The outward code is the first half of a postcode. For instance, the outward code of `SW1A 2AA` is `SW1A`. */
		bias_postcode_outward?: string;
		/** **Bias by postcode** Boost addresses which match postcode. Can be combined with query to perform a postcode and building number or name search. */
		bias_postcode?: string;
		/** **Bias by Postcode Area** Boosts if the first one or two non-numeric characters of a postcode match The postcode areas of SW1A 2AA and N1 6RT are SW and N respectively. */
		bias_postcode_area?: string;
		/** **Bias by Postcode Sector** Boost postcode sector matches. The postcode sector comprises the outward code plus first numeric of the inward code. */
		bias_postcode_sector?: string;
		/** **Bias by Town or City** Biases results to matching town, city or other locality name. */
		bias_post_town?: string;
		/** **Bias by Street** Bias by street or thoroughfare name. */
		bias_thoroughfare?: string;
		/** **Bias by Country** Possible values are England, Scotland, Wales, Northern Ireland, Jersey, Guernsey and Isle of Man. */
		bias_country?: string;
		/** **Bias by Geolocation** Bias search to a geospatial circle determined by an origin and radius in metres. Max radius is `50000`. Uses the format bias_lonlat=[longitude],[latitude],[radius in metres]. Only one geospatial bias may be provided. */
		bias_lonlat?: string;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
		/** **Filter by Dataset** Comma-separated list of datasets to search within. Filters results to only include addresses from the specified datasets. Useful for keys with multiple overlapping datasets enabled (e.g. `paf` and `abp`). */
		dataset?: Array<IdealPostcodesDatasetInput>;
	};
	'configs.create': {
		/** A unique name to identify the configuration payload */
		name: string;
		/** A serialised payload of up to `65536` characters */
		payload: string;
	};
	'configs.delete': {
		/** **Configuration Name** User-provided configuration object name. */
		config: string;
	};
	'configs.get': {
		/** **Configuration Name** User-provided configuration object name. */
		config: string;
	};
	'configs.list': Record<string, never>;
	'configs.update': {
		/** **Configuration Name** User-provided configuration object name. */
		config: string;
		/** A serialised payload of up to `65536` characters */
		payload?: string;
	};
	'emails.validate': {
		/** Specifies the email address to validate */
		query: string;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
	};
	'keys.availability': Record<string, never>;
	'keys.details': Record<string, never>;
	'keys.downloadLogs': {
		/** **Start Timestamp** A start date/time in the form of a UNIX Timestamp in milliseconds. E.g. `1418556452651` */
		start?: number;
		/** **End Timestamp** An end date/time in the form of a UNIX Timestamp in milliseconds. E.g. `1418556477882` */
		end?: number;
		/** **Licensee Key** Uniquely identifies a licensee. */
		licensee?: string;
	};
	'keys.update': {
		/** A name for the key */
		name?: string;
		daily_limit?: {
			/** `number` or `null`. The daily lookup limit currently set on your key. `null` means the limit is currently disabled. */
			limit?: number | null;
		};
		monthly_limit?: {
			/** `number` or `null`. The monthly lookup limit currently set on your key. `null` means the limit is currently disabled. */
			limit?: number | null;
		};
		individual_limit?: {
			/** `number` or `null`. Limit set on the number of lookups that can be performed from a single IP address. `null` means the limit is currently disabled. */
			limit?: number | null;
		};
		/** A list of allowed URLs. An empty list disables the check. Up to 10 allowed. A request is allowed when its `Origin` or `Referer` header matches an entry. Use one of these formats: - `https://www.example.com` allows one site. Scheme and host must match - `*.example.com` allows the domain and all… */
		allowed_urls?: Array<string>;
		/** Number of days to preserve personal data stored in your key usage history. Set to 0 to prevent personal data storage */
		redact_days?: number;
		notifications?: {
			/** A list of email addresses designated by you to receive notifications about this key. Up to 5 allowed. */
			emails?: Array<string>;
			/** Indicates whether email notifications are enabled. */
			enabled?: boolean;
			/** Balance threshold that triggers a reminder email. null to disable. */
			balance_threshold?: number | null;
			/** Send notice when balance hits zero. */
			no_balance?: boolean;
			/** Send notice when rate limit is reached. */
			limit_reached?: boolean;
		};
		/** Accept IP addresses forwarded in the `IDPC-Source-IP` header */
		ip_forwarding?: boolean;
		/** Datasets you can switch on or off for this key. Datasets set by your plan (`paf`, `mr`, `nyb`, `ecad`, `ecaf`) cannot be changed here: sending one with a different value returns a 400. */
		datasets?: {
			/** UK Property Alias dataset */
			pafa?: boolean;
			/** UK Welsh Language Dataset */
			pafw?: boolean;
			/** US Address Dataset */
			usps?: boolean;
			/** Asia Pacific Address File */
			hereap?: boolean;
			/** Hong Kong Address File */
			herehk?: boolean;
			/** India Address File */
			herei?: boolean;
			/** Macau Address File */
			herem?: boolean;
			/** Middle East and Africa Address File */
			heremea?: boolean;
			/** Middle East and Africa Extended File */
			heremeas?: boolean;
			/** North America Address File */
			herena?: boolean;
			/** Oceania Address File */
			hereo?: boolean;
			/** South America Address File */
			heresa?: boolean;
			/** Taiwan Address File */
			heret?: boolean;
			/** Eastern Europe Address File */
			hereee?: boolean;
			/** Western Europe Address File */
			herewe?: boolean;
			/** Phone validation is enabled */
			phone?: boolean;
			/** Email validation is enabled */
			email?: boolean;
			/** Australia: Geoscape Geocoded National Address File */
			gnaf?: boolean;
			/** Netherlands: Kadaster BAG 2.0 Address File */
			kadaster?: boolean;
			/** Norway: Kartverket Address File */
			kartverket?: boolean;
			/** Denmark: SDFI Address File */
			sdfi?: boolean;
			/** Canada: Statistics Canada National Address Register */
			cannar?: boolean;
			/** Belgium: FOD BOSA Address File */
			fodbosa?: boolean;
			/** South Korea: MOIS Address File */
			mois?: boolean;
			/** Japan: UPU Address File */
			upujp?: boolean;
			/** Austria: BEV Address File */
			bev?: boolean;
			/** France: BAN (Base Adresse Nationale) */
			ban?: boolean;
			/** Switzerland and Liechtenstein: Swisstopo Address File */
			swt?: boolean;
			/** UK AddressBase dataset */
			ab?: boolean;
			/** UK AddressBase Premium dataset */
			abp?: boolean;
			/** Northern Ireland Pointer Dataset */
			nip?: boolean;
			/** UK GBR Cleanse */
			gbrcleanse?: boolean;
			/** US CASS Cleanse */
			uspscleanse?: boolean;
		};
	};
	'keys.usage': {
		/** **Start Timestamp** A start date/time in the form of a UNIX Timestamp in milliseconds. E.g. `1418556452651` */
		start?: number;
		/** **End Timestamp** An end date/time in the form of a UNIX Timestamp in milliseconds. E.g. `1418556477882` */
		end?: number;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
		/** **Licensee Key** Uniquely identifies a licensee. */
		licensee?: string;
	};
	'phones.validate': {
		/** Specifies the phone number to validate. Phone number must include a country code in an acceptable format. For instance, UK phone numbers should be prefixed with `+44`, `44` or `0044`. */
		query: string;
		/** When set to `true`, the API retrieves and populates the current network of the phone number. This operation can be slow, depending on the network and local conditions. */
		current_carrier?: 'true';
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
	};
	'places.resolve': {
		/** ID of place suggestion */
		place: string;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
	};
	'places.search': {
		/** Specifies the place to query. `q` is accepted as an alias. */
		query?: string;
		/** **Filter by Country** Filter by country ISO code. Uses 3 letter country code (ISO 3166-1) standard. Filter by multiple countries with a comma separated list. E.g. `GBR,IRL` */
		country_iso?: string;
		/** **Bias by country ISO code** Boost addresses in the given country, as a 3 letter ISO 3166-1 code. Bias by multiple countries with a comma-separated list, e.g. `GBR,IRL`. */
		bias_country_iso?: string;
		/** **Bias by Geolocation** Bias search to a geospatial circle determined by an origin and radius in metres. Max radius is `50000`. Uses the format bias_lonlat=[longitude],[latitude],[radius in metres]. Only one geospatial bias may be provided. */
		bias_lonlat?: string;
		/** **Bias by Geolocation of IP** Biases search based on approximate geolocation of IP address. Set to `true` to enable. */
		bias_ip?: 'true';
	};
	'postcodes.lookup': {
		/** Postcode to retrieve */
		postcode: string;
		/** **Restrict Result Fields** Comma separated whitelist of address elements to return. E.g. `filter=line_1,line_2,line_3` returns only the `line_1`, `line_2` and `line_3` address elements in your response. */
		filter?: string;
		/** **Page** 0-indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. A small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises). */
		page?: number;
		/** **Tags** A comma separated list of tags to query over. Useful if you want to specify the circumstances in which the request was made. If you specify multiple tags, the response comprises only requests that satisfy all of them. Searching `"foo,bar"` queries only requests tagged both `"foo"` and… */
		tags?: string;
		/** **Remove Organisation** Removes organisation and department names from the address lines (`line_1`, `line_2`, ...). Remaining lines move up. Useful when delivering to people rather than businesses. Set to `true` to enable. `organisation_name`, `department_name` and the `native` record are… */
		remove_organisation?: 'true';
		/** **Filter by Dataset** Comma-separated list of datasets to search within. Filters results to only include addresses from the specified datasets. Useful for keys with multiple overlapping datasets enabled (e.g. `paf` and `abp`). */
		dataset?: Array<IdealPostcodesDatasetInput>;
		/** **Context** Limits search results, typically within a country. */
		context?: string;
	};
};

export type IdealPostcodesOperationOutputs = {
	'addresses.autocomplete': IdealPostcodesAutocompleteResponse;
	'addresses.cleanse': IdealPostcodesCleanseResponse;
	'addresses.getByUdprn': IdealPostcodesUDPRNResponse;
	'addresses.getByUmprn': IdealPostcodesUMPRNResponse;
	'addresses.resolve': IdealPostcodesGbrResolveAddressResponse;
	'addresses.search': IdealPostcodesAddressResponse;
	'configs.create': IdealPostcodesConfigResponse;
	'configs.delete': {
		result?: {
			deleted?: number | null;
		} | null;
		code?: number | null;
		message?: string | null;
	};
	'configs.get': IdealPostcodesConfigResponse;
	'configs.list': IdealPostcodesConfigsResponse;
	'configs.update': IdealPostcodesConfigResponse;
	'emails.validate': IdealPostcodesEmailResponse;
	'keys.availability': IdealPostcodesApiKeyResponse;
	'keys.details': IdealPostcodesApiKeyDetailsResponse;
	'keys.downloadLogs': {
		/** The response body as text. */
		text: string;
		/** The content type IdealPostcodes answered with. */
		contentType: string | null;
	};
	'keys.update': IdealPostcodesApiKeyDetailsResponse;
	'keys.usage': IdealPostcodesApiKeyUsageResponse;
	'phones.validate': IdealPostcodesPhoneNumberResponse;
	'places.resolve': IdealPostcodesResolvePlaceResponse;
	'places.search': IdealPostcodesPlaceResponse;
	'postcodes.lookup': IdealPostcodesPostcodeResponse;
};
