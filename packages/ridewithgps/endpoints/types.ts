import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Ride with GPS leaves some nested attributes and guide page blocks open.
// Response objects preserve additions. List envelopes must still carry their items.
const numeric = z.union([z.number(), z.string()]);
const identifier = z.union([z.string(), z.number()]);
const segment = identifier.refine(
	(x) =>
		!['', '.', '..'].includes(String(x)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(x)),
);
const resultUserSummary = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultUser = z.looseObject({
	id: identifier.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	display_name: z.string().nullish(),
	email: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultClubMember = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	active: z.boolean().nullish(),
	admin: z.boolean().nullish(),
	manages_routes: z.boolean().nullish(),
	manages_members: z.boolean().nullish(),
	manages_billing: z.boolean().nullish(),
	approved_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	invited: z.boolean().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	invitation: z
		.looseObject({
			invite_url: z.string().nullish(),
			last_sent_at: z.string().nullish(),
			send_count: numeric.nullish(),
		})
		.nullish(),
	user: resultUser.nullish(),
});
const resultPaginationMeta = z.looseObject({
	record_count: numeric.nullish(),
	page_count: numeric.nullish(),
	page_size: numeric.nullish(),
	next_page_url: z.string().nullish(),
});
const resultCollectionSummary = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	cover: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultRouteSummary = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country_code: z.string().nullish(),
	distance: numeric.nullish(),
	elevation_gain: numeric.nullish(),
	elevation_loss: numeric.nullish(),
	first_lat: numeric.nullish(),
	first_lng: numeric.nullish(),
	last_lat: numeric.nullish(),
	last_lng: numeric.nullish(),
	sw_lat: numeric.nullish(),
	sw_lng: numeric.nullish(),
	ne_lat: numeric.nullish(),
	ne_lng: numeric.nullish(),
	track_type: z.string().nullish(),
	terrain: z.string().nullish(),
	difficulty: z.string().nullish(),
	unpaved_pct: numeric.nullish(),
	surface: z.string().nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
});
const resultTripSummary = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	departed_at: z.string().nullish(),
	time_zone: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country_code: z.string().nullish(),
	activity_type: z.string().nullish(),
	fit_sport: numeric.nullish(),
	fit_sub_sport: numeric.nullish(),
	stationary: z.boolean().nullish(),
	distance: numeric.nullish(),
	duration: numeric.nullish(),
	moving_time: numeric.nullish(),
	elevation_gain: numeric.nullish(),
	elevation_loss: numeric.nullish(),
	first_lat: numeric.nullish(),
	first_lng: numeric.nullish(),
	last_lat: numeric.nullish(),
	last_lng: numeric.nullish(),
	sw_lat: numeric.nullish(),
	sw_lng: numeric.nullish(),
	ne_lat: numeric.nullish(),
	ne_lng: numeric.nullish(),
	track_type: z.string().nullish(),
	terrain: z.string().nullish(),
	difficulty: z.string().nullish(),
	avg_speed: numeric.nullish(),
	max_speed: numeric.nullish(),
	avg_cad: numeric.nullish(),
	min_cad: numeric.nullish(),
	max_cad: numeric.nullish(),
	avg_hr: numeric.nullish(),
	min_hr: numeric.nullish(),
	max_hr: numeric.nullish(),
	avg_watts: numeric.nullish(),
	min_watts: numeric.nullish(),
	max_watts: numeric.nullish(),
	calories: numeric.nullish(),
	device: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultCollection = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	cover: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	routes: z.array(resultRouteSummary).nullish(),
	trips: z.array(resultTripSummary).nullish(),
});
const resultEventParticipantUser = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultEventParticipant = z.looseObject({
	user: resultEventParticipantUser.nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultEventSummary = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	logo_url: z.string().nullish(),
	banner_url: z.string().nullish(),
	location: z.string().nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	time_zone: z.string().nullish(),
	start_date: z.string().nullish(),
	start_time: z.string().nullish(),
	end_date: z.string().nullish(),
	end_time: z.string().nullish(),
	all_day: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	rsvp_limit: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inputEventPayload = z.strictObject({
	event: z.strictObject({
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		visibility: z.string().optional(),
		location: z.string().optional(),
		lat: z.number().optional(),
		lng: z.number().optional(),
		time_zone: z.string().nullable().optional(),
		start_date: z.string().optional(),
		start_time: z.string().optional(),
		end_date: z.string().optional(),
		end_time: z.string().optional(),
		logo: FileInputSchema.nullable().optional(),
		banner: FileInputSchema.nullable().optional(),
		archived: z.boolean().optional(),
		rsvp_limit: z.number().int().nullable().optional(),
		route_ids: z.array(identifier).optional(),
		organizer_ids: z.array(identifier).optional(),
	}),
});
const resultPhoto = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	highlighted: z.boolean().nullish(),
	caption: z.string().nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	elevation: numeric.nullish(),
	location: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country_code: z.string().nullish(),
	created_at: z.string().nullish(),
});
const resultEvent = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	logo_url: z.string().nullish(),
	banner_url: z.string().nullish(),
	location: z.string().nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	time_zone: z.string().nullish(),
	start_date: z.string().nullish(),
	start_time: z.string().nullish(),
	end_date: z.string().nullish(),
	end_time: z.string().nullish(),
	all_day: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	rsvp_limit: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	organizers: z.array(resultUserSummary).nullish(),
	routes: z.array(resultRouteSummary).nullish(),
	photos: z.array(resultPhoto).nullish(),
	participants: z.array(resultEventParticipant).nullish(),
});
const resultExperienceCode = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	code: z.string().nullish(),
	kind: z.string().nullish(),
	active: z.boolean().nullish(),
	access_limit: numeric.nullish(),
	times_used: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultExperienceGuest = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	code: z.string().nullish(),
	code_kind: z.string().nullish(),
	details: z
		.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			zip_code: z.string().nullish(),
			reference_id: identifier.nullish(),
		})
		.nullish(),
	can_email: z.boolean().nullish(),
	download_count: numeric.nullish(),
	expires_at: z.string().nullish(),
	removed_by_guest: z.boolean().nullish(),
	joined_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultGuidePageBlock = z.looseObject({
	type: z.string().nullish(),
	markdown: z.string().nullish(),
	photo_id: identifier.nullish(),
	on_tap: z.string().nullish(),
	link_url: z.string().nullish(),
	route_id: identifier.nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	distance: numeric.nullish(),
	elevation_gain: numeric.nullish(),
});
const resultExperienceGuidePage = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	experience_id: identifier.nullish(),
	parent_id: identifier.nullish(),
	position: numeric.nullish(),
	title: z.string().nullish(),
	header: z.boolean().nullish(),
	live: z.boolean().nullish(),
	blocks: z.array(resultGuidePageBlock).nullish(),
	file: z
		.looseObject({
			name: z.string().nullish(),
			filename: z.string().nullish(),
			content_type: z.string().nullish(),
			size: numeric.nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inputGuidePageBlock = z.strictObject({
	type: z.enum(['text', 'photo', 'route', 'elevation_profile']),
	markdown: z.string().optional(),
	photo_id: identifier.optional(),
	on_tap: z.enum(['none', 'enlarge', 'open_link']).optional(),
	link_url: z.string().nullable().optional(),
	route_id: identifier.optional(),
	url: z.string().nullable().optional(),
	name: z.string().optional(),
	distance: z.number().optional(),
	elevation_gain: z.number().optional(),
});
const inputExperienceGuidePagePayload = z.strictObject({
	guide_page: z.strictObject({
		title: z.string().optional(),
		header: z.boolean().optional(),
		live: z.boolean().optional(),
		parent_id: identifier.nullable().optional(),
		position: z.number().int().optional(),
		blocks: z.array(inputGuidePageBlock).optional(),
		file: FileInputSchema.optional(),
	}),
});
const resultExperienceMessage = z.looseObject({
	id: identifier.nullish(),
	content: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultExperiencePackage = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	experience_id: identifier.nullish(),
	status: z.string().nullish(),
	file_size: numeric.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const resultTaskItem = z.looseObject({
	item_type: z.string().nullish(),
	item_id: identifier.nullish(),
	item_url: z.string().nullish(),
});
const resultTaskError = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
	item_type: z.string().nullish(),
	item_id: identifier.nullish(),
	item_url: z.string().nullish(),
});
const resultTask = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	items: z.array(resultTaskItem).nullish(),
	errors: z.array(resultTaskError).nullish(),
});
const resultExperienceSummary = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	location: z.string().nullish(),
	starts_on: z.string().nullish(),
	ends_on: z.string().nullish(),
	active: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	publish_at: z.string().nullish(),
	publish_status: z.string().nullish(),
	logo_url: z.string().nullish(),
	cover_url: z.string().nullish(),
	expire_after_days: numeric.nullish(),
	unlimited: z.boolean().nullish(),
	show_routes: z.boolean().nullish(),
	reference_id: identifier.nullish(),
	require_name: z.boolean().nullish(),
	require_email: z.boolean().nullish(),
	require_phone: z.boolean().nullish(),
	require_zip_code: z.boolean().nullish(),
	require_reference_id: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inputExperiencePayload = z.strictObject({
	experience: z.strictObject({
		source_experience_id: identifier.optional(),
		name: z.string().optional(),
		description: z.string().optional(),
		location: z.string().optional(),
		starts_on: z.string().optional(),
		ends_on: z.string().optional(),
		active: z.boolean().optional(),
		archived: z.boolean().optional(),
		expire_after_days: z.number().int().nullable().optional(),
		unlimited: z.boolean().optional(),
		show_routes: z.boolean().optional(),
		reference_id: identifier.optional(),
		require_name: z.boolean().optional(),
		require_email: z.boolean().optional(),
		require_phone: z.boolean().optional(),
		require_zip_code: z.boolean().optional(),
		require_reference_id: z.boolean().optional(),
		route_ids: z.array(identifier).optional(),
		tags: z.array(z.string()).optional(),
		logo: FileInputSchema.optional(),
		cover: FileInputSchema.optional(),
	}),
});
const resultExperience = z.looseObject({
	id: identifier.nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	location: z.string().nullish(),
	starts_on: z.string().nullish(),
	ends_on: z.string().nullish(),
	active: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	publish_at: z.string().nullish(),
	publish_status: z.string().nullish(),
	logo_url: z.string().nullish(),
	cover_url: z.string().nullish(),
	expire_after_days: numeric.nullish(),
	unlimited: z.boolean().nullish(),
	show_routes: z.boolean().nullish(),
	reference_id: identifier.nullish(),
	require_name: z.boolean().nullish(),
	require_email: z.boolean().nullish(),
	require_phone: z.boolean().nullish(),
	require_zip_code: z.boolean().nullish(),
	require_reference_id: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	route_ids: z.array(identifier).nullish(),
	guest_code: z.string().nullish(),
	guide_code: z.string().nullish(),
});
const resultPointOfInterestSummary = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	type: z.string().nullish(),
	type_id: identifier.nullish(),
	type_name: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	url: z.string().nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
});
const inputPointOfInterestPayload = z.strictObject({
	point_of_interest: z.strictObject({
		name: z.string().optional(),
		description: z.string().nullable().optional(),
		poi_type: z.string().optional(),
		url: z.string().nullable().optional(),
		lat: z.number().optional(),
		lng: z.number().optional(),
		tag_names: z.array(z.string()).optional(),
	}),
});
const resultPointOfInterest = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	type: z.string().nullish(),
	type_id: identifier.nullish(),
	type_name: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	url: z.string().nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	distances: z.array(numeric).nullish(),
	tag_names: z.array(z.string()).nullish(),
});
const inputRouteCreatePayload = z.strictObject({
	route: z.strictObject({
		route_id: identifier.optional(),
		trip_id: identifier.optional(),
		name: z.string().optional(),
		visibility: z.string().optional(),
	}),
});
const resultTrackPointRoute = z.looseObject({
	x: numeric.nullish(),
	y: numeric.nullish(),
	d: numeric.nullish(),
	e: numeric.nullish(),
	S: numeric.nullish(),
	R: numeric.nullish(),
});
const resultCoursePoint = z.looseObject({
	x: numeric.nullish(),
	y: numeric.nullish(),
	d: numeric.nullish(),
	i: numeric.nullish(),
	t: z.string().nullish(),
	n: z.string().nullish(),
	description: z.string().nullish(),
	_e: numeric.nullish(),
});
const resultRoute = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country_code: z.string().nullish(),
	distance: numeric.nullish(),
	elevation_gain: numeric.nullish(),
	elevation_loss: numeric.nullish(),
	first_lat: numeric.nullish(),
	first_lng: numeric.nullish(),
	last_lat: numeric.nullish(),
	last_lng: numeric.nullish(),
	sw_lat: numeric.nullish(),
	sw_lng: numeric.nullish(),
	ne_lat: numeric.nullish(),
	ne_lng: numeric.nullish(),
	track_type: z.string().nullish(),
	terrain: z.string().nullish(),
	difficulty: z.string().nullish(),
	unpaved_pct: numeric.nullish(),
	surface: z.string().nullish(),
	archived: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	activity_types: z.array(z.string()).nullish(),
	track_points: z.array(resultTrackPointRoute).nullish(),
	course_points: z.array(resultCoursePoint).nullish(),
	points_of_interest: z.array(resultPointOfInterest).nullish(),
	photos: z.array(resultPhoto).nullish(),
	collections: z.array(resultCollectionSummary).nullish(),
});
const inputCoursePoint = z.strictObject({
	x: z.number().optional(),
	y: z.number().optional(),
	d: z.number().optional(),
	i: z.number().int().optional(),
	t: z.string().optional(),
	n: z.string().optional(),
	description: z.string().optional(),
	_e: z.number().int().optional(),
});
const inputRoutePayload = z.strictObject({
	route: z.strictObject({
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		visibility: z.string().optional(),
		activity_types: z
			.array(
				z.enum([
					'cycling:generic',
					'cycling:road',
					'cycling:gravel',
					'cycling:mountain',
					'cycling:commute',
					'walking:generic',
					'walking:hiking',
					'running:generic',
					'driving:generic',
					'motorcycling:generic',
					'swimming:generic',
					'snow:generic',
				]),
			)
			.optional(),
		archived: z.boolean().optional(),
		tags: z.array(z.string()).optional(),
		course_points: z.array(inputCoursePoint).optional(),
	}),
});
const resultPolyline = z.looseObject({
	parent_type: z.string().nullish(),
	parent_id: identifier.nullish(),
	data: z.string().nullish(),
});
const resultTrackPointTrip = z.looseObject({
	x: numeric.nullish(),
	y: numeric.nullish(),
	d: numeric.nullish(),
	e: numeric.nullish(),
	t: numeric.nullish(),
	s: numeric.nullish(),
	T: numeric.nullish(),
	h: numeric.nullish(),
	c: numeric.nullish(),
	p: numeric.nullish(),
	pb: numeric.nullish(),
	lap: z.boolean().nullish(),
	k: z.boolean().nullish(),
	m: z.boolean().nullish(),
});
const resultGear = z.looseObject({
	id: identifier.nullish(),
	make: z.string().nullish(),
	model: z.string().nullish(),
	description: z.string().nullish(),
	exclude_from_totals: z.boolean().nullish(),
	created_at: z.string().nullish(),
});
const resultTrip = z.looseObject({
	id: identifier.nullish(),
	user_id: identifier.nullish(),
	url: z.string().nullish(),
	html_url: z.string().nullish(),
	visibility: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	departed_at: z.string().nullish(),
	time_zone: z.string().nullish(),
	locality: z.string().nullish(),
	administrative_area: z.string().nullish(),
	country_code: z.string().nullish(),
	activity_type: z.string().nullish(),
	fit_sport: numeric.nullish(),
	fit_sub_sport: numeric.nullish(),
	stationary: z.boolean().nullish(),
	distance: numeric.nullish(),
	duration: numeric.nullish(),
	moving_time: numeric.nullish(),
	elevation_gain: numeric.nullish(),
	elevation_loss: numeric.nullish(),
	first_lat: numeric.nullish(),
	first_lng: numeric.nullish(),
	last_lat: numeric.nullish(),
	last_lng: numeric.nullish(),
	sw_lat: numeric.nullish(),
	sw_lng: numeric.nullish(),
	ne_lat: numeric.nullish(),
	ne_lng: numeric.nullish(),
	track_type: z.string().nullish(),
	terrain: z.string().nullish(),
	difficulty: z.string().nullish(),
	avg_speed: numeric.nullish(),
	max_speed: numeric.nullish(),
	avg_cad: numeric.nullish(),
	min_cad: numeric.nullish(),
	max_cad: numeric.nullish(),
	avg_hr: numeric.nullish(),
	min_hr: numeric.nullish(),
	max_hr: numeric.nullish(),
	avg_watts: numeric.nullish(),
	min_watts: numeric.nullish(),
	max_watts: numeric.nullish(),
	calories: numeric.nullish(),
	device: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	track_points: z.array(resultTrackPointTrip).nullish(),
	gear: resultGear.nullish(),
	photos: z.array(resultPhoto).nullish(),
	collections: z.array(resultCollectionSummary).nullish(),
});
const inputTripPayload = z.strictObject({
	trip: z.strictObject({
		name: z.string().nullable().optional(),
		description: z.string().nullable().optional(),
		visibility: z.string().optional(),
		activity_type: z
			.enum([
				'other:generic',
				'cycling:generic',
				'cycling:road',
				'cycling:gravel',
				'cycling:cyclocross',
				'cycling:mountain',
				'cycling:recumbent',
				'cycling:hand_cycling',
				'cycling:commute',
				'cycling:indoor',
				'cycling:virtual',
				'e_biking:generic',
				'e_biking:road',
				'e_biking:mountain',
				'running:generic',
				'running:road',
				'running:trail',
				'running:indoor',
				'walking:generic',
				'walking:hiking',
				'walking:indoor',
				'walking:speed',
				'swimming:generic',
				'swimming:lap',
				'swimming:open_water',
				'snow:generic',
				'snow:alpine_skiing',
				'snow:cross_country_skiing',
				'snow:snowboarding',
				'snow:snowshoeing',
				'driving:generic',
				'motorcycling:generic',
				'motorcycling:atv',
				'motorcycling:motocross',
				'training:generic',
				'training:strength',
				'training:cardio',
				'training:breathing',
				'training:yoga',
				'training:hiit',
			])
			.optional(),
	}),
});
export const ridewithgpsEndpointInputSchemas = {
	'users.current': z.strictObject({}),
	'clubMembers.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		email: z.string().optional(),
	}),
	'clubMembers.create': z.strictObject({
		body: z.strictObject({
			member: z.strictObject({
				email: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				manages_routes: z.boolean().optional(),
				manages_members: z.boolean().optional(),
				manages_billing: z.boolean().optional(),
			}),
			send_invite: z.boolean().optional(),
		}),
	}),
	'clubMembers.get': z.strictObject({ id: segment }),
	'clubMembers.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			member: z
				.strictObject({
					first_name: z.string().optional(),
					last_name: z.string().optional(),
					email: z.string().optional(),
					active: z.boolean().optional(),
					admin: z.boolean().optional(),
					manages_routes: z.boolean().optional(),
					manages_members: z.boolean().optional(),
					manages_billing: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'clubMembers.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			member: z.strictObject({ first_name: z.string().min(1) }),
		}),
	}),
	'clubMembers.delete': z.strictObject({ id: segment }),
	'collections.addItems': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				item: z
					.strictObject({
						type: z.enum(['route', 'trip']),
						id: identifier,
						privacy_code: z.string().optional(),
					})
					.optional(),
				items: z
					.array(
						z.strictObject({
							type: z.enum(['route', 'trip']),
							id: identifier,
							privacy_code: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
			})
			.refine((v) => (v.item != null) !== Boolean(v.items?.length), {
				path: ['items'],
			}),
	}),
	'collections.removeItem': z.strictObject({
		id: segment,
		type: segment,
		item_id: segment,
	}),
	'collections.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		visibility: z
			.enum(['public', 'followers_only', 'mutual_followers_only', 'private'])
			.optional(),
	}),
	'collections.create': z.strictObject({
		body: z.strictObject({
			collection: z.strictObject({
				name: z.string().min(1),
				description: z.string().optional(),
				visibility: z.string().optional(),
			}),
		}),
	}),
	'collections.get': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'collections.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			collection: z.strictObject({
				name: z.string().min(1).optional(),
				description: z.string().optional(),
				visibility: z.string().optional(),
			}),
		}),
	}),
	'collections.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			collection: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'events.getRsvp': z.strictObject({
		event_id: segment,
		privacy_code: z.string().optional(),
	}),
	'events.setRsvp': z.strictObject({
		event_id: segment,
		privacy_code: z.string().optional(),
		body: z.strictObject({
			participant: z
				.strictObject({
					status: z.enum(['participant', 'interested', 'declined']).optional(),
				})
				.optional(),
		}),
	}),
	'events.withdrawRsvp': z.strictObject({ event_id: segment }),
	'events.removeParticipant': z.strictObject({
		event_id: segment,
		user_id: segment,
	}),
	'events.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		visibility: z
			.enum(['public', 'followers_only', 'mutual_followers_only', 'private'])
			.optional(),
		archived: z.enum(['true', 'false']).optional(),
	}),
	'events.create': z.strictObject({ body: inputEventPayload }),
	'events.get': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'events.update': z.strictObject({ id: segment, body: inputEventPayload }),
	'events.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			event: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'events.delete': z.strictObject({ id: segment }),
	'experiences.listCodes': z.strictObject({ experience_id: segment }),
	'experiences.createCode': z.strictObject({
		experience_id: segment,
		body: z.strictObject({
			code: z.strictObject({
				kind: z.enum(['guest', 'guide', 'limited']),
				code: z.string().optional(),
				access_limit: z.number().int().optional(),
			}),
		}),
	}),
	'experiences.getCode': z.strictObject({
		experience_id: segment,
		id: segment,
	}),
	'experiences.updateCode': z.strictObject({
		experience_id: segment,
		id: segment,
		body: z.strictObject({
			code: z.strictObject({
				active: z.boolean().optional(),
				access_limit: z.number().int().optional(),
			}),
		}),
	}),
	'experiences.listGuests': z.strictObject({
		experience_id: segment,
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
	}),
	'experiences.getGuest': z.strictObject({
		experience_id: segment,
		id: segment,
	}),
	'experiences.updateGuest': z.strictObject({
		experience_id: segment,
		id: segment,
		body: z.strictObject({
			guest: z.strictObject({ expires_at: z.string().nullable().optional() }),
		}),
	}),
	'experiences.listGuidePages': z.strictObject({ experience_id: segment }),
	'experiences.createGuidePage': z.strictObject({
		experience_id: segment,
		body: inputExperienceGuidePagePayload.refine(
			({ guide_page: p }) => !p.file || (!p.blocks && !!p.title),
			{ path: ['guide_page', 'file'] },
		),
	}),
	'experiences.getGuidePage': z.strictObject({
		experience_id: segment,
		id: segment,
	}),
	'experiences.updateGuidePage': z.strictObject({
		experience_id: segment,
		id: segment,
		body: z.strictObject({
			guide_page: inputExperienceGuidePagePayload.shape.guide_page.omit({
				file: true,
			}),
		}),
	}),
	'experiences.editGuideTitle': z.strictObject({
		experience_id: segment,
		id: segment,
		body: z.strictObject({
			guide_page: z.strictObject({ title: z.string().min(1) }),
		}),
	}),
	'experiences.deleteGuidePage': z.strictObject({
		experience_id: segment,
		id: segment,
	}),
	'experiences.listMessages': z.strictObject({
		experience_id: segment,
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
	}),
	'experiences.sendMessage': z.strictObject({
		experience_id: segment,
		body: z.strictObject({ message: z.strictObject({ content: z.string() }) }),
	}),
	'experiences.listPackages': z.strictObject({
		experience_id: segment,
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
	}),
	'experiences.buildPackage': z.strictObject({ experience_id: segment }),
	'experiences.getPackage': z.strictObject({
		experience_id: segment,
		id: segment,
	}),
	'experiences.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		archived: z.enum(['true', 'false']).optional(),
	}),
	'experiences.create': z.strictObject({ body: inputExperiencePayload }),
	'experiences.get': z.strictObject({ id: segment }),
	'experiences.update': z.strictObject({
		id: segment,
		body: inputExperiencePayload,
	}),
	'experiences.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			experience: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'experiences.delete': z.strictObject({ id: segment }),
	'photos.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
	}),
	'photos.upload': z.strictObject({
		body: z.strictObject({
			file: FileInputSchema,
			caption: z.string().optional(),
		}),
	}),
	'pointsOfInterest.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
	}),
	'pointsOfInterest.create': z.strictObject({
		body: inputPointOfInterestPayload,
	}),
	'pointsOfInterest.get': z.strictObject({ id: segment }),
	'pointsOfInterest.update': z.strictObject({
		id: segment,
		body: inputPointOfInterestPayload,
	}),
	'pointsOfInterest.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			point_of_interest: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'pointsOfInterest.delete': z.strictObject({ id: segment }),
	'pointsOfInterest.attachToRoute': z.strictObject({
		id: segment,
		route_id: segment,
	}),
	'pointsOfInterest.detachFromRoute': z.strictObject({
		id: segment,
		route_id: segment,
	}),
	'routes.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		visibility: z
			.enum(['public', 'followers_only', 'mutual_followers_only', 'private'])
			.optional(),
		distance_min: z.number().int().optional(),
		distance_max: z.number().int().optional(),
		elevation_gain_min: z.number().int().optional(),
		elevation_gain_max: z.number().int().optional(),
		archived: z.enum(['true', 'false']).optional(),
		tags: z.string().optional(),
	}),
	'routes.copy': z.strictObject({
		privacy_code: z.string().optional(),
		body: inputRouteCreatePayload.refine(
			(v) => (v.route.route_id != null) !== (v.route.trip_id != null),
			{ path: ['route', 'route_id'] },
		),
	}),
	'routes.upload': z.strictObject({
		body: z.strictObject({
			file: FileInputSchema,
			name: z.string().optional(),
			description: z.string().optional(),
			attach_waypoints: z.boolean().optional(),
		}),
	}),
	'routes.get': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'routes.update': z.strictObject({ id: segment, body: inputRoutePayload }),
	'routes.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			route: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'routes.replaceTrack': z.strictObject({
		id: segment,
		body: z.strictObject({
			file: FileInputSchema,
			'route[name]': z.string().nullable().optional(),
			'route[description]': z.string().nullable().optional(),
			'route[visibility]': z.string().optional(),
			'route[activity_types][]': z
				.array(
					z.enum([
						'cycling:generic',
						'cycling:road',
						'cycling:gravel',
						'cycling:mountain',
						'cycling:commute',
						'walking:generic',
						'walking:hiking',
						'running:generic',
						'driving:generic',
						'motorcycling:generic',
						'swimming:generic',
						'snow:generic',
					]),
				)
				.optional(),
			'route[archived]': z.boolean().optional(),
			'route[tags][]': z.array(z.string()).optional(),
		}),
	}),
	'routes.delete': z.strictObject({ id: segment }),
	'routes.getPolyline': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'routes.download': z.strictObject({
		id: segment,
		format: z.enum(['gpx', 'tcx', 'fit', 'kml']),
		privacy_code: z.string().optional(),
	}),
	'sync.changes': z.strictObject({
		since: z.string(),
		assets: z.enum(['routes', 'trips', 'routes,trips']).optional(),
	}),
	'tasks.get': z.strictObject({ id: segment }),
	'trips.list': z.strictObject({
		page: z.number().int().positive().optional(),
		page_size: z.number().int().min(20).max(200).optional(),
		name: z.string().optional(),
		visibility: z
			.enum(['public', 'followers_only', 'mutual_followers_only', 'private'])
			.optional(),
		distance_min: z.number().int().optional(),
		distance_max: z.number().int().optional(),
		elevation_gain_min: z.number().int().optional(),
		elevation_gain_max: z.number().int().optional(),
		stationary: z.enum(['true', 'false']).optional(),
	}),
	'trips.upload': z.strictObject({
		body: z.strictObject({
			file: FileInputSchema,
			name: z.string().optional(),
			description: z.string().optional(),
			gear_id: identifier.optional(),
		}),
	}),
	'trips.get': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'trips.update': z.strictObject({ id: segment, body: inputTripPayload }),
	'trips.editDetails': z.strictObject({
		id: segment,
		body: z.strictObject({
			trip: z.strictObject({
				name: z.string().min(1),
				description: z.string().nullish(),
			}),
		}),
	}),
	'trips.replaceTrack': z.strictObject({
		id: segment,
		body: z.strictObject({
			file: FileInputSchema,
			'trip[name]': z.string().nullable().optional(),
			'trip[description]': z.string().nullable().optional(),
			'trip[visibility]': z.string().optional(),
			'trip[activity_type]': z
				.enum([
					'other:generic',
					'cycling:generic',
					'cycling:road',
					'cycling:gravel',
					'cycling:cyclocross',
					'cycling:mountain',
					'cycling:recumbent',
					'cycling:hand_cycling',
					'cycling:commute',
					'cycling:indoor',
					'cycling:virtual',
					'e_biking:generic',
					'e_biking:road',
					'e_biking:mountain',
					'running:generic',
					'running:road',
					'running:trail',
					'running:indoor',
					'walking:generic',
					'walking:hiking',
					'walking:indoor',
					'walking:speed',
					'swimming:generic',
					'swimming:lap',
					'swimming:open_water',
					'snow:generic',
					'snow:alpine_skiing',
					'snow:cross_country_skiing',
					'snow:snowboarding',
					'snow:snowshoeing',
					'driving:generic',
					'motorcycling:generic',
					'motorcycling:atv',
					'motorcycling:motocross',
					'training:generic',
					'training:strength',
					'training:cardio',
					'training:breathing',
					'training:yoga',
					'training:hiit',
				])
				.optional(),
		}),
	}),
	'trips.delete': z.strictObject({ id: segment }),
	'trips.getPolyline': z.strictObject({
		id: segment,
		privacy_code: z.string().optional(),
	}),
	'trips.download': z.strictObject({
		id: segment,
		format: z.enum(['gpx', 'tcx', 'fit', 'kml']),
		privacy_code: z.string().optional(),
	}),
};
export const ridewithgpsEndpointOutputSchemas = {
	'users.current': z.looseObject({ user: resultUserSummary }),
	'clubMembers.list': z.looseObject({
		members: z.array(resultClubMember),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'clubMembers.create': z.looseObject({ member: resultClubMember }),
	'clubMembers.get': z.looseObject({ member: resultClubMember }),
	'clubMembers.update': z.looseObject({ member: resultClubMember }),
	'clubMembers.editDetails': z.looseObject({ member: resultClubMember }),
	'clubMembers.delete': z.null(),
	'collections.addItems': z.null(),
	'collections.removeItem': z.null(),
	'collections.list': z.looseObject({
		collections: z.array(resultCollectionSummary),
	}),
	'collections.create': z.looseObject({ collection: resultCollection }),
	'collections.get': z.looseObject({ collection: resultCollection }),
	'collections.update': z.looseObject({ collection: resultCollection }),
	'collections.editDetails': z.looseObject({ collection: resultCollection }),
	'events.getRsvp': z.looseObject({ participant: resultEventParticipant }),
	'events.setRsvp': z.looseObject({ participant: resultEventParticipant }),
	'events.withdrawRsvp': z.null(),
	'events.removeParticipant': z.null(),
	'events.list': z.looseObject({
		events: z.array(resultEventSummary),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'events.create': z.looseObject({ event: resultEvent }),
	'events.get': z.looseObject({ event: resultEvent }),
	'events.update': z.looseObject({ event: resultEvent }),
	'events.editDetails': z.looseObject({ event: resultEvent }),
	'events.delete': z.null(),
	'experiences.listCodes': z.looseObject({
		codes: z.array(resultExperienceCode),
	}),
	'experiences.createCode': z.looseObject({ code: resultExperienceCode }),
	'experiences.getCode': z.looseObject({ code: resultExperienceCode }),
	'experiences.updateCode': z.looseObject({ code: resultExperienceCode }),
	'experiences.listGuests': z.looseObject({
		guests: z.array(resultExperienceGuest),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'experiences.getGuest': z.looseObject({ guest: resultExperienceGuest }),
	'experiences.updateGuest': z.looseObject({ guest: resultExperienceGuest }),
	'experiences.listGuidePages': z.looseObject({
		guide_pages: z.array(resultExperienceGuidePage),
	}),
	'experiences.createGuidePage': z.looseObject({
		guide_page: resultExperienceGuidePage,
	}),
	'experiences.getGuidePage': z.looseObject({
		guide_page: resultExperienceGuidePage,
	}),
	'experiences.updateGuidePage': z.looseObject({
		guide_page: resultExperienceGuidePage,
	}),
	'experiences.editGuideTitle': z.looseObject({
		guide_page: resultExperienceGuidePage,
	}),
	'experiences.deleteGuidePage': z.null(),
	'experiences.listMessages': z.looseObject({
		messages: z.array(resultExperienceMessage),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'experiences.sendMessage': z.looseObject({
		message: resultExperienceMessage,
	}),
	'experiences.listPackages': z.looseObject({
		packages: z.array(resultExperiencePackage),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'experiences.buildPackage': z.looseObject({ task: resultTask }),
	'experiences.getPackage': z.looseObject({ package: resultExperiencePackage }),
	'experiences.list': z.looseObject({
		experiences: z.array(resultExperienceSummary),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'experiences.create': z.looseObject({ experience: resultExperience }),
	'experiences.get': z.looseObject({ experience: resultExperience }),
	'experiences.update': z.looseObject({ experience: resultExperience }),
	'experiences.editDetails': z.looseObject({ experience: resultExperience }),
	'experiences.delete': z.null(),
	'photos.list': z.looseObject({
		photos: z.array(resultPhoto),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'photos.upload': z.looseObject({ photo: resultPhoto }),
	'pointsOfInterest.list': z.looseObject({
		points_of_interest: z.array(resultPointOfInterestSummary),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'pointsOfInterest.create': z.looseObject({
		point_of_interest: resultPointOfInterestSummary,
	}),
	'pointsOfInterest.get': z.looseObject({
		point_of_interest: resultPointOfInterest,
	}),
	'pointsOfInterest.update': z.looseObject({
		point_of_interest: resultPointOfInterest,
	}),
	'pointsOfInterest.editDetails': z.looseObject({
		point_of_interest: resultPointOfInterest,
	}),
	'pointsOfInterest.delete': z.null(),
	'pointsOfInterest.attachToRoute': z.null(),
	'pointsOfInterest.detachFromRoute': z.null(),
	'routes.list': z.looseObject({
		routes: z.array(resultRouteSummary),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'routes.copy': z.looseObject({ route: resultRouteSummary }),
	'routes.upload': z.looseObject({ task: resultTask }),
	'routes.get': z.looseObject({ route: resultRoute }),
	'routes.update': z.looseObject({ route: resultRoute }),
	'routes.editDetails': z.looseObject({ route: resultRoute }),
	'routes.replaceTrack': z.looseObject({ task: resultTask }),
	'routes.delete': z.null(),
	'routes.getPolyline': z.looseObject({ polyline: resultPolyline }),
	'routes.download': FileOutputSchema,
	'sync.changes': z.looseObject({
		items: z.array(
			z.looseObject({
				item_type: z.string().nullish(),
				item_id: identifier.nullish(),
				item_user_id: identifier.nullish(),
				item_url: z.string().nullish(),
				action: z.string().nullish(),
				datetime: z.string().nullish(),
				collection: z
					.looseObject({
						id: identifier.nullish(),
						type: z.string().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		meta: z
			.looseObject({
				rwgps_datetime: z.string().nullish(),
				next_sync_url: z.string().nullish(),
			})
			.nullish(),
	}),
	'tasks.get': z.looseObject({ task: resultTask }),
	'trips.list': z.looseObject({
		trips: z.array(resultTripSummary),
		meta: z
			.looseObject({ pagination: resultPaginationMeta.nullish() })
			.nullish(),
	}),
	'trips.upload': z.looseObject({ task: resultTask }),
	'trips.get': z.looseObject({ trip: resultTrip }),
	'trips.update': z.looseObject({ trip: resultTrip }),
	'trips.editDetails': z.looseObject({ trip: resultTrip }),
	'trips.replaceTrack': z.looseObject({ task: resultTask }),
	'trips.delete': z.null(),
	'trips.getPolyline': z.looseObject({ polyline: resultPolyline }),
	'trips.download': FileOutputSchema,
};
