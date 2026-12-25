import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// RunSignup documents these by example only, so what the example leaves empty stays open.
const open = z.json();

/** A calendar day, such as 2027-06-01. */
const day = z.iso.date();
/** RunSignup documents no reply for these reads. Its other replies are records, and this takes any of them. */
const reply = z.record(z.string(), z.json());

export const runsignupEndpointInputSchemas = {
	'clubs.get': z.strictObject({
		club_id: segment.describe('ID of club.'),
		include_waiver: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should waiver be included? Default: F.'),
		include_membership_levels: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should membership levels details be included? Default: F.'),
		include_membership_level_pricing: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should membership levels include pricing information? Default: F.',
			),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should questions be included? Default: F.'),
		include_deleted_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should deleted questions be included if questions are included? Default: F.',
			),
		include_internal_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should internal questions be included if questions are included? Default: F.',
			),
		include_officers: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should club officer information be included? Default: F.'),
		include_custom_sections: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should custom section information be included? Default: F.'),
		include_coaching_categories: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should coaching club categories be included? Default: F.'),
	}),
	'clubs.listMembers': z.strictObject({
		club_id: segment.describe('ID of club.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		current_members_only: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should only current members be included? Default: T.'),
		registered_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get memberships registered on or after a given time. In seconds.',
			),
		registered_before_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get memberships registered on or before a given time. In seconds.',
			),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should questions be included? Default: F.'),
	}),
	'clubs.listMyMembershipsIn': z.strictObject({
		club_id: segment.describe('ID of club.'),
		current_memberships_only: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should only current membership be returned? Default: T.'),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should questions be included? Default: F.'),
	}),
	'clubs.listMyMemberships': z.strictObject({
		current_memberships_only: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should only current membership be returned? Default: T.'),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should questions be included? Default: F.'),
	}),
	'countries.list': z.strictObject({}),
	'races.get': z.strictObject({
		race_id: segment.describe('ID of race.'),
		future_events_only: z
			.enum(['T', 'F'])
			.optional()
			.describe('Only outputs events that occur in the future. Default: F.'),
		most_recent_events_only: z
			.enum(['T', 'F'])
			.optional()
			.describe('Only outputs most recent events for the race. Default: F.'),
		race_event_days_id: id
			.optional()
			.describe('Get events by race_event_days_id'),
		race_headings: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include race headings in the output. Default: F.'),
		race_links: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include race links in the output. Default: F.'),
		include_waiver: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should waiver be included? Default: F.'),
		include_multiple_waivers: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should multiple waivers be included? Default: F.'),
		include_participant_caps: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should participant caps be included? Default: F.'),
		include_age_based_pricing: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should information on age based pricing be included? Default: F.',
			),
		include_giveaway_details: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should give-away (e.g. T-shirt) details be included? This will include options, such as sizes. Default: F.',
			),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should questions be included? Default: F.'),
		include_addons: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should registration add-ons be included? Default: F.'),
		include_membership_settings: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should membership settings be included? Default: F.'),
		include_corral_settings: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should corral settings be included? Default: F.'),
		include_donation_settings: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should donations settings be included? Default: F.'),
		include_extra_date_info: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should extra information about cancellations and postponements be included? Default: F.',
			),
		supports_question_application_types: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Does your integration support question application types? Default: F.',
			),
	}),
	'participants.assignBibs': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		assignments: z
			.array(
				z.looseObject({
					registration_id: id.nullable().optional(),
					bib_num: id.nullable().optional(),
					chip_num: id.nullable().optional(),
				}),
			)
			.min(1),
	}),
	'teams.assignBibs': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		assignments: z
			.array(
				z.looseObject({
					race_group_id: id.nullable().optional(),
					bib_num: id.nullable().optional(),
				}),
			)
			.min(1),
	}),
	'teams.listCorporate': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
		include_team_sizes: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include team sizes. Default: F.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
	}),
	'corrals.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
	}),
	'coupons.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		coupon_code: z.string().optional().describe('Search by coupon code.'),
		currently_available_only: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Only include coupons that are currently available based on date. Default: F.',
			),
		created_since: day
			.optional()
			.describe('Searches for coupons created since the given date.'),
		created_on_or_before: day
			.optional()
			.describe('Searches for coupons created on or before the given date.'),
	}),
	'coupons.save': z.strictObject({
		race_id: segment.describe('ID of race.'),
		coupons: z
			.array(
				z.looseObject({
					coupon_id: id.nullable().optional(),
					coupon_code: z.string().nullable().optional(),
					percentage: z.number().nullable().optional(),
					fixed_discount_in_cents: z.number().nullable().optional(),
					discount_type: z.string().nullable().optional(),
					start_date: z.string().nullable().optional(),
					end_date: z.string().nullable().optional(),
					applies_to_race_fee: z.enum(['T', 'F']).nullable().optional(),
					exclude_event_cost: z.enum(['T', 'F']).nullable().optional(),
					applies_to_giveaway: z.enum(['T', 'F']).nullable().optional(),
					applies_to_addons: z.enum(['T', 'F']).nullable().optional(),
					applies_to_club_membership_discounts: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					applies_to_race_memberships: z.enum(['T', 'F']).nullable().optional(),
					applies_to_group_setup_fees: z.enum(['T', 'F']).nullable().optional(),
					applies_to_group_special_event_costs: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					applies_to_age_based_pricing: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					applies_to_multi_person_pricing: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					applies_to_extra_fee: z.enum(['T', 'F']).nullable().optional(),
					applies_with_multi_event_discount: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					applies_to_shipping_charges: z.enum(['T', 'F']).nullable().optional(),
					applies_to_store: z.enum(['T', 'F']).nullable().optional(),
					new_customer_only: z.enum(['T', 'F']).nullable().optional(),
					minimum_amount_in_cents: z.number().nullable().optional(),
					minimum_donation_amount_in_cents: z.number().nullable().optional(),
					limit_per_customer: z.number().nullable().optional(),
					max_uses: z.number().nullable().optional(),
					max_num_race_registrants: z.number().nullable().optional(),
					max_events_per_registration: z.number().nullable().optional(),
					event_specific: z.enum(['T', 'F']).nullable().optional(),
					applicable_event_ids: z.array(id).nullable().optional(),
					coupon_notes: z.string().nullable().optional(),
					tags: z.array(z.string()).nullable().optional(),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'discount_type is O for the whole order, R for each registrant, or E for each registrant and event. percentage is a whole number, fixed_discount_in_cents is cents. Dates are in Eastern Time.',
			),
	}),
	'customResults.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
	}),
	'customResults.save': z.strictObject({
		race_id: segment.describe('ID of race.'),
		year: z.number().int().describe('Year that the results are for.'),
		metadata: z.looseObject({
			id: id.nullable().optional(),
			modified: z.string().nullable().optional(),
			origin: z.string().nullable().optional(),
			title: z.string().nullable().optional(),
			year: z.number().nullable().optional(),
			event_date: z.string().nullable().optional(),
			update: z.boolean().nullable().optional(),
		}),
		segments: z
			.array(
				z.looseObject({
					header: z.array(z.string()).nullable().optional(),
					columns: z.array(z.string()).nullable().optional(),
					column_data_type: z.array(z.string()).nullable().optional(),
					column_notification_placeholders: z.array(open).nullable().optional(),
					contains_split_time: z.array(z.boolean()).nullable().optional(),
					row_unique_ids: z.array(id).nullable().optional(),
					row_registration_ids: z.array(id).nullable().optional(),
					rows: z
						.array(z.array(z.union([z.number(), z.string()])))
						.nullable()
						.optional(),
					finish_line_videos: z
						.array(
							z.looseObject({
								column_num: z.number().nullable().optional(),
								youtube_video_id: id.nullable().optional(),
								play_start_padding_sec: z.number().nullable().optional(),
								start_clock_time: z.string().nullable().optional(),
								end_clock_time: z.string().nullable().optional(),
								start_clock_time_video_offset: z.string().nullable().optional(),
							}),
						)
						.nullable()
						.optional(),
					final_row_indices: z
						.record(z.string(), z.number())
						.nullable()
						.optional(),
					delete_last_num_rows: z.number().nullable().optional(),
				}),
			)
			.min(1),
	}),
	'customResults.delete': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_custom_results_page_id: id.describe('Race custom results page id.'),
	}),
	'participants.delete': z.strictObject({
		race_id: segment.describe('ID of race.'),
		allow_non_imports: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should non-imported registrations be allowed to be deleted? Default: F.',
			),
		registrations: z
			.array(z.looseObject({ registration_id: id.nullable().optional() }))
			.min(1)
			.max(250),
	}),
	'divisions.replaceAssignments': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		assignments: z
			.array(
				z.looseObject({
					registration_id: id.nullable().optional(),
					race_division_ids: z.array(id).nullable().optional(),
				}),
			)
			.min(1),
	}),
	'divisions.listGroupings': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'divisions.replaceGroupings': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		race_division_groupings: z
			.array(
				z.looseObject({
					division_grouping_id: open.nullable().optional(),
					division_grouping_heading: z.string().nullable().optional(),
					race_division_ids: z.array(id).nullable().optional(),
				}),
			)
			.min(1),
	}),
	'divisions.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'donations.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		since_ts: z
			.number()
			.int()
			.optional()
			.describe('Get donations on or after the provided timestamp.'),
		until_ts: z
			.number()
			.int()
			.optional()
			.describe('Get donations on or before the provided timestamp.'),
		sort_direction: z
			.string()
			.optional()
			.describe('Sort direction based on donation ID ("ASC" or "DESC").'),
		before_donation_id: id
			.optional()
			.describe('Get donations strictly less than the provided ID.'),
		after_donation_id: id
			.optional()
			.describe('Get donations strictly greater than the provided ID.'),
		include_on_behalf_of_labels: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should on behalf of labels be included? Default: F.'),
		include_offline_payment_details: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should offline payment details (payment type, record type, and reference number) be included? Default: F.',
			),
		include_notes: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should donation notes be included? Default: F.'),
	}),
	'participants.listBibs': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'participants.listBibRanges': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
	}),
	'participants.findCurrentRegistrations': z.strictObject({
		race_id: segment.describe('ID of race.'),
		registration_ids: z.array(id).min(1),
	}),
	'giveaways.replace': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		giveaway: z.string(),
		giveaway_cutoff_date: z.string().optional(),
		giveaway_options: z
			.array(
				z.looseObject({
					giveaway_option_id: id.nullable().optional(),
					giveaway_option_text: z.string().nullable().optional(),
					additional_cost_in_cents: z.number().nullable().optional(),
				}),
			)
			.min(0)
			.describe(
				'The whole new list, in the order people see. additional_cost_in_cents is cents. An empty list switches giveaways off.',
			),
	}),
	'participants.count': z.strictObject({
		race_id: segment.describe('Race ID.'),
		event_id: id.describe(
			'ID of event or list of event IDs separated by commas.',
		),
	}),
	'participants.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe(
			'ID of event or list of event IDs separated by commas.',
		),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by "registration_id", "registration_date", "age", "name", "first_name", "last_name", "bib_num", "chip_num", "gender" in ascending ("ASC") or descending ("DESC") order. Default: registration_id ASC.',
			),
		after_registration_id: id
			.optional()
			.describe('Get registrations after the given registration ID'),
		before_registration_id: id
			.optional()
			.describe('Get registrations before the given registration ID'),
		modified_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get registrations modified on or after a given time. In seconds.',
			),
		registered_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get registrations registered on or after a given time. In seconds.',
			),
		registered_before_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get registrations registered on or before a given time. In seconds.',
			),
		include_counties: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should the US counties (NOT COUNTRY) be included. Default: F.',
			),
		include_template_participant: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should a template participant be included. Registration ID will be -1. Default: F.',
			),
		include_user_anonymous_flag: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should the is_anonymous flag be included on users? Default: F.',
			),
		include_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should question responses be included. Ignored for CSV response type. Default: F.',
			),
		include_corrals: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should corrals be included. Default: F.'),
		include_est_finish: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should estimated finish times be included. Default: F.'),
		include_corp_teams: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should corporate teams be included. Default: F.'),
		include_registration_addons: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should registration add-ons be included. Ignored for CSV response type. Default: F.',
			),
		include_memberships: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should registration memberships be included. Ignored for CSV response type. Default: F.',
			),
		include_coupon_details: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should coupon details be included. Default: F.'),
		include_registration_notes: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should registration notes be included. Default: F.'),
		include_checkin_data: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should checkin data be included. Default: F.'),
		include_waiver_info: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should waiver info be included. Default: F.'),
		include_multiple_waivers: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should info for multiple waivers be included? Default: F.'),
		include_usat_waiver_info: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should USAT waiver info be included. Default: F.'),
		include_pending_lottery_selection: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should pending lottery selection participants be included. Default: F.',
			),
		exclude_registrations_via_super_event: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Exclude event registrations that are due to the registrant signing up for a super event that includes this event. Default: F.',
			),
		include_shipping_address: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should shipping address be included (if enabled). Default: F.',
			),
		include_profile_type: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should profile type be included. Default: F.'),
		include_profile_image_url: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should profile image URLs be included. Default: F.'),
		include_fundraisers: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should fundraiser and team fundraiser information be included? Default: F.',
			),
		include_multi_race_bundle_info: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should multi-race bundle information be included? Default: F.',
			),
		include_transferred_participants: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should transferred participants be included? Default: F.'),
		include_event_transfer_new_registration_info: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should event-to-event transfer new registration IDs be included? Default: F.',
			),
		search_first_name: z
			.string()
			.optional()
			.describe('Search for users by first name.'),
		search_last_name: z
			.string()
			.optional()
			.describe('Search for users by last name.'),
		search_email: z
			.string()
			.optional()
			.describe('Search for users by email address.'),
		search_bib: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Search for users by bib number.'),
	}),
	'participants.save': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		restrict_potential_dup: z
			.enum(['T', 'F'])
			.describe(
				'T refuses a new person when someone with the same name and date of birth is registered already, and the error names that registration.',
			),
		clear_null_corrals: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Clear corral assignments for null race_corral_id values? Default: F.',
			),
		validate_giveaway_inventory: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Reject giveaway changes to options whose inventory is sold out? Default: F.',
			),
		participants: z
			.array(
				z.looseObject({
					registration_id: id.nullable().optional(),
					user: z
						.looseObject({
							first_name: z.string().nullable().optional(),
							last_name: z.string().nullable().optional(),
							email: z.string().nullable().optional(),
							address: z
								.looseObject({
									street: z.string().nullable().optional(),
									city: z.string().nullable().optional(),
									state: z.string().nullable().optional(),
									zipcode: z.string().nullable().optional(),
									country_code: z.string().nullable().optional(),
								})
								.nullable()
								.optional(),
							dob: z.string().nullable().optional(),
							gender: z.string().nullable().optional(),
							phone: z.string().nullable().optional(),
						})
						.nullable()
						.optional(),
					age: z.number().nullable().optional(),
					registration_ts: z.number().nullable().optional(),
					bib_num: id.nullable().optional(),
					chip_num: id.nullable().optional(),
					giveaway: z.string().nullable().optional(),
					team_id: open.nullable().optional(),
					question_responses: z
						.array(
							z.looseObject({
								question_id: id.nullable().optional(),
								response: z.string().nullable().optional(),
								response_id: id.nullable().optional(),
								response_ids: z.array(id).nullable().optional(),
							}),
						)
						.nullable()
						.optional(),
					participant_memberships: z
						.array(
							z.looseObject({
								membership_setting_id: id.nullable().optional(),
								is_member: z.enum(['T', 'F']).nullable().optional(),
								additional_field_value: open.nullable().optional(),
							}),
						)
						.nullable()
						.optional(),
					participant_addons: z
						.array(
							z.looseObject({
								addon_id: id.nullable().optional(),
								participant_addon_options: z
									.array(
										z.looseObject({
											participant_addon_option_id: open.nullable().optional(),
											quantity: open.nullable().optional(),
										}),
									)
									.nullable()
									.optional(),
								participant_addon_custom_fields: z
									.array(
										z.looseObject({
											participant_addon_custom_field_id: open
												.nullable()
												.optional(),
											custom_field_value: open.nullable().optional(),
										}),
									)
									.nullable()
									.optional(),
								quantity: z.number().nullable().optional(),
							}),
						)
						.nullable()
						.optional(),
				}),
			)
			.min(1),
	}),
	'registration.replaceAgePricing': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		age_based_pricing: z
			.array(
				z.looseObject({
					age_group_pricing_id: open.nullable().optional(),
					start_time: z.string().nullable().optional(),
					end_time: z.string().nullable().optional(),
					race_fee_in_cents: z.number().nullable().optional(),
					min_age: z.number().nullable().optional(),
					max_age: z.number().nullable().optional(),
					no_giveaway: z.enum(['T', 'F']).nullable().optional(),
					no_membership_price_adjustments: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
				}),
			)
			.min(1)
			.describe('The whole new list. race_fee_in_cents is cents.'),
	}),
	'registration.saveQuestions': z.strictObject({
		race_id: segment.describe('ID of race.'),
		append_questions: z
			.enum(['T', 'F'])
			.describe(
				'T adds these questions to the ones that are there. F deletes every question that is not in the request.',
			),
		questions: z
			.array(
				z.looseObject({
					question_id: id.nullable().optional(),
					question_text: z.string().nullable().optional(),
					question_type_code: z.string().nullable().optional(),
					individual: z.enum(['T', 'F']).nullable().optional(),
					required: z.enum(['T', 'F']).nullable().optional(),
					skip_for_event_ids: z.array(id).nullable().optional(),
					responses: z
						.array(
							z.looseObject({
								response_id: id.nullable().optional(),
								response: z.string().nullable().optional(),
							}),
						)
						.nullable()
						.optional(),
					more_details: z.string().nullable().optional(),
					more_details_html: z.string().nullable().optional(),
					question_validation_type: z.string().nullable().optional(),
					corporate_team_only: z.enum(['T', 'F']).nullable().optional(),
					internal_question: z.enum(['T', 'F']).nullable().optional(),
					response_uniqueness_constraint: z.number().nullable().optional(),
					visible_to_corporate_team_captain: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					team_captains_only: z.enum(['T', 'F']).nullable().optional(),
					parent_question_id: id.nullable().optional(),
					parent_visible_response_ids: z.array(id).nullable().optional(),
					validation_options: z
						.looseObject({
							min_time: z.string().nullable().optional(),
							max_time: z.string().nullable().optional(),
							max_chars: z.number().nullable().optional(),
							allowed_values: z.array(z.string()).nullable().optional(),
						})
						.nullable()
						.optional(),
				}),
			)
			.min(1)
			.describe(
				'question_type_code: F free text, B yes or no, S list, R radio buttons, C checkboxes, T time, A text box. individual T asks each person, F asks once for the order.',
			),
	}),
	'races.setDescription': z.strictObject({
		race_id: segment.describe('ID of race.'),
		description: z.string(),
	}),
	'races.setUrls': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race: z.looseObject({
			external_race_url: z.string().nullable().optional(),
			external_results_url: z.string().nullable().optional(),
			facebook_page_id: id.nullable().optional(),
			facebook_event_id: id.nullable().optional(),
			events: z
				.array(
					z.looseObject({
						event_id: id.nullable().optional(),
						alternate_registration_url: z.string().nullable().optional(),
						facebook_event_id: id.nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'registration.replacePeriods': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		registration_periods: z
			.array(
				z.looseObject({
					registration_opens: z.string().nullable().optional(),
					registration_closes: z.string().nullable().optional(),
					race_fee_in_cents: z.number().nullable().optional(),
				}),
			)
			.min(1)
			.describe('The whole new list. race_fee_in_cents is cents.'),
	}),
	'participants.listRemoved': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe(
			'ID of event or list of event IDs separated by commas.',
		),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by "registration_id", "registration_date" or "last_modified" in ascending ("ASC") or descending ("DESC") order. Default: registration_id ASC.',
			),
		after_registration_id: id
			.optional()
			.describe('Get registrations after the given registration ID.'),
		modified_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get registrations modified on or after a given time. In seconds.',
			),
		condensed_format: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Use the condensed format, which only includes IDs and the reason for removal from the race.',
			),
	}),
	'resultSets.allowOtherEdits': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.clearPlacements': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.clearAllExcept': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
		registration_ids: z
			.array(id)
			.min(1)
			.describe(
				'The people whose results stay. Everyone else loses their result.',
			),
	}),
	'results.clearFor': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
		registration_ids: z.array(id).min(1),
	}),
	'results.clear': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.importCsv': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		csv: z.string().describe('CSV/GRU file contents.'),
		result_set_name: z
			.string()
			.describe('Name of result set. Default: Results.'),
		public_results: z
			.enum(['T', 'F'])
			.describe(
				'Indicates whether the results should be publicly visible. Default: T.',
			),
		results_source_name: z
			.string()
			.optional()
			.describe('Optional name of the source that provided the results.'),
		results_source_url: z
			.string()
			.optional()
			.describe('Optional URL of the source that provided the results.'),
		result_questions_contact_email: z
			.string()
			.optional()
			.describe(
				'Optional email address that will be used when participants have questions or issues related to the results.',
			),
		result_questions_url: z
			.string()
			.optional()
			.describe(
				'Optional URL to use for participants who have questions or issues related to the results.',
			),
		preliminary_results: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Indicates whether the results should display a "Preliminary Results" notice. Default: F.',
			),
		first_name_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Column index (starting at zero) of the row containing first name.',
			),
		last_name_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Column index (starting at zero) of the row containing last name.',
			),
		place_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Column index (starting at zero) of the row containing the finishing place.',
			),
		bib_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Column index (starting at zero) of the row containing bib number.',
			),
		age_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing the runner's age.",
			),
		gender_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's gender.",
			),
		city_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's city.",
			),
		state_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's state.",
			),
		clock_time_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's clock time.",
			),
		chip_time_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's chip time.",
			),
		avg_pace_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's average pace. If not provided, the pace will be calculated from the time and distance.",
			),
		age_percentage_col: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Column index (starting at zero) of the row containing runner's age percentage. If not provided, it will be automatically calculated.",
			),
	}),
	'resultSets.listFields': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
	}),
	'resultSets.saveFields': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		custom_fields: z
			.array(
				z.looseObject({
					custom_field_id: open.nullable().optional(),
					custom_field_name: z.string().nullable().optional(),
					custom_field_short_name: z.string().nullable().optional(),
					custom_field_data_type: z.string().nullable().optional(),
				}),
			)
			.min(1),
	}),
	'resultSets.deleteField': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		custom_field_id: id.describe('Id of field to delete.'),
	}),
	'resultSets.listColumns': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'resultSets.replaceColumns': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
		columns: z
			.array(
				z.looseObject({
					column_key: z.string().nullable().optional(),
					column_text: z.string().nullable().optional(),
					hidden: z.enum(['T', 'F']).nullable().optional(),
					hidden_in_individual_results: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
				}),
			)
			.min(1),
	}),
	'resultSets.delete': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.disablePlacements': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'resultSets.update': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
		individual_result_set_name: z.string(),
		public_results: z
			.enum(['T', 'F'])
			.describe('T shows the results to everyone at once.'),
		results_source_name: open.optional(),
		results_source_url: open.optional(),
		result_questions_contact_email: open.optional(),
		result_questions_url: open.optional(),
		preliminary_results: z.enum(['T', 'F']).optional(),
		pace_type: z
			.enum(['T', 't', 'M', 'K', 'N'])
			.optional()
			.describe(
				'T is time per mile, t time per km, M miles an hour, K km an hour, N none.',
			),
		team_column_display_type: z.number().optional(),
		alt_event_ids: z
			.array(id)
			.min(0)
			.optional()
			.describe(
				'Other events of the race these results are for. An empty list means none.',
			),
		hide_splits_in_results: z.enum(['T', 'F']).optional(),
		hide_event_names: z.enum(['T', 'F']).optional(),
		disable_notifications: z
			.enum(['T', 'F'])
			.describe(
				'F lets RunSignup send result notifications to runners from this result set.',
			),
		sort_order: z.number().optional(),
	}),
	'results.enablePlacements': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.save': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		skip_invalid_registration_ids: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should the results for invalid registration IDs be skipped? This will allow the results with valid registration IDs to be uploaded even if other rows have an invalid registration ID. Default: F.',
			),
		allow_active_registrations_only: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should we allow the results for registrations that are no longer active (e.g. cleared, deleted, transferred, etc.)? Default: F.',
			),
		results: z
			.array(
				z.looseObject({
					bib: id.nullable().optional(),
					place: z.number().nullable().optional(),
					clock_time: z.string().nullable().optional(),
					chip_time: z.string().nullable().optional(),
				}),
			)
			.min(1)
			.describe(
				'Times are text such as 17:00.1. Use the field names results.list shows, and split- for a split time.',
			),
	}),
	'results.listDeleted': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('Id of result set.'),
		modified_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe('Get results modified after a given timestamp. In seconds.'),
	}),
	'resultSets.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		include_total_finishers: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Indicates whether or not to include total finishers in result set metadata. (Not supported for CSV). Default: F.',
			),
		include_division_finishers: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Indicates whether or not to include division finishers in result set metadata. (Not supported for CSV). Division finishers will only be included if include_total_finishers is also set to T. Default: F.',
			),
	}),
	'results.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		include_total_finishers: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Indicates whether or not to include total finishers in result set metadata. (Not supported for CSV). Default: F.',
			),
		include_split_time_ms: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Indicates whether or not to include milliseconds in split times. Default: F.',
			),
		modified_after_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe('Get results modified after a given timestamp. In seconds.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		first_name: z
			.string()
			.optional()
			.describe('Search for results by first name.'),
		last_name: z
			.string()
			.optional()
			.describe('Search for results by last name.'),
		gender: z.string().optional().describe('Search for results by gender.'),
		bib_num: id.optional().describe('Search for results by bib number.'),
		registration_id: id
			.optional()
			.describe('Search for results by registration ID.'),
		min_place: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Search for results by minimum finishing place.'),
		max_place: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Search for results by maximum finishing place.'),
		min_age: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Search for results by minimum age.'),
		max_age: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Search for results by maximum age.'),
		state: z.string().optional().describe('Search for results by state.'),
		country: z.string().optional().describe('Search for results by country.'),
	}),
	'resultSets.exist': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'resultSets.hide': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.savePlacements': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		placements: z
			.array(
				z.looseObject({
					race_division_id: id.nullable().optional(),
					result_id: id.nullable().optional(),
					division_placement: z.number().nullable().optional(),
				}),
			)
			.min(1),
		division_num_finishers: z
			.array(
				z.looseObject({
					race_division_id: id.nullable().optional(),
					num_division_finishers: z.number().nullable().optional(),
				}),
			)
			.min(1)
			.optional(),
		overall_num_finishers: z.number().optional(),
	}),
	'resultSets.create': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_name: z.string(),
		public_results: z
			.enum(['T', 'F'])
			.describe('T shows the results to everyone at once.'),
		results_source_name: open.optional(),
		results_source_url: open.optional(),
		result_questions_contact_email: open.optional(),
		result_questions_url: open.optional(),
		preliminary_results: z.enum(['T', 'F']).optional(),
		pace_type: z
			.enum(['T', 't', 'M', 'K', 'N'])
			.optional()
			.describe(
				'T is time per mile, t time per km, M miles an hour, K km an hour, N none.',
			),
		team_column_display_type: z.number().optional(),
		alt_event_ids: z
			.array(id)
			.min(0)
			.optional()
			.describe(
				'Other events of the race these results are for. An empty list means none.',
			),
		hide_splits_in_results: z.enum(['T', 'F']).optional(),
		hide_event_names: z.enum(['T', 'F']).optional(),
		disable_notifications: z
			.enum(['T', 'F'])
			.describe(
				'F lets RunSignup send result notifications to runners from this result set.',
			),
		sort_order: z.number().optional(),
	}),
	'notifications.getStats': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
	}),
	'notifications.getSetting': z.strictObject({
		race_id: segment.describe('ID of race.'),
	}),
	'notifications.setSetting': z.strictObject({
		race_id: segment.describe('ID of race.'),
		disable_notifications: z
			.enum(['T', 'F'])
			.describe(
				'Indicates whether the result notifications should be disabled.',
			),
	}),
	'notifications.getSplitSetting': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
	}),
	'notifications.setSplitSetting': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
		disable_split_notifications: z
			.enum(['T', 'F'])
			.describe(
				'Indicates whether the split notifications should be disabled.',
			),
	}),
	'resultSets.preventOtherEdits': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.recalculatePlacements': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'resultSets.listSplits': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
	}),
	'resultSets.replaceSplits': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		result_set_splits: z
			.array(
				z.looseObject({
					split_id: open.nullable().optional(),
					split_name: z.string().nullable().optional(),
					split_distance: z.number().nullable().optional(),
					split_distance_units: z.string().nullable().optional(),
					pace_type: z.enum(['T', 't', 'M', 'K', 'N']).nullable().optional(),
					approx_percent_time_complete: z.number().nullable().optional(),
					include_split_place: z.enum(['T', 'F']).nullable().optional(),
				}),
			)
			.min(1),
	}),
	'results.getSettings': z.strictObject({
		race_id: segment.describe('ID of race.'),
	}),
	'results.setSettings': z.strictObject({
		race_id: segment.describe('ID of race.'),
		supports_notifications: z
			.enum(['T', 'F'])
			.describe('Whether the race supports result notifications.'),
	}),
	'resultSets.show': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.describe('ID of result set.'),
	}),
	'results.getStartTime': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'results.setStartTime': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		start_time: z
			.string()
			.describe('Such as 2027-08-28 18:31:07, in the time zone of the race.'),
	}),
	'results.saveVirtual': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		individual_result_set_id: id.optional().describe('ID of result set.'),
		virtual_results: z
			.array(
				z.looseObject({
					bib_num: id.nullable().optional(),
					clock_time: z.string().nullable().optional(),
					tally_value: z.number().nullable().optional(),
					registration_id: id.nullable().optional(),
					elevation_gain_in_mm: z.number().nullable().optional(),
				}),
			)
			.min(1)
			.describe(
				'clock_time is hhh:mm:ss.s, or DQ, DNS, DNF or DNQ. registration_id or bib_num is needed.',
			),
	}),
	'races.getUserPurchases': z.strictObject({
		race_id: segment.describe('ID of race.'),
		user_id: segment.describe('Id of user.'),
		after_date: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe('Get purchases made after a given time. In seconds.'),
	}),
	'participants.switchEvents': z.strictObject({
		race_id: segment.describe('ID of race.'),
		transfer_bibs: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Transfer bib/chip numbers on participant event switch. Default: F.',
			),
		preserve_teams: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Keep current team assignments on participant event switch. Default: F.',
			),
		registrations: z
			.array(
				z.looseObject({
					registration_id: id.nullable().optional(),
					new_event_id: id.nullable().optional(),
				}),
			)
			.min(1),
	}),
	'races.setSafeSync': z.strictObject({
		race_id: segment.describe('ID of race.'),
		safe_sync_enabled: z.enum(['T', 'F']).describe('Enable Safe Syncing.'),
	}),
	'teams.list': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe(
			'Id of event or list of event ids separated by commas.',
		),
		modified_since: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get teams modified on or after a given time. If set, groups are returned in order of last modified date. Otherwise, by group name. In seconds.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		include_group_sizes: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include group sizes. Default: F.'),
	}),
	'teams.listTypes': z.strictObject({
		race_id: segment.describe('ID of race.'),
		event_id: id.describe(
			'ID of event or list of event IDs separated by commas.',
		),
	}),
	'teams.replaceTypes': z.strictObject({
		race_id: segment.describe('ID of race.'),
		race_event_days_id: id.describe(
			'Race event days ID. This ID groups together events, typically by year. This ID is returned with the event information in the APIs to get races or a single race.',
		),
		race_team_types: z
			.array(
				z.looseObject({
					team_type_id: id.nullable().optional(),
					team_type: z.string().nullable().optional(),
					team_type_desc: z.string().nullable().optional(),
					min_members: z.number().nullable().optional(),
					max_members: open.nullable().optional(),
					min_male_members: z.number().nullable().optional(),
					max_male_members: open.nullable().optional(),
					min_female_members: z.number().nullable().optional(),
					max_female_members: open.nullable().optional(),
					max_num_teams: open.nullable().optional(),
					valid_event_ids: z.array(id).nullable().optional(),
					require_gender_selection: z.enum(['T', 'F']).nullable().optional(),
					allow_all_male_team: z.enum(['T', 'F']).nullable().optional(),
					allow_all_female_team: z.enum(['T', 'F']).nullable().optional(),
					allow_coed_team: z.enum(['T', 'F']).nullable().optional(),
					allow_nonbinary_in_male_or_female: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
				}),
			)
			.min(1),
	}),
	'races.list': z.strictObject({
		aflt_token: z
			.string()
			.optional()
			.describe('If set, this affiliate token will be appended to race URLs.'),
		events: z
			.enum(['T', 'F'])
			.optional()
			.describe('Includes race events in the output. Default: F.'),
		race_headings: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include race headings in the output. Default: F.'),
		race_links: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include race links in the output. Default: F.'),
		include_waiver: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should waiver be included? Default: F.'),
		include_multiple_waivers: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should multiple waivers be included? Default: F.'),
		include_event_days: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should information on events days (e.g. each race year) be included? Default: F.',
			),
		include_extra_date_info: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should extra information about cancellations and postponements be included? Default: F.',
			),
		include_giveaway_details: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should detailed giveaway information be included? Default: F.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		results_per_page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by "name", "date", or "end_date" in ascending ("ASC") or descending ("DESC") order. Default: name ASC.',
			),
		name: z.string().optional().describe('Search by race name.'),
		start_date: day
			.optional()
			.describe(
				'Searches for races that occur on or after a given date. Default: today.',
			),
		end_date: day
			.optional()
			.describe('Searches for races that occur on or before a given date.'),
		created_since: day
			.optional()
			.describe(
				'Searches for races that were created on or after a given date.',
			),
		created_on_or_before: day
			.optional()
			.describe(
				'Searches for races that were created on or before a given date.',
			),
		modified_since: day
			.optional()
			.describe(
				'Searches for races that were modified on or after a given date.',
			),
		modified_on_or_before: day
			.optional()
			.describe(
				'Searches for races that were modified on or before a given date.',
			),
		only_partner_races: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Only get races linked to the partner using the API. Default: F.',
			),
		search_start_date_only: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Only search race races based on start date, not end date. Default: F.',
			),
		only_races_with_results: z
			.enum(['T', 'F'])
			.optional()
			.describe('Only get races that have results. Default: F.'),
		city: z.string().optional().describe('Search by city.'),
		state: z.string().optional().describe('Search by state.'),
		country: z.string().optional().describe('Search by country.'),
		event_type: z.string().optional().describe('Get races by event type.'),
		min_distance: z
			.number()
			.optional()
			.describe('Minimum race distance to get.'),
		max_distance: z
			.number()
			.optional()
			.describe('Maximum race distance to get.'),
		distance_units: z
			.string()
			.optional()
			.describe('Units to use with distance. Default: K.'),
		zipcode: z
			.string()
			.optional()
			.describe(
				'Searches for races within radius(required) miles from zipcode. US Only.',
			),
		radius: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Searches for races within radius miles from zipcode(required).',
			),
	}),
	'users.listMyRaces': z.strictObject({}),
	'users.listTimers': z.strictObject({}),
	'corrals.delete': z.strictObject({
		race_id: id.describe('Race ID.'),
		race_event_days_id: id.describe('Race event days ID.'),
		deleted_corral_ids: z.array(id).min(1),
	}),
	'corrals.save': z.strictObject({
		race_id: id.describe('Race ID.'),
		race_event_days_id: id.describe('Race event days ID.'),
		race_corrals: z
			.array(
				z.looseObject({
					race_corral_id: id.nullable().optional(),
					corral_name: z.string().nullable().optional(),
					corral_start_desc: z.string().nullable().optional(),
					corral_desc: z.string().nullable().optional(),
					applicable_event_ids: z.array(id).nullable().optional(),
					sort_order: z.number().nullable().optional(),
				}),
			)
			.min(1),
	}),
	'divisions.delete': z.strictObject({
		race_id: id.describe('Race ID.'),
		event_id: id.describe('Event ID.'),
		race_division_ids: z.array(id).min(1),
	}),
	'divisions.save': z.strictObject({
		race_id: id.describe('Race ID.'),
		event_id: id.describe('Event ID.'),
		result_set_id: id
			.optional()
			.describe(
				'Result set ID to associate with all divisions in the request.',
			),
		division_placement_field: z.string().optional(),
		overall_division: z
			.looseObject({
				awards_for_top_num: z.number().nullable().optional(),
				time_display_field: open.nullable().optional(),
			})
			.optional(),
		race_divisions: z
			.array(
				z.looseObject({
					race_division_id: open.nullable().optional(),
					division_name: z.string().nullable().optional(),
					division_short_name: z.string().nullable().optional(),
					show_top_num: z.number().nullable().optional(),
					division_priority: z.number().nullable().optional(),
					allow_winner_of_higher_priority: z
						.enum(['T', 'F'])
						.nullable()
						.optional(),
					hidden_in_main_results: z.enum(['T', 'F']).nullable().optional(),
					time_display_field: open.nullable().optional(),
					division_external_identifier: z.string().nullable().optional(),
					auto_selection_criteria: z
						.looseObject({
							min_age: z.number().nullable().optional(),
							max_age: z.number().nullable().optional(),
							gender: z.string().nullable().optional(),
						})
						.nullable()
						.optional(),
				}),
			)
			.min(1),
	}),
	'giveaways.listInventory': z.strictObject({
		race_id: id.describe('Race ID.'),
		event_id: id.describe('Event ID.'),
	}),
	'participants.listCheckins': z.strictObject({
		race_id: id.describe('ID of race.'),
		min_checkin_ts: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Only include checkins with checkin timestamp greater than or equal to this timestamp.',
			),
		max_checkin_ts: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Only include checkins with checkin timestamp less than or equal to this timestamp.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page (max 1,250). Default: 100.'),
	}),
	'donations.listPeriods': z.strictObject({
		race_id: id.describe('ID of race.'),
	}),
	'donations.getSummary': z.strictObject({
		race_id: id.describe('ID of race.'),
		donation_period_id: id
			.optional()
			.describe(
				'Donation period ID. Defaults to the current or most recent period.',
			),
	}),
	'fundraisers.list': z.strictObject({
		race_id: id.describe('ID of race.'),
		donation_period_id: id
			.optional()
			.describe('Get fundraisers associated with a donation period ID.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of results per page. The allowed range per page is from 1 - 500, outside this range it defaults to 50 per page.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of pages. Default: 1.'),
		modified_after_ts: z
			.number()
			.int()
			.optional()
			.describe('Get fundraisers updated after the provided timestamp.'),
		modified_before_ts: z
			.number()
			.int()
			.optional()
			.describe('Get fundraisers updated before the provided timestamp.'),
		include_amount_raised: z
			.enum(['T', 'F'])
			.optional()
			.describe('Get amount raised for fundraisers? Default: F.'),
		modified_field: z
			.string()
			.optional()
			.describe(
				"Consider only metadata changes or metadata and donation amount changes? Allowed values are 'meta' or 'meta_or_donation'.",
			),
		include_number_of_donations: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include number of donations. Default: F.'),
		include_fundraiser_profile_images: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include fundraiser profile image. Default: F.'),
		included_fundraiser_types: z
			.string()
			.optional()
			.describe(
				"Include fundraisers types. Allowed values: 'any', 'individuals', 'teams'",
			),
		include_fundraiser_type_info: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include team fundraiser type info. Default: F.'),
		include_umbrella_teams: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include umbrella team info. Default: F.'),
		include_import_data: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'(Deprecated: Use include_external_fundraiser_ids instead.) Include external fundraiser info. Default: F.',
			),
		include_external_fundraiser_ids: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include external fundraiser info. Default: F.'),
		include_minimum_commitment_data: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include minimum commitment info. Default: F.'),
		registration_id: id
			.optional()
			.describe('Get fundraiser associated with a registration ID.'),
		fundraiser_id: id
			.optional()
			.describe('Get fundraiser associated with a fundraiser ID.'),
		after_fundraiser_id: id
			.optional()
			.describe(
				'Get fundraisers with IDs greater than specified fundraiser ID.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Sort by “created_ts”, “last_modified_ts”, “race_fundraiser_id”, or “amount_raised”.',
			),
		sort_direction: z
			.string()
			.optional()
			.describe(
				'Sort direction. Only applicable if sort is specified. Default: ASC.',
			),
	}),
	'races.listStorePurchases': z.strictObject({
		race_id: id.describe('ID of race.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page (max 500). Default: 100.'),
		min_purchase_ts: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Only include purchases made on or after this Unix timestamp. In seconds.',
			),
		max_purchase_ts: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Only include purchases made on or before this Unix timestamp. In seconds.',
			),
		next_token: z
			.string()
			.optional()
			.describe(
				'Opaque cursor token from the previous page (only use this when included in the next_url of a previous response).',
			),
	}),
	'races.getTheme': z.strictObject({ race_id: id.describe('Race ID.') }),
	'resultSets.listUpdated': z.strictObject({
		modified_since_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get result sets modified on or after a given time. In seconds.',
			),
		modified_until_timestamp: z
			.number()
			.int()
			.min(0)
			.max(99999999999)
			.optional()
			.describe(
				'Get result sets modified on or before a given time. In seconds.',
			),
		page: z.number().int().min(0).describe('Page number to get. Default: 1.'),
		num_per_page: z
			.number()
			.int()
			.min(0)
			.describe('Number per page. Default: 5000.'),
	}),
	'teams.listRemoved': z.strictObject({
		race_id: id.describe('Race ID.'),
		event_ids: id.describe(
			'ID of event or list of event IDs separated by commas.',
		),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Number of results per page. The allowed range per page is from 1 - 500.',
			),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of pages. Default: 1.'),
		modified_after_ts: z
			.number()
			.int()
			.optional()
			.describe(
				'Get removed teams updated strictly after the provided timestamp.',
			),
	}),
	'teams.save': z
		.strictObject({
			race_id: id.describe('Race ID.'),
			event_ids: id.describe(
				'ID of event or list of event IDs separated by commas.',
			),
			race_teams: z
				.array(
					z.looseObject({
						team_id: id.nullable().optional(),
						team_name: z.string().nullable().optional(),
						team_type_id: id.nullable().optional(),
						team_age_restriction_id: open.nullable().optional(),
						team_gender: z.string().nullable().optional(),
						team_bib_num: id.nullable().optional(),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Teams to add, or to edit by team_id. Fields you leave out are cleared.',
				),
			deleted_team_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Ids of teams to delete.'),
		})
		.refine(
			(value) =>
				value.race_teams !== undefined || value.deleted_team_ids !== undefined,
			'Give race_teams or deleted_team_ids',
		),
	'volunteers.listCheckins': z.strictObject({
		race_id: id.describe('Race ID.'),
		assignment_ids: id.describe(
			'Volunteer assignment ID or list of volunteer assignment IDs separated by commas.',
		),
		modified_after_ts: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Get check in events recorded after a given time.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 100.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of pages. Default: 1.'),
	}),
	'volunteers.saveCheckins': z.strictObject({
		race_id: id.describe('Race ID.'),
		volunteer_checkin_events: z
			.array(
				z.looseObject({
					assignment_id: id.nullable().optional(),
					volunteer_checkin_event_type: z.number().nullable().optional(),
					volunteer_checkin_event_recorded_by_identifier: z
						.string()
						.nullable()
						.optional(),
					checkin_app_version: z.string().nullable().optional(),
				}),
			)
			.min(1)
			.max(250)
			.describe(
				'volunteer_checkin_event_type 1 checks in, 2 checks out. Checking out needs a volunteer who is checked in.',
			),
	}),
	'volunteers.update': z.strictObject({
		race_id: id.describe('Race ID.'),
		volunteers: z
			.array(
				z.looseObject({
					assignment_id: id.nullable().optional(),
					checked_in: z.enum(['T', 'F']).nullable().optional(),
				}),
			)
			.min(1),
	}),
	'volunteers.listQuestions': z.strictObject({
		race_id: id.describe('Race ID.'),
		include_deleted_questions: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should deleted questions be included? Default: F.'),
		include_deleted_canned_responses: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should deleted canned responses be included? Default: F.'),
	}),
	'volunteers.listTasks': z.strictObject({
		race_id: id.describe('Race ID.'),
		include_resource_info: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should resource info be included? Default: F.'),
	}),
	'volunteers.list': z.strictObject({
		race_id: id.describe('Race ID.'),
		include_question_responses: z
			.enum(['T', 'F'])
			.optional()
			.describe('Should question responses be included? Default: F.'),
		modified_since_timestamp: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Get race volunteers modified since a given time.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 100.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of pages. Default: 1.'),
	}),
	'volunteers.listRemoved': z.strictObject({
		race_id: id.describe('Race ID.'),
		modified_since_timestamp: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Get removed race volunteers modified since a given time.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of results per page. Default: 100.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of pages. Default: 1.'),
	}),
	'virtualRaces.listActivities': z.strictObject({
		race_id: id.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		registration_id: id
			.optional()
			.describe('Look up activities by registration ID.'),
		bib_num: id
			.optional()
			.describe('Look up activities by bib number for the virtual event.'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page number to get. Default: 1.'),
		num: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number per page. Default: 10.'),
	}),
	'virtualRaces.addActivities': z
		.strictObject({
			race_id: id.describe('ID of race.'),
			event_id: id.describe('ID of event.'),
			registration_id: id
				.optional()
				.describe('Look up activities by registration ID.'),
			bib_num: id
				.optional()
				.describe('Look up activities by bib number for the virtual event.'),
			activities: z
				.array(
					z.looseObject({
						tally_split_date: z.string().nullable().optional(),
						result_split_tally_value: z.number().nullable().optional(),
						split_elevation_gain_in_mm: z.number().nullable().optional(),
						tally_split_comment: z.string().nullable().optional(),
						submitted_time_in_ms: z.number().nullable().optional(),
						virtual_race_activity_type_id: id.nullable().optional(),
						validated_pace: z.enum(['T', 'F']).nullable().optional(),
					}),
				)
				.min(1),
		})
		.refine(
			(value) =>
				(value.registration_id === undefined) !== (value.bib_num === undefined),
			'Give registration_id or bib_num, not both',
		),
	'virtualRaces.deleteActivity': z
		.strictObject({
			race_id: id.describe('ID of race.'),
			event_id: id.describe('ID of event.'),
			registration_id: id
				.optional()
				.describe('Look up activities by registration ID.'),
			bib_num: id
				.optional()
				.describe('Look up activities by bib number for the virtual event.'),
			tally_split_num: z
				.number()
				.int()
				.min(0)
				.describe('Split number to delete.'),
		})
		.refine(
			(value) =>
				(value.registration_id === undefined) !== (value.bib_num === undefined),
			'Give registration_id or bib_num, not both',
		),
	'virtualRaces.listActivityTypes': z.strictObject({
		race_id: id.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
		include_deleted_activity_types: z
			.enum(['T', 'F'])
			.optional()
			.describe('Include deleted activity types in results. Default: F.'),
	}),
	'virtualRaces.getSettings': z.strictObject({
		race_id: id.describe('ID of race.'),
		event_id: id.describe('ID of event.'),
	}),
	'users.getMe': z.strictObject({
		include_secondary_users: z
			.enum(['T', 'F'])
			.optional()
			.describe(
				'Should secondary users of this account be returned? Default: F.',
			),
	}),
};

export const runsignupEndpointOutputSchemas = {
	'clubs.get': reply,
	'clubs.listMembers': reply,
	'clubs.listMyMembershipsIn': reply,
	'clubs.listMyMemberships': reply,
	'countries.list': z.looseObject({
		countries: z.array(
			z.looseObject({
				country_code: text.nullish(),
				country_name: text.nullish(),
				country_states: z
					.array(
						z.looseObject({
							state_initials: text.nullish(),
							state_name: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'races.get': z.looseObject({
		race: z.looseObject({
			race_id: text.nullish(),
			name: text.nullish(),
			last_date: text.nullish(),
			last_end_date: text.nullish(),
			next_date: text.nullish(),
			next_end_date: text.nullish(),
			is_draft_race: text.nullish(),
			is_private_race: text.nullish(),
			is_registration_open: text.nullish(),
			created: text.nullish(),
			last_modified: text.nullish(),
			description: text.nullish(),
			url: text.nullish(),
			external_race_url: open.nullish(),
			external_results_url: open.nullish(),
			fb_page_id: open.nullish(),
			fb_event_id: open.nullish(),
			address: z
				.looseObject({
					street: text.nullish(),
					street2: open.nullish(),
					city: text.nullish(),
					state: text.nullish(),
					zipcode: text.nullish(),
					country_code: text.nullish(),
				})
				.nullish(),
			timezone: text.nullish(),
			donation_settings: z
				.looseObject({ type: text.nullish(), periods: z.array(open).nullish() })
				.nullish(),
			logo_url: text.nullish(),
			can_use_registration_api: text.nullish(),
			real_time_notifications_enabled: text.nullish(),
			waiver: text.nullish(),
			waivers: z
				.array(
					z.looseObject({
						waiver_id: text.nullish(),
						waiver_text: text.nullish(),
					}),
				)
				.nullish(),
			waiver_settings: z
				.array(
					z.looseObject({
						waiver_id: text.nullish(),
						require_waiver_agreement_per_registrant: text.nullish(),
						waiver_agreement_attachment_type: count.nullish(),
						waiver_signature_type: count.nullish(),
						allow_later_signature: text.nullish(),
						force_sign_later_on_non_primary_non_minor: text.nullish(),
						force_sign_later_option: open.nullish(),
						force_waiver_scroll: text.nullish(),
						min_age: open.nullish(),
						max_age: open.nullish(),
						waiver_label: open.nullish(),
					}),
				)
				.nullish(),
			events: z
				.array(
					z.looseObject({
						event_id: text.nullish(),
						race_event_days_id: text.nullish(),
						name: text.nullish(),
						details: text.nullish(),
						start_time: text.nullish(),
						end_time: text.nullish(),
						age_calc_base_date: open.nullish(),
						registration_opens: text.nullish(),
						event_type: text.nullish(),
						distance: text.nullish(),
						volunteer: text.nullish(),
						require_dob: text.nullish(),
						require_phone: text.nullish(),
						registration_periods: z
							.array(
								z.looseObject({
									registration_opens: text.nullish(),
									registration_closes: text.nullish(),
									race_fee: text.nullish(),
									processing_fee: text.nullish(),
								}),
							)
							.nullish(),
						sub_event_ids: z.array(open).nullish(),
						previous_year_event_id: text.nullish(),
						giveaway: text.nullish(),
						giveaway_options: z
							.array(
								z.looseObject({
									giveaway_option_id: text.nullish(),
									giveaway_option_text: text.nullish(),
									additional_cost: text.nullish(),
									giveaway_option_inventory_id: open.nullish(),
								}),
							)
							.nullish(),
						age_based_pricing: z.array(open).nullish(),
						membership_settings: z
							.array(
								z.looseObject({
									membership_setting_id: text.nullish(),
									membership_setting_name: text.nullish(),
									price_adjustment: text.nullish(),
									apply_price_adjustment_for_non_member: text.nullish(),
									expires_x_days_before_event: count.nullish(),
									user_notice: text.nullish(),
									yes_option_text: open.nullish(),
									no_option_text: open.nullish(),
									usatf_specific: text.nullish(),
									usat_specific: text.nullish(),
									usat_event_id: open.nullish(),
									usat_external_validation: text.nullish(),
									usat_one_day_license_required: text.nullish(),
									require_first_registrant_waiver: text.nullish(),
									ussa_specific: text.nullish(),
									usac_specific: text.nullish(),
								}),
							)
							.nullish(),
						corral_settings: z
							.looseObject({
								ask_for_estimated_finish_time: text.nullish(),
								min_finish_time_sec: count.nullish(),
								max_finish_time_sec: count.nullish(),
								male_max_finish_time_sec_requiring_verification: open.nullish(),
								female_max_finish_time_sec_requiring_verification:
									open.nullish(),
								corral_selection_during_registration: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			questions: z
				.array(
					z.looseObject({
						question_id: text.nullish(),
						question_text: text.nullish(),
						question_type: text.nullish(),
						question_type_code: text.nullish(),
						standard_question_type: open.nullish(),
						individual: text.nullish(),
						required: text.nullish(),
						internal_question: text.nullish(),
						response_uniqueness_constraint: count.nullish(),
						skip_for_event_ids: z.array(open).nullish(),
						responses: z
							.array(
								z.looseObject({
									response_id: text.nullish(),
									response: text.nullish(),
									is_default_response: text.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'participants.assignBibs': z.looseObject({ success: flag }),
	'teams.assignBibs': z.null(),
	'teams.listCorporate': z.looseObject({
		corporate_teams: z.array(
			z.looseObject({
				corporate_team_id: text.nullish(),
				corporate_team_name: text.nullish(),
				corporate_team_num_members: count.nullish(),
			}),
		),
	}),
	'corrals.list': z.looseObject({
		race_corrals: z.array(
			z.looseObject({
				race_corral_id: text.nullish(),
				race_corral_name: text.nullish(),
				race_corral_start_desc: text.nullish(),
				race_corral_desc: open.nullish(),
				race_corral_sort_order: count.nullish(),
				race_corral_applicable_event_ids: z.array(text).nullish(),
			}),
		),
	}),
	'coupons.list': reply,
	'coupons.save': z.null(),
	'customResults.list': reply,
	'customResults.save': z.null(),
	'customResults.delete': z.null(),
	'participants.delete': z.looseObject({
		participants: z.array(z.looseObject({ registration_id: text.nullish() })),
	}),
	'divisions.replaceAssignments': z.null(),
	'divisions.listGroupings': z.looseObject({
		event_id: text.nullish(),
		race_division_groupings: z.array(
			z.looseObject({
				division_grouping_id: open.nullish(),
				division_grouping_heading: text.nullish(),
				race_division_ids: z.array(text).nullish(),
			}),
		),
	}),
	'divisions.replaceGroupings': z.null(),
	'divisions.list': z.looseObject({
		division_placement_field: text.nullish(),
		overall_division: z
			.looseObject({
				awards_for_top_num: count.nullish(),
				time_display_field: open.nullish(),
			})
			.nullish(),
		race_divisions: z.array(
			z.looseObject({
				race_division_id: text.nullish(),
				division_name: text.nullish(),
				division_short_name: text.nullish(),
				show_top_num: count.nullish(),
				division_priority: count.nullish(),
				allow_winner_of_higher_priority: text.nullish(),
				hidden_in_main_results: text.nullish(),
				time_display_field: text.nullish(),
				division_external_identifier: text.nullish(),
				individual_result_set_id: open.nullish(),
				auto_selection_criteria: z
					.looseObject({
						min_age: count.nullish(),
						max_age: open.nullish(),
						gender: open.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'donations.list': z.looseObject({
		donations: z.array(
			z.looseObject({
				donation_id: text.nullish(),
				user: z
					.looseObject({
						user_id: text.nullish(),
						first_name: text.nullish(),
						middle_name: open.nullish(),
						last_name: text.nullish(),
						email: text.nullish(),
						address: z
							.looseObject({
								street: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country_code: text.nullish(),
							})
							.nullish(),
						dob: text.nullish(),
						gender: text.nullish(),
						phone: text.nullish(),
					})
					.nullish(),
				on_behalf_of: text.nullish(),
				on_behalf_of_label: text.nullish(),
				anonymous: text.nullish(),
				donation_date_ts: count.nullish(),
				donation_amount: text.nullish(),
				processing_fee: text.nullish(),
				amount_paid: text.nullish(),
				fundraiser_id: open.nullish(),
				fundraiser_name: open.nullish(),
				fundraiser_user_email: open.nullish(),
				team_fundraiser_id: open.nullish(),
				team_fundraiser_name: open.nullish(),
				rsu_transaction_id: text.nullish(),
				transaction_id: text.nullish(),
				associated_registration_id: text.nullish(),
				donation_level: text.nullish(),
				current_donation_level_amount: text.nullish(),
				reference_number: text.nullish(),
				payment_type: text.nullish(),
				record_type: text.nullish(),
				donation_notes: text.nullish(),
				charity_details: z
					.array(
						z.looseObject({
							charity_id: text.nullish(),
							charity_name: text.nullish(),
							donation_amount: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'participants.listBibs': z.looseObject({
		participant_bib_chips: z.array(
			z.looseObject({
				registration_id: text.nullish(),
				bib_num: text.nullish(),
				chip_num: text.nullish(),
			}),
		),
	}),
	'participants.listBibRanges': z.looseObject({
		events: z.array(
			z.looseObject({
				event_id: text.nullish(),
				bib_ranges: z
					.array(
						z.looseObject({
							starting_bib_num: count.nullish(),
							ending_bib_num: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'participants.findCurrentRegistrations': z.looseObject({
		final_registration_ids: z.array(text),
	}),
	'giveaways.replace': z.null(),
	'participants.count': z.looseObject({
		participant_counts: z.array(
			z.looseObject({
				event_id: text.nullish(),
				num_participants: count.nullish(),
			}),
		),
	}),
	'participants.list': z.looseObject({
		event: z
			.looseObject({
				event_id: text.nullish(),
				participants: z.array(open).nullish(),
			})
			.nullish(),
		participants: z.array(
			z.looseObject({
				user: z
					.looseObject({
						user_id: text.nullish(),
						first_name: text.nullish(),
						middle_name: open.nullish(),
						last_name: text.nullish(),
						email: text.nullish(),
						address: z
							.looseObject({
								street: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country_code: text.nullish(),
							})
							.nullish(),
						dob: text.nullish(),
						gender: text.nullish(),
						phone: text.nullish(),
						profile_image_url: open.nullish(),
					})
					.nullish(),
				registration_id: text.nullish(),
				event_id: text.nullish(),
				rsu_transaction_id: text.nullish(),
				transaction_id: text.nullish(),
				bib_num: open.nullish(),
				chip_num: open.nullish(),
				age: count.nullish(),
				registration_date: text.nullish(),
				team_id: open.nullish(),
				team_name: open.nullish(),
				team_type_id: open.nullish(),
				team_type: open.nullish(),
				team_gender: open.nullish(),
				team_bib_num: open.nullish(),
				last_modified: count.nullish(),
				imported: text.nullish(),
				status: text.nullish(),
				event_transfer_new_registration_id: open.nullish(),
				race_fee: text.nullish(),
				offline_payment_amount: text.nullish(),
				processing_fee: text.nullish(),
				processing_fee_paid_by_user: text.nullish(),
				processing_fee_paid_by_race: text.nullish(),
				partner_fee: text.nullish(),
				affiliate_profit: text.nullish(),
				extra_fees: text.nullish(),
				amount_paid: text.nullish(),
				usatf_discount_amount_in_cents: text.nullish(),
				usatf_discount_additional_field: open.nullish(),
				giveaway: open.nullish(),
				giveaway_option_id: open.nullish(),
				fundraiser_id: text.nullish(),
				fundraiser_charity_id: open.nullish(),
				fundraiser_charity_name: open.nullish(),
				team_fundraiser_id: open.nullish(),
				multi_race_bundle_id: open.nullish(),
				multi_race_bundle: open.nullish(),
				question_responses: z
					.array(
						z.looseObject({
							question_id: text.nullish(),
							question_text: text.nullish(),
							responses: z.array(text).nullish(),
							response_ids: z.array(text).nullish(),
							response: text.nullish(),
							response_id: text.nullish(),
						}),
					)
					.nullish(),
				signed_waiver_details: z
					.array(
						z.looseObject({
							waiver_id: text.nullish(),
							waiver_signed_ts: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'participants.save': z.looseObject({
		participants: z
			.array(z.looseObject({ registration_id: text.nullish() }))
			.nullish(),
		giveaway_options: z
			.array(
				z.looseObject({
					giveaway_option_id: text.nullish(),
					giveaway_option_inventory_id: text.nullish(),
					quantity_remaining: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'registration.replaceAgePricing': z.null(),
	'registration.saveQuestions': z.null(),
	'races.setDescription': z.null(),
	'races.setUrls': z.null(),
	'registration.replacePeriods': z.null(),
	'participants.listRemoved': z.looseObject({
		event: z.looseObject({
			event_id: text.nullish(),
			participants: z
				.array(
					z.looseObject({
						user: z
							.looseObject({
								user_id: text.nullish(),
								first_name: text.nullish(),
								middle_name: open.nullish(),
								last_name: text.nullish(),
								email: text.nullish(),
								address: z
									.looseObject({
										street: text.nullish(),
										city: text.nullish(),
										state: text.nullish(),
										zipcode: text.nullish(),
										country_code: text.nullish(),
									})
									.nullish(),
								dob: text.nullish(),
								gender: text.nullish(),
								phone: text.nullish(),
								profile_image_url: open.nullish(),
							})
							.nullish(),
						registration_id: text.nullish(),
						age: count.nullish(),
						registration_date: text.nullish(),
						last_modified: text.nullish(),
						last_modified_ts: count.nullish(),
						imported: text.nullish(),
						race_fee: text.nullish(),
						processing_fee: text.nullish(),
						processing_fee_paid_by_user: text.nullish(),
						processing_fee_paid_by_race: text.nullish(),
						amount_paid: text.nullish(),
						removed_reason: text.nullish(),
						new_registration_id: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'resultSets.allowOtherEdits': z.null(),
	'results.clearPlacements': z.null(),
	'results.clearAllExcept': z.null(),
	'results.clearFor': z.null(),
	'results.clear': z.null(),
	'results.importCsv': z.null(),
	'resultSets.listFields': reply,
	'resultSets.saveFields': z.null(),
	'resultSets.deleteField': z.null(),
	'resultSets.listColumns': z.looseObject({
		columns: z.array(
			z.looseObject({
				column_key: text.nullish(),
				column_text: text.nullish(),
				hidden: text.nullish(),
				hidden_in_individual_results: text.nullish(),
			}),
		),
	}),
	'resultSets.replaceColumns': z.null(),
	'resultSets.delete': z.null(),
	'results.disablePlacements': z.null(),
	'resultSets.update': z.null(),
	'results.enablePlacements': z.null(),
	'results.save': z.null(),
	'results.listDeleted': z.looseObject({ result_ids: z.array(text) }),
	'resultSets.list': z.looseObject({
		individual_results_sets: z.array(
			z.looseObject({
				individual_result_set_id: text.nullish(),
				individual_result_set_name: text.nullish(),
				public_results: text.nullish(),
				sort_order: count.nullish(),
				results_source_name: text.nullish(),
				results_source_url: text.nullish(),
				preliminary_results: text.nullish(),
				pace_type: text.nullish(),
				team_column_display_type: count.nullish(),
				alt_event_ids: z.array(open).nullish(),
				hide_splits_in_results: text.nullish(),
				hide_event_names: text.nullish(),
				disable_notifications: text.nullish(),
				result_questions_url: open.nullish(),
				results_headers: z
					.looseObject({
						result_id: text.nullish(),
						place: text.nullish(),
						bib: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						gender: text.nullish(),
						city: text.nullish(),
						state: text.nullish(),
						country_code: text.nullish(),
						clock_time: text.nullish(),
						chip_time: text.nullish(),
						pace: text.nullish(),
						age: text.nullish(),
						age_percentage: text.nullish(),
						'custom-field-591222': text.nullish(),
						'division-8758162-placement': text.nullish(),
						'division-8758163-placement': text.nullish(),
						'division-8758164-placement': text.nullish(),
						'division-8758165-placement': text.nullish(),
						'division-8758166-placement': text.nullish(),
						'division-8758167-placement': text.nullish(),
						'division-8758168-placement': text.nullish(),
						'division-8758169-placement': text.nullish(),
						'division-8758170-placement': text.nullish(),
						'division-8758171-placement': text.nullish(),
						'division-8758172-placement': text.nullish(),
						'division-8758173-placement': text.nullish(),
						'division-8758174-placement': text.nullish(),
						'division-8758175-placement': text.nullish(),
						'division-8758176-placement': text.nullish(),
						'division-8758177-placement': text.nullish(),
					})
					.nullish(),
				results: z.array(open).nullish(),
			}),
		),
	}),
	'results.list': z.looseObject({
		individual_results_sets: z.array(
			z.looseObject({
				individual_result_set_id: text.nullish(),
				individual_result_set_name: text.nullish(),
				public_results: text.nullish(),
				sort_order: count.nullish(),
				results_source_name: text.nullish(),
				results_source_url: text.nullish(),
				preliminary_results: text.nullish(),
				pace_type: text.nullish(),
				team_column_display_type: count.nullish(),
				alt_event_ids: z.array(open).nullish(),
				hide_splits_in_results: text.nullish(),
				hide_event_names: text.nullish(),
				disable_notifications: text.nullish(),
				result_questions_url: open.nullish(),
				num_finishers: count.nullish(),
				num_division_finishers: z.record(z.string(), count).nullish(),
				results_headers: z
					.looseObject({
						result_id: text.nullish(),
						place: text.nullish(),
						bib: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						gender: text.nullish(),
						city: text.nullish(),
						state: text.nullish(),
						country_code: text.nullish(),
						clock_time: text.nullish(),
						chip_time: text.nullish(),
						pace: text.nullish(),
						age: text.nullish(),
						age_percentage: text.nullish(),
						'custom-field-591222': text.nullish(),
						'division-8758162-placement': text.nullish(),
						'division-8758163-placement': text.nullish(),
						'division-8758164-placement': text.nullish(),
						'division-8758165-placement': text.nullish(),
						'division-8758166-placement': text.nullish(),
						'division-8758167-placement': text.nullish(),
						'division-8758168-placement': text.nullish(),
						'division-8758169-placement': text.nullish(),
						'division-8758170-placement': text.nullish(),
						'division-8758171-placement': text.nullish(),
						'division-8758172-placement': text.nullish(),
						'division-8758173-placement': text.nullish(),
						'division-8758174-placement': text.nullish(),
						'division-8758175-placement': text.nullish(),
						'division-8758176-placement': text.nullish(),
						'division-8758177-placement': text.nullish(),
					})
					.nullish(),
				results: z
					.array(
						z.looseObject({
							result_id: text.nullish(),
							place: count.nullish(),
							bib: text.nullish(),
							first_name: text.nullish(),
							last_name: text.nullish(),
							gender: text.nullish(),
							city: text.nullish(),
							state: text.nullish(),
							country_code: text.nullish(),
							clock_time: text.nullish(),
							chip_time: text.nullish(),
							pace: text.nullish(),
							age: count.nullish(),
							age_percentage: text.nullish(),
							'custom-field-591222': text.nullish(),
							'division-8758162-placement': count.nullish(),
							'division-8758163-placement': open.nullish(),
							'division-8758164-placement': open.nullish(),
							'division-8758165-placement': open.nullish(),
							'division-8758166-placement': open.nullish(),
							'division-8758167-placement': open.nullish(),
							'division-8758168-placement': open.nullish(),
							'division-8758169-placement': count.nullish(),
							'division-8758170-placement': open.nullish(),
							'division-8758171-placement': open.nullish(),
							'division-8758172-placement': open.nullish(),
							'division-8758173-placement': open.nullish(),
							'division-8758174-placement': open.nullish(),
							'division-8758175-placement': open.nullish(),
							'division-8758176-placement': open.nullish(),
							'division-8758177-placement': open.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'resultSets.exist': z.looseObject({ has_results: text }),
	'resultSets.hide': z.null(),
	'results.savePlacements': z.null(),
	'resultSets.create': z.null(),
	'notifications.getStats': z.looseObject({
		num_notification_set_up: count.nullish(),
		num_split_notification_set_up: count.nullish(),
		num_sms_notifications_set_up: count.nullish(),
		num_distinct_phones: count.nullish(),
		num_phone_opt_ins: count.nullish(),
		num_pending_phone_opt_ins: count.nullish(),
		num_phone_opt_outs: count.nullish(),
		num_email_notifications_set_up: count.nullish(),
		num_distinct_emails: count.nullish(),
		num_sms_notifications_sent: count.nullish(),
		num_email_notifications_sent: count.nullish(),
	}),
	'notifications.getSetting': reply,
	'notifications.setSetting': z.null(),
	'notifications.getSplitSetting': reply,
	'notifications.setSplitSetting': z.null(),
	'resultSets.preventOtherEdits': z.null(),
	'results.recalculatePlacements': z.null(),
	'resultSets.listSplits': z.looseObject({ result_set_splits: z.array(open) }),
	'resultSets.replaceSplits': z.null(),
	'results.getSettings': reply,
	'results.setSettings': z.null(),
	'resultSets.show': z.null(),
	'results.getStartTime': reply,
	'results.setStartTime': z.null(),
	'results.saveVirtual': z.looseObject({
		virtual_results: z.array(
			z.looseObject({
				registration_id: text.nullish(),
				bib_num: text.nullish(),
				results_received_ts: count.nullish(),
				individual_result_set_id: text.nullish(),
				submitted_time_in_ms: count.nullish(),
				elevation_gain_in_mm: count.nullish(),
				result_approval_ts: open.nullish(),
			}),
		),
	}),
	'races.getUserPurchases': reply,
	'participants.switchEvents': z.looseObject({
		participants: z.array(z.looseObject({ registration_id: text.nullish() })),
	}),
	'races.setSafeSync': z.null(),
	'teams.list': reply,
	'teams.listTypes': reply,
	'teams.replaceTypes': z.null(),
	'races.list': z.looseObject({
		races: z.array(
			z.looseObject({
				race: z
					.looseObject({
						race_id: text.nullish(),
						name: text.nullish(),
						last_date: text.nullish(),
						last_end_date: text.nullish(),
						next_date: text.nullish(),
						next_end_date: text.nullish(),
						is_draft_race: text.nullish(),
						is_private_race: text.nullish(),
						is_registration_open: text.nullish(),
						created: text.nullish(),
						last_modified: text.nullish(),
						description: text.nullish(),
						url: text.nullish(),
						external_race_url: open.nullish(),
						external_results_url: open.nullish(),
						fb_page_id: open.nullish(),
						fb_event_id: open.nullish(),
						address: z
							.looseObject({
								street: text.nullish(),
								street2: open.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipcode: text.nullish(),
								country_code: text.nullish(),
							})
							.nullish(),
						timezone: text.nullish(),
						logo_url: text.nullish(),
						real_time_notifications_enabled: text.nullish(),
						events: z
							.array(
								z.looseObject({
									event_id: text.nullish(),
									race_event_days_id: text.nullish(),
									name: text.nullish(),
									details: text.nullish(),
									start_time: text.nullish(),
									end_time: text.nullish(),
									age_calc_base_date: open.nullish(),
									registration_opens: text.nullish(),
									event_type: text.nullish(),
									distance: text.nullish(),
									volunteer: text.nullish(),
									require_dob: text.nullish(),
									require_phone: text.nullish(),
									registration_periods: z.array(open).nullish(),
									giveaway: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'users.listMyRaces': reply,
	'users.listTimers': reply,
	'corrals.delete': z.looseObject({ success: flag }),
	'corrals.save': z.looseObject({ race_corral_ids: z.array(text) }),
	'divisions.delete': z.looseObject({
		success: flag.nullish(),
		race_division_ids: z.array(text).nullish(),
	}),
	'divisions.save': z.null(),
	'giveaways.listInventory': z.looseObject({
		giveaway_options: z.array(
			z.looseObject({
				giveaway_option_id: text.nullish(),
				giveaway_option_inventory_id: text.nullish(),
				quantity_remaining: count.nullish(),
			}),
		),
	}),
	'participants.listCheckins': z.looseObject({
		checkin_timestamps: z.array(
			z.looseObject({
				registration_id: text.nullish(),
				checkin_ts: count.nullish(),
			}),
		),
	}),
	'donations.listPeriods': z.looseObject({
		donation_periods: z.array(
			z.looseObject({
				donation_period_id: text.nullish(),
				start_ts: count.nullish(),
				end_ts: count.nullish(),
			}),
		),
	}),
	'donations.getSummary': z.looseObject({
		race_donation_summary: z.looseObject({
			donation_period_id: text.nullish(),
			goal_in_cents: count.nullish(),
			current_total_in_cents: count.nullish(),
			charities: z
				.array(
					z.looseObject({
						charity_id: text.nullish(),
						charity_name: text.nullish(),
						goal_in_cents: count.nullish(),
						current_total_in_cents: count.nullish(),
						total_processing_fee_paid_by_race_in_cents: count.nullish(),
						total_directly_paid_donation_profit_in_cents: count.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'fundraisers.list': z.looseObject({
		race_fundraisers: z.array(
			z.looseObject({
				race_fundraiser_id: text.nullish(),
				race_fundraiser_name: text.nullish(),
				parent_fundraiser_id: text.nullish(),
				created_ts: count.nullish(),
				registration_id: text.nullish(),
				is_team_fundraiser: text.nullish(),
				fundraiser_hidden: text.nullish(),
				fundraiser_url: text.nullish(),
				fundraiser_token: text.nullish(),
				fundraiser_owner: z
					.looseObject({
						user_id: text.nullish(),
						first_name: text.nullish(),
						last_name: text.nullish(),
						email: text.nullish(),
						phone_number: text.nullish(),
					})
					.nullish(),
				charity_id: text.nullish(),
				charity_name: text.nullish(),
				fundraiser_tagline: text.nullish(),
				personal_message: text.nullish(),
				fundraising_goal: text.nullish(),
				fundraising_minimum: text.nullish(),
				amount_raised: text.nullish(),
				donation_period_id: text.nullish(),
				applied_for_refund: text.nullish(),
				last_modified_ts: count.nullish(),
				number_of_donations: count.nullish(),
				fundraiser_primary_image_filename: text.nullish(),
				team_fundraiser_type_id: text.nullish(),
				team_fundraiser_type: text.nullish(),
				umbrella_team_id: text.nullish(),
				umbrella_team_name: text.nullish(),
				external_fundraiser_id: text.nullish(),
				minimum_commitment_level_id: text.nullish(),
				minimum_commitment_level_name: text.nullish(),
				minimum_commitment_level_amount: text.nullish(),
			}),
		),
	}),
	'races.listStorePurchases': reply,
	'races.getTheme': z.looseObject({
		race_theme: z.looseObject({
			color_scheme: z
				.looseObject({
					color_scheme_id: text.nullish(),
					scheme_name: text.nullish(),
					background_color: text.nullish(),
					font_color: text.nullish(),
					primary_color: text.nullish(),
					secondary_color: text.nullish(),
					tertiary_color: text.nullish(),
					quaternary_color: text.nullish(),
					primary_button_background_color: text.nullish(),
					primary_button_text_color: text.nullish(),
					secondary_button_background_color: text.nullish(),
					secondary_button_text_color: text.nullish(),
					tertiary_button_background_color: text.nullish(),
					tertiary_button_text_color: text.nullish(),
					quaternary_button_background_color: text.nullish(),
					quaternary_button_text_color: text.nullish(),
					contrasted_text_color: text.nullish(),
				})
				.nullish(),
			race_logo: z
				.looseObject({
					race_image_id: text.nullish(),
					small: text.nullish(),
					medium: text.nullish(),
					large: text.nullish(),
				})
				.nullish(),
			banner_image: z
				.looseObject({
					banner_image_id: text.nullish(),
					primary: text.nullish(),
					small: text.nullish(),
					medium: text.nullish(),
					extra_large: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'resultSets.listUpdated': reply,
	'teams.listRemoved': z.looseObject({
		race_teams: z.array(
			z.looseObject({
				team_id: text.nullish(),
				team_type_id: text.nullish(),
				team_type: text.nullish(),
				team_name: text.nullish(),
				team_gender: text.nullish(),
				team_bib_num: open.nullish(),
				team_age_restriction_id: text.nullish(),
				created_date: text.nullish(),
				deleted_date: text.nullish(),
				last_modified_ts: count.nullish(),
				race_id: text.nullish(),
			}),
		),
	}),
	'teams.save': z.looseObject({
		race_team_ids: z.array(text).nullish(),
		deleted_team_ids: z.array(text).nullish(),
	}),
	'volunteers.listCheckins': z.looseObject({
		volunteers: z.array(
			z.looseObject({
				assignment_id: text.nullish(),
				volunteer_checkin_events: z
					.array(
						z.looseObject({
							volunteer_checkin_event_type: count.nullish(),
							volunteer_checkin_event_ts: count.nullish(),
							volunteer_checkin_event_recorded_by_identifier: text.nullish(),
							checkin_app_version: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'volunteers.saveCheckins': z.looseObject({ assignment_ids: z.array(text) }),
	'volunteers.update': z.array(count),
	'volunteers.listQuestions': z.looseObject({
		questions: z.array(
			z.looseObject({
				question_id: text.nullish(),
				question: text.nullish(),
				question_type: text.nullish(),
				validation_type: text.nullish(),
				deleted: text.nullish(),
				required: text.nullish(),
				task_specific: text.nullish(),
				internal_question: text.nullish(),
				responses: z
					.array(
						z.looseObject({
							response_id: text.nullish(),
							question_id: text.nullish(),
							response: text.nullish(),
							deleted: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'volunteers.listTasks': z.looseObject({
		tasks: z.array(
			z.looseObject({
				volunteer_task_id: text.nullish(),
				volunteer_session_id: text.nullish(),
				task_title: text.nullish(),
				deleted: text.nullish(),
				public_task: text.nullish(),
				volunteer_category_id: text.nullish(),
				timeslots: text.nullish(),
				sort_order: count.nullish(),
				volunteer_last_year_task_id: open.nullish(),
				volunteer_age_minimum: open.nullish(),
				volunteer_age_maximum: open.nullish(),
				volunteer_people_resources: z
					.array(
						z.looseObject({
							volunteer_people_resource_id: text.nullish(),
							min_people: count.nullish(),
							max_people: count.nullish(),
							start_ts: count.nullish(),
							end_ts: count.nullish(),
						}),
					)
					.nullish(),
				volunteer_custom_resources: z
					.array(
						z.looseObject({
							volunteer_custom_resource_id: text.nullish(),
							volunteer_custom_resource_name: text.nullish(),
							min_resources: count.nullish(),
							max_resources: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'volunteers.list': z.looseObject({
		volunteers: z.array(
			z.looseObject({
				assignment_id: text.nullish(),
				user_id: text.nullish(),
				race_user_id: text.nullish(),
				volunteer_task_id: text.nullish(),
				assignment_ts: count.nullish(),
				volunteer_people_resource_id: text.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				volunteer_session_id: text.nullish(),
				last_modified_ts: count.nullish(),
				checked_in: text.nullish(),
				question_responses: z
					.array(
						z.looseObject({
							question_id: text.nullish(),
							response_id: text.nullish(),
							response: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'volunteers.listRemoved': z.looseObject({
		removed_volunteers: z.array(
			z.looseObject({
				assignment_id: text.nullish(),
				user_id: text.nullish(),
				race_user_id: text.nullish(),
				volunteer_task_id: text.nullish(),
				volunteer_people_resource_id: text.nullish(),
				assignment_ts: count.nullish(),
				first_name: text.nullish(),
				last_name: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				volunteer_session_id: text.nullish(),
				last_modified_ts: count.nullish(),
			}),
		),
	}),
	'virtualRaces.listActivities': z.looseObject({
		activities: z.array(
			z.looseObject({
				tally_split_num: count.nullish(),
				tally_split_date: text.nullish(),
				result_split_tally_value: count.nullish(),
				split_elevation_gain_in_mm: count.nullish(),
				tally_split_comment: text.nullish(),
				submitted_time_in_ms: count.nullish(),
				virtual_race_activity_type_id: text.nullish(),
			}),
		),
	}),
	'virtualRaces.addActivities': z.looseObject({
		tally_split_nums: z.array(count),
	}),
	'virtualRaces.deleteActivity': z.looseObject({
		tally_split_nums: z.array(count),
	}),
	'virtualRaces.listActivityTypes': z.looseObject({
		activity_types: z.array(
			z.looseObject({
				virtual_race_activity_type_id: text.nullish(),
				event_id: text.nullish(),
				standard_activity_type: open.nullish(),
				activity_type_text: text.nullish(),
				entry_tally_field_type: count.nullish(),
				max_tally_value: open.nullish(),
				time_entry_type: count.nullish(),
				total_time_split_id: open.nullish(),
				total_tally_extra_field_id: text.nullish(),
				min_num_activities: count.nullish(),
				max_num_activities: open.nullish(),
				sort_order: count.nullish(),
				deleted: text.nullish(),
				elevation_gain_entry_type: count.nullish(),
			}),
		),
	}),
	'virtualRaces.getSettings': z.looseObject({
		virtual_result_settings: z.looseObject({
			accept_results_start_ts: count.nullish(),
			accept_results_end_ts: count.nullish(),
			min_valid_time_in_seconds: count.nullish(),
			max_valid_time_in_seconds: count.nullish(),
			allow_elevation_gain_upload: text.nullish(),
			results_require_approval: text.nullish(),
			individual_result_set_id: text.nullish(),
			alternate_event_ids: z.array(text).nullish(),
		}),
	}),
	'users.getMe': reply,
};
