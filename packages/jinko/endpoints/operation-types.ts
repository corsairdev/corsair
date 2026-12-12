// Generated from Jinko's OpenAPI spec (https://api.gojinko.com/doc,
// fetched 2026-12-12); jinko-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type JinkoJsonValue =
	| null
	| boolean
	| number
	| string
	| JinkoJsonValue[]
	| { [key: string]: JinkoJsonValue | undefined };

export const JINKO_OPERATION_IDS = [
	'account.health',
	'bookings.commitExchange',
	'bookings.commitFlightRefund',
	'bookings.commitHotelCancellation',
	'bookings.get',
	'bookings.getExchange',
	'bookings.getFlightRefund',
	'bookings.getHotelCancellation',
	'bookings.listAncillaries',
	'bookings.previewFlightRefund',
	'bookings.previewHotelCancellation',
	'bookings.priceExchange',
	'bookings.shopExchange',
	'cars.commitCancellation',
	'cars.getCancellation',
	'cars.previewCancellation',
	'cars.search',
	'demand.getAudienceTrend',
	'demand.getDestinationTrend',
	'demand.getMarketTrend',
	'demand.getTrend',
	'demand.listAudiences',
	'demand.listDestinations',
	'demand.listMarkets',
	'discovery.cancelFlightAiSearch',
	'discovery.findDates',
	'discovery.findDestinations',
	'discovery.flightCalendar',
	'discovery.flightPriceAdvice',
	'discovery.flightSchedule',
	'discovery.getFlightAiSearch',
	'discovery.lowestFare',
	'discovery.monitorPrice',
	'discovery.startFlightAiSearch',
	'hotels.cancelAiSearch',
	'hotels.get',
	'hotels.getAiSearch',
	'hotels.getPriceGuarantee',
	'hotels.listReviews',
	'hotels.requestPriceGuarantee',
	'hotels.search',
	'hotels.startAiSearch',
	'trips.checkout',
	'trips.get',
	'trips.getPaymentAttempt',
	'trips.listAncillaries',
	'trips.searchFlights',
	'trips.selectAncillaries',
	'trips.update',
] as const;

export type JinkoOperationId = (typeof JINKO_OPERATION_IDS)[number];

export type JinkoBestPriceGuaranteeReferenceInput = {
	/** The https link to the page where the traveller saw the lower price. It must be on a site accepted as a reference; another site is answered `declined` with reason `reference_source_not_allowed`. */
	url: string;
	/** An https address a screenshot of that page can be downloaded from. Required on most accounts: a submission without it is then answered `declined` with reason `reference_invalid`. */
	screenshot_url?: string;
	/** The total payable AT BOOKING on that page, as a plain decimal string: no currency symbol, no thousands separator, at most the decimal places of `currency`. Taxes payable at the property are not part of it. */
	total: string;
	/** The ISO 4217 currency of `total`. It must be the currency of the offer being compared (`total_amount_money.currency` of the offer in `hotel_search`). A price in another currency is answered `declined` with reason `currency_mismatch`; nothing is converted. */
	currency: string;
};

/** Where the car is returned. Omit for a round trip (return to the pick-up branch) and set `drop_off_date_time` instead. */
export type JinkoCarDropOffInput = {
	/** Drop-off date-time, branch-local. May instead be given as the top-level `drop_off_date_time`. */
	date_time?: string;
	/** IATA airport code. */
	airport_code?: string;
	/** Free-text location in any language — a city, station, airport, landmark or address. Resolved server-side to the rental airport, station or whole city it names, or searched around its position (a landmark, an address); `resolved_place` says how. A region, or text that cannot be pinned down,… */
	place?: string;
	geo?: JinkoCarGeoInput;
};

/** Coordinates + radius. Searches the closest rental branches (at most 30). Works on either end: a one-way may pair `geo` with any place on the other end. */
export type JinkoCarGeoInput = {
	latitude: number;
	longitude: number;
	/** Search radius around the coordinates, in metres (minimum 50). */
	range: number;
};

export type JinkoCarPickUpInput = {
	/** Pick-up date-time, branch-local, no timezone. */
	date_time: string;
	/** IATA airport code. */
	airport_code?: string;
	/** Free-text location in any language — a city, station, airport, landmark or address. Resolved server-side to the rental airport, station or whole city it names, or searched around its position (a landmark, an address); `resolved_place` says how. A region, or text that cannot be pinned down,… */
	place?: string;
	geo?: JinkoCarGeoInput;
};

/** Booking contact (email + phone, optionally title). Optional while building the trip, but required before booking. */
export type JinkoContactInput = {
	/** Contact email for booking confirmations. A trip with a flight needs it before payment: without a contact email, checkout answers 422 `MISSING_CUSTOMER_DETAILS` with `email` in `missing_fields`. */
	email: string;
	/** Contact phone in international format: a leading `+` and country code, e.g. `+12025550147`. Spaces, hyphens, dots and parentheses are accepted and removed. A number without the leading `+` is rejected with `INVALID_PHONE_NUMBER`. Required to complete a booking. */
	phone: string;
	/** Honorific of the booking contact (e.g. "mr", "ms", "mx"). Free text, resolved downstream per provider. Required to book a car rental; optional otherwise. */
	title?: string;
	/** The driver's arriving flight for a CAR rental, as an IATA flight designator: a two- or three-character airline code then 1 to 4 digits and an optional letter (`BA472`, `AF1234`, `RUS1727`). Spaces and hyphens are accepted and removed; a value that is not a designator is rejected with… */
	flight_number?: string;
	/** The address Jinko support should use to reach this end user, for example the address your agent uses for them. Recommended when your users talk to you rather than to us. Booking emails still go to `email`. */
	support_email?: string;
};

/** Inclusive range of dates. `start` must be on or before `end`; a one-day range has `start` equal to `end`. */
export type JinkoDateRangeInput = {
	start: string;
	end: string;
};

export type JinkoExchangeLegSelectionInput = {
	origin_location: {
		code: string;
		type: 'city' | 'airport';
	};
	destination_location: {
		code: string;
		type: 'city' | 'airport';
	};
	/** The new departure date for this booked leg (YYYY-MM-DD). */
	departure_date: string;
};

/** One adult total fare for the supplied trip, including tax and excluding optional paid extras. Value 32000, USD, decimal_places 2 means USD 320.00. */
export type JinkoFlightPriceAdviceAmountInput = {
	/** Positive integer in currency minor units. */
	value: number;
	currency: string;
	decimal_places: number;
};

/** Optional per-passenger frequent-flyer membership so airline miles are credited on the booking. Flights only; when present, both airline and number are required. */
export type JinkoFrequentFlyerInput = {
	/** IATA code of the loyalty program issuer (e.g. `LH` for Lufthansa Miles & More), not necessarily the operating carrier — alliances credit miles on partner flights. */
	airline: string;
	/** Membership / account number for that loyalty program. */
	number: string;
};

/** Optional primary adult room-contact overrides keyed by the returned hotel item_id/product_id. Each product array is non-empty and occupancy_number values are unique positive room slots. A single-room stay takes one contact, at occupancy_number 1, who is the room's lead guest at the hotel in… */
export type JinkoHotelRoomGuestsInput = Record<
	string,
	Array<JinkoHotelRoomPrimaryGuestInput>
>;

export type JinkoHotelRoomPrimaryGuestInput = {
	/** Stable one-based room slot of the hotel item: 1 on a single-room stay, 1 to N on a stay of N rooms (the trip item lists them under `rooms[].occupancy_number`). */
	occupancy_number: number;
	/** Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not transliterated;… */
	first_name: string;
	/** Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not transliterated;… */
	last_name: string;
	email: string;
};

export type JinkoIntentInputInput = {
	/** The user's natural-language intent: the Alpic PII-stripped paraphrase when available, else a best-effort fallback to the client-provided NL query. */
	user_intent?: string | null;
};

/** The party one room is requested or priced for: the number of adults and the age of each child. */
export type JinkoOccupancyInput = {
	adults: number;
	children_ages?: Array<number>;
};

/** Inclusive local time-of-day window, 24-hour "HH:MM". Either bound may be omitted: only `earliest` means "at or after", only `latest` means "at or before". */
export type JinkoTimeRangeInput = {
	earliest?: string;
	latest?: string;
};

export type JinkoTravelerInput = {
	/** For every trip: Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not… */
	first_name: string;
	/** For every trip: Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not… */
	last_name: string;
	/** Date of birth (YYYY-MM-DD, nothing before or after it). Required for flights, and for a `child` or `infant` staying at a hotel; optional for an adult on a hotel-only trip. For flights it cannot be in the future and must agree with `traveler_type` on the trip's flight dates; otherwise… */
	date_of_birth?: string;
	/** Required for flights; optional for hotel-only trips. Accepted in either case (`male` reads as `MALE`). */
	gender?: 'MALE' | 'FEMALE';
	/** Accepted in either case (`Adult` reads as `adult`). For flights, the traveller's age on the date the booking ages travellers on decides the type — the trip's first flight, or for some bookings the return flight of a round trip: `adult` 12 or older, `child` 2 to 11, `infant` under 2, and an… */
	traveler_type: 'adult' | 'child' | 'infant';
	/** Nationality as an ISO 3166-1 alpha-2 country code, e.g. `FR`. For flights, another value is not sent to the airline, and when the carrier requires a nationality, checkout answers 422 `MISSING_CUSTOMER_DETAILS` with `nationality` in `missing_fields`. */
	nationality?: string;
	passport_number?: string;
	/** Passport expiry (YYYY-MM-DD, nothing before or after it). For flights it cannot be before the trip's last flight; otherwise upsert_travelers or checkout answers 400 BAD_REQUEST with `error.field` naming the traveller. */
	passport_expiry?: string;
	/** Country that issued the passport, as an ISO 3166-1 alpha-2 code, e.g. `FR`. For flights, the passport is sent to the airline only when `passport_number`, `passport_expiry` and this field are all valid. With another value, the traveller's `identity_documents.passport` on the trip reads `invalid`… */
	passport_country?: string;
	frequent_flyer?: JinkoFrequentFlyerInput;
	/** US trusted-traveler Known Traveler Number (TSA PreCheck / Global Entry). Flights only; sent to the airline as Secure Flight data so PreCheck eligibility prints on the boarding pass. */
	known_traveler_number?: string;
	/** ISO 3166-1 alpha-2 country that issued the Known Traveler Number. Defaults to `US` downstream; ignored without known_traveler_number. */
	known_traveler_issuing_country?: string;
	/** DHS redress control number (TRIP program). Flights only; sent to the airline as Secure Flight data. */
	redress_number?: string;
	/** ISO 3166-1 alpha-2 country that issued the redress number. Defaults to `US` downstream; ignored without redress_number. */
	redress_issuing_country?: string;
};

/** Parameters to scope a Shared Payment Token to, so an agent can pay programmatically instead of opening `checkout_url`: mint the token against these, then call POST /v1/agent_payment/submit with `trip_id` and the token. The currency is the trip currency: `USD` or `EUR`, depending on the partner's… */
export type JinkoAgentSPTParams = {
	/** Deprecated: use `max_amount_money` instead. Locked trip total in the smallest currency unit — scope the Shared Payment Token to at most this. */
	max_amount?: number | null;
	/** Deprecated: use `max_amount_money` instead. The trip currency: `USD` or `EUR`, depending on the partner's Stripe account binding. `agent_spt_params` is present only when the partner accepts SPT for this cart currency. */
	currency?: string | null;
	max_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Stripe Agentic Commerce network_business_profile id the SPT is granted against: pass it as `seller_details.network_business_profile` when issuing the token. Stripe binds the token to that seller, so a token issued for another seller is refused at payment with PAYMENT_CREDENTIAL_REJECTED. Always… */
	stripe_profile?: string | null;
	/** When a Shared Payment Token scoped to these params stops being usable (RFC 3339). With `payment_stays_open` on the checkout response, this is 24 hours from the checkout. Otherwise it is the same instant as `expires_at` on the checkout response, and a token submitted after it answers **410… */
	expires_at?: string | null;
};

export type JinkoAmount = {
	/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the currency. Show this; compute with the… */
	display?: string | null;
};

export type JinkoAncillaryOffer = {
	/** Opaque identifier of this ancillary offer. Pass it back exactly as received in `selections[].offer_id`; do not parse or build it. */
	offer_id?: string | null;
	/** Ancillary family — "bag", "seat", "meal", "assistance", … An open set. Offers with type "seat" carry `seat_map` and no `price_per_unit`: the price is per seat, in `seat_map.seats[].price_money`. An offer with an `ssr_code` is a free special meal (`meal`) or assistance request (`assistance`). */
	type?: string | null;
	/** Special meal and assistance offers only: the standard airline code of the request, e.g. `WCHR` (wheelchair to the aircraft door) or `VGML` (vegan meal). Such an offer is free: it has no `price_per_unit` or `price_per_unit_money`. Select it with `select_ancillaries`, the offer's `offer_id` and… */
	ssr_code?: string | null;
	/** The provider label verbatim, kept as the source of truth. Some labels arrive with HTML entities and "&" component-joiners — show `display_label` instead. */
	label?: string | null;
	/** Human-readable rendering of `label`: HTML entities decoded, "&" joiners normalised to ", ". This is the one to display. */
	display_label?: string | null;
	description?: string | null;
	price_per_unit?: (JinkoMoney & JinkoJsonValue) | null;
	price_per_unit_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Seat offers, and special meal or assistance offers (`ssr_code`): `PER_PAX_PER_SEGMENT`, one per passenger per segment. */
	scope?: string | null;
	/** The segment a seat offer or a special meal or assistance offer (`ssr_code`) covers, one per offer. Pass the one entry back as the selection's `segment_ref_ids`; for a special meal or assistance offer it may be left out, and when sent it must be the offer's. */
	segment_ref_ids?: Array<string> | null;
	seat_map?: JinkoAncillarySeatMap | null;
	/** Seat offers only: pending means the seat map is still loading and seat_map.seats is empty; read again. Ready means seats are listed. */
	seat_map_status?: string | null;
	/** True when the price is charged per passenger rather than once per booking. */
	per_pax?: boolean | null;
	max_quantity?: number | null;
	/** Eligible `traveler_type` values for this offer. When absent, any traveller is eligible. Selecting another traveller is refused with 400 `BAD_REQUEST` and `error.field` naming that selection's `traveler_ref`. */
	applicable_pax_types?: Array<string> | null;
	/** Car rate extras only. `now`: charged by Jinko at checkout and inside the item price once selected. `local`: collected by the rental desk on pick-up — selectable, but never part of the charge. Absent for flight ancillaries, which are always charged by Jinko. */
	paid_at?: string | null;
};

export type JinkoAncillaryPurchase = {
	trip_id?: string | null;
	/** The purchase's own reference; get_booking resolves it to this booking. */
	booking_ref?: string | null;
	booking_state?: string | null;
	/** The page that pays the purchase, while it awaits payment. */
	checkout_url?: string | null;
	created_at?: string | null;
};

export type JinkoAncillaryResponse = {
	trip_id?: string | null;
	/** The trip item the selection applied to — `items[].item_id` on the trip. */
	item_id?: string | null;
	/** Deprecated: use `item_id` instead. An internal number for the priced item. */
	quoted_item_id?: number | null;
	selected_ancillaries?: Array<JinkoSelectedAncillary> | null;
	total_with_ancillaries?: (JinkoMoney & JinkoJsonValue) | null;
};

/** A numbered seat. Read `price_money` for its exact price in the trip currency. Both price fields are absent for a free seat. */
export type JinkoAncillarySeat = {
	seat_number?: string | null;
	available?: boolean | null;
	/** True when the seat has a price. */
	chargeable?: boolean | null;
	price?: (JinkoMoney & JinkoJsonValue) | null;
	price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	characteristics?: Array<string> | null;
};

/** The numbered seats for the segment covered by a seat offer. Select a seat with `available` true; its `price_money`, when present, is exact money in the trip currency. */
export type JinkoAncillarySeatMap = {
	segment_ref_id?: string | null;
	flight_number?: string | null;
	seats?: Array<JinkoAncillarySeat> | null;
};

export type JinkoAudienceResponse = {
	rows?: Array<JinkoAudienceSnapshotRow> | null;
};

export type JinkoAudienceSnapshotRow = {
	rank?: number | null;
	audience?: string | null;
	share?: number | null;
};

/** Why there is no offer. The reasons known today are listed here; the set grows, so treat a reason that is not listed as "no offer". `feature_disabled`: Best Price Guarantee is not enabled for this key. `product_not_found`: the offer is not known, or older than 75 minutes — search again.… */
export type JinkoBestPriceGuaranteeDeclineReason = string;

export type JinkoBestPriceGuaranteeOffer = {
	/** Deprecated: use `trip_item_token` instead. Same value. */
	offer_id?: string | null;
	/** The new offer. Pass it as `add_item.trip_item_token` to `POST /v1/trip`, then check out as for any hotel offer. A trip that holds it can hold nothing else: start a new trip, or send `remove_item` for the offer it replaces together with `add_item` in one call. Adding it beside another item is… */
	trip_item_token?: string | null;
	price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** The offer the new one replaces, and its standard price. */
	original?: {
		/** How the Jinko product was named in the request. `offer`: a hotel search offer, in `trip_item_token`. Other kinds may be added; read the fields that kind names. */
		kind?: string | null;
		/** The offer that was submitted. Present when `kind` is `offer`. */
		trip_item_token?: string | null;
		/** Deprecated: use `trip_item_token` instead. Same value. */
		offer_id?: string | null;
		total_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	} | null;
	/** The reference the offer was reviewed against. */
	reference?: {
		total_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** `true` when Jinko read the reference page and it showed the same stay at or under the submitted total. */
		verified?: boolean | null;
	} | null;
	saving_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Until when the new offer can be added to a trip (RFC 3339, UTC). At most 30 minutes after the review. */
	expires_at?: string | null;
};

export type JinkoBestPriceGuaranteeResponse = {
	/** Identifies the request; read its result with `GET /v1/best_price_guarantee/{id}`. Absent when the submission was declined before being recorded (`feature_disabled`, an unknown product). */
	id?: string | null;
	/** `pending`: the review is still running — read the request again; this is not a decline. It can take up to a few minutes when the reference page is checked. `offered`: `offer` holds the new offer. `declined`: no offer, see `decline.reason`. `expired`: an offer was made and not used before… */
	status?: string | null;
	/** Present while `status` is `pending`: a suggested pause before reading again. */
	poll_after_seconds?: number | null;
	offer?: JinkoBestPriceGuaranteeOffer | null;
	/** Present when `status` is `declined`. */
	decline?: {
		reason?: JinkoBestPriceGuaranteeDeclineReason | null;
		/** What the check of the reference page found, when the decline comes from it. Written for the traveller: pass it on as it is. */
		detail?: string | null;
	} | null;
};

/** An ancillary selected for this booked item: a seat, a bag, a meal or another service. `seat_number` is set on a seat. Price is omitted for an included or free ancillary; otherwise it uses the item confirmation’s total_paid money shape, in the trip currency. Booking payment totals are unchanged… */
export type JinkoBookedAncillary = {
	/** What was booked: a seat, a bag, a meal or another service. Treat the list as open: new kinds may be added. A line with an `ssr_code` is a free special meal (`meal`) or assistance request (`assistance`). */
	type?: string | null;
	/** Special meal and assistance lines only: the standard airline code requested, as on the offer. */
	ssr_code?: string | null;
	/** The label to show for this line, as on the offer. Sent on special meal and assistance lines, meals and bags. */
	display_label?: string | null;
	seat_number?: string | null;
	traveler_ref?: string | null;
	/** Deprecated: use `traveler_ref` instead. Same value. */
	pax_ref_id?: string | null;
	segment_ref_ids?: Array<string> | null;
	/** For seats, `pending` means the airline has not confirmed the seat yet. `confirmed` means booked with the airline. `failed` means not booked. A special meal or assistance request (`ssr_code`) always carries a status: `pending` until the airline answers, then `confirmed`, or `failed` with… */
	status?: string | null;
	/** true when this seat is not charged to the traveler. */
	not_charged?: boolean | null;
	/** Public partner-facing explanation of a failed or unresolved outcome; never internal diagnostics. On a special meal or assistance request, it says that the airline has not answered yet, did not accept the request, or that the flight changed. */
	failure_reason?: string | null;
	price?: JinkoMoney | null;
	/** Present on a paid seat, bag or meal that is non-refundable. */
	refund_policy?: string | null;
	refund?: JinkoSeatRefund | null;
	/** `post_booking` for an ancillary bought after ticketing, in a trip of its own; absent for one sold with the booking. */
	purchase?: string | null;
	/** That purchase's own reference; get_booking resolves it to this booking. */
	purchase_booking_ref?: string | null;
};

/** The booked trip. Minimally described — the platform sends more (items, per-item confirmations, provider state) and all of it reaches you. The two `*_support_level` fields are a SNAPSHOT: a fare’s void window closes with time, so before acting on a refund or exchange read the level from a live… */
export type JinkoBooking = {
	/** The Jinko booking reference of this booking. Looked up with the reference of one of its exchanges, it is still the booking’s own reference. Hand it to cancel, refund and exchange as `booking_ref`. */
	booking_ref?: string | null;
	/** Deprecated: use `booking_ref` instead. The reference the booking was looked up with, which can be an exchange’s own reference. */
	booking_reference?: string | null;
	/** The booking’s progress once payment has started; absent before. `awaiting_payment`: waiting for the payment to be confirmed. `processing`: booking with the suppliers. Then one outcome: `completed` (every item booked), `partial` (some items booked), `failed` (nothing booked) or `cancelled`.… */
	booking_state?: string | null;
	/** The booking's state in Jinko's own booking and servicing flow. In progress: `pending`, `awaiting_payment`, `preparing`, `prepared`, `processing`, `confirming`. Final: `completed` (booked; for a flight, ticketed), `partial` (some items booked, others failed), `failed`, `cancelled` (nothing is… */
	status?: string | null;
	/** Why the booking failed, when it failed after payment and the cause is known: `offer_unavailable`, `price_changed`, `booking_not_created` (the supplier holds no booking; nothing was booked and no money was taken), `booking_cancelled_at_provider`, `ticketing_refused`. Null otherwise. For… */
	failure_reason?: string | null;
	/** What was booked — "flight" or "hotel". */
	type?: string | null;
	last_name?: string | null;
	total_paid?: (JinkoMoneyValue & JinkoJsonValue) | null;
	refund_status?: {
		/** `in_progress`, `succeeded` or `failed`. */
		state?: string | null;
		initiated_at?: string | null;
		completed_at?: string | null;
		refunded_amount?: JinkoMoney | null;
	} | null;
	servicing_summary?: Array<{
		currency?: string | null;
		paid?: JinkoMoney | null;
		refunded?: JinkoMoney | null;
		net_paid?: JinkoMoney | null;
		attention_required?: boolean | null;
	}> | null;
	items?: Array<{
		/** The item to name with `booked_item_id` on the next request. */
		booked_item_id?: string | null;
		/** Deprecated: use `booked_item_id` instead. The booked item as an integer. */
		item_id?: number | null;
		domain?: string | null;
		summary?: string | null;
		/** This item's state in Jinko's own booking and servicing flow. In progress: `pending`, `awaiting_payment`, `preparing`, `prepared`, `processing`, `confirming`. Final: `completed` (booked; for a flight, ticketed), `failed`, `cancelled` (nothing is booked any more: the checkout was never paid, or a… */
		status?: string | null;
		/** The Jinko booking reference of the booking this item belongs to: the same value as the booking’s `booking_ref`, also after an exchange. */
		booking_ref?: string | null;
		/** Deprecated: use `booking_ref` instead. The Jinko reference of the cart this item lives on: after an exchange, the exchange’s own reference. */
		booking_reference?: string | null;
		/** This item’s servicing: its cancellation and exchange progress and whether it can be refunded, voided or exchanged (`can_refund`, `can_void`, `can_exchange`, the support levels and reasons). With `check_eligibility: false` an active flight item leaves those eligibility fields out, since the… */
		servicing?: {
			can_refund?: boolean | null;
			can_void?: boolean | null;
			can_exchange?: boolean | null;
			refund_support_level?: string | null;
			exchange_support_level?: string | null;
			refund_unavailable_reason?: string | null;
			exchange_unavailable_reason?: string | null;
			refund_reason_code?: string | null;
			exchange_reason_code?: string | null;
			reason_code?: string | null;
			support_level?: string | null;
			cancellation?: {
				/** `none` when nothing has cancelled the item; otherwise `in_progress`, `attention_required`, `succeeded` or `failed`. */
				state?: string | null;
				operation?: string | null;
				reason?: string | null;
				park_deadline?: string | null;
				next_run_at?: string | null;
				paid?: JinkoMoney | null;
				refund_due?: {
					/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
					amount?: number | null;
					/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
					value?: number | null;
					/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
					currency?: string | null;
					/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
					decimal_places?: number | null;
					/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
					display?: string | null;
					amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
					penalty?: JinkoMoney | null;
					/** Where the figure came from: `quoted` (what the platform expects) or `provider_confirmed` (what the supplier agreed to). */
					source?: string | null;
				} | null;
				refunded?: {
					/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
					amount?: number | null;
					/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
					value?: number | null;
					/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
					currency?: string | null;
					/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
					decimal_places?: number | null;
					/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
					display?: string | null;
					amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
					at?: string | null;
					/** Deprecated. An internal payment reference. */
					stripe_reference?: string | null;
				} | null;
			} | null;
			exchange?: JinkoItemExchangeView | null;
		} | null;
		/** The confirmations the supplier itself issued for this item: one per airline record locator, the hotel’s confirmation number, the rental company’s confirmation. Empty when none is known yet. */
		supplier_references?: Array<JinkoSupplierReference> | null;
		/** Why the booking failed, when it failed after payment and the cause is known: `offer_unavailable`, `price_changed`, `booking_not_created` (the supplier holds no booking; nothing was booked and no money was taken), `booking_cancelled_at_provider`, `ticketing_refused`. Null otherwise. For… */
		failure_reason?: string | null;
		booked_ancillaries?: Array<JinkoBookedAncillary> | null;
		service_fee_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		confirmation?: {
			/** Deprecated: use `supplier_references` instead. A confirmation number for this item; when the airline’s own locator is not known it can hold an id only Jinko’s intermediary answers to. */
			confirmation_number?: string | null;
			product_summary?: string | null;
			total_paid?: JinkoMoney | null;
			details?: {
				flight?: JinkoBookingFlightDetails | null;
				car?: {
					due_at_desk?: JinkoMoney | null;
					deposit?: JinkoMoney | null;
					estimated_total?: JinkoMoney | null;
					ancillaries?: Array<{
						offer_id?: string | null;
						label?: string | null;
						quantity?: number | null;
						paid_at?: string | null;
						price?: JinkoMoney | null;
					}> | null;
					cancellation_fees?: Array<{
						type?: string | null;
						fee?: JinkoMoney | null;
						non_refundable?: boolean | null;
						applicable_from?: string | null;
						applicable_to?: string | null;
					}> | null;
				} | null;
				hotel?: JinkoBookingHotelDetails | null;
			} | null;
		} | null;
		cancellation?: {
			state?: string | null;
			refund_method?: string | null;
			/** Deprecated: use `monetary_refund_money` instead. The money refund in minor units of `currency`, with no `decimal_places`. */
			monetary_refund_minor?: number | null;
			/** Deprecated: use `voucher_refund_money` instead. The voucher refund in minor units of `currency`, with no `decimal_places`. */
			voucher_refund_minor?: number | null;
			/** Deprecated: use `fee_money` instead. The cancellation fee in minor units of `currency`, with no `decimal_places`. */
			fee_minor?: number | null;
			/** Deprecated: use `monetary_refund_money` instead. The currency of the three `*_minor` figures; each `*_money` field carries its own. */
			currency?: string | null;
			monetary_refund_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
			voucher_refund_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
			fee_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
			fee_known?: boolean | null;
		} | null;
		exchange?: {
			exchange_ref?: string | null;
			state?: string | null;
			/** `add_collect`, `refund` or `even`: which way the difference moves. */
			delta_direction?: string | null;
			/** Deprecated: use `delta_amount_money` instead. The absolute difference in minor units of `currency`, with no `decimal_places`. */
			delta_amount_minor?: number | null;
			/** Deprecated: use `new_total_money` instead. The replacement rental total in minor units of `currency`, with no `decimal_places`. */
			new_total_minor?: number | null;
			/** Deprecated: use `delta_amount_money` instead. The currency of the two `*_minor` figures; each `*_money` field carries its own. */
			currency?: string | null;
			delta_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
			new_total_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		} | null;
		exchange_history?: Array<{
			sequence?: number | null;
			exchanged_at?: string | null;
			from_pnr?: string | null;
			to_pnr?: string | null;
			from_tickets?: Array<string> | null;
			to_tickets?: Array<string> | null;
			payment_outcome?: string | null;
			amount?: JinkoMoney | null;
			exchange_status?: string | null;
			collector?: string | null;
		}> | null;
	}> | null;
	/** OR aggregate over items[].servicing.can_refund; select an item before acting. */
	can_refund?: boolean | null;
	/** OR aggregate over items[].servicing.can_void; select an item before acting. */
	can_void?: boolean | null;
	/** OR aggregate over items[].servicing.can_exchange; select an item before acting. */
	can_exchange?: boolean | null;
	/** Use items[].servicing.refund_support_level. */
	refund_support_level?: string | null;
	/** Use items[].servicing.exchange_support_level. */
	exchange_support_level?: string | null;
	created_at?: string | null;
	calendar?: JinkoBookingCalendar | null;
	/** The trips that bought ancillaries for this booking after ticketing, oldest first. An unpaid one carries `checkout_url`. */
	ancillary_purchases?: Array<JinkoAncillaryPurchase> | null;
};

export type JinkoBookingAncillariesItem = {
	booked_item_id?: string | null;
	domain?: string | null;
	summary?: string | null;
	purchasable?: boolean | null;
	/** Why nothing can be bought for this item: `not_ticketed`; `evidence_missing` (the ticket details an order needs are not known, or the item was exchanged); `passenger_details_missing` (a date of birth); `provider_unsupported`; `servicing_in_progress` (a refund or exchange is running);… */
	not_purchasable_reason?: string | null;
	/** `pending`: the offers are still loading; call again shortly. */
	catalog_status?: string | null;
	catalog_expires_at?: string | null;
	purchase_deadline?: string | null;
	travelers?: Array<JinkoBookingAncillariesTraveler> | null;
	available_ancillaries?: Array<JinkoBookingAncillaryOffer> | null;
	already_held?: Array<{
		type?: string | null;
		/** Special meal and assistance lines only: the standard airline code requested. */
		ssr_code?: string | null;
		/** The label to show for this line. */
		display_label?: string | null;
		/** A sentence to show the traveller about an unresolved outcome; never internal diagnostics. On a special meal or assistance request still `pending`, it says that the airline has not answered yet. */
		failure_reason?: string | null;
		seat_number?: string | null;
		traveler_ref?: string | null;
		segment_ref_ids?: Array<string> | null;
		status?: string | null;
		/** Present on a paid seat, bag or meal that is non-refundable. */
		refund_policy?: string | null;
		/** post_booking for a seat or bag bought after ticketing; absent for one sold with the booking. */
		purchase?: string | null;
		/** The purchase's own reference; get_booking resolves it to this booking. */
		purchase_booking_ref?: string | null;
	}> | null;
};

export type JinkoBookingAncillariesTraveler = {
	traveler_ref?: string | null;
	traveler_type?: string | null;
	first_name?: string | null;
	last_name?: string | null;
};

export type JinkoBookingAncillaryOffer = {
	/** Pass to `POST /v1/trip` add_item without a `trip_id`: the purchase is a trip of its own. A seat, bag, special meal or assistance offer also takes `traveler_ref` (and `seat_number` for a seat). Opaque; valid until `catalog_expires_at`. */
	trip_item_token?: string | null;
	type?: string | null;
	/** Special meal and assistance offers only: the standard airline code of the request, e.g. `WCHR` or `VGML`. Such an offer is free: it has no `price_per_unit_money`. It goes in a trip of its own: a trip holds either paid seats and bags or special meal and assistance requests, never both. */
	ssr_code?: string | null;
	/** Eligible `traveler_type` values for this offer. When absent, any traveller is eligible. Add it with that traveller's `traveler_ref` from `travelers[]`. */
	applicable_pax_types?: Array<string> | null;
	display_label?: string | null;
	price_per_unit_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	scope?: string | null;
	segment_ref_ids?: Array<string> | null;
	seat_map?: {
		segment_ref_id?: string | null;
		flight_number?: string | null;
		seats?: Array<{
			seat_number?: string | null;
			available?: boolean | null;
			characteristics?: Array<string> | null;
			chargeable?: boolean | null;
			price_money?: JinkoMoneyValue | null;
		}> | null;
	} | null;
};

/** The calendar entries for this booking, as iCalendar files. Absent — not null, and never an empty list — when the booking holds no flight and no hotel, and whenever the files could not be built. */
export type JinkoBookingCalendar = {
	/** The iCalendar files this booking is carried in, cancellation first and then invitation — the order the emails attach them in. Never empty: a booking with nothing to put in a calendar omits `calendar` altogether. */
	files?: Array<JinkoBookingCalendarFile> | null;
};

export type JinkoBookingCalendarFile = {
	/** The iTIP method (RFC 5546) this file carries: `REQUEST` for the events the booking still holds, `CANCEL` for the ones it no longer does. One file carries exactly one method — a booking that both retires and confirms flights, which is what an exchange does, comes back as two files rather than one… */
	method?: string | null;
	/** The name the confirmation or cancellation email attached this same file under. */
	filename?: string | null;
	/** The media type, including the `method` parameter. Attach or serve the file under this exact value: the method parameter is what makes a mail client act on the file instead of storing it as a plain attachment. */
	content_type?: string | null;
	/** The iCalendar file itself. Real CRLF line endings, as iCalendar requires — the example escapes them only so it can be read here. Byte-identical to what the email carried for the current state of this booking. */
	content?: string | null;
};

/** The fare’s refund and change rules as kept with the booking, returned whatever `check_eligibility` says and read without asking the airline. An estimate: the airline can refund or void a ticket the rules call non-refundable (on the day of issue, for example) and the reverse. Whether a refund or… */
export type JinkoBookingFareConditions = {
	rules?: Array<JinkoBookingFareRule> | null;
};

export type JinkoBookingFareRule = {
	/** What the rule governs: `CANCEL`, `CHANGE`, `CANCEL_AFTER_DEPARTURE`, `CHANGE_AFTER_DEPARTURE` or `NAME_CHANGE`. Treat the list as open. */
	rule_type?: string | null;
	/** `NOT_ALLOWED`, `NO_PENALTY` or `ALLOWED_WITH_FEE`. Treat the list as open. */
	penalty?: string | null;
	penalty_fee?: (JinkoMoney & JinkoJsonValue) | null;
	/** The operation is allowed and the airline states nothing about a fee. */
	fee_unknown?: boolean | null;
	min_minutes_before_departure?: number | null;
	max_minutes_before_departure?: number | null;
	max_minutes_after_departure?: number | null;
	channels?: Array<string> | null;
	charge_model?: Array<string> | null;
	direction?: string | null;
};

/** Flight confirmation details as booked and ticketed. `outbound_flight` and `inbound_flight` are `legs[0]` and `legs[1]` under older names; `inbound_flight` is the second journey, not necessarily a return. */
export type JinkoBookingFlightDetails = {
	/** Deprecated: use `supplier_references` instead. The validating carrier’s record locator; when it is not known, an id only Jinko’s intermediary answers to. */
	pnr?: string | null;
	/** The ticket numbers issued for this item. Absent when none is recorded. */
	ticket_numbers?: Array<string> | null;
	/** Deprecated: use `supplier_references` instead. Each airline's own record locator, one per carrier; the item's `supplier_references` lists the same locators. */
	airline_locators?: Array<{
		carrier_code?: string | null;
		carrier_name?: string | null;
		locator?: string | null;
	}> | null;
	/** The itinerary shape: `one_way`, `round_trip`, `open_jaw` or `multi_city`. Absent on a booking confirmed before it was recorded. */
	trip_type?: string | null;
	origin_city_code?: string | null;
	destination_city_code?: string | null;
	cabin_class?: string | null;
	validating_carrier?: string | null;
	validating_carrier_info?: {
		code?: string | null;
		name?: string | null;
		logo?: string | null;
	} | null;
	/** Every journey of the itinerary in flown order, as booked and ticketed. It is not refreshed from the airline afterwards: a schedule change or cancellation made by the airline is not reflected here. Absent on a booking confirmed before legs were recorded. After an exchange that re-issued part of… */
	legs?: Array<JinkoBookingFlightJourney> | null;
	outbound_flight?: JinkoBookingFlightJourney | null;
	inbound_flight?: JinkoBookingFlightJourney | null;
	/** Whether the fare allows a refund, from its rules: an estimate, like `fare_conditions`. Absent when the fare states nothing. */
	is_refundable?: boolean | null;
	/** Whether the fare allows a change, from its rules: an estimate, like `fare_conditions`. Absent when the fare states nothing. */
	is_changeable?: boolean | null;
	/** The fare’s refund rule in words: an estimate, like `fare_conditions`. */
	refund_policy?: string | null;
	/** The fare’s change rule in words: an estimate, like `fare_conditions`. */
	change_policy?: string | null;
	carry_on_baggage?: string | null;
	checked_baggage?: string | null;
	fare_conditions?: JinkoBookingFareConditions | null;
};

/** One journey of the booked and ticketed itinerary, with its flight segments in flown order. */
export type JinkoBookingFlightJourney = {
	origin?: string | null;
	origin_name?: string | null;
	origin_airport_name?: string | null;
	destination?: string | null;
	destination_name?: string | null;
	destination_airport_name?: string | null;
	/** First departure of the journey. The scheduled time as booked, in the airport's local time with its UTC offset (RFC 3339), e.g. `2026-11-27T18:05:00-05:00`. Without an offset when the airport's time zone is unknown. */
	departure_datetime?: string | null;
	/** Final arrival of the journey. The scheduled time as booked, in the airport's local time with its UTC offset (RFC 3339), e.g. `2026-11-27T18:05:00-05:00`. Without an offset when the airport's time zone is unknown. */
	arrival_datetime?: string | null;
	duration_minutes?: number | null;
	stops?: number | null;
	stop_infos?: Array<{
		airport_code?: string | null;
		duration_minutes?: number | null;
	}> | null;
	airline?: string | null;
	airline_name?: string | null;
	airline_logo?: string | null;
	segments?: Array<JinkoBookingFlightSegment> | null;
};

/** A flight segment as booked and ticketed. No terminal and no per-segment status are given. */
export type JinkoBookingFlightSegment = {
	/** Marketing carrier code. */
	airline?: string | null;
	/** Marketing carrier name. */
	airline_name?: string | null;
	/** Marketing carrier logo URL. */
	airline_logo?: string | null;
	/** Flight number without the carrier code. */
	flight_number?: string | null;
	/** Operating carrier code. */
	operating_carrier?: string | null;
	operating_carrier_info?: {
		code?: string | null;
		name?: string | null;
		logo?: string | null;
	} | null;
	aircraft?: string | null;
	/** English name of the `aircraft` code, for display. Absent when the code is not in the platform’s aircraft catalog, and on bookings made before the field existed. */
	aircraft_name?: string | null;
	departure_airport?: string | null;
	/** English name of the departure airport, for display. Absent when the airport is not in the platform’s airport catalog, and on bookings made before the field existed. */
	departure_airport_name?: string | null;
	departure_city?: string | null;
	departure_city_name?: string | null;
	arrival_airport?: string | null;
	/** English name of the arrival airport, for display. Absent when the airport is not in the platform’s airport catalog, and on bookings made before the field existed. */
	arrival_airport_name?: string | null;
	arrival_city?: string | null;
	arrival_city_name?: string | null;
	/** The scheduled time as booked, in the airport's local time with its UTC offset (RFC 3339), e.g. `2026-11-27T18:05:00-05:00`. Without an offset when the airport's time zone is unknown. */
	departure_time?: string | null;
	/** The scheduled time as booked, in the airport's local time with its UTC offset (RFC 3339), e.g. `2026-11-27T18:05:00-05:00`. Without an offset when the airport's time zone is unknown. */
	arrival_time?: string | null;
	/** The same wall-clock time without an offset (`YYYY-MM-DDTHH:MM:SS`). */
	departure_time_local?: string | null;
	/** The same wall-clock time without an offset (`YYYY-MM-DDTHH:MM:SS`). */
	arrival_time_local?: string | null;
	duration_minutes?: number | null;
	/** Minutes on the ground after this segment, before the next one departs; absent on the last segment of a journey. */
	layover_minutes?: number | null;
};

/** The stay a booked hotel item confirms: the property, the dates, the room, the meal plan the guest bought (`board_type`, `board_name`) and the cancellation terms read at checkout. The platform sends more and all of it reaches you. */
export type JinkoBookingHotelDetails = {
	hotel_id?: string | null;
	hotel_name?: string | null;
	address?: string | null;
	star_rating?: number | null;
	main_photo_url?: string | null;
	check_in?: string | null;
	check_out?: string | null;
	num_nights?: number | null;
	room_name?: string | null;
	room_description?: string | null;
	max_occupancy?: number | null;
	/** The board code of the meal plan the guest bought, as the rate sold it — the same value the trip item’s `hotel_terms.board_type` stated at checkout (`RO` room only, `BB` bed and breakfast, `HB` half board, …; some suppliers use `BI` for breakfast included). On a multi-room booking, present only… */
	board_type?: string | null;
	/** The meal plan the guest bought, in words, as the rate sold it — the same value the trip item’s `hotel_terms.board_name` stated at checkout. On a multi-room booking the rooms’ distinct boards joined with "; ". Absent on bookings confirmed before the meal plan was recorded. */
	board_name?: string | null;
	is_refundable?: boolean | null;
	cancellation_summary?: string | null;
	free_cancellation_until?: string | null;
	/** Deprecated: use `supplier_references` instead. The hotel’s own confirmation number, once the property issued one. */
	hotel_confirmation_number?: string | null;
	/** Each room of a multi-room booking with its own meal plan and cancellation terms, in room order. Absent on a single-room booking. */
	rooms?: Array<{
		room_number?: number | null;
		room_name?: string | null;
		board_type?: string | null;
		board_name?: string | null;
		is_refundable?: boolean | null;
		cancellation_summary?: string | null;
		free_cancellation_until?: string | null;
	}> | null;
};

/** How the price moved from what was paid, after the quote lapsed before the payment. With `failure_reason: price_changed` nothing was booked or charged. On a completed booking the lower `current_money` is what was charged and the payer keeps the difference: a card hold releases it, and a partner… */
export type JinkoBookingPriceChange = {
	original_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	current_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	delta_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
};

export type JinkoBookingRef = {
	/** Who charges the card. `jinko`: Jinko charges it. */
	collector?: string | null;
	item_id?: string | null;
	kind?: string | null;
	/** The confirmations the supplier itself issued for this item: one per airline record locator, the hotel’s confirmation number, the rental company’s confirmation. Empty when none is known yet. The traveler quotes these to the airline, hotel or rental desk; `POST /v1/get_booking` takes the… */
	supplier_references?: Array<JinkoSupplierReference> | null;
	/** Deprecated: use `supplier_references` instead. A confirmation reference for this item; when the airline’s own locator is not known it can hold an id only Jinko’s intermediary answers to. */
	booking_reference?: string | null;
	/** Deprecated: use `supplier_references` instead. The same value as `booking_reference`. */
	pnr?: string | null;
	/** Present and `true` on a failed item whose ticket the supplier refused to issue and whose order the platform then released at the supplier, verified by a reread of the record: nothing is held under this booking any more, although `booking_reference` still names the record. Absent on every other… */
	supplier_hold_released?: boolean | null;
	/** Deprecated: use `trip_item_token` instead. The offer handle this item was created from, exactly as it was submitted to `trip(add_item)`. On a hotel item it is the `htl_…` rate token; on a flight item it is the `offer_id` of the search result the token came from. One caveat when reconciling: on a… */
	offer_id?: string | null;
	/** The handle `trip(add_item)` took, echoed verbatim. On a hotel or car item it is the offer’s `trip_item_token` from the search. On a flight item it is the itinerary id and the fare joined by a colon, absent when the fare half was never resolved (a caller-supplied snapshot skips the resolver);… */
	trip_item_token?: string | null;
	/** The property this hotel item books — the same id `hotel_search` publishes, so an item joins straight back to the search result it came from. Hotel items only. */
	hotel_id?: string | null;
	/** The special requests submitted with `trip(add_item)` for this hotel item, as stored — trimmed, blank entries dropped — and forwarded to the hotel supplier at booking. Requests only — the hotel may not honour them, and a confirmed booking does not imply it will. Hotel items only; absent when none… */
	special_requests?: Array<string> | null;
};

export type JinkoCachedFlightLeg = {
	origin?: string | null;
	destination?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. On the rare airport whose timezone the platform does not know, a cached time keeps its local wall-clock… */
	departure_datetime?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. On the rare airport whose timezone the platform does not know, a cached time keeps its local wall-clock… */
	arrival_datetime?: string | null;
	duration_minutes?: number | null;
	airline?: string | null;
	airline_name?: string | null;
	stops?: number | null;
	/** Layover detail, one entry per stop, in travel order. Absent when the leg is non-stop (`stops: 0`) or when upstream detail is incomplete for any stop; `stops` still reports the connection count in that case. */
	stop_infos?: Array<JinkoStopInfo> | null;
	/** The flown segments of this leg, in travel order — one per flight. A non-stop leg has one. Read `operating_carrier` here to disclose a codeshare the cached fare recorded. Absent when the cached row has no segment breakdown, in which case `stops` and `stop_infos` are all that is known about the leg. */
	segments?: Array<JinkoCachedSegment> | null;
};

export type JinkoCachedSegment = {
	/** IATA code of the MARKETING carrier — whose flight number you booked. */
	airline?: string | null;
	airline_name?: string | null;
	/** Provider flight number, forwarded unchanged. Depending on the upstream provider it may be a bare number such as `460` or a composed designator such as `AS460`; the carrier code is also carried separately when known. */
	flight_number?: string | null;
	departure_airport?: string | null;
	departure_city?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. On the rare airport whose timezone the platform does not know, a cached time keeps its local wall-clock… */
	departure_time?: string | null;
	arrival_airport?: string | null;
	arrival_city?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. On the rare airport whose timezone the platform does not know, a cached time keeps its local wall-clock… */
	arrival_time?: string | null;
	duration_minutes?: number | null;
	/** Wait between this segment’s arrival and the next departure. Absent on the last segment of a leg, and whenever the upstream times could not be resolved. */
	layover_minutes?: number | null;
	/** IATA code of the carrier that actually OPERATES the segment, when the cached fare recorded one. A value differing from `airline` is a codeshare the passenger must be told about. Equality is not guaranteed to be stated: the field is absent when the cached record carries no operating carrier,… */
	operating_carrier?: string | null;
};

export type JinkoCancellationStep = {
	/** Deadline after which this tier applies. RFC 3339 with the supplier’s declared UTC offset. Steps whose deadline has no declared timezone are omitted from the ladder — the platform never invents an offset — so a schedule can be shorter than the supplier’s own. Tiers are chronological, earliest… */
	cancel_time?: string | null;
	/** Deprecated: use `amount_money` instead. Read `amount_money`, `percent` or `nights`, whichever this step carries. What the guest is charged on or after `cancel_time`: a sum in MAJOR units of `currency`, a percentage or a number of nights, as `type` says. */
	amount?: number | null;
	/** Deprecated: use `amount_money` instead. The currency of `amount`. */
	currency?: string | null;
	/** How the charge is expressed — a sum ("amount", "flat_fee"; read `amount_money`), a percentage ("percent", "percentage"; read `percent`) or a number of nights ("nights"; read `nights`). */
	type?: string | null;
	/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
	display?: string | null;
	amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** The charge as a percentage of the stay price, when this step is a percentage, on the 0–100 scale the supplier states it in: 50 is half the stay price, 100 the whole of it. Never a 0–1 fraction. Absent otherwise. */
	percent?: number | null;
	/** The charge as a number of nights of the stay, when this step is expressed in nights. Absent otherwise. */
	nights?: number | null;
};

export type JinkoCarAmount = {
	/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the currency. Show this; compute with the… */
	display?: string | null;
};

export type JinkoCarBranch = {
	name?: string | null;
	address?: string | null;
	city?: string | null;
	country?: string | null;
	phone?: string | null;
	/** The pick-up or drop-off time at this branch, branch-local. */
	date_time?: string | null;
	time_zone?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	/** The branch's published hours, as supplied. Free text, not a parseable schedule. */
	opening_hours?: string | null;
	/** This pick-up or drop-off falls outside the published hours, which usually carries a surcharge. Only asserted when that day's hours were published, so false means "within hours, or not stated" and never "checked and fine". */
	out_of_hours?: boolean | null;
	/** The branch policy: "never", "always" or "out_of_hours_pickup" — what the rental desk asks for, not a booking requirement. Every branch is bookable either way: pass the driver's flight as `upsert_travelers.contact.flight_number` on `POST /v1/trip` when you have it, and the rental company can hold… */
	requires_flight_number?: string | null;
	/** The airport terminals this branch serves, when it is at one. */
	terminals?: Array<string> | null;
	/** The supplier meets the driver instead of staffing a desk, so there is nowhere to walk up to. Tell the customer to expect a meeting point. */
	is_meet_and_greet?: boolean | null;
};

export type JinkoCarCancelCommitResponse = {
	/** The quote this cancellation was committed against. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	cancellation_id?: string | null;
	/** `confirmed` — cancelled and the refund issued or on its way. `pending` — recorded but not finished: the platform is still completing it, or (with `refund_pending_review: true`) a Jinko agent has it; read car_cancel_status, do not commit again. `rejected` — the rental company declined; the… */
	state?: string | null;
	fee_known?: boolean | null;
	fee?: JinkoCarAmount | null;
	paid?: JinkoCarAmount | null;
	refund_amount?: JinkoCarAmount | null;
	/** true means the booking IS cancelled (or, with `state: pending`, recorded for a Jinko agent) but the refund needs a person before it is issued — do not quote `refund_amount` as final. */
	refund_pending_review?: boolean | null;
	/** Deprecated. An internal payment reference. */
	stripe_refund_id?: string | null;
	rejected_reason?: string | null;
	completed_at?: string | null;
};

export type JinkoCarCancelPreviewResponse = {
	/** This preview’s quote. Pass it as `quote_id` to car_cancel_commit — it binds the commit to the fee quoted here. Treat as an opaque string; the format may evolve. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	cancellation_id?: string | null;
	cancellable?: boolean | null;
	/** false means the fee could not be established — UNKNOWN, not free. Render as "we will confirm the fee". */
	fee_known?: boolean | null;
	fee_type?: string | null;
	fee?: JinkoCarAmount | null;
	paid?: (JinkoCarAmount & JinkoJsonValue) | null;
	refund_amount?: (JinkoCarAmount & JinkoJsonValue) | null;
	currency?: string | null;
	non_refundable?: boolean | null;
	/** true means the refund figure is right but will be issued by hand rather than automatically (the rental was changed after it was paid for). The cancellation itself still goes through online; not a failure. */
	refund_pending_review?: boolean | null;
	/** Why a person is involved, whenever `manual_required` or `refund_pending_review` is true, in words the customer can be shown. Where the reason would be the supplier’s own words — as on a `cancellable: false` preview of a rental that cannot be cancelled at all — it reads “This request needs manual… */
	refund_review_reason?: string | null;
	/** true means this cancellation cannot be completed online — the fee could not be established, the rental was changed after it was paid for, or the fee is in another currency or above the rental. `cancellable` is false, no refund figure is given and `refund_review_reason` says why. It is not a dead… */
	manual_required?: boolean | null;
	/** When this preview stops being committable (RFC 3339). A commit after it is refused 409 `QUOTE_EXPIRED`; preview again. Absent where the quote carries no deadline. */
	expires_at?: string | null;
};

export type JinkoCarCancelStatusResponse = {
	/** The quote this cancellation was committed against. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	cancellation_id?: string | null;
	/** The same words as car_cancel_commit: `preview` (quoted, never committed), `pending` (recorded, not finished — the platform or a Jinko agent still has it), `confirmed`, `rejected`, `failed`. */
	state?: string | null;
	fee_known?: boolean | null;
	fee?: JinkoCarAmount | null;
	paid?: JinkoCarAmount | null;
	refund_amount?: JinkoCarAmount | null;
	refund_pending_review?: boolean | null;
	/** Deprecated. An internal payment reference. */
	stripe_refund_id?: string | null;
	rejected_reason?: string | null;
};

export type JinkoCarCancellationFee = {
	type?: string | null;
	fee?: JinkoCarAmount | null;
	non_refundable?: boolean | null;
	applicable_from?: string | null;
	applicable_to?: string | null;
	applicable_now?: boolean | null;
	seconds_before_pick_up?: number | null;
};

/** One insurance line on a package. `excess` is the driver’s maximum liability under it — absent when the supplier stated none, which is not zero excess. `price` is the line’s own charge when it is not already inside the vehicle price. */
export type JinkoCarCoverage = {
	name?: string | null;
	excess?: JinkoCarAmount | null;
	included_in_vehicle_price?: boolean | null;
	mandatory?: boolean | null;
	paid_at?: string | null;
	price?: JinkoCarAmount | null;
};

/** The age band this price was quoted for, as the supplier states it. A driver outside the band is refused at the counter. */
export type JinkoCarDriverAgeRange = {
	min?: number | null;
	max?: number | null;
};

/** One fee attached to the rental, with when it is paid (`paid_at`) and whether it is already inside the vehicle price. */
export type JinkoCarFee = {
	name?: string | null;
	included_in_vehicle_price?: boolean | null;
	mandatory?: boolean | null;
	paid_at?: string | null;
	price?: JinkoCarAmount | null;
};

/** One supplier-published photo of the vehicle class. Only the URL is carried: the provider labels a size rather than publishing pixel dimensions. */
export type JinkoCarImage = {
	url?: string | null;
};

export type JinkoCarOffer = {
	/** The trip item token. Pass verbatim to POST /v1/trip as `add_item.trip_item_token` to add this rental to a trip. */
	trip_item_token?: string | null;
	/** Deprecated: use `trip_item_token` instead. Same value. */
	offer_id?: string | null;
	vehicle?: JinkoCarVehicle | null;
	package?: JinkoCarPackage | null;
	pick_up?: JinkoCarBranch | null;
	drop_off?: JinkoCarBranch | null;
	price?: JinkoCarOfferPrice | null;
	driver_age_range?: JinkoCarDriverAgeRange | null;
	/** The supplier confirms availability after booking rather than instantly. */
	on_request?: boolean | null;
	/** Fee tiers by time before pick-up. An EMPTY list means the schedule is unknown — never render it as free cancellation. */
	cancellation_fees?: Array<JinkoCarCancellationFee> | null;
	/** When the trip_item_token stops being addable to a trip. Re-search after this. */
	expires_at?: string | null;
};

export type JinkoCarOfferPrice = {
	pay_now?: (JinkoCarAmount & JinkoJsonValue) | null;
	due_at_desk?: (JinkoCarAmount & JinkoJsonValue) | null;
	estimated_total?: (JinkoCarAmount & JinkoJsonValue) | null;
	deposit?: (JinkoCarAmount & JinkoJsonValue) | null;
};

export type JinkoCarPackage = {
	name?: string | null;
	/** The provider's own code for this rate package. Opaque. */
	code?: string | null;
	/** The rental company the driver actually collects the car from — Avis, Hertz, Europcar, Sixt. It is that company, not Jinko or any intermediary, whose desk, deposit rules and fuel policy apply, so it is the supplier identity to show a customer. Read off the pick-up branch, so a one-way rental… */
	supplier_name?: string | null;
	/** The pick-up branch's own code, scoped to a station rather than to a company. Opaque, and NOT comparable with vehicle.supplier_code — match companies on supplier_name. */
	supplier_code?: string | null;
	fuel_policy?: string | null;
	mileage_unlimited?: boolean | null;
	mileage_allowance?: string | null;
	inclusions?: Array<JinkoJsonValue | null> | null;
	coverages?: Array<JinkoCarCoverage> | null;
	fees?: Array<JinkoCarFee> | null;
};

/** How a free-text `place` was interpreted. Echoed so the caller can confirm the resolution. */
export type JinkoCarResolvedPlace = {
	name?: string | null;
	/** One of "airport", "railway", "port" or "bus"; "city" for a whole city, searched across all its rental offices; "area" for a place searched around its position (a landmark, an address). Absent for a city-centre rental office. */
	kind?: string | null;
	city?: string | null;
	country?: string | null;
	/** On candidates and alternatives: the `place` to search with to get exactly this one. */
	place?: string | null;
	/** On `resolved_place`: "catalog" when the text named a rental place exactly, "geocoder" when it was located on a map and matched to the rental places there. */
	source?: string | null;
};

export type JinkoCarSearchResponse = {
	/** In `sort` order: by default `price.pay_now`, cheapest first. */
	offers?: Array<JinkoCarOffer> | null;
	/** How many offers the search found. More than the number of `offers` when `max_results` cut the list; ask for more, or narrow the search. */
	total_found?: number | null;
	currency?: string | null;
	resolved_place?: JinkoCarResolvedPlace | null;
	/** Other places the free-text `place` may have meant, beside the offers — the other cities named "Portland", the other boroughs of "New York". Search one with `place` set to its `place`. */
	alternatives?: Array<JinkoCarResolvedPlace> | null;
	/** Returned instead of offers when a free-text `place` names a region or cannot be pinned down. Retry with `place` set to a candidate's `place`. */
	candidates?: Array<JinkoCarResolvedPlace> | null;
	/** Notices about the search itself. `place_ambiguous`: the `place` needs a retry with a candidate. `place_widened`: nothing near a landmark or address had offers, so the nearest airport or city was searched instead; `resolved_place` names it. */
	warnings?: Array<{
		code?: string | null;
		message?: string | null;
	}> | null;
};

export type JinkoCarVehicle = {
	acriss_code?: string | null;
	name?: string | null;
	category?: string | null;
	type?: string | null;
	transmission?: string | null;
	fuel_type?: string | null;
	/** A string — suppliers publish ranges like "5-7". */
	seats?: string | null;
	/** A string, like seats. */
	doors?: string | null;
	big_suitcases?: number | null;
	small_suitcases?: number | null;
	air_conditioned?: boolean | null;
	built_in_gps?: boolean | null;
	/** False is the ordinary "or similar" rental promise: the supplier guarantees the class, not this exact model. Do not present the model as confirmed unless this is true. */
	model_guaranteed?: boolean | null;
	/** The supplier's own code for this vehicle class, not for the rental company — cars from one company carry many different values here. Opaque; do not parse or match companies on it. */
	supplier_code?: string | null;
	images?: Array<JinkoCarImage> | null;
};

/** A baggage allowance. Until v0.2.0 this was documented as a string while the platform sent this object — clients generated against the old spec typed it as text. */
export type JinkoCheckedBaggage = {
	/** Number of bags included at this allowance. */
	pieces?: number | null;
	/** Weight allowance per bag, in `weight_unit`. */
	weight?: number | null;
	/** `KG` or `LB`. Absent when the provider states no recognised unit. */
	weight_unit?: string | null;
	/** Size limit as the carrier states it. Free text, not a parseable measurement. */
	dimensions?: string | null;
	/** Text the platform writes from the allowance, not the carrier’s own prose: for checked bags `1 bag, 23KG each`, `2 checked bags included` or `No checked bags included`; for cabin bags `1 carry-on bag` or `2 cabin bags`, with ` and 1 personal item` when one is included. Present on fares with NO… */
	description?: string | null;
};

export type JinkoCheckoutResponse = {
	/** The quote this checkout priced. Pass it as `quote_id` to the typed agent payment, or to the MCP `submit_agent_payment`, to pay exactly this quote. A quote whose checkout answered `status: partial` cannot be paid: replace or remove the failed items and check out again. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. The same quote as an integer. */
	quoted_cart_id?: number | null;
	accepted_payment_types?: Array<{
		type?: string | null;
		card_kinds?: Array<string> | null;
		/** Who charges the card. `jinko`: Jinko charges it. */
		collector?: string | null;
		/** Where to POST the card submission; cards are refused on this API. */
		submit_url?: string | null;
		/** A credential for submitting a card to `submit_url` from a browser page, sent as `Authorization: Bearer <submit_token>` in place of an API key. It pays only this quote of this trip, can submit a card and nothing else, and stops working at the checkout's `expires_at`. Present only on a… */
		submit_token?: string | null;
		requires?: {
			headers?: Array<string> | null;
			fields?: Array<string> | null;
		} | null;
		authentication?: string | null;
	}> | null;
	/** The hosted payment page session behind `checkout_url`. Nothing on this API takes it; send the traveler to `checkout_url`. */
	session_id?: string | null;
	/** The Jinko page where the traveler pays. Absent when `status` is `partial`: the trip cannot be paid until the items that could not be priced are replaced or removed. */
	checkout_url?: string | null;
	/** Checkout state. `ready` — every item is priced and the trip can be paid. `partial` — some items could not be priced: each of them carries `quote_status: failed` and, when the cause is known, a `failure_reason`. The trip cannot be paid: the response carries no `checkout_url`, no… */
	status?: string | null;
	/** When the quote behind this checkout lapses (RFC 3339). At most one hour from the call, and earlier when an offer in the trip carries a shorter deadline of its own (some airline fares last twenty minutes from their search). It is NOT a price hold: the supplier guarantees neither the price nor… */
	expires_at?: string | null;
	/** True when a payment of any type is still taken after `expires_at`, because the price and the product are checked after payment. Absent means a payment after `expires_at` is refused with 410 `QUOTE_EXPIRED`. */
	payment_stays_open?: boolean | null;
	/** Which payment rail this trip is on. None of the values means payment has been collected: checkout only prices the trip, and you must still act to get it paid. `intent` — nothing has been charged or authorized yet; this is what a trip created through this API returns. Send the traveler to… */
	payment_type?: string | null;
	total_amount?: (JinkoMoney & JinkoJsonValue) | null;
	total_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	items?: Array<JinkoTripItem> | null;
	agent_spt_params?: JinkoAgentSPTParams | null;
};

/** How the request’s destination resolved into these hotels. Present on every successful search. Rendering rule for an agent or tool: say something ONLY when there is something to say — `match` is `fuzzy` or `fallback_string`, `resolved_city` differs from `requested_city`, or the platform located a… */
export type JinkoDestinationResolution = {
	/** Which destination selector the request used. It says which of the other fields are present: the city fields on `city`, `hotel_id`/`hotel_name`/`hotel_city` on `hotel_name`, `hotel_ids` on `hotel_ids`. */
	shape?: string | null;
	/** `exact` — the destination was found verbatim: a city catalog group, a place located under the name asked for (`resolved_place`), coordinates, hotel ids, or a hotel name scoring 1.0. `fuzzy` — a close-but-different label was auto-picked: on the city shape, a single candidate scoring ≥ 0.85 with… */
	match?: string | null;
	/** City shape ONLY. Absent for coordinates, query, hotel_name and hotel_ids. */
	status?: string | null;
	requested_city?: string | null;
	requested_country?: string | null;
	resolved_city?: string | null;
	resolved_country?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	/** Half the side, in km, of the square searched around `latitude`/`longitude` (a hotel near a corner can be up to 1.414 × max(`radius_km`, 1) km away; under 1, the search ran at 1 km); `radius_source` says where it came from. City and query shapes: present when the destination resolved to a centre… */
	radius_km?: number | null;
	/** Where `radius_km` came from. `caller` — the request’s own `radius_km`. `city` — the resolved city’s extent (its catalog spread, or the located city’s size when `resolution_source` is `geocoder`), floored at the platform minimum. `default` — the platform default, for coordinates sent without a… */
	radius_source?: string | null;
	/** How many properties the matched city catalog group holds. Absent when the search centre did not come from a catalog group (`resolution_source` `geocoder`). */
	catalog_hotel_count?: number | null;
	/** city and query shapes, when the platform located the destination itself: the kind of place searched. `poi` is a landmark or venue. More values may be added. Absent when the destination was not located this way. */
	place_type?: string | null;
	/** With `place_type`: where the search centre came from. `catalog` — the platform’s city catalog group, used only when it agrees with the located place (`resolved_city` and `catalog_hotel_count` are then present). `geocoder` — the located place itself. */
	resolution_source?: string | null;
	/** With `place_type`: the name of the place searched, the one to quote back to the user. */
	resolved_place?: string | null;
	/** Island and region searches only: the box, in degrees, of the place searched. The search covers the circle that reaches its corners and does not cut the hotels to the box, so a hotel near the place but outside the box can be returned. */
	search_bounds?: {
		south?: number | null;
		west?: number | null;
		north?: number | null;
		east?: number | null;
	} | null;
	/** With `place_type`: up to three other places the destination may name — the same name in another country or state, the island or region around the town searched when an island or region was asked for, or another place the text names. To search one of them instead, send its `latitude`, `longitude`… */
	alternatives?: Array<{
		resolved_place?: string | null;
		place_type?: string | null;
		resolved_country?: string | null;
		latitude?: number | null;
		longitude?: number | null;
		radius_km?: number | null;
	}> | null;
	/** Only present when `match` is `fuzzy` (the city shape’s auto-pick similarity) or on the hotel_name shape (the name lookup’s own score). */
	score?: number | null;
	query?: string | null;
	hotel_id?: string | null;
	hotel_name?: string | null;
	hotel_city?: string | null;
	/** hotel_name shape only: true when nearby hotels were also priced. */
	nearby_alternatives_included?: boolean | null;
	/** hotel_ids shape only: the ids that were rate-shopped. */
	hotel_ids?: Array<string> | null;
	/** hotel_name shape: present when the matched hotel priced nothing. hotel_ids shape: the requested ids that priced nothing. */
	hotel_ids_without_rates?: Array<string> | null;
};

export type JinkoDestinationResponse = {
	rows?: Array<JinkoDestinationSnapshotRow> | null;
};

export type JinkoDestinationSnapshotRow = {
	rank?: number | null;
	destination?: string | null;
	share?: number | null;
};

export type JinkoDestinationSuggestion = {
	city_name?: string | null;
	iata_code?: string | null;
	image_url?: string | null;
	location?: {
		latitude?: number | null;
		longitude?: number | null;
	} | null;
	lowest_fare?: (JinkoItinerary & JinkoJsonValue) | null;
	/** One adult's fare (`priced_for: "one_adult"`): the cache holds one-adult fares only. */
	flights?: Array<JinkoItinerary> | null;
};

/** Why `hotels` is empty. Absent whenever `hotels` is non-empty. `search_in_progress`: no hotel yet, and the search has not finished; `has_more` is true, so send `next_handle` to continue it, without changing the search. Every other value means the search is over: `has_more` is false.… */
export type JinkoEmptyReason = string;

export type JinkoExchangeCommitResponse = {
	collector?: string | null;
	payment_state?: string | null;
	payment?: {
		type?: string | null;
		collector?: string | null;
		exchange_payment_ref?: string | null;
		submit_url?: string | null;
		expires_at?: string | null;
		amount?: JinkoMoneyValue | null;
		card_kinds?: Array<string> | null;
		requires?: {
			headers?: Array<string> | null;
			fields?: Array<string> | null;
		} | null;
	} | null;
	/** Deprecated: read the item’s `supplier_references` on POST /v1/get_booking, which carries each airline’s record locator with the airline that issued it. Airline record locator for the current itinerary. */
	airline_locator?: string | null;
	booking_ref?: string | null;
	/** Deprecated: use `booking_ref` instead. Same value. */
	booking_reference?: string | null;
	new_ticket_numbers?: Array<string> | null;
	/** For Jinko collection, a commit answers `pending`: the exchange is carried out after this call, whatever the payment outcome. Follow it with exchange_status until it reads `confirmed`, `partial_failure` or `failed`. */
	status?: string | null;
	/** `ADD_COLLECT` — the customer pays the difference first: use `checkout_url` for Jinko collection or `payment.submit_url` for airline collection; the exchange runs only after that payment authorizes. `EVEN` — nothing to pay. `REFUND` — the difference goes back to the original payment method once… */
	payment_outcome?: string | null;
	/** Present for Jinko collection when `payment_outcome` is `ADD_COLLECT`: the page where the customer pays the difference. Nothing is exchanged until that payment authorizes. exchange_status returns the same page while the exchange waits for it. */
	checkout_url?: string | null;
	/** Deprecated: use `checkout_url` instead. The same payment page, under a provider’s name. */
	stripe_checkout_session_url?: string | null;
	/** Notes about the booking and its documents, each said once, in words the customer can be shown. A note the supplier sends as free text without a code is left out. */
	warnings?: Array<string> | null;
};

/** Read the exchange here: the customer's own figures, all in the booking's charge currency. Absent when the platform cannot state them; the legacy fields beside it are then all there is. They add up to the cent: `original_fare + total_due - total_refund = new_fare + penalty_amount + residual_value… */
export type JinkoExchangeCustomerAmounts = {
	original_fare?: (JinkoMoneyValue & JinkoJsonValue) | null;
	new_fare?: (JinkoMoneyValue & JinkoJsonValue) | null;
	penalty_amount?: (JinkoMoneyValue & JinkoJsonValue) | null;
	total_due?: (JinkoMoneyValue & JinkoJsonValue) | null;
	total_refund?: (JinkoMoneyValue & JinkoJsonValue) | null;
	residual_value?: (JinkoMoneyValue & JinkoJsonValue) | null;
	non_refundable_difference?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** The same figures per ticket, one row for each ticket being exchanged. Each column adds up exactly to the figure of the same name above. Present when the platform can state them per ticket. */
	travelers?: Array<JinkoExchangeCustomerTraveler> | null;
};

/** The customer figures for one ticket being exchanged. */
export type JinkoExchangeCustomerTraveler = {
	/** The traveller's type; absent when it is not known for this ticket. */
	passenger_type?: string | null;
	/** The ticket being exchanged. */
	ticket_number?: string | null;
	penalty_amount?: (JinkoMoneyValue & JinkoJsonValue) | null;
	total_due?: (JinkoMoneyValue & JinkoJsonValue) | null;
	non_refundable_difference?: (JinkoMoneyValue & JinkoJsonValue) | null;
};

export type JinkoExchangeOffer = {
	/** The handle POST /v1/exchange_price and /v1/exchange_commit take. */
	offer_id?: string | null;
	description?: string | null;
	/** What the money is expected to do, such as `ADD_COLLECT` (additional payment due) or `EVEN`. It is never `REFUND`: an exchange does not pay a price difference back. An offer whose new ticket is expected to cost less, by more than any airline change fee, carries no `estimated_payment_outcome` and… */
	estimated_payment_outcome?: string | null;
	estimated_amount?: JinkoMoney | null;
	non_refundable_amount?: JinkoMoney | null;
	validating_carrier?: string | null;
	/** The airline’s code for the fare brand this alternative sells. One itinerary can come back as several offers — one per brand — on the same flight and booking class, differing only in brand, fare basis and price; this and `fare_brand_name` are what tell them apart. Absent when the airline states… */
	fare_brand_code?: string | null;
	/** The fare brand’s display name, as the airline states it. Show this to the customer rather than `fare_brand_code`. Absent when the airline states no single brand. */
	fare_brand_name?: string | null;
	/** The itinerary this alternative puts the traveller on, one entry per journey in travel order. Absent when the supplier returned no itinerary for the offer; `description` is then all that is known. */
	legs?: Array<JinkoExchangeOfferLeg> | null;
	/** The fare basis codes of the alternative, in segment order. */
	fare_basis_codes?: Array<string> | null;
	/** The booking classes of the alternative, in segment order. */
	booking_classes?: Array<string> | null;
	cabin?: string | null;
};

export type JinkoExchangeOfferLeg = {
	stops?: number | null;
	duration_minutes?: number | null;
	/** The flown segments of this journey, in travel order. */
	segments?: Array<JinkoExchangeOfferSegment> | null;
};

export type JinkoExchangeOfferSegment = {
	/** IATA code of the MARKETING carrier — whose flight number this is. */
	airline?: string | null;
	/** IATA code of the carrier that flies the aircraft. Differs from `airline` on a codeshare. */
	operating_carrier?: string | null;
	/** Provider flight number, forwarded unchanged. Depending on the upstream provider it may be a bare number such as `460` or a composed designator such as `AS460`; the carrier code is also carried separately when known. */
	flight_number?: string | null;
	departure_airport?: string | null;
	/** Local wall-clock time at the airport, `YYYY-MM-DDTHH:MM:SS` with no UTC offset (e.g. `2026-11-24T19:35:00`). Do not read it as UTC. */
	departure_time?: string | null;
	arrival_airport?: string | null;
	/** Local wall-clock time at the airport, `YYYY-MM-DDTHH:MM:SS` with no UTC offset (e.g. `2026-11-24T19:35:00`). Do not read it as UTC. */
	arrival_time?: string | null;
	duration_minutes?: number | null;
	/** The cabin of the fare on this segment, as the airline names it. */
	cabin_name?: string | null;
	/** The fare brand on this segment, as the supplier keys it. The offer-level `fare_brand_code` / `fare_brand_name` are the ones to show. */
	fare_brand_key?: string | null;
	/** The fare basis code the airline prices this segment with. */
	fare_basis_code?: string | null;
	/** The booking class (reservation booking designator) on this segment. */
	rbd?: string | null;
};

export type JinkoExchangePriceResponse = {
	collector?: string | null;
	/** What the customer's money does: `ADD_COLLECT` — they pay `total_due`; `EVEN` — nothing moves. It is never `REFUND`: an exchange does not pay a price difference back, so an exchange to a cheaper ticket is `EVEN`, or `ADD_COLLECT` when an airline change fee is due, and… */
	payment_outcome?: string | null;
	customer_amounts?: JinkoExchangeCustomerAmounts | null;
	fare_difference?: (JinkoMoney & JinkoJsonValue) | null;
	penalty_amount?: (JinkoMoney & JinkoJsonValue) | null;
	original_fare?: (JinkoMoney & JinkoJsonValue) | null;
	new_fare?: (JinkoMoney & JinkoJsonValue) | null;
	total_due?: (JinkoMoney & JinkoJsonValue) | null;
	total_refund?: (JinkoMoney & JinkoJsonValue) | null;
	new_fare_details?: {
		fare_brand_name?: string | null;
		fare_brand_code?: string | null;
		/** The new fare’s basis codes, in segment order. */
		fare_basis_codes?: Array<string> | null;
		/** The ticket endorsement text, verbatim — the source of the two booleans below. */
		endorsements?: string | null;
		/** Whether the new fare is refundable. Absent when the fare does not say. */
		is_refundable?: boolean | null;
		/** Whether the new fare can be changed. Absent when the fare does not say. */
		is_changeable?: boolean | null;
		/** The refund rule as a display string. */
		refund_policy?: string | null;
		/** The change rule as a display string. */
		change_policy?: string | null;
		/** The checked baggage the new fare includes. Absent when the fare states none. */
		checked_baggage?: {
			/** Pieces included. Absent when the fare states none or states zero; `description` then says which ("No checked bags included" is a stated zero). */
			pieces?: number | null;
			weight?: number | null;
			weight_unit?: string | null;
			dimensions?: string | null;
			description?: string | null;
		} | null;
		/** The carry-on baggage the new fare includes. Absent when the fare states none. */
		carry_on_baggage?: {
			/** Pieces included. Absent when the fare states none or states zero; `description` then says which ("No checked bags included" is a stated zero). */
			pieces?: number | null;
			weight?: number | null;
			weight_unit?: string | null;
			dimensions?: string | null;
			description?: string | null;
		} | null;
		extra_baggage_options?: Array<{
			id?: string | null;
			pieces?: number | null;
			weight?: number | null;
			weight_unit?: string | null;
			is_included?: boolean | null;
			price_per_bag?: JinkoMoney | null;
			total_price?: JinkoMoney | null;
			description?: string | null;
			segment_id?: string | null;
			journey_id?: string | null;
		}> | null;
		extra_carry_on_options?: Array<{
			id?: string | null;
			pieces?: number | null;
			weight?: number | null;
			weight_unit?: string | null;
			is_included?: boolean | null;
			price_per_bag?: JinkoMoney | null;
			total_price?: JinkoMoney | null;
			description?: string | null;
			segment_id?: string | null;
			journey_id?: string | null;
		}> | null;
	} | null;
	fare_change_notice?: {
		original_brand?: string | null;
		new_brand?: string | null;
		/** True only when both fares state whether they are refundable and the two differ. An unstated side leaves it false. */
		refundability_changed?: boolean | null;
		/** The notice to show the customer before they pay. */
		text?: string | null;
	} | null;
	/** This price’s quote. Pass it as `quote_id` to exchange_commit when committing the same offer after a refused price, to request manual handling. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	session_reference?: string | null;
	expires_at?: string | null;
	/** Notes about the booking and its documents, each said once, in words the customer can be shown. A note the supplier sends as free text without a code is left out. */
	warnings?: Array<string> | null;
};

export type JinkoExchangeShopResponse = {
	support_level?: JinkoSupportLevel | null;
	/** Why the exchange is not automatic, as a Jinko code to route on, never a supplier’s. Present whenever `support_level` is not `AUTO`, absent when it is. Today `NOT_EXCHANGEABLE` with `support_level: UNSUPPORTED` — the booking cannot be exchanged online — and `MANUAL_REQUIRED` with `support_level:… */
	reason_code?: string | null;
	/** Why the exchange is not automatic, in words the customer can be shown. Present whenever `support_level` is not `AUTO`, absent when it is. It is a fixed Jinko sentence and never the supplier’s wording: “This booking cannot be exchanged online. Contact Jinko support.” with `NOT_EXCHANGEABLE`,… */
	reason?: string | null;
	offers?: Array<JinkoExchangeOffer> | null;
	/** Notes about the booking and its documents, each said once, in words the customer can be shown. A note the supplier sends as free text without a code is left out. */
	warnings?: Array<string> | null;
};

export type JinkoExchangeStatusResponse = {
	collector?: string | null;
	payment_state?: string | null;
	payment?:
		| (
				| {
						type?: string | null;
						collector?: string | null;
						exchange_payment_ref?: string | null;
						submit_url?: string | null;
						expires_at?: string | null;
						amount?: JinkoMoneyValue | null;
						card_kinds?: Array<string> | null;
						requires?: {
							headers?: Array<string> | null;
							fields?: Array<string> | null;
						} | null;
				  }
				| {
						collector?: string | null;
						charged_amount?: JinkoMoneyValue | null;
				  }
		  )
		| null;
	/** Deprecated: read the item’s `supplier_references` on POST /v1/get_booking, which carries each airline’s record locator with the airline that issued it. Airline record locator for the current itinerary. */
	airline_locator?: string | null;
	booking_ref?: string | null;
	/** Deprecated: use `booking_ref` instead. Same value. */
	booking_reference?: string | null;
	/** `pending` until the exchange is carried out — including while it waits for the customer’s payment, and while a Jinko agent has it (`manual_handling`). */
	status?: string | null;
	new_ticket_numbers?: Array<string> | null;
	confirmed_payment_outcome?: string | null;
	/** Present for Jinko collection while the exchange waits for the customer to pay the difference: the same page exchange_commit returned. The exchange runs once that payment authorizes. */
	checkout_url?: string | null;
	/** Present while the exchange is with a Jinko agent: it could not be completed automatically. `status` stays `PENDING` and polling does not move it; the agent does. Absent once the exchange is carried out or failed. */
	manual_handling?: {
		/** `pending` — a Jinko agent has the exchange and will complete or fail it. */
		status?: string | null;
	} | null;
	/** Notes about the booking and its documents, each said once, in words the customer can be shown. A note the supplier sends as free text without a code is left out. */
	warnings?: Array<string> | null;
};

export type JinkoFare = {
	/** The token that adds this fare to a trip: pass it to `POST /v1/trip` as `add_item.trip_item_token`. Opaque: the offer’s `offer_id`, a colon, then the provider’s reference for the fare. Usable until `expires_at`; after that, search again and use the fresh token. */
	trip_item_token?: string | null;
	/** When the supplier search for this fare began, in RFC 3339 format. Repeated searches can return the same trip_item_token; use this timestamp to assess freshness. Absent when the search time is unknown. */
	searched_at?: string | null;
	/** Latest known time to use this fare, in RFC 3339 format: the earlier of the supplier deadline, when supplied, and Jinko’s 75-minute token lifetime measured from searched_at. Without a supplier deadline this bounds token retention only. Availability and price can change sooner. Complete checkout… */
	expires_at?: string | null;
	/** The cabin this fare sells: `economy`, `premium_economy`, `business` or `first`. For a fare over several flight segments it is the cabin of the main segment — the longest flight — since a short connecting segment can sit in another cabin. */
	cabin_class?: string | null;
	/** The fare brand as the airline names it; when the provider names no brand, the cabin name it sent instead. When the legs of the fare are sold in different brands, each leg’s brand in travel order, separated by ` / ` (e.g. `Deluxe / Eco`); `slices` has each leg’s own. Absent when no brand is… */
	brand_name?: string | null;
	total_price?: JinkoMoney | null;
	price_per_person?: JinkoMoneyWithoutAmount | null;
	included_baggage?: (JinkoCheckedBaggage & JinkoJsonValue) | null;
	carry_on_baggage?: (JinkoCheckedBaggage & JinkoJsonValue) | null;
	/** Whether the fare allows a voluntary change, folded from every change rule of the itinerary (the most restrictive wins). Not the same reading as the `changeable_only` filter: the filter checks the before-departure rules only, while this flag is `true` on a fare whose only decided rule allows a… */
	is_changeable?: boolean | null;
	/** Whether the fare can be cancelled, with or without a fee, folded from every cancellation rule of the itinerary (the most restrictive wins). Not the same reading as the `refundable_only` filter: the filter checks the before-departure rules only, while this flag is `true` on a fare whose only… */
	is_refundable?: boolean | null;
	/** The refund terms in words, before booking: `Free cancellation`, `Refundable` (fee not stated), `Refundable with fee` or `Non-refundable`; when the only decided rule applies after departure, the same four with ` after departure` appended, e.g. `Refundable with fee after departure`. A cancellation… */
	refund_policy?: string | null;
	/** The change terms in words, before booking: `Free changes`, `Changes allowed` (fee not stated), `Changes allowed with fee` or `No changes allowed`; when the only decided rule applies after departure, the same four with ` after departure` appended, e.g. `Changes allowed with fee after departure`.… */
	change_policy?: string | null;
	/** Whether the price already includes at least one free checked bag, read from `included_baggage`: `pieces` is 1 or more. `included_baggage` is the smallest allowance the legs state, and a leg that states none does not count, so this is not the same reading as the `checked_bag_included` filter,… */
	checked_bag_included?: boolean | null;
	/** The fare leg by leg, one item per leg in travel order. A round trip or multi-city fare is priced as one combination, but each leg can be sold in a brand of its own, with its own baggage and conditions; the fare-level fields describe what holds for the whole trip. */
	slices?: Array<JinkoFareSlice> | null;
	service_fee?: (JinkoMoneyWithoutAmount & JinkoJsonValue) | null;
};

export type JinkoFareSlice = {
	/** The `slice_id` of the offer leg (`outbound`, `inbound` or an `additional_legs` item) this item describes. */
	slice_id?: string | null;
	/** The brand this leg is sold in, as the airline names it; when the provider names no brand, the cabin name it sent instead. Absent when neither is known. */
	brand_name?: string | null;
	/** The cabin of this leg: `economy`, `premium_economy`, `business` or `first`, the cabin of its longest flight. */
	cabin_class?: string | null;
	included_baggage?: (JinkoCheckedBaggage & JinkoJsonValue) | null;
	carry_on_baggage?: (JinkoCheckedBaggage & JinkoJsonValue) | null;
	/** Whether this leg includes at least one free checked bag: `included_baggage.pieces` is 1 or more. */
	checked_bag_included?: boolean | null;
	/** Whether this leg’s fare rules allow a voluntary change. `false` is an answer, as on the fare. */
	is_changeable?: boolean | null;
	/** Whether this leg’s fare rules allow cancellation. `false` is an answer, as on the fare. */
	is_refundable?: boolean | null;
	/** This leg’s change terms in words, from the vocabulary of the fare’s `change_policy`. */
	change_policy?: string | null;
	/** This leg’s refund terms in words, from the vocabulary of the fare’s `refund_policy`. */
	refund_policy?: string | null;
};

export type JinkoFindDestinationResponse = {
	/** Whose price the cached fares in this answer are: always `one_adult`. Every cached total is one adult's fare; this request takes no passenger counts. Price the whole party with `POST /v1/flight_search`. */
	priced_for?: string | null;
	destinations?: Array<JinkoDestinationSuggestion> | null;
	total?: number | null;
	next_page_token?: string | null;
};

export type JinkoFlightAiSearchAnswer = {
	/** The conversation; send it with the next message to continue. */
	context_id?: string | null;
	task_id?: string | null;
	/** `working`: the search is still running, read the task again. `input_required`: the message asks a question; answer it in the same conversation. `completed`: the options are in the answer. `failed`: see `error`. `canceled`: a later message or a cancel replaced it. */
	status?: string | null;
	/** The reply to show the traveller, in English. */
	message?: string | null;
	/** What the reply asks for, when `status` is `input_required`. `relax`: no flight met every condition of the request; the reply names them and asks which one to drop or change. */
	question?: string | null;
	/** Choices for the question, when it has some. */
	question_options?: Array<{
		/** What to send back as `text`. */
		value?: string | null;
		label?: string | null;
		detail?: string | null;
	}> | null;
	/** The search the request was understood as: `trip_type`, `origins`, `destinations`, `departure`, `return`, `passengers`, `priority` (only when the request says how to rank the options), `currency`, and the filters, in the `flight_search` field names. Each place of `origins` and `destinations` has… */
	criteria?: {
		trip_type?: string | null;
		origins?: Array<{
			/** IATA city or airport code; null for a country, a region or a kind of trip, whose airports searched are on each option's `legs`. */
			code?: string | null;
			type?: string | null;
			name?: string | null;
			country_code?: string | null;
		}> | null;
		destinations?: Array<{
			/** IATA city or airport code; null for a country, a region or a kind of trip, whose airports searched are on each option's `legs`. */
			code?: string | null;
			type?: string | null;
			name?: string | null;
			country_code?: string | null;
		}> | null;
		/** Each flight of a multi-city trip, in order. */
		legs?: Array<{
			/** IATA city or airport code. */
			origin?: string | null;
			/** IATA city or airport code. */
			destination?: string | null;
			departure?: string | null;
		}> | null;
		departure?: {
			/** One day. */
			date?: string | null;
			/** Any day from `start` to `end`, when the request gives no day. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Days either side the request accepts ("flexible", "± 2 days"). */
			flexibility_days?: number | null;
			/** The days of the week the trips leave on, when the request fixes them: `thursday` and `friday` for a long weekend, `friday` for a weekend. */
			weekdays?: Array<string> | null;
			/** The alternative days or periods the request names ("26 or 30 September", "around Labour Day or Thanksgiving"); each one is searched. `date` or `window` then spans from the first to the last. */
			options?: Array<{
				/** One day. */
				date?: string | null;
				/** Any day from `start` to `end`. */
				window?: {
					start?: string | null;
					end?: string | null;
				} | null;
			}> | null;
		} | null;
		return?: {
			/** One day. */
			date?: string | null;
			/** Any day from `start` to `end`, when the request gives no day. */
			window?: {
				start?: string | null;
				end?: string | null;
			} | null;
			/** Days either side the request accepts ("flexible", "± 2 days"). */
			flexibility_days?: number | null;
			/** The days of the week the trips leave on, when the request fixes them: `thursday` and `friday` for a long weekend, `friday` for a weekend. */
			weekdays?: Array<string> | null;
			/** The alternative days or periods the request names ("26 or 30 September", "around Labour Day or Thanksgiving"); each one is searched. `date` or `window` then spans from the first to the last. */
			options?: Array<{
				/** One day. */
				date?: string | null;
				/** Any day from `start` to `end`. */
				window?: {
					start?: string | null;
					end?: string | null;
				} | null;
			}> | null;
		} | null;
		/** How long the trip lasts, when the request gives no return day. */
		stay_days?:
			| (
					| number
					| {
							min?: number | null;
							max?: number | null;
					  }
			  )
			| null;
		passengers?: {
			adults?: number | null;
			children?: number | null;
			infants?: number | null;
		} | null;
		cabin_class?: string | null;
		max_stops?: number | null;
		/** IATA airline codes. */
		include_carriers?: Array<string> | null;
		/** IATA airline codes. */
		exclude_carriers?: Array<string> | null;
		checked_bag_included?: boolean | null;
		refundable_only?: boolean | null;
		changeable_only?: boolean | null;
		departure_time_range?: {
			/** HH:MM, local time. */
			earliest?: string | null;
			/** HH:MM, local time. */
			latest?: string | null;
		} | null;
		arrival_time_range?: {
			/** HH:MM, local time. */
			earliest?: string | null;
			/** HH:MM, local time. */
			latest?: string | null;
		} | null;
		return_departure_time_range?: {
			/** HH:MM, local time. */
			earliest?: string | null;
			/** HH:MM, local time. */
			latest?: string | null;
		} | null;
		return_arrival_time_range?: {
			/** HH:MM, local time. */
			earliest?: string | null;
			/** HH:MM, local time. */
			latest?: string | null;
		} | null;
		connection_time_max_minutes?: number | null;
		max_total_duration_minutes?: number | null;
		via_airports?: Array<string> | null;
		exclude_via_airports?: Array<string> | null;
		budget?: {
			amount?: number | null;
			currency?: string | null;
			scope?: string | null;
		} | null;
		/** Only when the request says how to rank the options. `earliest`: the earliest departure first ("the earliest possible departure"). */
		priority?: string | null;
		currency?: string | null;
		/** The request as understood, in English. */
		intent?: {
			user_intent?: string | null;
		} | null;
	} | null;
	/** Assumptions and adjustments made while understanding the request and searching, each with a `kind` and the fields of that kind, and an optional `text`. */
	notes?: Array<{
		kind?: string | null;
	}> | null;
	/** Every itinerary of the answer, each priced live. */
	options?: Array<JinkoFlightAiSearchOption> | null;
	groups?: Array<JinkoFlightAiSearchGroup> | null;
	/** More options are available; ask for more in the same conversation. */
	has_more?: boolean | null;
	/** Why the task failed, when `status` is `failed`. */
	error?: {
		code?: string | null;
		message?: string | null;
	} | null;
	/** The task that replaced this one, when `status` is `canceled`. */
	superseded_by?: string | null;
	charge?: JinkoFlightAiSearchCharge | null;
};

/** What a turn was charged to the organization's balance, once the turn has ended (`completed`, `input_required`, `failed` or `canceled`); every amount is 0 when the turn cost nothing. Absent while the task is `working`. Carried on JSON answers only: an event stream does not carry it, so read it… */
export type JinkoFlightAiSearchCharge = {
	/** The message of the conversation this charge is for, from 1: the first message is 1 and each next message adds 1, whether it answers a question or asks for something new. */
	turn?: number | null;
	/** The language-model part of the charge, in USD. */
	llm_usd?: number | null;
	/** The flight search part of the charge, in USD. */
	api_usd?: number | null;
	/** `llm_usd` + `api_usd`. */
	total_usd?: number | null;
	currency?: string | null;
};

/** A bookable fare of a live option, priced live for the travellers of the request. */
export type JinkoFlightAiSearchFare = {
	/** Add this fare to a trip with `POST /v1/trip` `add_item`, before `expires_at`. After that the token is refused; use the token of a newer answer. "Show me more" in the same conversation searches expired options again. */
	trip_item_token?: string | null;
	brand_name?: string | null;
	cabin_class?: string | null;
	total?: (JinkoFlightAiSearchMoney & JinkoJsonValue) | null;
	price_per_person?: (JinkoFlightAiSearchMoney & JinkoJsonValue) | null;
	/** The travellers `total` is for. */
	priced_for?: {
		adults?: number | null;
		children?: number | null;
		infants?: number | null;
	} | null;
	/** Until when `trip_item_token` can be added to a trip (UTC): at most 75 minutes after the search, earlier when the fare's own deadline is. */
	expires_at?: string | null;
	refundable?: boolean | null;
	changeable?: boolean | null;
	checked_bag_included?: boolean | null;
	carry_on_baggage?: string | null;
	/** The checked baggage included. */
	included_baggage?: string | null;
};

/** How to present the options; groups name them by `option_id`. `shortlist`: the options for one route and dates. `per_destination`: one row per destination compared. Options always meet every filter of the request; a row without one says why in `empty_reason`. */
export type JinkoFlightAiSearchGroup =
	| {
			kind?: string | null;
			group_id?: string | null;
			title?: string | null;
			/** Null for a multi-city trip. */
			route?: {
				origin?: string | null;
				destination?: string | null;
			} | null;
			/** Null when the options differ in dates. */
			dates?: {
				departure?: string | null;
				return?: string | null;
			} | null;
			/** The options, best first. */
			option_ids?: Array<string> | null;
	  }
	| {
			kind?: string | null;
			group_id?: string | null;
			title?: string | null;
			origin?: JinkoFlightAiSearchPlace | null;
			rows?: Array<{
				destination?: JinkoFlightAiSearchPlace | null;
				dates?: {
					departure?: string | null;
					return?: string | null;
				} | null;
				/** The best live option for this destination; null when there is none. */
				option_id?: string | null;
				live_cheapest_total?:
					| (JinkoFlightAiSearchMoney & JinkoJsonValue)
					| null;
				/** Why `option_id` is null. */
				empty_reason?: string | null;
				summary?: string | null;
			}> | null;
	  };

/** One direction of an itinerary: outbound, return, or one leg of a multi-city trip. */
export type JinkoFlightAiSearchLeg = {
	/** The leg number, from 1. */
	index?: number | null;
	origin?: {
		/** IATA city or airport code. */
		code?: string | null;
		name?: string | null;
		/** IATA airport code. */
		airport?: string | null;
	} | null;
	destination?: {
		/** IATA city or airport code. */
		code?: string | null;
		name?: string | null;
		/** IATA airport code. */
		airport?: string | null;
	} | null;
	/** Local time at the origin. */
	departure?: string | null;
	/** Local time at the destination. */
	arrival?: string | null;
	duration_minutes?: number | null;
	stops?: number | null;
	/** The flights of the leg. */
	segments?: Array<JinkoFlightAiSearchSegment> | null;
};

/** An amount of money and its currency. */
export type JinkoFlightAiSearchMoney = {
	/** The amount in major units of `currency` (e.g. 3412.5 for EUR 3,412.50). */
	amount?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
};

/** One itinerary of an answer and its prices. */
export type JinkoFlightAiSearchOption = {
	/** Identifies the option within the answer; `groups` name options by it. */
	option_id?: string | null;
	trip_type?: string | null;
	/** 1 for one way, 2 for a round trip, 2 to 4 for a multi-city trip. */
	legs?: Array<JinkoFlightAiSearchLeg> | null;
	/** The bookable fares. */
	fares?: Array<JinkoFlightAiSearchFare> | null;
	/** How well the option fits the request, 0–100, relative to this answer. */
	score?: number | null;
	/** One sentence on why the option is shown. */
	why?: string | null;
};

/** A place the request was understood to name. */
export type JinkoFlightAiSearchPlace = {
	/** IATA city, airport or country code. For a region or a kind of trip, the first airport searched for it. */
	code?: string | null;
	/** region: an area of several countries or a part of one ("the Caribbean", "Puglia"). theme: a kind of trip named instead of a place ("skiing at Christmas"), searched at the destinations that fit it; `name` says which ("ski destinations"). */
	type?: string | null;
	name?: string | null;
	/** ISO 3166-1 alpha-2; null for a place in more than one country (a region such as the Caribbean, a kind of trip). */
	country_code?: string | null;
	/** Other airports searched for this place. */
	alternates?: Array<string> | null;
};

/** One flight of a leg. */
export type JinkoFlightAiSearchSegment = {
	/** IATA code of the marketing airline. */
	marketing_carrier?: string | null;
	/** IATA code of the operating airline, when it differs. */
	operating_carrier?: string | null;
	flight_number?: string | null;
	/** IATA airport code. */
	origin?: string | null;
	/** IATA airport code. */
	destination?: string | null;
	/** Local time at `origin`. */
	departure?: string | null;
	/** Local time at `destination`. */
	arrival?: string | null;
	duration_minutes?: number | null;
	/** The connection time before the next segment; absent on the last one. */
	layover_minutes?: number | null;
};

export type JinkoFlightCalendarResponse = {
	/** Whose price the cached fares in this answer are: always `one_adult`. Every cached total is one adult's fare; this request takes no passenger counts. Price the whole party with `POST /v1/flight_search`. */
	priced_for?: string | null;
	itineraries?: Array<JinkoItinerary> | null;
	/** `flight_calendar` only: present when more itineraries match. Send it as `page_token` with the same request to read the next page. Absent on the last page. */
	next_page_token?: string | null;
	/** Present only when `itineraries` is empty on a first page (no `page_token`), and only when the platform says why: the cache read completed and holds no matching fare. Absent when itineraries were returned. */
	result?: string | null;
	empty_reason?: (JinkoFlightEmptyReason & JinkoJsonValue) | null;
	/** Present with `result`: what to tell the user or do next, matching `empty_reason`. */
	instruction?: string | null;
};

export type JinkoFlightDocument = {
	/** The 13-digit ticket or EMD number. */
	number?: string | null;
	/** What the document is. `TKT` — the flight ticket itself. `EMD` — an electronic miscellaneous document, which is how an ancillary (a bag, a seat) is issued. */
	type?: string | null;
	/** Where the document itself has got to. Every document on a preview is `ACTIVE` — that is what makes the quote possible. On a status read the values are the outcome per document: `REFUNDED`, `VOIDED`, `INACTIVE` (the airline dropped it), `PENDING` (the airline has not settled it) or `UNKNOWN` (not… */
	state?: string | null;
	/** Whether this document’s value can be recovered through this path. `false` on every EMD: the platform has no EMD refund or void operation, so an ancillary issued as one is not returned by this operation and a person has to recover it. */
	recoverable?: boolean | null;
};

/** Why the answer holds no flight. Absent whenever flights were returned. Relay `instruction`, which matches it. `all_dropped_by_price_cap`: offers (`flight_search`) or cached fares (cached routes) were found and none was within the price cap; `instruction` gives the cheapest.… */
export type JinkoFlightEmptyReason = string;

export type JinkoFlightLeg = {
	/** Opaque id of this leg within its offer, numbered in travel order (`s1`, `s2`, …). Each item of a fare’s `slices` names the leg it describes by this id. */
	slice_id?: string | null;
	origin?: string | null;
	destination?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. The offset is a property of this leg/segment shape wherever it appears — a flight search, and an itinerary… */
	departure_datetime?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. The offset is a property of this leg/segment shape wherever it appears — a flight search, and an itinerary… */
	arrival_datetime?: string | null;
	duration_minutes?: number | null;
	airline?: string | null;
	airline_name?: string | null;
	stops?: number | null;
	/** Layover detail, one entry per stop, in travel order. Absent when the leg is non-stop (`stops: 0`) or when upstream detail is incomplete for any stop; `stops` still reports the connection count in that case. */
	stop_infos?: Array<JinkoStopInfo> | null;
	/** The flown segments of this leg, in travel order — one per aircraft. A non-stop leg has one. Read `operating_carrier` here to disclose codeshares. Absent when the provider returned no segment breakdown, in which case `stops` and `stop_infos` are all that is known about the leg. */
	segments?: Array<JinkoSegment> | null;
};

export type JinkoFlightOffer = {
	/** Identifier of this offer: `offer__` followed by 8 hex characters. Send it as `offer_token` to re-price the offer; it is also the prefix of each fare’s `trip_item_token`. */
	offer_id?: string | null;
	origin?: {
		/** City code of the requested origin: the code sent as `origin` when it was typed `city`, otherwise the city of that airport (`NYC` for JFK). Not the airport flown; read `outbound.origin` for that. An empty string when the platform cannot map the requested code to a city. */
		code?: string | null;
		name?: string | null;
	} | null;
	destination?: {
		/** City code of the requested destination, resolved as `origin.code` is. Not the airport flown; read `outbound.destination` for that. An empty string when the platform cannot map the requested code to a city. */
		code?: string | null;
		name?: string | null;
	} | null;
	is_round_trip?: boolean | null;
	total_duration_minutes?: number | null;
	outbound?: JinkoFlightLeg | null;
	inbound?: JinkoFlightLeg | null;
	/** Third and later legs of a multi-city itinerary, in travel order. Empty for one-way and round-trip offers. */
	additional_legs?: Array<JinkoFlightLeg> | null;
	fares?: Array<JinkoFare> | null;
};

/** What the platform would do, or did. `cancel` — refund the ticket under the fare rules, less the penalty. `void` — the ticket is inside its void window, so it is voided, penalty-free: the original charge is reversed in full, or, for a ticket that was exchanged, what the airline returns for the… */
export type JinkoFlightOperationKind = string;

/** One adult total fare for the supplied trip, including tax and excluding optional paid extras. Value 32000, USD, decimal_places 2 means USD 320.00. */
export type JinkoFlightPriceAdviceAmount = {
	/** Positive integer in currency minor units. */
	value?: number | null;
	currency?: string | null;
	decimal_places?: number | null;
};

export type JinkoFlightPriceAdviceContext = {
	origin?: string | null;
	destination?: string | null;
	departure_date?: string | null;
	trip_type?: string | null;
	/** The requested return date. Present on round-trip responses, absent on one-way responses. */
	return_date?: string | null;
	/** Actual number of flight connections, or null when the request omitted stops. */
	stops?: (number | JinkoJsonValue) | null;
	cabin_class?: string | null;
	current_price?: JinkoFlightPriceAdviceAmount | null;
	price_basis?: string | null;
	evaluated_at?: string | null;
	apex_days?: number | null;
};

export type JinkoFlightPriceAdviceExpectedFareRecommendationBasis = {
	policy?: string | null;
	price_label?: string | null;
	selected_horizon_days?: number | null;
	wait_direction?: string | null;
};

export type JinkoFlightPriceAdviceModalDirectionRecommendationBasis = {
	policy?: string | null;
	price_label?: string | null;
	selected_horizon_days?: number | null;
	wait_direction?: string | null;
};

export type JinkoFlightPriceAdvicePriceAssessmentRecommendationBasis = {
	policy?: string | null;
	price_label?: string | null;
	selected_horizon_days?: number | null;
	wait_direction?: number | null;
};

/** Price advice. Results may be available, partial, unavailable, or not ready; fixed 1-day and 3-day horizons are always present. */
export type JinkoFlightPriceAdviceResponse = {
	schema_version?: string | null;
	status?: string | null;
	reason?: (string | JinkoJsonValue) | null;
	summary?: string | null;
	context?: JinkoFlightPriceAdviceContext | null;
	price_assessment?:
		| (
				| {
						status?: string | null;
						reason_code?: number | null;
						label?: string | null;
						typical_price?: JinkoFlightPriceAdviceAmount | null;
						typical_range?: {
							low?: JinkoFlightPriceAdviceAmount | null;
							high?: JinkoFlightPriceAdviceAmount | null;
						} | null;
						percentile?: number | null;
						difference_pct?: number | null;
						comparison_basis?: string | null;
						evidence?: {
							artifact_id?: string | null;
							fit_window?: {
								start?: string | null;
								end_exclusive?: string | null;
							} | null;
							source_price_unit?: string | null;
							currency_mapping?: string | null;
							apex_band?: string | null;
							support?: {
								daily_units?: number | null;
								observation_days?: number | null;
								departure_dates?: number | null;
								flight_identities?: number | null;
							} | null;
							/** The band of stay lengths (days from departure_date to return_date) whose comparable round-trip fares were used. Present on round-trip responses, absent on one-way responses. */
							stay_band?: string | null;
						} | null;
				  }
				| {
						status?: string | null;
						reason_code?: string | null;
						label?: number | null;
						typical_price?: number | null;
						typical_range?: number | null;
						percentile?: number | null;
						difference_pct?: number | null;
						comparison_basis?: string | null;
						evidence?: number | null;
				  }
		  )
		| null;
	wait_assessment?:
		| (
				| {
						status?: string | null;
						reason_code?: number | null;
						horizons?: Array<{
							horizon_days?: number | null;
							status?: string | null;
							reason_code?: number | null;
							direction?: string | null;
							forecasted_price?: JinkoFlightPriceAdviceAmount | null;
							probabilities?: {
								increase?: number | null;
								decrease?: number | null;
								unchanged?: number | null;
							} | null;
						}> | null;
				  }
				| {
						status?: string | null;
						reason_code?: string | null;
						horizons?:
							| (
									| Array<
											| {
													horizon_days?: number | null;
													status?: string | null;
													reason_code?: number | null;
													direction?: string | null;
													forecasted_price?: JinkoFlightPriceAdviceAmount | null;
													probabilities?: {
														increase?: number | null;
														decrease?: number | null;
														unchanged?: number | null;
													} | null;
											  }
											| {
													horizon_days?: number | null;
													status?: string | null;
													reason_code?: string | null;
													direction?: number | null;
													forecasted_price?: number | null;
													probabilities?: {
														increase?: number | null;
														decrease?: number | null;
														unchanged?: number | null;
													} | null;
											  }
									  >
									| Array<
											| {
													horizon_days?: number | null;
													status?: string | null;
													reason_code?: string | null;
													direction?: number | null;
													forecasted_price?: number | null;
													probabilities?: {
														increase?: number | null;
														decrease?: number | null;
														unchanged?: number | null;
													} | null;
											  }
											| {
													horizon_days?: number | null;
													status?: string | null;
													reason_code?: number | null;
													direction?: string | null;
													forecasted_price?: JinkoFlightPriceAdviceAmount | null;
													probabilities?: {
														increase?: number | null;
														decrease?: number | null;
														unchanged?: number | null;
													} | null;
											  }
									  >
							  )
							| null;
				  }
				| {
						status?: string | null;
						reason_code?: string | null;
						horizons?: Array<{
							horizon_days?: number | null;
							status?: string | null;
							reason_code?: string | null;
							direction?: number | null;
							forecasted_price?: number | null;
							probabilities?: {
								increase?: number | null;
								decrease?: number | null;
								unchanged?: number | null;
							} | null;
						}> | null;
				  }
		  )
		| null;
	recommendation?:
		| (
				| {
						action?: string | null;
						basis?:
							| (
									| JinkoFlightPriceAdviceExpectedFareRecommendationBasis
									| JinkoFlightPriceAdviceModalDirectionRecommendationBasis
									| JinkoFlightPriceAdvicePriceAssessmentRecommendationBasis
							  )
							| null;
						summary?: string | null;
				  }
				| {
						action?: string | null;
						basis?:
							| (
									| JinkoFlightPriceAdviceExpectedFareRecommendationBasis
									| JinkoFlightPriceAdviceModalDirectionRecommendationBasis
									| JinkoFlightPriceAdvicePriceAssessmentRecommendationBasis
									| number
									| null
							  )
							| null;
						summary?: string | null;
				  }
		  )
		| null;
	live_quotes_used?: boolean | null;
};

export type JinkoFlightRefundCommitResponse = {
	/** The operation this call started ("svc_…"). Poll it with POST /v1/flight_refund_status; it is the only handle that reports how the airline call and the refund ended. */
	operation?: string | null;
	state?: JinkoServicingState | null;
	/** Why the operation is parked, when `state` is `attention_required`. On a commit that is `manual_required`: you sent `manual_ok: true`, a Jinko agent now has it, and nothing has been sent to the airline. Not a failure — poll the operation. */
	reason?: string | null;
};

export type JinkoFlightRefundPreviewResponse = {
	/** Separate seat refunds, not part of the quoted fare refund. A non-refundable paid seat reads `not_refunded` unless a refund is later reported, when it reads `refunded`. A carrier-settled paid seat reads `pending_airline_refund` and is refunded once the airline refunds Jinko. */
	seat_refunds?: Array<JinkoSeatRefund> | null;
	/** This quote. Pass it as `quote_id` to POST /v1/flight_refund_commit — it binds the commit to the figures below. Opaque; the format may evolve. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	quote?: string | null;
	/** Lifecycle of the QUOTE, not of a refund — nothing has been refunded or voided by this call. `completed` means the figures are final until `expires_at`. */
	state?: string | null;
	/** Whether a commit against this quote would be accepted as it stands. A MANUAL_REQUIRED quote is never commitable and is still SUBMITTABLE: send the commit with `manual_ok: true` to hand it to a Jinko agent. Otherwise, when false, `not_commitable_reason` says why and committing is pointless. */
	commitable?: boolean | null;
	support_level?: JinkoFlightServicingSupportLevel | null;
	/** Why a person has to act, in words the customer can be shown. Present with `support_level: MANUAL_REQUIRED`. Where the reason would be the supplier’s own words, it reads “This request needs manual handling by Jinko support.” */
	manual_reason?: string | null;
	operation_kind?: (JinkoFlightOperationKind & JinkoJsonValue) | null;
	/** How the refund is settled. `sell_minus_penalty` — what the customer paid for this ticket, less the penalty (a cancellation). `original_charge` — the whole charge is reversed, penalty-free (a void). `supplier_refund` — the ticket was exchanged, and the refund is what the airline refunds for the… */
	settlement_basis?: string | null;
	/** When this quote stops binding. Committing after it answers 409 `QUOTE_EXPIRED`; take a fresh quote and show the customer the new figure before committing again. */
	expires_at?: string | null;
	/** The booked item this quote covers — the `booked_item_id` get_booking returns. A booking holding several items is quoted and refunded one item at a time; within an item, every ticket issued for it is covered together. */
	booked_item_id?: string | null;
	/** Deprecated: use `booked_item_id` instead. Same value. */
	item?: string | null;
	/** THE CUSTOMER FIGURE: what would go back to the payment method, on the basis named in `basis` — what they paid less the penalty, or the entire charge on a void. Show this one. Absent is not zero: a quote whose penalty is unknown carries no refund figure at all. */
	refund?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** How the figure was computed. `sell_minus_penalty` — what the customer paid for this item, less the penalty. `original_charge` — the entire charge is reversed, penalty-free (a void). `supplier_refund` — the ticket was exchanged, and the figure is what the airline refunds for the ticket now held,… */
		basis?: string | null;
	} | null;
	/** What the customer would forfeit, in the currency they were charged. Zero on a void. May be omitted when unknown; absent is not zero. Read `fee_known` before showing it — false means UNKNOWN, not free. */
	penalty?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** false means the penalty could not be established — UNKNOWN, not zero. Render it as "we will confirm the fee", never as free cancellation, and expect the final figure on the operation status. */
		fee_known?: boolean | null;
		/** How the supplier itemises the penalty, in the same currency: the airline’s cancellation fee, the taxes it does not give back, and the fare of flights already flown. Present when the supplier states at least one of them; a member the supplier does not state is absent, and a stated zero is a zero.… */
		breakdown?: {
			airline_fee?: (JinkoMoneyValue & JinkoJsonValue) | null;
			non_refundable_taxes?: (JinkoMoneyValue & JinkoJsonValue) | null;
			used_fare?: (JinkoMoneyValue & JinkoJsonValue) | null;
		} | null;
	} | null;
	/** Every document this operation covers, each of them active right now. Ticket subsets are not offered: the operation takes the whole item. */
	documents?: Array<JinkoFlightDocument> | null;
	/** Whether the ancillaries bought with this ticket come back with it. `false` when any document is an EMD — the platform cannot refund or void one, so that value has to be recovered by a person, and the quote is MANUAL_REQUIRED. Tell the customer before they commit, not after. */
	ancillary_recoverable?: boolean | null;
	/** Why `commitable` is false. Today: `manual_required` (a Jinko agent has to act — resubmit with `manual_ok: true`; `manual_reason` says why), `penalty_exceeds_sell` (the penalty is at least what the customer paid), `multi_currency_basis` (the airline prices the refund in a currency the customer… */
	not_commitable_reason?: string | null;
};

export type JinkoFlightRefundStatusResponse = {
	operation?: string | null;
	state?: JinkoServicingState | null;
	/** With `state: attention_required`, why the operation is stalled: the value names what Jinko has to resolve, and needs nothing from the caller. With `state: failed`, why it ended: `provider_refused` (the supplier refused before changing anything), `provider_did_not_apply` (the supplier’s record… */
	reason?: string | null;
	/** A sentence about why a failed operation ended, where there is one: what the supplier’s refusal means, or that its price changed after the quote. Present only with `state: failed`; it never states the supplier’s figures. */
	message?: string | null;
	/** When a parked operation stops waiting for Jinko and is settled or failed. Present with `state: attention_required`; it is how long "keep polling" lasts. */
	park_deadline?: string | null;
	/** When the platform next drives this operation by itself. Informational — polling sooner does not make it run sooner. */
	next_run_at?: string | null;
	/** The airline's record. It can show the tickets refunded while the money is still moving — that is the normal middle of a refund, not a discrepancy. */
	provider?: {
		/** The supplier's own view of the booking: `confirmed` (still standing), `cancelled`, or `pending` (the supplier has not settled it yet). */
		state?: string | null;
		references?: {
			/** The reference the supplier issued for the cancellation or refund itself, for example the ticket number a void settles or the supplier’s refund id. It is never the supplier’s identifier for the booking, and is absent when the supplier issued none. */
			cancellation_reference?: string | null;
		} | null;
		/** What each document the operation covers was last observed to be. Absent until the first probe. This is the proof of what happened: an operation has done its work when every document it covers has reached a terminal state, not when a refund record appears. */
		documents?: Array<JinkoFlightDocument> | null;
	} | null;
	/** The refund and where it has got to. Read `vehicle_state` before telling a customer they have been refunded. */
	money?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** Which way the money moves. `refund` on a cancellation. */
		direction?: string | null;
		/** How far the money itself has got, independently of the supplier: `reserved` (earmarked, nothing sent), `refund_pending` (submitted to the payment provider), `payout_initiated` and `payout_settled` (paid out to a third party), `paid` (it has reached the customer), `released` (earmark dropped,… */
		vehicle_state?: string | null;
		/** Deprecated. An internal payment reference. */
		stripe_reference?: string | null;
	} | null;
	operation_kind?: (JinkoFlightOperationKind & JinkoJsonValue) | null;
};

export type JinkoFlightScheduleResponse = {
	/** The page of observed trips. Empty when nothing matches. */
	trips?: Array<JinkoScheduleTrip> | null;
	/** Trips matching the whole request across all pages. A lower bound when `truncated` is true. */
	total?: number | null;
	/** True when an airport pair held more trips than one catalog read covers. Narrow by `cabin_class`, `max_stops` or a single airport to see the rest. */
	truncated?: boolean | null;
	pagination?: {
		/** Send back as `page_token` for the next page; empty on the last page. A page may hold fewer trips than `limit` — only an empty token ends the result. */
		next_page_token?: string | null;
	} | null;
};

export type JinkoFlightSearchResponse = {
	offers?: Array<JinkoFlightOffer> | null;
	/** Price-check mode only (request carried `offer_token`): true when `offers[0]` has the same flights and cabin as the cached offer. When false, the cached offer was not found and any `offers` are other flights. Absent in search mode. */
	exact_match_found?: boolean | null;
	/** Search mode only, and only when `offers` is empty. Absent when offers were found. `no_matches` means the search completed and no offer matched: `empty_reason` says why and `instruction`, which matches it, says what to do next. `timed_out` means the request set `max_wait_seconds` and no offer had… */
	result?: string | null;
	empty_reason?: (JinkoFlightEmptyReason & JinkoJsonValue) | null;
	/** Present with `result`: what to tell the user or do next. With `no_matches` it matches `empty_reason`: it names the price cap and the cheapest offer found, the filters sent, or the reason no date or filter change will help. With `timed_out` it asks to search again with a higher… */
	instruction?: string | null;
	/** Search mode only. Present when the search did not run exactly as the request was written, with offers or without them (`no_matches`); absent when it did. Each item names the request field to change. Nothing has to be done for the offers returned: they are the answer to the corrected search. */
	warnings?: Array<JinkoFlightSearchWarning> | null;
};

/** A notice about how a live search ran: the search answered, but not exactly as the request was written. Change `field` as `message` says and the notice goes away. */
export type JinkoFlightSearchWarning = {
	/** Stable identifier of the notice. `location_corrected`: a route code would have been searched as an airport where no flight can be found, so it was searched where its flights are. A city code sent as an airport (`PAR` with `origin_type: "airport"`) is searched as the city; a city code whose own… */
	code?: string | null;
	/** The request field to change: `origin_type` / `destination_type` when the code was searched as its city, `origin` / `destination` when another code was searched in its place. */
	field?: string | null;
	/** What was searched and what to send instead, for the developer or the agent. */
	message?: string | null;
};

/** How this refund would be carried out. `AUTO` — the platform refunds the ticket end to end under the fare rules. `AUTO_VOID` — the ticket is still inside the airline's void window, so the platform voids it and the ENTIRE charge is reversed, penalty-free; there is no supplier figure to report on a… */
export type JinkoFlightServicingSupportLevel = string;

export type JinkoGetBookingAncillariesResponse = {
	booking_ref?: string | null;
	items?: Array<JinkoBookingAncillariesItem> | null;
	/** What is bought after ticketing is non-refundable. Special meal and assistance requests are free. */
	refund_policy?: string | null;
};

export type JinkoGetBookingResponse = {
	booking?: JinkoBooking | null;
};

export type JinkoGetTripResponse = {
	/** Link to a page where the traveller picks seats on a visual seat map. Present only when a flight item has a seat-map session. Expires; read the trip again for a fresh link. */
	seat_map_url?: string | null;
	payment_attempt?: JinkoPaymentAttemptOutcome | null;
	trip_id?: string | null;
	/** Where the trip is in its lifecycle, as one value for the whole trip. The booking’s progress after payment is `booking_state` (GET /v1/trip/{trip_id}); the four booking values below (`fulfilling`, `fulfilled`, `partially_fulfilled`, `failed`) are deprecated in favour of it and still sent.… */
	status?: string | null;
	travelers?: Array<JinkoTripTraveler> | null;
	contact?: {
		email?: string | null;
		phone?: string | null;
		title?: string | null;
	} | null;
	hotel_room_guests?: JinkoHotelRoomGuests | null;
	items?: Array<JinkoTripItem> | null;
	total_amount?: (JinkoMoney & JinkoJsonValue) | null;
	total_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Latest pricing attempt. POST /v1/trip does not start pricing; POST /v1/checkout starts it and waits for success or failure. Reading the trip does not trigger pricing. A failed quote has no payable price. */
	quote?: {
		/** The quote’s id: pass it as `quote_id` to the typed agent payment, or to the MCP `submit_agent_payment`, to pay exactly this quote. A `partial` quote cannot be paid: replace or remove the items with `quote_status: failed` and check out again. */
		quote_id?: string | null;
		/** Deprecated: use `quote_id` instead. The same quote as an integer. */
		quoted_cart_id?: number | null;
		/** Where pricing stands. `pending` or `in_progress`: pricing is running. `completed`: every item is priced. `partial`: some items are priced and others are not — each item’s `quote_status` says which, and the trip cannot be paid until those items are replaced or removed. `failed`: nothing could be… */
		status?: string | null;
		/** The payment deadline of a successfully priced quote, unless `payment_stays_open` is true. Absent on a failed quote; a failed pricing attempt does not establish a payable price. */
		expires_at?: string | null;
		/** True when a payment of any type is still taken after `expires_at`, because the price and the product are checked after payment. */
		payment_stays_open?: boolean | null;
		/** Known reason pricing failed. Present only on a failed quote with a classified failure. For offer_expired or offer_unavailable, search again and replace the unavailable item before checkout. provider_error is an upstream technical pricing failure: retry checkout once; if it still fails, choose… */
		failure_reason?: string | null;
		/** Safe explanation of a failed pricing attempt, when available. Use failure_reason for programmatic handling; the wording can change. Where the explanation would carry the supplier’s own words, it reads “The booking could not be completed. Contact Jinko support.” */
		failure_message?: string | null;
		/** Present when the latest priced quote can no longer be paid. Known values: `travelers_changed`, the trip's travelers changed after it was priced; `items_changed`, an item was added to the trip or removed from it after it was priced. Treat any other value the same way: the quote is not payable.… */
		invalid_reason?: string | null;
	} | null;
	fulfillment?: {
		/** Deprecated: use `booking_ref` instead. An internal number for the booking. */
		fulfillment_cart_id?: number | null;
		/** Progress of the booking that started when payment was submitted, in detail; `booking_state` is its summary. `awaiting_payment`: waiting for the payment to be confirmed. `processing`: booking with the suppliers. Outcomes: `completed` (every item booked; trip `fulfilled`), `partial` (some items… */
		status?: string | null;
		phase?: string | null;
		/** Classified reason for a failed fulfillment, when available. */
		failure_reason?: string | null;
		price_change?: JinkoBookingPriceChange | null;
		/** Scheduled fulfillment time (RFC 3339), when available. */
		scheduled_at?: string | null;
	} | null;
	/** The booking’s progress once payment has started; absent before. `awaiting_payment`: waiting for the payment to be confirmed. `processing`: booking with the suppliers. Then one outcome: `completed` (every item booked), `partial` (some items booked), `failed` (nothing booked) or `cancelled`.… */
	booking_state?: string | null;
	/** The Jinko booking reference for this trip — the value `POST /v1/get_booking`, cancel, refund and exchange take as `booking_ref`, and the `booking_ref` every webhook event carries. Present as soon as booking has been scheduled for the trip, which can be before payment completes (a hosted checkout… */
	booking_ref?: string | null;
	/** One entry per item with a booking reference, including items whose booking was attempted and failed. The supplier confirmation can be empty on failed items; the Jinko reference is the trip-level `booking_ref`. */
	bookings?: Array<JinkoBookingRef> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type JinkoHealthResponse = {
	status?: string | null;
	service?: string | null;
	version?: string | null;
};

/** A hotel and its available rooms. Until v0.2.0 this schema declared `images`, `thumbnail_url` and `country_code`, none of which hotel search has ever sent; the real names are `main_photo`, `thumbnail` and `country`. */
export type JinkoHotel = {
	/** Opaque hotel identifier. Pass it to hotel_details, hotel_reviews and `hotel_ids` exactly as received; do not parse or build it. The value a hotel is known by can change between contract versions, so read it from a fresh hotel_search rather than keeping it. */
	hotel_id?: string | null;
	/** Deprecated: use `hotel_id` (search) or `id` (details, reviews). The hotel's identifier behind a source prefix, as earlier contract versions returned it; hotel_details and hotel_reviews still accept it. Pass it back exactly as received; do not parse or build it. */
	hotel_ref?: string | null;
	name?: string | null;
	address?: string | null;
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code, LOWER case as the platform sends it. */
	country?: string | null;
	star_rating?: number | null;
	/** The provider's own category wording, which `star_rating` cannot express. Free text. */
	category?: string | null;
	lodging_type?: string | null;
	/** Guest score out of 10. */
	rating?: number | null;
	/** Number of guest reviews behind `rating`. */
	review_count?: number | null;
	/** Full-size hero image URL. */
	main_photo?: string | null;
	/** Small preview image URL. */
	thumbnail?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	/** Straight-line distance from the search center, in kilometers. */
	distance_km?: number | null;
	/** How well the hotel fits `intent.user_intent`, from 0 to 1, present when the intent re-ranked the results, which are then ordered by it. Without an intent the results keep the order `sort_by` names. Not a guest rating. */
	recommendation_score?: number | null;
	rooms?: Array<JinkoHotelRoom> | null;
	/** Bookable whole-stay offers. Choose one and add its `trip_item_token` to the trip exactly once. */
	offers?: Array<JinkoHotelOffer> | null;
};

export type JinkoHotelAiSearchAnswer = {
	/** The conversation; send it with the next message to continue. */
	context_id?: string | null;
	task_id?: string | null;
	/** `working`: the search is still running, read the task again. `input_required`: the message asks a question; answer it in the same conversation. `completed`: the hotels are in the answer. `failed`: see `error`. `canceled`: a later message or a cancel replaced it. */
	status?: string | null;
	/** The reply to show the traveller. */
	message?: string | null;
	/** What the reply asks for, when `status` is `input_required`. */
	question?: string | null;
	/** The search the request was understood as, in the `hotel_search` request fields, plus `board_types` and `refundable_only` for the rate filters applied to the results. */
	criteria?: Record<string, JinkoJsonValue | null> | null;
	/** Assumptions and adjustments made while understanding the request. */
	notes?: Array<Record<string, JinkoJsonValue | null>> | null;
	hotels?: Array<JinkoHotelAiSearchHotel> | null;
	/** More hotels are available; ask for more in the same conversation. */
	has_more?: boolean | null;
	/** The hotels are a 1-night reference search shown while the check-out date is asked. */
	reference?: boolean | null;
	/** Why the task failed, when `status` is `failed`. */
	error?: {
		code?: string | null;
		message?: string | null;
	} | null;
	/** The task that replaced this one, when `status` is `canceled`. */
	superseded_by?: string | null;
	charge?: JinkoHotelAiSearchCharge | null;
};

/** What a turn was charged to the organization's balance, once the turn has ended (`completed`, `input_required`, `failed` or `canceled`); every amount is 0 when the turn cost nothing. Absent while the task is `working`. Carried on JSON answers only: an event stream does not carry it, so read it… */
export type JinkoHotelAiSearchCharge = {
	/** The message of the conversation this charge is for, from 1: the first message is 1 and each next message adds 1, whether it answers a question or asks for something new. */
	turn?: number | null;
	/** The language-model part of the charge, in USD. */
	llm_usd?: number | null;
	/** The hotel search part of the charge, in USD. */
	api_usd?: number | null;
	/** `llm_usd` + `api_usd`. */
	total_usd?: number | null;
	currency?: string | null;
};

/** A hotel of an AI search answer: the `hotel_search` hotel with its rooms and offers, and how well it fits the request. */
export type JinkoHotelAiSearchHotel = JinkoHotel & {
	/** How well the hotel fits the request, 0–100. The hotels come best first. Relative to this search, not comparable across searches. Absent on some hotels. */
	match_score?: number | null;
};

export type JinkoHotelBed = {
	bed_type?: string | null;
	count?: number | null;
};

/** One room of a hotel item — the single room a one-room item books, or one slot of a room-bundle rate — with the party it was priced for (`occupancy`) and its display and policy details. The containing item owns the customer-facing total; supplier net, suggested retail, commission and room-local… */
export type JinkoHotelBundleRoom = {
	/** Stable one-based room slot within this bundle. */
	occupancy_number?: number | null;
	room_id?: string | null;
	/** Supplier room id this room maps to. A 64-bit integer: values exceed the 32-bit range (above 2,147,483,647), so read it into a 64-bit or arbitrary-precision type. */
	mapped_room_id?: number | null;
	room_name?: string | null;
	rate_id?: string | null;
	occupancy?: JinkoOccupancy | null;
	board_type?: string | null;
	board_name?: string | null;
	max_occupancy?: number | null;
	taxes_and_fees?: Array<JinkoTaxLine> | null;
	policies?: Array<JinkoHotelBundleRoomPolicy> | null;
	is_refundable?: boolean | null;
	cancellation_policy?: Array<JinkoCancellationStep> | null;
	free_cancellation_until?: string | null;
	/** How the rate can be settled. Each value appears at most once. */
	payment_types?: Array<JinkoHotelPaymentType> | null;
	remarks?: string | null;
};

export type JinkoHotelBundleRoomPolicy = {
	type?: string | null;
	description?: string | null;
	/** Deprecated: use `fee_amount_money` instead. Customer policy fee in MAJOR units of `fee_currency`. */
	fee_amount?: number | null;
	/** Deprecated: use `fee_amount_money` instead. The currency of `fee_amount`. */
	fee_currency?: string | null;
	fee_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
};

export type JinkoHotelCancelCommitResponse = {
	/** The cancellation this call started ("svc_…"). Poll it with POST /v1/hotel_cancel_status; it is the only handle that reports how the supplier call and the refund ended. */
	operation?: string | null;
	state?: JinkoServicingState | null;
};

export type JinkoHotelCancelPreviewResponse = {
	/** This quote. Pass it as `quote_id` to POST /v1/hotel_cancel_commit — it binds the commit to the figures below. Opaque; the format may evolve. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. Same value. */
	quote?: string | null;
	/** Lifecycle of the QUOTE, not of a cancellation — nothing has been cancelled by this call. `completed` means the figures are final until `expires_at`. */
	state?: string | null;
	/** Whether a commit against this quote would be accepted right now. When false, `not_commitable_reason` says why and committing is pointless. */
	commitable?: boolean | null;
	support_level?: JinkoServicingSupportLevel | null;
	/** Why a person has to act, in words the customer can be shown. Present with `support_level: MANUAL_REQUIRED`. Where the reason would be the supplier’s own words, it reads “This request needs manual handling by Jinko support.” `not_commitable_reason` is the code to branch on; this is the sentence… */
	manual_reason?: string | null;
	/** When this quote stops binding. Committing after it answers 409 `QUOTE_EXPIRED`; take a fresh quote and show the customer the new figure before committing again. */
	expires_at?: string | null;
	/** The booked item this quote would cancel — the `booked_item_id` get_booking returns. A booking holding several items is quoted and cancelled one item at a time. */
	booked_item_id?: string | null;
	/** Deprecated: use `booked_item_id` instead. Same value. */
	item?: string | null;
	/** THE CUSTOMER FIGURE: what would go back to the payment method, on the basis named in `basis`. Show this one. Absent is not zero. */
	refund?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** How the figure was computed. `sell_minus_penalty` — what the customer paid for this item, less the penalty. `original_charge` — the entire charge is reversed, penalty-free (a void). `supplier_refund` — the ticket was exchanged, and the figure is what the airline refunds for the ticket now held,… */
		basis?: string | null;
	} | null;
	/** What the customer would forfeit. When unknown, the amount is omitted; a fee_known: false marker may remain. Absent is not zero. Read `fee_known` before showing it. */
	penalty?:
		| (
				| {
						/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
						amount?: number | null;
						/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
						value?: number | null;
						/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
						currency?: string | null;
						/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
						decimal_places?: number | null;
						/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
						display?: string | null;
						amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
						/** false means the penalty could not be established — UNKNOWN, not zero. Render it as "we will confirm the fee", never as free cancellation, and expect the final figure on the operation status. */
						fee_known?: boolean | null;
				  }
				| {
						fee_known?: boolean | null;
				  }
		  )
		| null;
	/** The supplier's cancellation policy as it stands, for explaining the figures to the customer. */
	policy?: {
		/** The last instant at which cancelling costs nothing. `null` means there is no free window — either the booking never had one or it has passed. */
		free_cancel_until?: string | null;
		is_refundable_now?: boolean | null;
		/** The supplier's policy steps in time order. Informational: the figure that binds is `penalty`, computed for right now. */
		tiers?: Array<{
			/** When this step starts applying. */
			from?: string | null;
			amount?: JinkoMoney | null;
			/** The share of the paid price withheld from `from` onwards, when the supplier states the step as a proportion rather than a sum. A step carries `amount` or `fraction`, not both. */
			fraction?: number | null;
		}> | null;
	} | null;
	/** Why `commitable` is false. Today: `penalty_exceeds_sell` (the penalty is at least what the customer paid), `multi_currency_basis` (the supplier prices the fee in a currency the customer was not charged in, so no single refund figure exists). A fee the supplier’s policy does not establish… */
	not_commitable_reason?: string | null;
};

export type JinkoHotelCancelStatusResponse = {
	operation?: string | null;
	state?: JinkoServicingState | null;
	/** With `state: attention_required`, why the operation is stalled: the value names what Jinko has to resolve, and needs nothing from the caller. With `state: failed`, why it ended: `provider_refused` (the supplier refused before changing anything), `provider_did_not_apply` (the supplier’s record… */
	reason?: string | null;
	/** A sentence about why a failed operation ended, where there is one: what the supplier’s refusal means, or that its price changed after the quote. Present only with `state: failed`; it never states the supplier’s figures. */
	message?: string | null;
	/** When a parked operation stops waiting for Jinko and is settled or failed. Present with `state: attention_required`; it is how long "keep polling" lasts. */
	park_deadline?: string | null;
	/** When the platform next drives this operation by itself. Informational — polling sooner does not make it run sooner. */
	next_run_at?: string | null;
	/** The supplier's record. It can say `cancelled` while the money is still moving — that is the normal middle of a cancellation, not a discrepancy. */
	provider?: {
		/** The supplier's own view of the booking: `confirmed` (still standing), `cancelled`, or `pending` (the supplier has not settled it yet). */
		state?: string | null;
		references?: {
			/** The reference the supplier issued for the cancellation or refund itself, for example the ticket number a void settles or the supplier’s refund id. It is never the supplier’s identifier for the booking, and is absent when the supplier issued none. */
			cancellation_reference?: string | null;
		} | null;
	} | null;
	/** The refund and where it has got to. Read `vehicle_state` before telling a customer they have been refunded. */
	money?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		/** Which way the money moves. `refund` on a cancellation. */
		direction?: string | null;
		/** How far the money itself has got, independently of the supplier: `reserved` (earmarked, nothing sent), `refund_pending` (submitted to the payment provider), `payout_initiated` and `payout_settled` (paid out to a third party), `paid` (it has reached the customer), `released` (earmark dropped,… */
		vehicle_state?: string | null;
		/** Deprecated. An internal payment reference. */
		stripe_reference?: string | null;
	} | null;
};

export type JinkoHotelDetailsResponse = {
	hotel?: {
		/** Opaque hotel identifier, the value hotel_search returns as `hotel_id`. Pass it back exactly as received; do not parse or build it. */
		id?: string | null;
		/** Deprecated: use `hotel_id` (search) or `id` (details, reviews). The hotel's identifier behind a source prefix, as earlier contract versions returned it; hotel_details and hotel_reviews still accept it. Pass it back exactly as received; do not parse or build it. */
		hotel_ref?: string | null;
		name?: string | null;
		description?: string | null;
		star_rating?: number | null;
		/** Guest score out of 10. */
		rating?: number | null;
		/** Number of guest reviews behind `rating`. */
		review_count?: number | null;
		/** Whether the property accepts children. Absent when the property does not say; `false` is a stated no. */
		child_allowed?: boolean | null;
		/** Whether the property accepts pets. Absent when the property does not say; `false` is a stated no. */
		pets_allowed?: boolean | null;
		address?: string | null;
		city?: string | null;
		country_code?: string | null;
		coordinates?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		images?: Array<string> | null;
		facilities?: Array<string> | null;
		/** Facilities as dictionary entries: `id` is the Jinko facility dictionary id (the value `facility_ids` accepts on hotel_search), `label` the English label. Facilities without a dictionary id appear in `facilities` only. */
		facility_items?: Array<{
			/** Stable numeric id. */
			id?: number | null;
			/** English label. */
			label?: string | null;
		}> | null;
		policies?: Array<JinkoHotelPolicy> | null;
		check_in_time?: string | null;
		check_out_time?: string | null;
	} | null;
	/** Room-level metadata for this property. These are DESCRIPTIVE only and carry no price — `room_id` correlates them to the priced rooms in a hotel_search response. */
	rooms?: Array<JinkoHotelDetailsRoom> | null;
};

export type JinkoHotelDetailsRoom = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	amenities?: Array<string> | null;
	/** Room amenities with a stable amenity id. Room amenity ids are a separate list from the facility dictionary. */
	amenity_items?: Array<{
		/** Stable numeric id. */
		id?: number | null;
		/** English label. */
		label?: string | null;
	}> | null;
	bed_types?: Array<string> | null;
	/** How many the room sleeps, from the property’s own room metadata. Same field as on hotel_search and on a hotel trip item. */
	room_capacity?: number | null;
	/** Deprecated: use `room_capacity` (same value). */
	max_occupancy?: number | null;
	/** Maximum number of adults the room accepts. */
	max_adults?: number | null;
	/** Maximum number of children the room accepts; 0 means the room does not take children. */
	max_children?: number | null;
	size_sqm?: number | null;
	views?: Array<string> | null;
	images?: Array<string> | null;
};

export type JinkoHotelOffer = {
	/** Deprecated: use `trip_item_token` instead. Same value. */
	offer_id?: string | null;
	board_type?: string | null;
	board_name?: string | null;
	/** Deprecated: use `total_amount_money` instead. Price for the whole stay in `currency`, in MAJOR units at the currency’s own precision. */
	total_amount?: number | null;
	/** Deprecated: use `total_amount_money` instead. The rate total as a string ready to show: the ISO 4217 code, a space, then `total_amount` at the currency’s ISO digits, e.g. "EUR 606.13". */
	total_amount_display?: string | null;
	/** Deprecated: use `total_amount_money` instead. The currency of `total_amount`. */
	currency?: string | null;
	total_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	is_refundable?: boolean | null;
	/** Last instant the stay can be cancelled at no charge. RFC 3339 with the supplier’s declared UTC offset. Absent when the supplier declared no timezone — the platform never invents an offset, so a deadline it cannot place on the clock is withheld rather than published ambiguously — and absent when… */
	free_cancellation_until?: string | null;
	/** The full penalty ladder, chronological. Absent when the provider published none — which is not a statement that cancelling is free. */
	cancellation_schedule?: Array<JinkoCancellationStep> | null;
	taxes_breakdown?: Array<JinkoTaxLine> | null;
	/** How the rate can be settled. Each value appears at most once. */
	payment_types?: Array<JinkoHotelPaymentType> | null;
	promotions?: Array<JinkoHotelOfferPromotion> | null;
	/** The token `trip(add_item)` takes as `trip_item_token`. Add it once even when `room_rates` contains several occupancies. */
	trip_item_token?: string | null;
	/** One entry per requested occupancy. One occupancy means one room; multiple occupancies mean a multi-room offer. */
	room_rates?: Array<JinkoHotelRoomRate> | null;
};

/** A provider promotion applied to the offer, as it is to be shown to the guest: its name and the remark that goes with it. */
export type JinkoHotelOfferPromotion = {
	name?: string | null;
	remark?: string | null;
};

/** How the rate can be settled. `pay_now` — paid when the booking is made. `pay_at_property` — paid to the hotel at the property. `deposit` — a deposit is taken. */
export type JinkoHotelPaymentType = string;

export type JinkoHotelPolicy = {
	name?: string | null;
	description?: string | null;
	policy_type?: string | null;
	/** Whether this policy says the property accepts children. Absent when it does not say. */
	child_allowed?: boolean | null;
	/** Whether this policy says the property accepts pets. Absent when it does not say. */
	pets_allowed?: boolean | null;
};

/** Deprecated compatibility shape under `rooms[].rates[]`. Current canonical `offers[]` does not return `booking_scope`, `num_rooms`, or `rooms`; use `room_rates[]` instead. */
export type JinkoHotelRate = {
	/** Legacy rooms[].rates[] compatibility token. New integrations use the hotel-level `offers[].trip_item_token`; add that token to the trip exactly once. */
	offer_id?: string | null;
	board_type?: string | null;
	board_name?: string | null;
	/** Deprecated: use `total_amount_money` instead. Price for the whole stay in `currency`, in MAJOR units at the currency’s own precision. */
	total_amount?: number | null;
	/** Deprecated: use `total_amount_money` instead. The rate total as a string ready to show: the ISO 4217 code, a space, then `total_amount` at the currency’s ISO digits, e.g. "EUR 606.13". */
	total_amount_display?: string | null;
	/** Deprecated: use `total_amount_money` instead. The currency of `total_amount`. */
	currency?: string | null;
	total_amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	is_refundable?: boolean | null;
	/** Last instant the stay can be cancelled at no charge. RFC 3339 with the supplier’s declared UTC offset. Absent when the supplier declared no timezone — the platform never invents an offset, so a deadline it cannot place on the clock is withheld rather than published ambiguously — and absent when… */
	free_cancellation_until?: string | null;
	/** The full penalty ladder, chronological. Absent when the provider published none — which is not a statement that cancelling is free. */
	cancellation_schedule?: Array<JinkoCancellationStep> | null;
	/** Taxes and fees on this rate. ALWAYS present, so an empty array means "no tax is known" and can be shown as such; check `included` per line before adding anything to `total_amount_money`. */
	taxes_breakdown?: Array<JinkoTaxLine> | null;
	/** How the rate can be settled. Each value appears at most once. */
	payment_types?: Array<JinkoHotelPaymentType> | null;
	promotions?: Array<JinkoHotelRatePromotion> | null;
	/** LEGACY-ONLY compatibility metadata. Current canonical `offers[]` never returns `booking_scope`; use `room_rates.length` to determine how many rooms an offer covers. */
	booking_scope?: string | null;
	/** LEGACY-ONLY compatibility metadata. Current canonical `offers[]` represents room count through `room_rates.length` and never returns `num_rooms`. */
	num_rooms?: number | null;
	/** LEGACY-ONLY compatibility room details. Current canonical `offers[]` returns `room_rates[]` and never returns this `rooms` field. */
	rooms?: Array<JinkoHotelBundleRoom> | null;
};

export type JinkoHotelRatePromotion = {
	code?: string | null;
	name?: string | null;
	remark?: string | null;
};

export type JinkoHotelReviewsResponse = {
	/** The hotel the reviews are about. */
	hotel?: {
		/** Opaque hotel identifier, the value hotel_search returns as `hotel_id` and hotel_details as `id`. Pass it back exactly as received; do not parse or build it. */
		id?: string | null;
		/** Deprecated: use `hotel_id` (search) or `id` (details, reviews). The hotel's identifier behind a source prefix, as earlier contract versions returned it; hotel_details and hotel_reviews still accept it. Pass it back exactly as received; do not parse or build it. */
		hotel_ref?: string | null;
		/** Hotel name. */
		name?: string | null;
		/** Guest score out of 10. */
		rating?: number | null;
		/** Number of guest reviews behind `rating`. */
		review_count?: number | null;
	} | null;
	/** Summary of what guests say. Null when the hotel has no review summary. */
	summary?: {
		/** What guests praise, as short phrases. */
		pros?: Array<string> | null;
		/** What guests criticise, as short phrases. */
		cons?: Array<string> | null;
		/** Score per category, such as cleanliness, location or staff. */
		categories?: Array<{
			/** Category name. */
			name?: string | null;
			/** Category score out of 10. */
			rating?: number | null;
			/** What guests say about this category. */
			description?: string | null;
		}> | null;
		/** When the summary was last updated (RFC 3339). Absent when unknown. */
		updated_at?: string | null;
	} | null;
	/** One page of individual reviews, newest first. Empty when the hotel has no reviews or the page starts past the last one. */
	reviews?: Array<{
		/** Review id. */
		id?: string | null;
		/** Review title. */
		headline?: string | null;
		/** This reviewer's score out of 10. */
		score?: number | null;
		/** What this reviewer liked, as they wrote it. */
		pros?: string | null;
		/** What this reviewer disliked, as they wrote it. */
		cons?: string | null;
		/** Review date, `YYYY-MM-DD`. Absent when unknown. */
		date?: string | null;
		/** Language code of the review. */
		language?: string | null;
		/** The reviewer's display name. */
		reviewer_name?: string | null;
	}> | null;
	/** Where this page sits among the hotel's reviews. */
	page?: {
		/** Reviews requested per page. */
		limit?: number | null;
		/** Reviews skipped before this page. */
		offset?: number | null;
		/** Total reviews available for this hotel, when known. */
		total_count?: number | null;
	} | null;
};

export type JinkoHotelRoom = {
	room_id?: string | null;
	room_name?: string | null;
	/** Free-text room description, when the provider supplied one. */
	description?: string | null;
	/** The occupancy these rates were priced for — an echo of what you searched, not a property of the room. Pricing a different party size means searching again. */
	requested_occupancy?: number | null;
	/** How many the room sleeps, from the provider’s content catalogue. Absent when the catalogue carries no figure — absent means unknown, never zero. Same field as on hotel_details and on a hotel trip item. */
	room_capacity?: number | null;
	/** Deprecated: an alias of `requested_occupancy` (same value), never the room’s capacity. Read `requested_occupancy` for the priced party size and `room_capacity` for how many the room sleeps. */
	max_occupancy?: number | null;
	images?: Array<string> | null;
	amenities?: Array<string> | null;
	beds?: Array<JinkoHotelBed> | null;
	/** DEPRECATED compatibility projection. Read the hotel-level `offers[]` list for new integrations and add an offer’s `trip_item_token` to the trip. Multi-room searches return this as an empty array. */
	rates?: Array<JinkoHotelRate> | null;
};

/** Optional primary adult room-contact overrides keyed by the returned hotel item_id/product_id. Each product array is non-empty and occupancy_number values are unique positive room slots. A single-room stay takes one contact, at occupancy_number 1, who is the room's lead guest at the hotel in… */
export type JinkoHotelRoomGuests = Record<
	string,
	Array<JinkoHotelRoomPrimaryGuest>
>;

export type JinkoHotelRoomPrimaryGuest = {
	/** Stable one-based room slot of the hotel item: 1 on a single-room stay, 1 to N on a stay of N rooms (the trip item lists them under `rooms[].occupancy_number`). */
	occupancy_number?: number | null;
	/** Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not transliterated;… */
	first_name?: string | null;
	/** Use only Latin letters (accents and letters such as ß, æ and ø allowed), spaces, hyphens and apostrophes (' or ’), with at least one letter. Airlines and hotels receive accented letters reduced to A–Z (é → e, ß → ss); the trip and the booking keep the name as sent. Names are not transliterated;… */
	last_name?: string | null;
	email?: string | null;
};

/** Display and policy details for one requested room occupancy. It carries no customer price allocation; the containing offer owns the authoritative whole-stay total. */
export type JinkoHotelRoomRate = {
	/** References one entry in this hotel’s `rooms[]` metadata. */
	room_id?: string | null;
	/** Stable one-based occupancy slot from the search request. */
	occupancy_number?: number | null;
	occupancy?: JinkoOccupancy | null;
	room_name?: string | null;
	board_type?: string | null;
	board_name?: string | null;
	max_occupancy?: number | null;
	taxes_and_fees?: Array<JinkoTaxLine> | null;
	policies?: Array<JinkoHotelBundleRoomPolicy> | null;
	is_refundable?: boolean | null;
	cancellation_policy?: Array<JinkoCancellationStep> | null;
	free_cancellation_until?: string | null;
	/** How the rate can be settled. Each value appears at most once. */
	payment_types?: Array<JinkoHotelPaymentType> | null;
	remarks?: string | null;
};

/** Normalized first-request stay and occupancy frozen by the search session and repeated on every page. trip_id only associates the search with a trip for display. */
export type JinkoHotelSearchContext = {
	checkin?: string | null;
	checkout?: string | null;
	occupancies?: Array<JinkoOccupancy> | null;
	currency?: string | null;
	guest_nationality?: string | null;
	trip_id?: string | null;
};

export type JinkoHotelSearchResponse = {
	hotels?: Array<JinkoHotel> | null;
	/** Other hotels near the one a `hotel_name` search matched, priced for the same dates and occupancy, so they can be compared without a second search. Same shape as `hotels`, and not counted in `total`. Present only on a `hotel_name` search that found usable neighbours. */
	nearby_alternatives?: Array<JinkoHotel> | null;
	total?: number | null;
	/** Deprecated: use `next_handle` instead. The identifier of the search session on its own, which no endpoint accepts. `next_handle` carries the session and the next page, `has_more` says whether there is one and `expires_at` when the session ends. */
	search_handle?: string | null;
	/** Opaque handle for the next page. Send it by itself to hotel_search. The next page serves the hotels this answer held, then asks the hotel source for the next ones, and widens a `city` or `default` radius when its area has none left. Null means the search has nothing left. A page can hold no… */
	next_handle?: string | null;
	/** Whether this fixed search session has another page. A page answers one of three ways: hotels, with `has_more` saying whether `next_handle` gives more; no hotel yet while the search goes on (`has_more` true, `empty_reason` `search_in_progress`); or no hotel and the search is over (`has_more`… */
	has_more?: boolean | null;
	/** RFC 3339 expiry for the search session and its page handles. */
	expires_at?: string | null;
	search_context?: JinkoHotelSearchContext | null;
	/** Non-fatal advisories, e.g. budget-filter outcomes or ignored filters. */
	warnings?: Array<string> | null;
	destination_resolution?: JinkoDestinationResolution | null;
	empty_reason?: JinkoEmptyReason | null;
	/** Only when `hotels` is empty; absent when hotels were returned. `nearby_alternatives` do not count as hotels. `no_matches` means the search is over and this page has no hotel to return: none at all, or, after earlier pages that listed hotels, none more (those hotels stand); relay `instruction`.… */
	result?: string | null;
	/** Present with `result`: what to tell the user or do next. After pages that listed hotels, it says the results ended. Otherwise, when the empty case has a warning that says what to do next (budget, filters, a room for 10 or more guests, a named hotel or `hotel_ids` with no rate, a country sent as… */
	instruction?: string | null;
};

/** The rate terms behind a hotel item — cancellation ladder, taxes, board and room — as the platform holds them. They were captured at SEARCH time and are not re-confirmed at quote: read `terms_as_of` before treating any of them as a guarantee of what the provider will charge at booking. Present on… */
export type JinkoHotelTerms = {
	/** How fresh these terms are. `search` — captured in the search snapshot the item was created from and held since. `quote` — re-read from the provider when the trip was quoted. Today the platform always answers `search`. */
	terms_as_of?: string | null;
	/** Taxes and fees on the held rate. An empty array means no tax is known, not that there is none; check `included` per line before adding anything to the item price. */
	taxes_breakdown?: Array<JinkoTaxLine> | null;
	/** The penalty ladder for this rate, chronological. Absent when the provider published none — which is not a statement that cancelling is free. */
	cancellation_schedule?: Array<JinkoCancellationStep> | null;
	/** Last instant the stay can be cancelled at no charge. RFC 3339 with the supplier’s declared UTC offset. Absent when the supplier declared no timezone — the platform never invents an offset, so a deadline it cannot place on the clock is withheld rather than published ambiguously — and absent when… */
	free_cancellation_until?: string | null;
	is_refundable?: boolean | null;
	board_type?: string | null;
	board_name?: string | null;
	/** How the rate can be settled. Each value appears at most once. */
	payment_types?: Array<JinkoHotelPaymentType> | null;
	room_name?: string | null;
	room_capacity?: number | null;
};

/** An exchange Jinko support handles by hand. Present only when the item has such a request; absent otherwise. `operation` is `exchange`. State `attention_required` means the request is with Jinko support; `in_progress` means support is completing it; `succeeded` means completed; `failed` means… */
export type JinkoItemExchangeView = {
	/** `attention_required` when the request is with Jinko support; `in_progress` when support is completing it; `succeeded` when completed; `failed` when support closed it. */
	state?: string | null;
	/** The operation is `exchange`. */
	operation?: string | null;
	reason?: string | null;
	park_deadline?: string | null;
	next_run_at?: string | null;
	paid?: JinkoMoney | null;
	refund_due?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		penalty?: JinkoMoney | null;
		/** Where the figure came from: `quoted` (what the platform expects) or `provider_confirmed` (what the supplier agreed to). */
		source?: string | null;
	} | null;
	refunded?: {
		/** Deprecated: use `amount_money` instead. Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries… */
		amount?: number | null;
		/** Deprecated: use `amount_money` instead. Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
		value?: number | null;
		/** Deprecated: use `amount_money` instead. ISO 4217 currency code. */
		currency?: string | null;
		/** Deprecated: use `amount_money` instead. Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry… */
		decimal_places?: number | null;
		/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
		display?: string | null;
		amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
		at?: string | null;
		/** Deprecated. An internal payment reference. */
		stripe_reference?: string | null;
	} | null;
};

export type JinkoItinerary = {
	/** This cached itinerary’s offer token: pass it unchanged as `offer_token` to `POST /v1/flight_search` to price-check it live. It can normally be price-checked for about a day after the search; if the price check answers that the offer was not found, run the search again. It cannot be added to a trip. */
	offer_token?: string | null;
	/** Deprecated: use `offer_token` instead. Same value. */
	id?: string | null;
	origin?: {
		code?: string | null;
		name?: string | null;
	} | null;
	destination?: {
		code?: string | null;
		name?: string | null;
	} | null;
	total?: (JinkoAmount & JinkoJsonValue) | null;
	cabin_class?: string | null;
	outbound?: (JinkoCachedFlightLeg & JinkoJsonValue) | null;
	inbound?: (JinkoCachedFlightLeg & JinkoJsonValue) | null;
	/** When this price was collected, RFC 3339 UTC. These results come from the cache and can be days old — re-price with `flight_search` before quoting or booking. */
	priced_at?: string | null;
};

export type JinkoMarketResponse = {
	rows?: Array<JinkoMarketSnapshotRow> | null;
};

export type JinkoMarketSnapshotRow = {
	rank?: number | null;
	market?: string | null;
	share?: number | null;
};

/** A money figure in one of two scales. New integrations read the `*_money` field beside it (a `MoneyValue`) where there is one, and `value` on objects that carry it; the rule below applies only to the deprecated forms. When `decimal_places` is present, `value` (or the deprecated `amount`) is an… */
export type JinkoMoney = {
	/** Deprecated: use `value` instead (the same integer) where this object carries decimal_places. Where it does not, the figure is in MAJOR units and the field holding this object is itself deprecated: read its `*_money` sibling. The two-scale rule applies only to deprecated fields. Alternative to… */
	amount?: number | null;
	/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the currency. Show this; compute with the… */
	display?: string | null;
};

/** Money as every new field carries it: `value` is an INTEGER in minor units at the ISO 4217 digits of `currency` (`decimal_places`), and `display` is the same figure ready to show. All four members are always present; a figure the platform does not know is absent, never `{value: 0}`. New… */
export type JinkoMoneyValue = {
	/** Integer amount in MINOR units at the ISO 4217 digits of `currency`: divide by 10 ** decimal_places to get the amount. Signed where the field says so (a price change delta). */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** The ISO 4217 digits of `currency` (2 for USD/EUR, 0 for JPY/KRW, 3 for BHD/KWD), and the scale of `value`. */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount at `decimal_places`, e.g. "USD 412.50". Show this; compute with `value`. */
	display?: string | null;
};

/** A money figure: `value` is an INTEGER in minor units (divide by 10 ** `decimal_places` to get the amount), `currency` is its ISO 4217 code and `display` is the same figure as a string ready to show. The `Money` shape without its deprecated `amount` member, for a figure that never carried one. */
export type JinkoMoneyWithoutAmount = {
	/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the currency. Show this; compute with the… */
	display?: string | null;
};

export type JinkoMonitoredCarrier = {
	code?: string | null;
	name?: string | null;
	/** Provider flight number, forwarded unchanged. Depending on the upstream provider it may be a bare number such as `460` or a composed designator such as `AS460`; the carrier code is also carried separately when known. */
	flight_number?: string | null;
};

export type JinkoMonitoredFlight = {
	offer_token?: string | null;
	total_price?: (JinkoMonitoredMoney & JinkoJsonValue) | null;
	outbound_carrier?: JinkoMonitoredCarrier | null;
	inbound_carrier?: JinkoMonitoredCarrier | null;
	/** Number of stops on the outbound journey. Always sent, `0` for a non-stop. */
	outbound_stops?: number | null;
	/** Number of stops on the return journey. Omitted on a one-way monitor and, unlike `outbound_stops`, also when the return is non-stop. When a return leg is present (`inbound_departure_local` is sent), read an absent `inbound_stops` as `0`. */
	inbound_stops?: number | null;
	outbound_duration_minutes?: number | null;
	inbound_duration_minutes?: number | null;
	/** Local time at the airport, RFC 3339 WITH that airport’s UTC offset (e.g. `2026-07-15T10:15:00-04:00`), despite the `_local` suffix: the same kind of instant as the datetimes on a cached itinerary leg, not the zone-less `*_local` wall-clock fields of a booked or exchanged itinerary. Parse it as… */
	outbound_departure_local?: string | null;
	/** Local time at the airport, RFC 3339 WITH that airport’s UTC offset (e.g. `2026-07-15T10:15:00-04:00`), despite the `_local` suffix: the same kind of instant as the datetimes on a cached itinerary leg, not the zone-less `*_local` wall-clock fields of a booked or exchanged itinerary. Parse it as… */
	outbound_arrival_local?: string | null;
	/** Local time at the airport, RFC 3339 WITH that airport’s UTC offset (e.g. `2026-07-15T10:15:00-04:00`), despite the `_local` suffix: the same kind of instant as the datetimes on a cached itinerary leg, not the zone-less `*_local` wall-clock fields of a booked or exchanged itinerary. Parse it as… */
	inbound_departure_local?: string | null;
	/** Local time at the airport, RFC 3339 WITH that airport’s UTC offset (e.g. `2026-07-15T10:15:00-04:00`), despite the `_local` suffix: the same kind of instant as the datetimes on a cached itinerary leg, not the zone-less `*_local` wall-clock fields of a booked or exchanged itinerary. Parse it as… */
	inbound_arrival_local?: string | null;
	cabin_class?: string | null;
	fare_brand?: string | null;
};

export type JinkoMonitoredMoney = {
	/** Alternative to `value` on some endpoints (the two never appear together); its scale depends on decimal_places. When this object carries decimal_places, amount is an INTEGER in minor units — divide by 10 ** decimal_places (e.g. select_ancillaries total_with_ancillaries). When there is no… */
	amount?: number | null;
	/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
	value?: number | null;
	/** ISO 4217 currency code. */
	currency?: string | null;
	/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
	decimal_places?: number | null;
	/** The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the currency. Show this; compute with the… */
	display?: string | null;
};

/** The party one room is requested or priced for: the number of adults and the age of each child. */
export type JinkoOccupancy = {
	adults?: number | null;
	children_ages?: Array<number> | null;
};

export type JinkoPaymentAttemptOutcome = {
	payment_attempt_id?: string | null;
	/** The trip this attempt pays, written with a `trip_` prefix (`trip_1048576`); the trip answers carry the same id without it (`1048576`). Strip the prefix to compare the two. */
	trip_id?: string | null;
	/** The quote this payment is taken against. */
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. The same quote as an integer. */
	quoted_cart_id?: number | null;
	/** Deprecated: use `booking_ref` instead. An internal number for the booking this payment funds. */
	fulfillment_cart_id?: number | null;
	payment_status?: string | null;
	/** The detailed status of the booking this payment started, `not_scheduled` until booking begins. `booking_state` on GET /v1/trip/{trip_id} is its summary. */
	booking_status?: string | null;
	/** Why the booking failed, when it failed after payment and the cause is known: `offer_unavailable`, `price_changed`, `booking_not_created` (the supplier holds no booking; nothing was booked and no money was taken), `booking_cancelled_at_provider`, `ticketing_refused`. Null otherwise. For… */
	failure_reason?: string | null;
	items?: Array<{
		/** The booked item, as get_booking and the servicing routes name it. Absent only when the item cannot be named yet. */
		booked_item_id?: string | null;
		/** Deprecated: use `booked_item_id` instead. The booked item as an integer. */
		item_id?: number | null;
		outcome?: string | null;
		/** Why the booking failed, when it failed after payment and the cause is known: `offer_unavailable`, `price_changed`, `booking_not_created` (the supplier holds no booking; nothing was booked and no money was taken), `booking_cancelled_at_provider`, `ticketing_refused`. Null otherwise. For… */
		failure_reason?: string | null;
	}> | null;
	/** The booking reference. Absent until the booking has one; never null. */
	booking_ref?: string | null;
	/** Why the payment has not gone through, or null. On the `checkout_url` payment page, a card the issuer declines (`card_declined`) or whose authentication fails (`authentication_failed`) is reported here while `payment_status` stays `pending` and `recovery.action` is `poll`: the payer can use… */
	payment_error?: {
		code?: string | null;
		message?: string | null;
	} | null;
	recovery?: {
		/** The next step. `authenticate`: when `authentication` is present, open `authentication.url` before `authentication.expires_at`. For a Shared Payment Token (`spt`), first read the token's `next_action.use_stripe_sdk.value` with your own Stripe secret key and append it unchanged: open… */
		action?: string | null;
		replacement_credential_required?: boolean | null;
	} | null;
	recovery_status?: string | null;
	/** Deadline for completing this payment (RFC 3339). It is the quote deadline the checkout response and the trip's `quote` call `expires_at`, unless they say `payment_stays_open`: then this payment has its own, later deadline. */
	quote_expires_at?: string | null;
	/** Seconds to wait before reading the payment attempt again. Present only while `recovery.action` is `poll`; absent otherwise, never null. */
	retry_after_seconds?: number | null;
	/** Where the customer authenticates when `recovery.action` is `authenticate`: open `url` before `expires_at`. For a Shared Payment Token (`spt`), `url` is a Jinko-hosted page that needs the token's hashed value: read the issued token's `next_action.use_stripe_sdk.value` with your own Stripe secret… */
	authentication?: {
		url?: string | null;
		expires_at?: string | null;
	} | null;
	money?: {
		authorized?: JinkoMoney | null;
		captured?: JinkoMoney | null;
		released?: JinkoMoney | null;
		refunded?: JinkoMoney | null;
		externally_reimbursed?: JinkoMoney | null;
		resolution_status?: string | null;
		refund_reference?: string | null;
	} | null;
};

/** The move between the price shown at search time and the price the trip is quoted at, stated as three figures so the caller can report it without subtracting. Read `original_money`, `current_money` and `delta_money`; the deprecated `original`, `current` and `delta` carry the same figures in major… */
export type JinkoPriceChange = {
	original?: (JinkoMoney & JinkoJsonValue) | null;
	current?: (JinkoMoney & JinkoJsonValue) | null;
	delta?: (JinkoMoney & JinkoJsonValue) | null;
	original_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	current_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	delta_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
};

export type JinkoPriceMonitoringResponse = {
	/** Whose price the cached fares in this answer are: always `one_adult`. Every cached total is one adult's fare; this request takes no passenger counts. Price the whole party with `POST /v1/flight_search`. */
	priced_for?: string | null;
	/** `ok`: the cache held a matching itinerary and the cheapest is in `flight`. `stale`: no matching cached itinerary, and `flight` is absent; retry later, or price live with `POST /v1/flight_search`. */
	status?: string | null;
	monitored_at?: string | null;
	flight?: JinkoMonitoredFlight | null;
	request_echo?: JinkoJsonValue | null;
};

export type JinkoScheduleCarrier = {
	code?: string | null;
	name?: string | null;
};

export type JinkoScheduleEndpoint = {
	airport?: string | null;
	city_code?: string | null;
	city_name?: string | null;
	/** Local date and time at the airport, `YYYY-MM-DDTHH:MM`, with NO UTC offset. It is not an instant: it cannot be compared across timezones, and parsing it as UTC is wrong by the airport’s offset. */
	time_local?: string | null;
};

export type JinkoScheduleSegment = {
	marketing_carrier?: string | null;
	marketing_carrier_info?: JinkoScheduleCarrier | null;
	operating_carrier?: string | null;
	operating_carrier_info?: JinkoScheduleCarrier | null;
	flight_number?: string | null;
	/** This segment’s cabin in this trip. */
	cabin_class?: string | null;
	depart?: JinkoScheduleEndpoint | null;
	arrive?: JinkoScheduleEndpoint | null;
};

export type JinkoScheduleSlice = {
	origin?: string | null;
	destination?: string | null;
	/** Segment count minus one. */
	stops?: number | null;
	segments?: Array<JinkoScheduleSegment> | null;
};

export type JinkoScheduleTrip = {
	trip_type?: string | null;
	/** The highest cabin over all segments of the trip. */
	cabin_class?: string | null;
	validating_carrier?: string | null;
	/** When a fare search last observed this trip (UTC). It is NOT a statement that the trip can be booked today. */
	last_seen?: string | null;
	/** One slice for a one-way trip; outbound then inbound for a round trip. */
	slices?: Array<JinkoScheduleSlice> | null;
};

/** A non-refundable paid seat reads `not_refunded` unless a refund is later reported, when it reads `refunded`. A carrier-settled paid seat reads `pending_airline_refund` until the airline refunds Jinko. It is not part of the quoted fare refund; track its separate status here. */
export type JinkoSeatRefund = {
	offer_id?: string | null;
	seat_number?: string | null;
	traveler_ref?: string | null;
	/** Deprecated: use `traveler_ref` instead. Same value. */
	pax_ref_id?: string | null;
	/** Present on a paid seat that is non-refundable, even if a refund is later reported. */
	refund_policy?: string | null;
	/** `not_refunded`: a non-refundable seat after cancellation, void or exchange, unless a refund is later reported. `pending_airline_refund`: only a carrier-settled paid seat awaiting the airline refund. `refunded`: a refund has been reported for either kind of seat. */
	status?: string | null;
	amount?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Airline display name. */
	carrier?: string | null;
	/** Customer-facing sentence explaining the seat refund. */
	message?: string | null;
	/** Whether the airline refund has been registered with the payment provider. */
	airline_refund_registered?: boolean | null;
};

export type JinkoSegment = {
	/** IATA code of the MARKETING carrier — whose flight number you booked. */
	airline?: string | null;
	airline_name?: string | null;
	/** Marketing flight number as the provider sends it on a live offer: a bare number such as `460`, without the carrier code, which `airline` carries. */
	flight_number?: string | null;
	/** IATA aircraft type code for the equipment scheduled on this segment. Absent when the provider reports no equipment; some providers never do, so their itineraries carry no `aircraft` at all (and are dropped by the `aircraft_types` filter). */
	aircraft?: string | null;
	/** English name of the `aircraft` code, from the platform’s aircraft catalog, for display. Absent when `aircraft` is absent or is a code the catalog does not know; filter and compare on `aircraft`, not on this text. */
	aircraft_name?: string | null;
	departure_airport?: string | null;
	/** English name of the departure airport, from the platform’s airport catalog, for display. Absent when the airport is not in the catalog. */
	departure_airport_name?: string | null;
	/** IATA city code of the departure airport (`NYC` for JFK), from the platform’s airport catalog: a code, not a name. Absent when the airport is not in the catalog. */
	departure_city?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. The offset is a property of this leg/segment shape wherever it appears — a flight search, and an itinerary… */
	departure_time?: string | null;
	arrival_airport?: string | null;
	/** English name of the arrival airport, from the platform’s airport catalog, for display. Absent when the airport is not in the catalog. */
	arrival_airport_name?: string | null;
	/** IATA city code of the arrival airport (`CHI` for ORD), from the platform’s airport catalog: a code, not a name. Absent when the airport is not in the catalog. */
	arrival_city?: string | null;
	/** Local time at the airport, RFC 3339 with that airport’s UTC offset (e.g. `2026-09-23T11:55:00-04:00`). Parse it as an instant; do not assume UTC and do not compare two of these as strings. The offset is a property of this leg/segment shape wherever it appears — a flight search, and an itinerary… */
	arrival_time?: string | null;
	duration_minutes?: number | null;
	/** Wait between this segment’s arrival and the next departure. Absent on the last segment of a leg, and whenever the upstream times could not be resolved. */
	layover_minutes?: number | null;
	/** IATA code of the carrier that actually OPERATES the segment. A value differing from `airline` is a codeshare the passenger must be told about. Whether equality is stated depends on the provider: some always send it, including when it equals `airline`; others send it only when they disclose an… */
	operating_carrier?: string | null;
};

/** An ancillary selected on a trip item, as the trip read and the select_ancillaries response both return it. Provider data is never included. */
export type JinkoSelectedAncillary = {
	/** Opaque identifier of this ancillary offer. Pass it back exactly as received in `selections[].offer_id`; do not parse or build it. */
	offer_id?: string | null;
	/** The traveler the selection applies to; absent on a booking-level ancillary. */
	traveler_ref?: string | null;
	/** Deprecated: use `traveler_ref` instead. Same value. */
	pax_ref_id?: string | null;
	quantity?: number | null;
	/** Ancillary family, e.g. "seat", "bag", "meal" or "assistance" (lowercase, open set). May be absent before booking. */
	type?: string | null;
	/** Special meal and assistance lines only: the standard airline code requested, as on the offer. */
	ssr_code?: string | null;
	/** The label to show for this line, as on the offer. Sent on special meal and assistance lines, meals and bags. */
	display_label?: string | null;
	seat_number?: string | null;
	segment_ref_ids?: Array<string> | null;
	price?: (JinkoMoney & JinkoJsonValue) | null;
	price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** Absent before booking. For seats, `pending` means the airline has not confirmed the seat yet. `confirmed` means booked with the airline. `failed` means not booked. A special meal or assistance request (`ssr_code`) reads `pending` from the moment the booking is made until the airline answers,… */
	status?: string | null;
	/** Present on a paid seat, bag or meal that is non-refundable; say so before the traveller pays. */
	refund_policy?: string | null;
	/** true when this seat is not charged to the traveler. */
	not_charged?: boolean | null;
	/** Why an ancillary failed, or why a pending airline outcome needs reconciliation. On a special meal or assistance request, it says that the airline has not answered yet or did not accept the request. */
	failure_reason?: string | null;
};

/** Where the cancellation has got to. `in_progress` — running; keep polling. `attention_required` — stalled on something a person at Jinko has to resolve (`reason` names it); keep polling, and do not report it to the customer as a failure, because the booking may already be cancelled at the… */
export type JinkoServicingState = string;

/** How this cancellation would be carried out. `AUTO` — the platform completes it end to end. `MANUAL_REQUIRED` — it is possible, but a Jinko agent has to act; expect a delay rather than an immediate result, and do not treat it as a failure; `manual_reason` says why. There is no "unsupported"… */
export type JinkoServicingSupportLevel = string;

export type JinkoStopInfo = {
	/** IATA code of the airport where the leg stops. */
	airport_code?: string | null;
	/** Layover length in minutes (arrival of the inbound segment to departure of the next). Omitted when the upstream times cannot be resolved. */
	duration_minutes?: number | null;
};

export type JinkoSupplierReference = {
	/** Who issued the reference: the airline’s IATA code, the hotel’s name, or the rental company’s name. */
	issuer?: string | null;
	/** The reference itself. */
	reference?: string | null;
};

/** How this action can be carried out. `AUTO` — the platform completes it end to end through the API. `MANUAL_REQUIRED` — it is possible, but a Jinko agent has to act; call the API to raise it and expect a delay rather than an immediate result. `UNSUPPORTED` — the provider or fare does not allow it… */
export type JinkoSupportLevel = string;

export type JinkoTaxLine = {
	/** Deprecated: use `amount_money` instead. The tax in MAJOR units of `currency`. */
	amount?: number | null;
	/** Deprecated: use `amount_money` instead. The currency of `amount`. */
	currency?: string | null;
	amount_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** The provider’s own wording for the tax. Free text, not a code. */
	description?: string | null;
	/** True when the amount is ALREADY inside `total_amount_money`; false when the guest pays it at the property on top. Getting this backwards misquotes the trip. */
	included?: boolean | null;
	/** Deprecated: use `amount_money` instead. The same figure as a string ready to show: the ISO 4217 code, a space, then the amount, e.g. "USD 159.77". With decimal_places it is written at exactly that scale (value 1561500, JPY, decimal_places 2 is "JPY 15615.00"); without, at the ISO digits of the… */
	display?: string | null;
};

export type JinkoTrendResponse = {
	granularity?: string | null;
	from?: string | null;
	to?: string | null;
	series?: Array<JinkoTrendSeries> | null;
};

export type JinkoTrendSeries = {
	/** Dimension value for ranked endpoints. */
	label?: string | null;
	origin?: string | null;
	destination?: string | null;
	series?: Array<{
		date?: string | null;
		value?: number | null;
	}> | null;
	summary?: {
		total?: number | null;
		avg_per_day?: number | null;
		growth_pct?: number | null;
		peak_date?: string | null;
		peak_value?: number | null;
	} | null;
};

export type JinkoTripAncillariesResponse = {
	trip_id?: string | null;
	status?: string | null;
	quote_id?: string | null;
	/** Deprecated: use `quote_id` instead. The same quote as an integer. */
	quoted_cart_id?: number | null;
	expires_at?: string | null;
	retry_after_seconds?: number | null;
	items?: Array<JinkoTripItem> | null;
};

export type JinkoTripIdentityDocument = {
	/** `absent`: none of the document's fields were sent. `saved`: stored, and sent to the airline with the flight booking (this does not mean the airline accepted it). `invalid`: received, but it cannot be sent as is; `invalid_fields` names what to correct. When the carrier requires the passport,… */
	status?: string | null;
	/** The missing or failing fields, by their `upsert_travelers` names. Sent only when `status` is `invalid`. */
	invalid_fields?: Array<string> | null;
};

export type JinkoTripItem = {
	/** Who charges the card. `jinko`: Jinko charges it. */
	collector?: string | null;
	item_id?: string | null;
	/** What the item is: "flight", "hotel", "car" or "ground". */
	kind?: string | null;
	/** Deprecated: use `trip_item_token` instead. The offer handle this item was created from, exactly as it was submitted to `trip(add_item)`. On a hotel item it is the `htl_…` rate token; on a flight item it is the `offer_id` of the search result the token came from. One caveat when reconciling: on a… */
	offer_id?: string | null;
	/** The handle `trip(add_item)` took, echoed verbatim. On a hotel or car item it is the offer’s `trip_item_token` from the search. On a flight item it is the itinerary id and the fare joined by a colon, absent when the fare half was never resolved (a caller-supplied snapshot skips the resolver);… */
	trip_item_token?: string | null;
	/** The property this hotel item books — the same id `hotel_search` publishes, so an item joins straight back to the search result it came from. Hotel items only. */
	hotel_id?: string | null;
	/** The special requests submitted with `trip(add_item)` for this hotel item, as stored — trimmed, blank entries dropped — and forwarded to the hotel supplier at booking. Requests only — the hotel may not honour them, and a confirmed booking does not imply it will. Hotel items only; absent when none… */
	special_requests?: Array<string> | null;
	/** `room_bundle` means the submitted hotel offer token covers every room in `rooms`. Absent on every other hotel item, a single room included: read `rooms` for the rooms an item covers, and `booking_scope` only to learn whether one token books them all. */
	booking_scope?: string | null;
	/** Number of rooms this hotel item covers: 1 for a single room, the bundle size for a room bundle. Hotel items only; absent when the platform cannot state the party the item was priced for. */
	num_rooms?: number | null;
	/** One entry per room this hotel item covers, single room or bundle (JIN-2565). Each entry states in `occupancy` the party that room was priced for — adults and children’s ages — so a checkout page can show the guest who the rate is for before payment, and a wrong child age, which changes the price… */
	rooms?: Array<JinkoHotelBundleRoom> | null;
	price?: (JinkoMoney & JinkoJsonValue) | null;
	price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	service_fee_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** How pricing this item ended in the trip’s latest quote. `completed`: the item is priced and included in the total. `failed`: the item could not be priced; it has no price and is not in the total, and the trip cannot be paid while it holds the item — read `failure_reason`, then remove the item or… */
	quote_status?: string | null;
	/** Why an item with `quote_status: failed` could not be priced, in the same terms as the quote’s `failure_reason`. offer_expired or offer_unavailable: search again and replace the item. provider_error: an upstream technical failure; retry checkout once. Absent on a priced item, and when the cause… */
	failure_reason?: string | null;
	pax_count?: number | null;
	/** Ancillaries that can still be selected on this item. Empty once nothing is on offer; populated only after the item has been quoted. */
	available_ancillaries?: Array<JinkoAncillaryOffer> | null;
	/** Ancillaries already selected on this item. */
	selected_ancillaries?: Array<JinkoSelectedAncillary> | null;
	/** True when the provider re-priced this item between the search snapshot and the live quote. Checkout PROCEEDS at the new `price` — show the change before taking payment. Read `price_change` for the two figures and the signed difference. Absent when the price held. */
	price_changed?: boolean | null;
	original_price?: (JinkoMoney & JinkoJsonValue) | null;
	original_price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	price_change?: JinkoPriceChange | null;
	/** The traveller details this item needs before checkout, in the names the checkout 422 `MISSING_CUSTOMER_DETAILS` uses in `missing_fields`. Ground: `email`, `title` and `terms_accepted` while the trip contact lacks them, plus the names its carrier lists. Car: `title` and `phone`, and the driver… */
	required_attributes?: {
		/** Origin of the requirement. Known values: "provider" (the supplier's statement, or a platform rule such as the contact `email` every flight needs; checkout refuses on its `per_passenger` and `booking` names) and "derived" (a flight's passport advisory alone in the block, inferred from the… */
		source?: string | null;
		/** Details checkout requires for each traveller, by their `missing_fields` names, such as a flight's `passport_number`, `passport_expiry`, `passport_country` and `nationality`, or the names a ground carrier lists. More names may appear: treat one you do not know as a detail to collect. */
		per_passenger?: Array<string> | null;
		/** Details checkout requires once for the booking, by their `missing_fields` names, such as `email`, `phone` and `title` on the trip contact. A ground item's `terms_accepted` is met once the trip has a contact. A car's `driver_age` and `residence_country` were fixed by the search: only a new search… */
		booking?: Array<string> | null;
		/** Details that may be needed for each traveller, such as a flight's passport fields and `nationality` on an itinerary that crosses a border. Asked only: checkout never refuses on them. For a flight, `source` is `derived` when the block holds nothing else; when it also lists a detail checkout… */
		per_passenger_conditional?: Array<string> | null;
		/** Details that may be needed once for the booking, such as a car pick-up branch's `flight_number`: ask for it only when it applies (the driver arrives by flight) and set it on the trip contact. Asked only: checkout never refuses on them. */
		booking_conditional?: Array<string> | null;
	} | null;
	hotel_terms?: JinkoHotelTerms | null;
};

export type JinkoTripResponse = {
	trip_id?: string | null;
	/** Where the trip is in its lifecycle, as one value for the whole trip. The booking’s progress after payment is `booking_state` (GET /v1/trip/{trip_id}); the four booking values below (`fulfilling`, `fulfilled`, `partially_fulfilled`, `failed`) are deprecated in favour of it and still sent.… */
	status?: string | null;
	actions_performed?: Array<string> | null;
	items?: Array<JinkoTripResponseItem> | null;
	travelers?: Array<JinkoTripTraveler> | null;
	contact?: {
		email?: string | null;
		phone?: string | null;
		title?: string | null;
	} | null;
	hotel_room_guests?: JinkoHotelRoomGuests | null;
	totals?: {
		/** Deprecated: use `total_money` instead. ISO currency code of `total`. */
		currency?: string | null;
		/** Deprecated: use `total_money` instead. The trip total in major currency units. Absent on a mixed-currency trip. */
		total?: number | null;
		/** Deprecated: use `total_money` instead. The trip total as a string ready to show, e.g. "USD 318.40". Absent with `total`. */
		total_display?: string | null;
		total_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	} | null;
};

export type JinkoTripResponseItem = {
	/** Who charges the card. `jinko`: Jinko charges it. */
	collector?: string | null;
	item_id?: string | null;
	/** What the item is: "flight", "hotel", "car" or "ground". Same field name as on get_trip and checkout. */
	kind?: string | null;
	/** Deprecated: use `kind` (same value). */
	type?: string | null;
	/** A summary of the selected item. */
	description?: string | null;
	/** Deprecated: use `trip_item_token` instead. The offer handle this item was created from, exactly as it was submitted to `trip(add_item)`. On a hotel item it is the `htl_…` rate token; on a flight item it is the `offer_id` of the search result the token came from. One caveat when reconciling: on a… */
	offer_id?: string | null;
	/** The handle `trip(add_item)` took, echoed verbatim. On a hotel or car item it is the offer’s `trip_item_token` from the search. On a flight item it is the itinerary id and the fare joined by a colon, absent when the fare half was never resolved (a caller-supplied snapshot skips the resolver);… */
	trip_item_token?: string | null;
	/** The property this hotel item books — the same id `hotel_search` publishes, so an item joins straight back to the search result it came from. Hotel items only. */
	hotel_id?: string | null;
	/** The special requests submitted with `trip(add_item)` for this hotel item, as stored — trimmed, blank entries dropped — and forwarded to the hotel supplier at booking. Requests only — the hotel may not honour them, and a confirmed booking does not imply it will. Hotel items only; absent when none… */
	special_requests?: Array<string> | null;
	/** `room_bundle` means the submitted hotel offer token covers every room in `rooms`. Absent on every other hotel item, a single room included: read `rooms` for the rooms an item covers, and `booking_scope` only to learn whether one token books them all. */
	booking_scope?: string | null;
	/** Number of rooms this hotel item covers: 1 for a single room, the bundle size for a room bundle. Hotel items only; absent when the platform cannot state the party the item was priced for. */
	num_rooms?: number | null;
	/** One entry per room this hotel item covers, single room or bundle (JIN-2565). Each entry states in `occupancy` the party that room was priced for — adults and children’s ages — so a checkout page can show the guest who the rate is for before payment, and a wrong child age, which changes the price… */
	rooms?: Array<JinkoHotelBundleRoom> | null;
	/** Deprecated: use `price_money` instead. Item total as a number in major currency units, with currency in the separate `currency` field. Absent until pricing is available; absence does not mean free. */
	price?: number | null;
	/** Deprecated: use `price_money` instead. ISO currency code for the item price. Absent until pricing is available. */
	currency?: string | null;
	/** Deprecated: use `price_money` instead. The item price as a string ready to show, when X-Money-Display: iso is requested. */
	price_display?: string | null;
	price_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	service_fee_money?: (JinkoMoneyValue & JinkoJsonValue) | null;
	/** What this item still needs from the trip before checkout, in the names the checkout 422 `MISSING_CUSTOMER_DETAILS` uses in `missing_fields`. `per_passenger` lists details owed for each traveller and `booking` details owed once for the booking: checkout refuses on these.… */
	required_attributes?: {
		/** Origin of the requirement. Known values: "provider" (the supplier's statement, or a platform rule such as the contact `email` every flight needs; checkout refuses on its `per_passenger` and `booking` names) and "derived" (a flight's passport advisory alone in the block, inferred from the… */
		source?: string | null;
		/** Details checkout requires for each traveller, by their `missing_fields` names, such as a flight's `passport_number`, `passport_expiry`, `passport_country` and `nationality`, or the names a ground carrier lists. More names may appear: treat one you do not know as a detail to collect. */
		per_passenger?: Array<string> | null;
		/** Details checkout requires once for the booking, by their `missing_fields` names, such as `email`, `phone` and `title` on the trip contact. A ground item's `terms_accepted` is met once the trip has a contact. A car's `driver_age` and `residence_country` were fixed by the search: only a new search… */
		booking?: Array<string> | null;
		/** Details that may be needed for each traveller, such as a flight's passport fields and `nationality` on an itinerary that crosses a border. Asked only: checkout never refuses on them. For a flight, `source` is `derived` when the block holds nothing else; when it also lists a detail checkout… */
		per_passenger_conditional?: Array<string> | null;
		/** Details that may be needed once for the booking, such as a car pick-up branch's `flight_number`: ask for it only when it applies (the driver arrives by flight) and set it on the trip contact. Asked only: checkout never refuses on them. */
		booking_conditional?: Array<string> | null;
	} | null;
};

/** A traveler stored on the trip. A `frequent_flyer` sent on write is echoed back alongside these when present; travel documents are reported in `identity_documents`, without their values. */
export type JinkoTripTraveler = {
	/** The reference to send as `traveler_ref` when selecting a per-traveler ancillary: `pax_<N>`, the traveler's 1-based position in `travelers`. */
	traveler_ref?: string | null;
	/** Deprecated: use `traveler_ref` instead. Same value. */
	pax_ref_id?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	date_of_birth?: string | null;
	gender?: string | null;
	traveler_type?: string | null;
	/** Deprecated: use `traveler_type` instead. The same type in uppercase. */
	passenger_type?: string | null;
	/** Whether each travel document sent on `upsert_travelers` was saved and will be sent with a flight booking. The passport, Known Traveler and redress numbers themselves are not returned. `upsert_travelers` replaces the whole traveler list, so a document left out of a later upsert reads `absent`. */
	identity_documents?: {
		passport?: JinkoTripIdentityDocument | null;
		known_traveler_number?: JinkoTripIdentityDocument | null;
		redress_number?: JinkoTripIdentityDocument | null;
	} | null;
};

export type JinkoOperationInputs = {
	'account.health': Record<string, never>;
	'bookings.commitExchange': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		order_id?: string;
		/** Deprecated: omit it. The platform uses the supplier recorded with the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		provider?: string;
		intent?: JinkoIntentInputInput;
		offer_id: string;
		/** The `quote_id` exchange_price returned. Not required. Optional after a refused exchange price, when committing the same offer to request manual handling. */
		quote_id?: string;
	};
	'bookings.commitFlightRefund': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
		/** The `quote_id` from a preceding POST /v1/flight_refund_preview. Binds this commit to the figures that quote reported. */
		quote_id: string;
		/** The refund the customer was shown — copy the preview's `refund.amount_money` across. Copying the whole `refund` object, as older integrations do, is still accepted. REQUIRED whenever the preview carried a `refund`, which is every quote that names a figure. It may be omitted in exactly one case:… */
		acknowledged?: {
			/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
			value: number;
			/** ISO 4217 currency code. */
			currency: string;
			/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
			decimal_places: number;
		};
		/** Send `true` to submit a quote whose `support_level` is MANUAL_REQUIRED. The operation is then raised for a Jinko agent and answers `state: attention_required` with `reason: manual_required` — NOTHING is sent to the airline by this call, and the agent settles or fails it. Without the flag such a… */
		manual_ok?: boolean;
	};
	'bookings.commitHotelCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
		/** The `quote_id` from a preceding POST /v1/hotel_cancel_preview. Binds this commit to the figures that quote reported. */
		quote_id: string;
		/** The refund the customer was shown — copy the preview's `refund.amount_money` across. Copying the whole `refund` object, as older integrations do, is still accepted. All three of `value` (minor units), `currency` and `decimal_places` are REQUIRED: the platform compares this against the refund as… */
		acknowledged: {
			/** Integer amount in MINOR units, always paired with decimal_places — divide by 10 ** decimal_places to display. Example: value 15977 with decimal_places 2 is 159.77 USD. Rendering this field directly shows prices 100x too high for 2-decimal currencies. */
			value: number;
			/** ISO 4217 currency code. */
			currency: string;
			/** Scale of the integer value/amount: display = integer / 10 ** decimal_places. Always sent alongside minor-unit amounts. Usually the ISO 4217 digits of the currency (2 for USD/EUR/GBP, 0 for JPY/KRW, 3 for BHD/JOD/KWD) but currency-converted prices can carry a different scale — ALWAYS use the… */
			decimal_places: number;
		};
	};
	'bookings.get': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Whether to check now, with the airline or supplier, if each item can be voided, refunded or exchanged (`items[].servicing`). For a flight this asks the airline and can add several seconds. Send `false` to read the booking and its stored `fare_conditions` without asking the airline: an active… */
		check_eligibility?: boolean;
		intent?: JinkoIntentInputInput;
	};
	'bookings.getExchange': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		order_id?: string;
		/** Deprecated: omit it. The platform uses the supplier recorded with the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		provider?: string;
		intent?: JinkoIntentInputInput;
	};
	'bookings.getFlightRefund': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
		/** The "svc_…" handle from a commit, or from POST /v1/refund_commit. */
		operation: string;
	};
	'bookings.getHotelCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
		/** The "svc_…" handle from a commit, or from POST /v1/hotel_cancel. */
		operation: string;
	};
	'bookings.listAncillaries': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref: string;
		/** The surname on the booking, as for a guest get_booking. */
		last_name: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
	};
	'bookings.previewFlightRefund': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
	};
	'bookings.previewHotelCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref and last_name, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset`… */
		provider_reference?: string;
		intent?: JinkoIntentInputInput;
	};
	'bookings.priceExchange': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		order_id?: string;
		/** Deprecated: omit it. The platform uses the supplier recorded with the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		provider?: string;
		intent?: JinkoIntentInputInput;
		offer_id: string;
	};
	'bookings.shopExchange': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref?: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		/** Deprecated: name the booking with booking_ref and booked_item_id from get_booking. Names the booking instead of booking_ref, never beside it, and needs a credential that owns the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		order_id?: string;
		/** Deprecated: omit it. The platform uses the supplier recorded with the booking. Accepted until 2027-04-30; a request that sends it is answered with `Deprecation` and `Sunset` headers. */
		provider?: string;
		intent?: JinkoIntentInputInput;
		/** The legs to change. Each entry is matched to a booked leg by its origin and destination and gives the new departure date. Booked legs you do not list are kept unchanged: every offer is the whole itinerary, with the kept legs as booked. Name each leg by its booked airport codes (`type: airport`):… */
		segments_to_exchange?: Array<JinkoExchangeLegSelectionInput>;
		/** Legacy. Moves the FIRST leg of the booking to this date and reshops every leg, so it cannot change only a later leg (a return) and can replace the flights of a leg you meant to keep. Use `segments_to_exchange` instead. */
		preferred_departure_date?: string;
	};
	'cars.commitCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		intent?: JinkoIntentInputInput;
		/** The `quote_id` from a preceding car_cancel_preview. Binds the commit to the fee the customer saw. */
		quote_id: string;
		/** Optional free-text cancellation reason. */
		reason?: string;
		/** Send `true` to commit a preview that answered `manual_required: true`. The cancellation is then recorded for a Jinko agent — NOTHING is sent to the rental company by this call — and the answer is `state: pending` with `refund_pending_review: true`; the agent completes it and settles the refund… */
		manual_ok?: boolean;
	};
	'cars.getCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		intent?: JinkoIntentInputInput;
	};
	'cars.previewCancellation': {
		/** Jinko booking reference. Call get_booking first, then select its booked_item_id for servicing. */
		booking_ref: string;
		/** The booked item, from get_booking items[].booked_item_id. Preserved across exchanges. Omit only when the booking has exactly one item of the requested domain; otherwise a 409 returns items to choose from. */
		booked_item_id?: string;
		/** Required for guest lookup. A credential that owns the booking may omit it; ownership is checked by the platform. */
		last_name?: string;
		intent?: JinkoIntentInputInput;
	};
	'cars.search': {
		pick_up: JinkoCarPickUpInput;
		drop_off?: JinkoCarDropOffInput;
		/** Drop-off date-time for a round trip, branch-local. Required when `drop_off` is omitted. */
		drop_off_date_time?: string;
		/** Driver's age at pick-up (18-99). Pricing and availability are age-dependent. */
		driver_age: number;
		/** Driver's country of residence, ISO 3166-1 alpha-2. Rates and inclusions vary by residence. */
		residence_country: string;
		/** ISO 4217 display currency. Defaults to USD. */
		currency?: string;
		/** BCP-47 language tag for vehicle and branch text. */
		lang?: string;
		/** How many offers to return, in `sort` order (default 50, at most 500). `total_found` says how many the search found. */
		max_results?: number;
		/** Offer order. `price` (the default): `price.pay_now`, cheapest first. */
		sort?: 'price';
		intent?: JinkoIntentInputInput;
	};
	'demand.getAudienceTrend': {
		/** Origin selector `<Level>:<Code>` (e.g. `Country:US`), or `global` for all origins. Required for the destination endpoints. */
		origin?: string;
		/** Destination selector `<Level>:<Code>`. Required for this endpoint. */
		destination: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both (recommended) for no departure-date filter — each bucket then counts searches for all departure dates. A window anchored at the query date counts only long-advance-purchase searches in old buckets and… */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter. */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		trip_duration_min?: number | null;
		trip_duration_max?: number | null;
		search_window_min?: number | null;
		search_window_max?: number | null;
		/** Number of buckets N, in the chosen granularity unit (min 2; max depends on granularity: day <= 60, week <= 52, month <= 12; default 12). The series spans the last N complete buckets, excluding the in-progress one (day: last N days ending yesterday; week: last N full Monday-Sunday weeks; month:… */
		trend_window?: number;
		/** Bucket size for the returned series: week (default), day, or month. */
		granularity?: 'day' | 'week' | 'month';
		/** Maximum number of series (top-N keys). Default 10, max 50. */
		limit?: number;
	};
	'demand.getDestinationTrend': {
		/** Origin selector `<Level>:<Code>` (e.g. `Country:US`), or `global` for all origins. Required for the destination endpoints. */
		origin?: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both (recommended) for no departure-date filter — each bucket then counts searches for all departure dates. A window anchored at the query date counts only long-advance-purchase searches in old buckets and… */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter. */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		trip_duration_min?: number | null;
		trip_duration_max?: number | null;
		search_window_min?: number | null;
		search_window_max?: number | null;
		/** Number of buckets N, in the chosen granularity unit (min 2; max depends on granularity: day <= 60, week <= 52, month <= 12; default 12). The series spans the last N complete buckets, excluding the in-progress one (day: last N days ending yesterday; week: last N full Monday-Sunday weeks; month:… */
		trend_window?: number;
		/** Bucket size for the returned series: week (default), day, or month. */
		granularity?: 'day' | 'week' | 'month';
		/** Ranked output granularity: country (default) or city. Applies to destination/market (not audience). */
		level?: 'country' | 'city';
		/** Maximum number of series (top-N keys). Default 10, max 50. */
		limit?: number;
		/** Destination country selector `Country:<code>` (e.g. `Country:FR`). Optional and allowed ONLY together with level=city: it scopes the ranked destinations to a single country so that country’s cities are ranked. Must be a country — a City selector is rejected. */
		destination_country?: string;
	};
	'demand.getMarketTrend': {
		/** Destination selector `<Level>:<Code>`. Required for this endpoint. */
		destination: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both (recommended) for no departure-date filter — each bucket then counts searches for all departure dates. A window anchored at the query date counts only long-advance-purchase searches in old buckets and… */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter. */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		trip_duration_min?: number | null;
		trip_duration_max?: number | null;
		search_window_min?: number | null;
		search_window_max?: number | null;
		/** Number of buckets N, in the chosen granularity unit (min 2; max depends on granularity: day <= 60, week <= 52, month <= 12; default 12). The series spans the last N complete buckets, excluding the in-progress one (day: last N days ending yesterday; week: last N full Monday-Sunday weeks; month:… */
		trend_window?: number;
		/** Bucket size for the returned series: week (default), day, or month. */
		granularity?: 'day' | 'week' | 'month';
		/** Ranked output granularity: country (default) or city. Applies to destination/market (not audience). */
		level?: 'country' | 'city';
		/** Maximum number of series (top-N keys). Default 10, max 50. */
		limit?: number;
		/** Origin country selector `Country:<code>` (e.g. `Country:US`). Optional and allowed ONLY together with level=city: it scopes the ranked origin markets to a single country so that country’s cities are ranked. Must be a country — a City selector is rejected. */
		origin_country?: string;
	};
	'demand.getTrend': {
		/** Comma-separated origin selectors `<Level>:<Code>` (e.g. `Country:US,Country:CA`). v1: at most one of origins/destinations may have more than one entry. */
		origins: string;
		/** Comma-separated destination selectors `<Level>:<Code>` (e.g. `Country:FR`). */
		destinations: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both (recommended) for no departure-date filter — each bucket then counts searches for all departure dates. A window anchored at the query date counts only long-advance-purchase searches in old buckets and… */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter. */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		trip_duration_min?: number | null;
		trip_duration_max?: number | null;
		search_window_min?: number | null;
		search_window_max?: number | null;
		/** Number of buckets N, in the chosen granularity unit (min 2; max depends on granularity: day <= 60, week <= 52, month <= 12; default 12). The series spans the last N complete buckets, excluding the in-progress one (day: last N days ending yesterday; week: last N full Monday-Sunday weeks; month:… */
		trend_window?: number;
		/** Bucket size for the returned series: week (default), day, or month. */
		granularity?: 'day' | 'week' | 'month';
	};
	'demand.listAudiences': {
		/** Origin selector `<Level>:<Code>` (e.g. `Country:US`), or `global` for all origins. Required for the destination endpoints. */
		origin?: string;
		/** Destination selector `<Level>:<Code>`. Required for this endpoint. */
		destination: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both for no departure-date filter (all departure dates). */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter (all departure dates). */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		/** Minimum trip length in nights (return_date − dep_date). Round-trips only. */
		trip_duration_min?: number | null;
		/** Maximum trip length in nights (must be >= trip_duration_min). */
		trip_duration_max?: number | null;
		/** Minimum advance-purchase window in days (dep_date − search_date): keep demand from searches made at least this many days before departure. */
		search_window_min?: number | null;
		/** Maximum advance-purchase window in days (must be >= search_window_min). */
		search_window_max?: number | null;
		/** Number of most-recent days of search activity aggregated into the demand level (min 2, default 7, max 90 — a 1-day window is the current day, whose data is incomplete; data is kept for 90 days). */
		snapshot_window_days?: number;
		/** Maximum number of result rows. Default 20, max 200. */
		limit?: number;
	};
	'demand.listDestinations': {
		/** Origin selector `<Level>:<Code>` (e.g. `Country:US`), or `global` for all origins. Required for the destination endpoints. */
		origin?: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both for no departure-date filter (all departure dates). */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter (all departure dates). */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		/** Minimum trip length in nights (return_date − dep_date). Round-trips only. */
		trip_duration_min?: number | null;
		/** Maximum trip length in nights (must be >= trip_duration_min). */
		trip_duration_max?: number | null;
		/** Minimum advance-purchase window in days (dep_date − search_date): keep demand from searches made at least this many days before departure. */
		search_window_min?: number | null;
		/** Maximum advance-purchase window in days (must be >= search_window_min). */
		search_window_max?: number | null;
		/** Number of most-recent days of search activity aggregated into the demand level (min 2, default 7, max 90 — a 1-day window is the current day, whose data is incomplete; data is kept for 90 days). */
		snapshot_window_days?: number;
		/** Maximum number of result rows. Default 20, max 200. */
		limit?: number;
		/** Ranked output granularity: country (default) or city. Applies to destination/market (not audience). */
		level?: 'country' | 'city';
		/** Destination country selector `Country:<code>` (e.g. `Country:FR`). Optional and allowed ONLY together with level=city: it scopes the ranked destinations to a single country so that country’s cities are ranked. Must be a country — a City selector is rejected. */
		destination_country?: string;
	};
	'demand.listMarkets': {
		/** Destination selector `<Level>:<Code>`. Required for this endpoint. */
		destination: string;
		/** Start of the departure window (YYYY-MM-DD). Supply together with departure_date_to; omit both for no departure-date filter (all departure dates). */
		departure_date_from?: string;
		/** End of the departure window (YYYY-MM-DD). Supply together with departure_date_from; omit both for no departure-date filter (all departure dates). */
		departure_date_to?: string;
		traveler_type?: 'Solo' | 'Couple' | 'Group' | 'Family';
		trip_type?: 'oneway' | 'roundtrip';
		/** Minimum trip length in nights (return_date − dep_date). Round-trips only. */
		trip_duration_min?: number | null;
		/** Maximum trip length in nights (must be >= trip_duration_min). */
		trip_duration_max?: number | null;
		/** Minimum advance-purchase window in days (dep_date − search_date): keep demand from searches made at least this many days before departure. */
		search_window_min?: number | null;
		/** Maximum advance-purchase window in days (must be >= search_window_min). */
		search_window_max?: number | null;
		/** Number of most-recent days of search activity aggregated into the demand level (min 2, default 7, max 90 — a 1-day window is the current day, whose data is incomplete; data is kept for 90 days). */
		snapshot_window_days?: number;
		/** Maximum number of result rows. Default 20, max 200. */
		limit?: number;
		/** Ranked output granularity: country (default) or city. Applies to destination/market (not audience). */
		level?: 'country' | 'city';
		/** Origin country selector `Country:<code>` (e.g. `Country:US`). Optional and allowed ONLY together with level=city: it scopes the ranked origin markets to a single country so that country’s cities are ranked. Must be a country — a City selector is rejected. */
		origin_country?: string;
	};
	'discovery.cancelFlightAiSearch': {
		task_id: string;
	};
	'discovery.findDates': {
		/** IATA city or airport codes. See `origin_type` for how an untyped code is read. */
		origins: Array<string>;
		/** IATA city or airport codes. Omit for global discovery (`find_destination`) or to scan every destination from the origins. See `destination_type` for how an untyped code is read. */
		destinations?: Array<string>;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		departure_dates?: Array<string>;
		departure_date_ranges?: Array<JinkoDateRangeInput>;
		return_dates?: Array<string>;
		return_date_ranges?: Array<JinkoDateRangeInput>;
		stay_days?: number;
		stay_days_range?: {
			min: number;
			max: number;
		};
		trip_type: 'oneway' | 'roundtrip';
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** DEPRECATED — send `max_stops: 0` instead. Still accepted as the same filter. Setting it beside a non-zero `max_stops` is rejected. */
		direct_only?: boolean;
		/** How strict the freshness check on cached fares is. `standard` (default) returns fares estimated to be at least 80% likely to still be available at the cached price; `high` raises that to 95%, so fewer fares come back. */
		accuracy?: 'standard' | 'high';
		/** Keep only itineraries ticketed by these IATA carriers (the validating carrier, which issues the ticket). A codeshare segment marketed or operated by another airline does not change the match. Unlike `POST /v1/flight_search`, which matches the marketing carrier of every segment. */
		include_carriers?: Array<string>;
		/** Drop itineraries ticketed by these IATA carriers (the validating carrier). Must not overlap `include_carriers`. */
		exclude_carriers?: Array<string>;
		/** Caps the cached fare's total. Cached fares are priced for one adult. */
		max_total?: number;
		currency?: string;
		locale?: string;
		/** What `limit` counts depends on the route; 1 to 100, default 20. On `flight_calendar`, the maximum number of itineraries returned across the entire matching date range after `sort_by` is applied. This is a global result cap, not one itinerary per date pair: with the default `sort_by: lowest`,… */
		limit?: number;
		offset?: number;
		/** The order of the results. `lowest`, the only order today, is cheapest first by the cached one-adult total; on `find_destination` it orders destinations by their cheapest itinerary. Omit it for the same order. */
		sort_by?: 'lowest';
		intent?: JinkoIntentInputInput;
		/** Maximum stops per leg: `0` non-stop, `1` one connection, `2` two. Applies to every leg of the trip. `1` and `2` need at least one code in `destinations`. */
		max_stops?: number;
		departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		/** Also search every airport within this many kilometres (straight-line distance) of each origin code: an airport code is measured from that airport, a city code from the city. Widening only: the origins are always searched as well. Greater than 0, at most 500. */
		origin_radius_km?: number;
		/** Also search every airport within this many kilometres of each destination code. Same rules as `origin_radius_km`; needs at least one code in `destinations`. */
		destination_radius_km?: number;
		/** Shortest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Must not exceed `connection_time_max_minutes`. An itinerary whose connection times cannot be read is dropped. With either bound set, a response can hold fewer than `limit` itineraries even… */
		connection_time_min_minutes?: number;
		/** Longest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Same rules as `connection_time_min_minutes`. */
		connection_time_max_minutes?: number;
	};
	'discovery.findDestinations': {
		/** IATA city or airport codes. See `origin_type` for how an untyped code is read. */
		origins: Array<string>;
		/** IATA city or airport codes. Omit for global discovery (`find_destination`) or to scan every destination from the origins. See `destination_type` for how an untyped code is read. */
		destinations?: Array<string>;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		departure_dates?: Array<string>;
		departure_date_ranges?: Array<JinkoDateRangeInput>;
		return_dates?: Array<string>;
		return_date_ranges?: Array<JinkoDateRangeInput>;
		stay_days?: number;
		stay_days_range?: {
			min: number;
			max: number;
		};
		trip_type: 'oneway' | 'roundtrip';
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** Only direct flights: non-stop on every leg. */
		direct_only?: boolean;
		/** How strict the freshness check on cached fares is. `standard` (default) returns fares estimated to be at least 80% likely to still be available at the cached price; `high` raises that to 95%, so fewer fares come back. */
		accuracy?: 'standard' | 'high';
		/** Keep only itineraries ticketed by these IATA carriers (the validating carrier, which issues the ticket). A codeshare segment marketed or operated by another airline does not change the match. Unlike `POST /v1/flight_search`, which matches the marketing carrier of every segment. */
		include_carriers?: Array<string>;
		/** Drop itineraries ticketed by these IATA carriers (the validating carrier). Must not overlap `include_carriers`. */
		exclude_carriers?: Array<string>;
		/** Caps the cached fare's total. Cached fares are priced for one adult. */
		max_total?: number;
		currency?: string;
		locale?: string;
		/** The maximum number of destinations returned, 1 to 100, default 20. It counts destinations, not itineraries: each destination carries up to `flights_per_destination` itineraries. */
		limit?: number;
		offset?: number;
		/** The order of the results. `lowest`, the only order today, is cheapest first by the cached one-adult total; on `find_destination` it orders destinations by their cheapest itinerary. Omit it for the same order. */
		sort_by?: 'lowest';
		intent?: JinkoIntentInputInput;
		flights_per_destination?: number;
	};
	'discovery.flightCalendar': {
		/** IATA city or airport codes. See `origin_type` for how an untyped code is read. */
		origins: Array<string>;
		/** IATA city or airport codes. Omit for global discovery (`find_destination`) or to scan every destination from the origins. See `destination_type` for how an untyped code is read. */
		destinations?: Array<string>;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		departure_dates?: Array<string>;
		departure_date_ranges?: Array<JinkoDateRangeInput>;
		return_dates?: Array<string>;
		return_date_ranges?: Array<JinkoDateRangeInput>;
		stay_days?: number;
		stay_days_range?: {
			min: number;
			max: number;
		};
		trip_type: 'oneway' | 'roundtrip';
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** DEPRECATED — send `max_stops: 0` instead. Still accepted as the same filter. Setting it beside a non-zero `max_stops` is rejected. */
		direct_only?: boolean;
		/** How strict the freshness check on cached fares is. `standard` (default) returns fares estimated to be at least 80% likely to still be available at the cached price; `high` raises that to 95%, so fewer fares come back. */
		accuracy?: 'standard' | 'high';
		/** Keep only itineraries ticketed by these IATA carriers (the validating carrier, which issues the ticket). A codeshare segment marketed or operated by another airline does not change the match. Unlike `POST /v1/flight_search`, which matches the marketing carrier of every segment. */
		include_carriers?: Array<string>;
		/** Drop itineraries ticketed by these IATA carriers (the validating carrier). Must not overlap `include_carriers`. */
		exclude_carriers?: Array<string>;
		/** Caps the cached fare's total. Cached fares are priced for one adult. */
		max_total?: number;
		currency?: string;
		locale?: string;
		/** What `limit` counts depends on the route; 1 to 100, default 20. On `flight_calendar`, the maximum number of itineraries returned across the entire matching date range after `sort_by` is applied. This is a global result cap, not one itinerary per date pair: with the default `sort_by: lowest`,… */
		limit?: number;
		/** Deprecated: page with `page_token` instead. Skips this many itineraries. When cached fares expire between two requests, every later itinerary moves up and the one at the page boundary is skipped, so a read paged with `offset` can miss itineraries. A non-zero `offset` cannot be combined with… */
		offset?: number;
		/** The order of the results. `lowest`, the only order today, is cheapest first by the cached one-adult total; on `find_destination` it orders destinations by their cheapest itinerary. Omit it for the same order. */
		sort_by?: 'lowest';
		intent?: JinkoIntentInputInput;
		/** Maximum stops per leg: `0` non-stop, `1` one connection, `2` two. Applies to every leg of the trip. `1` and `2` need at least one code in `destinations`. */
		max_stops?: number;
		departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		/** Also search every airport within this many kilometres (straight-line distance) of each origin code: an airport code is measured from that airport, a city code from the city. Widening only: the origins are always searched as well. Greater than 0, at most 500. */
		origin_radius_km?: number;
		/** Also search every airport within this many kilometres of each destination code. Same rules as `origin_radius_km`; needs at least one code in `destinations`. */
		destination_radius_km?: number;
		/** Shortest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Must not exceed `connection_time_max_minutes`. An itinerary whose connection times cannot be read is dropped. With either bound set, a response can hold fewer than `limit` itineraries even… */
		connection_time_min_minutes?: number;
		/** Longest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Same rules as `connection_time_min_minutes`. */
		connection_time_max_minutes?: number;
		/** Reads the next page: the `next_page_token` of the previous response, sent with the same request (`limit` may change). The page starts right after the last itinerary of the previous page, so no itinerary is skipped when cached fares expire between pages. An itinerary whose price changes between… */
		page_token?: string;
	};
	'discovery.flightPriceAdvice': {
		origin: string;
		destination: string;
		departure_date: string;
		trip_type: 'oneway' | 'roundtrip';
		/** Return date in YYYY-MM-DD format, a real calendar date on or after departure_date. Required when trip_type is roundtrip; must be omitted when trip_type is oneway. */
		return_date?: string;
		/** Actual number of flight connections: 0 for nonstop, 1, or 2. Omit when unknown. For a round trip, 0 means nonstop on both the outbound and the inbound flight; 1 and 2 are not covered for round trips. */
		stops?: 0 | 1 | 2;
		cabin_class: 'economy' | 'premium_economy' | 'business' | 'first';
		current_price: JinkoFlightPriceAdviceAmountInput;
		intent?: JinkoIntentInputInput;
	};
	'discovery.flightSchedule': {
		origin: string;
		destination: string;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		/** `oneway` returns trips observed as one-way offers and takes no `return_date`. `roundtrip` returns observed outbound + inbound pairings and requires `return_date`. */
		trip_type: 'oneway' | 'roundtrip';
		/** Local departure day of the outbound journey. */
		departure_date: string;
		/** Local departure day of the inbound journey. Required when `trip_type` is `roundtrip`; not accepted when it is `oneway`. */
		return_date?: string;
		/** Filters on the trip’s cabin (the highest over its segments). Omit for all cabins — unlike flight search there is no economy default. */
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** Most stops allowed in EACH direction. Omit for no bound. */
		max_stops?: number;
		/** Page size. Defaults to 50. */
		limit?: number;
		/** `pagination.next_page_token` of the previous page. Send it with the same request fields. */
		page_token?: string;
		intent?: JinkoIntentInputInput;
	};
	'discovery.getFlightAiSearch': {
		task_id: string;
	};
	'discovery.lowestFare': {
		/** IATA city or airport codes. See `origin_type` for how an untyped code is read. */
		origins: Array<string>;
		/** IATA city or airport codes. Omit for global discovery (`find_destination`) or to scan every destination from the origins. See `destination_type` for how an untyped code is read. */
		destinations?: Array<string>;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		departure_dates?: Array<string>;
		departure_date_ranges?: Array<JinkoDateRangeInput>;
		return_dates?: Array<string>;
		return_date_ranges?: Array<JinkoDateRangeInput>;
		stay_days?: number;
		stay_days_range?: {
			min: number;
			max: number;
		};
		trip_type: 'oneway' | 'roundtrip';
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** DEPRECATED — send `max_stops: 0` instead. Still accepted as the same filter. Setting it beside a non-zero `max_stops` is rejected. */
		direct_only?: boolean;
		/** How strict the freshness check on cached fares is. `standard` (default) returns fares estimated to be at least 80% likely to still be available at the cached price; `high` raises that to 95%, so fewer fares come back. */
		accuracy?: 'standard' | 'high';
		/** Keep only itineraries ticketed by these IATA carriers (the validating carrier, which issues the ticket). A codeshare segment marketed or operated by another airline does not change the match. Unlike `POST /v1/flight_search`, which matches the marketing carrier of every segment. */
		include_carriers?: Array<string>;
		/** Drop itineraries ticketed by these IATA carriers (the validating carrier). Must not overlap `include_carriers`. */
		exclude_carriers?: Array<string>;
		/** Caps the cached fare's total. Cached fares are priced for one adult. */
		max_total?: number;
		currency?: string;
		locale?: string;
		/** The maximum number of itineraries returned, cheapest first; 1 to 100, default 10. */
		limit?: number;
		offset?: number;
		/** The order of the results. `lowest`, the only order today, is cheapest first by the cached one-adult total; on `find_destination` it orders destinations by their cheapest itinerary. Omit it for the same order. */
		sort_by?: 'lowest';
		intent?: JinkoIntentInputInput;
		/** Maximum stops per leg: `0` non-stop, `1` one connection, `2` two. Applies to every leg of the trip. `1` and `2` need at least one code in `destinations`. */
		max_stops?: number;
		departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		/** Also search every airport within this many kilometres (straight-line distance) of each origin code: an airport code is measured from that airport, a city code from the city. Widening only: the origins are always searched as well. Greater than 0, at most 500. */
		origin_radius_km?: number;
		/** Also search every airport within this many kilometres of each destination code. Same rules as `origin_radius_km`; needs at least one code in `destinations`. */
		destination_radius_km?: number;
		/** Shortest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Must not exceed `connection_time_max_minutes`. An itinerary whose connection times cannot be read is dropped. With either bound set, a response can hold fewer than `limit` itineraries even… */
		connection_time_min_minutes?: number;
		/** Longest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Same rules as `connection_time_min_minutes`. */
		connection_time_max_minutes?: number;
	};
	'discovery.monitorPrice': {
		origin: string;
		destination: string;
		departure_date: string;
		return_date?: string;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first';
		/** DEPRECATED — send `max_stops: 0` instead. Still accepted as the same filter. Setting it beside a non-zero `max_stops` is rejected. */
		direct_only?: boolean;
		/** Maximum stops per leg: `0` non-stop, `1` one connection, `2` two. Applies to every leg of the trip. */
		max_stops?: number;
		departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		/** Also search every airport within this many kilometres (straight-line distance) of the origin: an airport code is measured from that airport, a city code from the city. Widening only. Greater than 0, at most 500. */
		origin_radius_km?: number;
		/** Also search every airport within this many kilometres of the destination. Same rules as `origin_radius_km`. */
		destination_radius_km?: number;
		/** Shortest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Must not exceed `connection_time_max_minutes`. An itinerary whose connection times cannot be read is dropped. With either bound set, `flight` is the cheapest cached itinerary whose… */
		connection_time_min_minutes?: number;
		/** Longest acceptable layover, in minutes, applied to every connection of every leg; a non-stop leg passes. Same rules as `connection_time_min_minutes`. */
		connection_time_max_minutes?: number;
		/** Caps the cached fare’s total. Cached fares are priced for one adult, so this is the cap on one adult’s fare. */
		max_total?: number;
		include_carriers?: Array<string>;
		exclude_carriers?: Array<string>;
		/** How strict the freshness check on cached fares is. `standard` (default) returns fares estimated to be at least 80% likely to still be available at the cached price; `high` raises that to 95%, so fewer fares come back. */
		accuracy?: 'standard' | 'high';
		currency?: string;
		locale?: string;
		intent?: JinkoIntentInputInput;
	};
	'discovery.startFlightAiSearch': {
		/** Makes a retried message safe: a retry with the same key answers the first message again instead of sending a second one. Keys are scoped to the caller, not to the conversation, and the retried body is not compared: a different message needs a new key. 1–200 characters. */
		idempotencyKey?: string;
		/** `wait=N` (RFC 7240): answer after at most N seconds, never more than 20, with `202` and the early reply if the task has not ended by then. `wait=0` answers at once. Without it the wait is 20 seconds. The wait applied is returned in `Preference-Applied`. */
		prefer?: string;
		/** The traveller's request in one sentence, or the answer to the question asked in the previous turn. */
		text: string;
		/** The conversation to continue, from an earlier answer. Omit to start a new conversation. */
		context_id?: string;
		/** The task of that conversation the message answers. Optional: without it, a message continues the task waiting for an answer, or starts a new one. */
		task_id?: string;
		/** Currency of the prices (ISO 4217). */
		currency?: string;
		/** How much the search may do before it answers. `low` answers soonest; `high` checks the most and searches the most options. Defaults to `medium`. */
		effort?: 'low' | 'medium' | 'high';
		/** The traveller's IANA time zone. Relative dates such as "next weekend" or "in March" are computed in it. */
		timezone: string;
		intent?: JinkoIntentInputInput;
	};
	'hotels.cancelAiSearch': {
		task_id: string;
	};
	'hotels.get': {
		/** The `hotel_id` of a hotel from hotel_search, passed exactly as received and URL-encoded as one path segment. It is opaque: do not parse or build it. */
		hotel_id: string;
		checkin?: string;
		checkout?: string;
	};
	'hotels.getAiSearch': {
		task_id: string;
	};
	'hotels.getPriceGuarantee': {
		id: string;
		/** How long this call waits for a request that is still pending, 0–20 seconds (default 0). */
		wait_seconds?: number | null;
	};
	'hotels.listReviews': {
		/** The `hotel_id` of a hotel from hotel_search, or the `id` hotel_details returns, passed exactly as received and URL-encoded as one path segment. It is opaque: do not parse or build it. */
		hotel_id: string;
		/** Reviews per page, 1 to 50. Default 10. */
		limit?: number;
		/** Reviews to skip before this page. Default 0. */
		offset?: number | null;
	};
	'hotels.requestPriceGuarantee': {
		/** The kind of product the request is about. Only `hotel` exists today. */
		product: 'hotel';
		/** What is asked for. `price_parity` (the default, and the only value today) asks for the reference price, nothing lower. */
		objective?: 'price_parity';
		/** The hotel offer the traveller compared: `hotels[].offers[].trip_item_token` from `POST /v1/hotel_search`. It names the hotel, the dates, the party and the rate. An offer is kept for 75 minutes after the search that returned it. */
		trip_item_token: string;
		reference: JinkoBestPriceGuaranteeReferenceInput;
		/** How long this call waits for the result before answering, 0–20 seconds (default 0: answer at once). It only decides when the call returns; the review continues either way, and a call that waited without a result answers `pending`. */
		wait_seconds?: number;
		intent?: JinkoIntentInputInput;
	};
	'hotels.search': {
		/** Opaque continuation handle returned by a prior hotel_search. Send this field by itself; the search session keeps destination, dates, occupancy, currency and filters. */
		next_handle?: string;
		intent?: JinkoIntentInputInput;
		query?: string;
		/** The city to search, by name. Send it with `country_code`: city names are not unique, and a `city_name` without `country_code` is refused with 400, also beside `query`. With `hotel_ids`, `hotel_name`, or `latitude` and `longitude`, the city does not set the search area and `country_code` is… */
		city_name?: string;
		country_code?: string;
		latitude?: number;
		longitude?: number;
		/** Half the side, in km, of the square searched around `latitude`/`longitude` (default 20, at most 50). The hotel source searches a square, not a circle, and no hotel is dropped by distance, so a hotel near a corner can be up to 1.414 × max(`radius_km`, 1) km from the centre (see each hotel’s… */
		radius_km?: number;
		hotel_ids?: Array<string>;
		/** Search one specific hotel by its name. The name is matched against the hotel catalog. The closest match is priced when it scores at least 0.7 and, below 0.9, when its name has every distinctive word of the requested name. The response then has `destination_resolution.shape` `hotel_name` plus… */
		hotel_name?: string;
		/** Arrival date, `YYYY-MM-DD`. Today or later: today in `timezone` when given, else today anywhere in the `country_code` country, else today in UTC. */
		checkin?: string;
		/** Departure date, `YYYY-MM-DD`. After `checkin`: a stay has at least one night. */
		checkout?: string;
		/** The traveler's IANA time zone, such as `Pacific/Honolulu`: `checkin` may be today there, so a stay that starts tonight is accepted while the UTC date is already tomorrow. Without it, today is the date anywhere in the `country_code` country (its latest time zone), or in UTC when the country is… */
		timezone?: string;
		/** Each array element requests one room. One occupancy returns a one-room offer and keeps the deprecated `rooms[].rates[]` compatibility projection; multiple occupancies return multi-room `offers[]`. Add the chosen offer’s trip_item_token to a trip once. */
		occupancies?: Array<JinkoOccupancyInput>;
		/** Deprecated: use `occupancies` instead, one element per room with its own `adults`. Shorthand for the adults of the whole party: without `rooms` one room is priced for all of them, with `rooms` they are spread evenly over that many rooms. Ignored when `occupancies` is sent. */
		adults?: number;
		/** Deprecated: use `occupancies[].children_ages` instead, which places each child in a room. Shorthand for the age of each child of the whole party, spread over the rooms of `rooms`. Ignored when `occupancies` is sent. */
		children?: Array<number>;
		/** Deprecated: use `occupancies` instead, one element per room. Shorthand for how many rooms the `adults` and `children` of the party are spread over, evenly. Ignored when `occupancies` is sent. */
		rooms?: number;
		currency?: string;
		/** The lead guest’s nationality, ISO 3166-1 alpha-2 (`FR`). Sent to the hotel supplier, which can offer different rates and prices by nationality, and kept on the offers this search returns. When omitted, `US` is used. The value applied is echoed in `search_context.guest_nationality`. */
		guest_nationality?: string;
		/** Minimum guest score (0-10) for destination searches. When omitted, or 0, no floor applies, and hotels without a guest score are returned too. Ignored with hotel_name or hotel_ids. */
		min_rating?: number;
		min_star_rating?: number;
		/** Deprecated: use `min_star_rating` and `max_star_rating` instead; send the same value as both for an exact match. Still applied: it fills whichever of the two bounds the request leaves unset. */
		star_rating?: number;
		max_star_rating?: number;
		/** Minimum number of guest reviews. */
		min_reviews?: number;
		/** Requested page size (default 50, at most 200); next_handle returns the next page of the same search. A hotel_name or hotel_ids search returns every named hotel that has rates. */
		max_results?: number;
		/** Deprecated: use `next_handle` instead. Skips this many hotels at the hotel source before the first page, default 0. A search that answers with `next_handle` refuses a non-zero offset: page by sending that handle alone. */
		offset?: number;
		/** Keep only hotels with at least one rate whose per-night price (per room, in the request currency) is at least this amount, and at most `max_budget_per_night` when that is also sent; qualifying hotels keep all their rates, including rates outside the band. Must not exceed `max_budget_per_night`;… */
		min_budget_per_night?: number;
		/** Keep only hotels whose cheapest per-night price (per room, in the request currency) is within this budget; qualifying hotels keep all their rates. With `min_budget_per_night`, a hotel qualifies when at least one of its rates is within the band, not only its cheapest. */
		max_budget_per_night?: number;
		/** Filter by property type id. Each entry is a numeric property type id, as a string; property type names are refused. */
		hotel_type_ids?: Array<string>;
		chain_ids?: Array<string>;
		/** Filter by facility. Each entry is a Jinko facility dictionary id (numeric, as a string), listed in the docs under Hotel facility dictionary. Facility names are refused on this endpoint. */
		facility_ids?: Array<string>;
		/** Order of the hotels of a destination search. `recommended`, the default, is the hotel source's own recommended order, weighted by popularity, review quality and content completeness. `lowest` is cheapest per night first (per room, in the request currency). With `intent.user_intent` the hotels of… */
		sort_by?: 'recommended' | 'lowest';
	};
	'hotels.startAiSearch': {
		/** Makes a retried message safe: a retry with the same key answers the first message again instead of sending a second one. Keys are scoped to the caller, not to the conversation, and the retried body is not compared: a different message needs a new key. 1–200 characters. */
		idempotencyKey?: string;
		/** `wait=N` (RFC 7240): answer after at most N seconds, never more than 20, with `202` and the early reply if the task has not ended by then. `wait=0` answers at once. Without it the wait is 20 seconds. The wait applied is returned in `Preference-Applied`. */
		prefer?: string;
		/** The traveller's request in one sentence, or the answer to the question asked in the previous turn. */
		text: string;
		/** The conversation to continue, from an earlier answer. Omit to start a new conversation. */
		context_id?: string;
		/** The task of that conversation the message answers. Optional: without it, a message continues the task waiting for an answer, or starts a new one. */
		task_id?: string;
		/** Currency of the prices (ISO 4217). */
		currency?: string;
		/** Nationality of the guests (ISO 3166-1 alpha-2). */
		guest_nationality?: string;
		/** How much the search may do before it answers. `low` answers soonest; `high` checks the most and searches the most options. Defaults to `medium`. */
		effort?: 'low' | 'medium' | 'high';
		/** The traveller's IANA time zone. Relative dates such as "next weekend" or "tonight" are computed in it. */
		timezone: string;
		intent?: JinkoIntentInputInput;
	};
	'trips.checkout': {
		trip_id: string;
		/** Your own reference for this booking, such as your user, order or session id: 1 to 200 printable ASCII characters. Every webhook event about the booking carries it back unchanged as `client_reference_id`, so you can route the event in your own systems. Omit it on a later checkout to keep the… */
		client_reference_id?: string;
		intent?: JinkoIntentInputInput;
	};
	'trips.get': {
		trip_id: string;
	};
	'trips.getPaymentAttempt': {
		trip_id: string;
		payment_attempt_id: string;
	};
	'trips.listAncillaries': {
		trip_id: string;
	};
	'trips.searchFlights': {
		/** 3-letter IATA city or airport code. See `origin_type` for how an untyped code is read. `origin` and `destination` must differ. A 3-letter code the platform’s location catalog does not recognise is not refused: it is searched as an airport, and if no provider sells it the search answers `result:… */
		origin?: string;
		/** 3-letter IATA city or airport code. See `destination_type` for how an untyped code is read: LAX alone is the Los Angeles CITY; send `destination_type: "airport"` for the airport only. `origin` and `destination` must differ. A 3-letter code the platform’s location catalog does not recognise is… */
		destination?: string;
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		origin_type?: 'city' | 'airport';
		/** How to read the code: `city` searches every airport of the city, `airport` only that one airport. Omit it and the platform applies one rule: a code that names a multi-airport city is searched as the city; every other code is searched as the airport. Untyped NYC, LON or PAR is the city; untyped… */
		destination_type?: 'city' | 'airport';
		/** Departure date, `YYYY-MM-DD`: the local date at `origin`. Required in search mode, with `origin` and `destination`; not allowed beside `offer_token`. A date that does not exist on the calendar (`2026-02-30`) is refused with 422 naming the field. Live search accepts dates up to 380 days ahead,… */
		departure_date?: string;
		/** Return date, `YYYY-MM-DD`, on or after `departure_date` (a same-day return is valid). Sending it makes the search a round trip; see `trip_type`. Up to 380 days ahead, as for `departure_date`: a later date is refused with 400 `BAD_REQUEST`, and the message names `return_date`. */
		return_date?: string;
		/** `oneway` or `roundtrip`. Omit it and `return_date` decides: present is a round trip, absent a one-way trip. `roundtrip` requires `return_date`, and `oneway` refuses it (422 naming `return_date`). */
		trip_type?: 'oneway' | 'roundtrip';
		/** Omit this field or send `null` to let the provider default the search to economy without applying a cabin filter. Send an explicit enum value to require each fare’s representative cabin to equal it. The representative cabin is the cabin on the longest flight segment; shorter connecting segments… */
		cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first' | null;
		/** DEPRECATED — send `max_stops: 0` instead. Still accepted: `direct_only` is folded into `max_stops` (`true` becomes `max_stops: 0`) before the search runs, so only `max_stops` reaches the platform. Setting it beside a non-zero `max_stops` is rejected. */
		direct_only?: boolean;
		/** Maximum stops per leg: `0` non-stop (the way to ask for direct flights), `1` one connection, `2` two. Applies to every leg of the trip. */
		max_stops?: number;
		/** Branded fare ladder: several fares per itinerary (upsell options). Defaults to `true` when omitted; send `false` for a single fare per itinerary and a smaller response. An offer carries at most 10 fares, the cheapest fare of each cabin kept first; a provider that sells no fare ladder returns a… */
		multi_fare?: boolean;
		/** Drop fares whose total price (all passengers) exceeds this cap, in `currency`, major units. A fare priced in another currency is usually converted to `currency` with the platform’s FX rate before the comparison, but not always: a provider whose first priced offer is already in `currency` drops… */
		max_total?: number;
		/** Keep only itineraries marketed by these IATA carriers. Matching means every segment is marketed by a listed carrier (codeshares count by marketing carrier). When nothing matches, the search returns no offers with `result: no_matches`; the platform never widens to other carriers. */
		include_carriers?: Array<string>;
		/** Drop itineraries marketed by these IATA carriers. Must not overlap `include_carriers`. */
		exclude_carriers?: Array<string>;
		departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_departure_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		return_arrival_time_range?: JinkoTimeRangeInput & JinkoJsonValue;
		/** Shortest acceptable layover, in minutes, applied to every connection of every leg. Must not exceed `connection_time_max_minutes`. Conservative, like `refundable_only`: an itinerary with a connection whose times are unknown cannot be checked and is dropped. */
		connection_time_min_minutes?: number;
		/** Longest acceptable layover, in minutes, applied to every connection of every leg. Conservative in the same way as `connection_time_min_minutes`: a connection whose times are unknown drops the itinerary. */
		connection_time_max_minutes?: number;
		/** Cap each leg’s door-to-door elapsed travel time, in minutes. */
		max_total_duration_minutes?: number;
		/** Keep only fares that can be cancelled before departure (with or without a fee). Conservative: a fare whose rules the platform cannot verify is DROPPED, so carriers that publish no rule data disappear under this filter. The filter reads the before-departure cancellation rules only;… */
		refundable_only?: boolean;
		/** Keep only fares that allow a voluntary change. Conservative in the same way as `refundable_only`: unverifiable fares are dropped. The filter reads the before-departure change rules only; `is_changeable` on a returned fare is the wider reading `refundable_only` describes. */
		changeable_only?: boolean;
		/** Keep only fares whose price already includes a checked bag on EVERY segment. Conservative, like `refundable_only`: a segment that states no allowance makes the fare unverifiable and it is dropped. The response flag of the same name is read from the first segment that states an allowance, not… */
		checked_bag_included?: boolean;
		/** Keep only itineraries marketed end-to-end by one carrier. */
		single_carrier_only?: boolean;
		/** Restrict connections to these airports: an itinerary qualifies only when EVERY connection is one of them. Non-stop itineraries have no connection to check and are kept. Some providers are asked for at most the first 9 listed airports per leg; the whole list is still applied to what they return. */
		via_airports?: Array<string>;
		/** Ban connections at these airports. Must not overlap `via_airports`. */
		exclude_via_airports?: Array<string>;
		/** Keep only itineraries whose every segment flies one of these IATA equipment codes. Conservative, like `refundable_only`: a segment whose equipment is unknown makes the itinerary unverifiable and it is dropped, so a provider that reports no equipment (see `aircraft` on the segment) disappears… */
		aircraft_types?: Array<string>;
		/** ADDITIONAL departure airports searched alongside `origin`. Widening only — the anchor in `origin` is always searched, so this can add results but never remove any. THE ANCHOR DECIDES RANKING AND TRUNCATION, which makes the two airports NOT interchangeable: measured on one route, anchor `JFK`… */
		origin_alternate_airports?: Array<string>;
		/** ADDITIONAL arrival airports searched alongside `destination`. Widening only — the anchor in `destination` is always searched, so this can add results but never remove any. THE ANCHOR DECIDES RANKING AND TRUNCATION, which makes the two airports NOT interchangeable the same way… */
		destination_alternate_airports?: Array<string>;
		/** Also search the alternate airports around each leg’s origin and destination. Widening: more results, not fewer. */
		nearby_airports?: boolean;
		/** Keep only itineraries whose connections leave from the same airport they arrived at (no cross-town transfer). */
		same_connection_airport_only?: boolean;
		/** Keep only round trips that return to the airport the trip departed from. Round trip only: on a one-way search it is accepted and has no effect. */
		same_origin_airport_only?: boolean;
		/** Keep only round trips whose return departs from the airport the outbound arrived at. Round trip only: on a one-way search it is accepted and has no effect. */
		same_turnaround_airport_only?: boolean;
		/** TOTAL number of flights to return (1–300), not a per-page size: `limit: 5` returns at most five flights. Search mode only. Omit to let the platform choose: the cheapest flight plus up to 100 alternatives, so up to 101 flights. Applied after the cross-provider merge and sort, so it only trims the… */
		limit?: number;
		/** Search mode only. The longest the search waits for results, in seconds (5–55). When set, the search stops waiting this many seconds after the request reaches Jinko and answers with the offers found by then, which may be fewer than a search without it returns. When none had been found, `offers`… */
		max_wait_seconds?: number;
		/** Adult travelers (12+). At most 9 travellers who need a seat: `adults + children` ≤ 9. Lap infants are not counted. */
		adults?: number;
		/** Child travelers (2–11). At most 9 travellers who need a seat: `adults + children` ≤ 9. Lap infants are not counted. */
		children?: number;
		/** Infant travelers (under 2), traveling on an adult’s lap. Seated infants (own seat) are not supported. */
		infants?: number;
		/** ISO 4217 currency code, case-insensitive (`eur` is `EUR`): prices come back with the upper-case code and a `display`. Defaults to USD. A currency the platform cannot price in is refused with 400. */
		currency?: string;
		locale?: string;
		/** Price-check mode: re-price one known offer instead of searching a route. Route and filter fields are not allowed beside it (422); the passenger counts and `currency` are. Two kinds of token behave differently. A cached-itinerary `offer_token` from `flight_calendar`, `find_dates`, `lowest_fare`,… */
		offer_token?: string;
		intent?: JinkoIntentInputInput;
	};
	'trips.selectAncillaries': {
		trip_id: string;
		item_id: string;
		selections: Array<{
			/** The `offer_id` of an offer in the item’s `available_ancillaries`, exactly as received. */
			offer_id: string;
			/** The server resolves the category from the offer. */
			category?: string;
			/** Use the traveler's `traveler_ref` from GET /v1/trip. Required for a special meal or assistance offer (`ssr_code`). */
			traveler_ref?: string;
			/** For a seat, pass the offer's one `segment_ref_id`. For a special meal or assistance offer (`ssr_code`) it may be left out; when sent, it must be the offer's `segment_ref_ids`. */
			segment_ref_ids?: Array<string>;
			/** The seat to assign, required when the offer is a seat offer. Pick one from the offer's `seat_map.seats` with `available` true. One seat per passenger per segment, and each seat to at most one passenger. */
			seat_number?: string;
			journey_ref_id?: string;
			quantity?: number;
		}>;
		intent?: JinkoIntentInputInput;
	};
	'trips.update': {
		trip_id?: string;
		add_item?: {
			trip_item_token: string;
			/** HOTEL ITEMS ONLY. Free-text special requests for the property, one per entry — late arrival, quiet room, high floor, bedding preference, non-smoking room, baby cot, accessibility needs. They apply to the whole stay and are forwarded to the hotel supplier with the booking as REQUESTS ONLY:… */
			special_requests?: Array<string>;
			/** POST-BOOKING CATALOGUE OFFERS ONLY (a `pba_` trip_item_token from `POST /v1/get_booking_ancillaries`): the booking traveler the seat, bag, special meal or assistance request is for, as the catalogue's `travelers[].traveler_ref` names them. A special meal or assistance request goes in a trip of… */
			traveler_ref?: string;
			/** POST-BOOKING CATALOGUE SEAT OFFERS ONLY: the seat chosen on the offer's seat map. Only paid seats are sold after ticketing. A bag offer takes no seat_number: it already names the number of bags, so pick the offer for the number wanted. */
			seat_number?: string;
		};
		remove_item?: {
			item_id: string;
		};
		upsert_travelers?: {
			/** Travelers on the trip (replaces all). Required to complete a booking; the first traveler also supplies the booking contact name. */
			travelers: Array<JinkoTravelerInput>;
			contact?: JinkoContactInput;
		};
		hotel_room_guests?: JinkoHotelRoomGuestsInput;
		intent?: JinkoIntentInputInput;
	};
};

export type JinkoOperationOutputs = {
	'account.health':
		| JinkoHealthResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.commitExchange':
		| JinkoExchangeCommitResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.commitFlightRefund':
		| JinkoFlightRefundCommitResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.commitHotelCancellation':
		| JinkoHotelCancelCommitResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.get':
		| JinkoGetBookingResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.getExchange':
		| JinkoExchangeStatusResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.getFlightRefund':
		| JinkoFlightRefundStatusResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.getHotelCancellation':
		| JinkoHotelCancelStatusResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.listAncillaries':
		| JinkoGetBookingAncillariesResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.previewFlightRefund':
		| JinkoFlightRefundPreviewResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.previewHotelCancellation':
		| JinkoHotelCancelPreviewResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.priceExchange':
		| JinkoExchangePriceResponse
		| { ok: true; status: number; body?: unknown };
	'bookings.shopExchange':
		| JinkoExchangeShopResponse
		| { ok: true; status: number; body?: unknown };
	'cars.commitCancellation':
		| JinkoCarCancelCommitResponse
		| { ok: true; status: number; body?: unknown };
	'cars.getCancellation':
		| JinkoCarCancelStatusResponse
		| { ok: true; status: number; body?: unknown };
	'cars.previewCancellation':
		| JinkoCarCancelPreviewResponse
		| { ok: true; status: number; body?: unknown };
	'cars.search':
		| JinkoCarSearchResponse
		| { ok: true; status: number; body?: unknown };
	'demand.getAudienceTrend':
		| JinkoTrendResponse
		| { ok: true; status: number; body?: unknown };
	'demand.getDestinationTrend':
		| JinkoTrendResponse
		| { ok: true; status: number; body?: unknown };
	'demand.getMarketTrend':
		| JinkoTrendResponse
		| { ok: true; status: number; body?: unknown };
	'demand.getTrend':
		| JinkoTrendResponse
		| { ok: true; status: number; body?: unknown };
	'demand.listAudiences':
		| JinkoAudienceResponse
		| { ok: true; status: number; body?: unknown };
	'demand.listDestinations':
		| JinkoDestinationResponse
		| { ok: true; status: number; body?: unknown };
	'demand.listMarkets':
		| JinkoMarketResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.cancelFlightAiSearch':
		| JinkoFlightAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'discovery.findDates':
		| JinkoFlightCalendarResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.findDestinations':
		| JinkoFindDestinationResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.flightCalendar':
		| JinkoFlightCalendarResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.flightPriceAdvice':
		| JinkoFlightPriceAdviceResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.flightSchedule':
		| JinkoFlightScheduleResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.getFlightAiSearch':
		| JinkoFlightAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'discovery.lowestFare':
		| JinkoFlightCalendarResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.monitorPrice':
		| JinkoPriceMonitoringResponse
		| { ok: true; status: number; body?: unknown };
	'discovery.startFlightAiSearch':
		| JinkoFlightAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'hotels.cancelAiSearch':
		| JinkoHotelAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'hotels.get':
		| JinkoHotelDetailsResponse
		| { ok: true; status: number; body?: unknown };
	'hotels.getAiSearch':
		| JinkoHotelAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'hotels.getPriceGuarantee':
		| JinkoBestPriceGuaranteeResponse
		| { ok: true; status: number; body?: unknown };
	'hotels.listReviews':
		| JinkoHotelReviewsResponse
		| { ok: true; status: number; body?: unknown };
	'hotels.requestPriceGuarantee':
		| JinkoBestPriceGuaranteeResponse
		| { ok: true; status: number; body?: unknown };
	'hotels.search':
		| JinkoHotelSearchResponse
		| { ok: true; status: number; body?: unknown };
	'hotels.startAiSearch':
		| JinkoHotelAiSearchAnswer
		| { ok: true; status: number; body?: unknown };
	'trips.checkout':
		| JinkoCheckoutResponse
		| { ok: true; status: number; body?: unknown };
	'trips.get':
		| JinkoGetTripResponse
		| { ok: true; status: number; body?: unknown };
	'trips.getPaymentAttempt':
		| JinkoPaymentAttemptOutcome
		| { ok: true; status: number; body?: unknown };
	'trips.listAncillaries':
		| JinkoTripAncillariesResponse
		| { ok: true; status: number; body?: unknown };
	'trips.searchFlights':
		| JinkoFlightSearchResponse
		| { ok: true; status: number; body?: unknown };
	'trips.selectAncillaries':
		| JinkoAncillaryResponse
		| { ok: true; status: number; body?: unknown };
	'trips.update':
		| JinkoTripResponse
		| { ok: true; status: number; body?: unknown };
};
