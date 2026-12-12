// Generated from Planning Center’s public route tables (https://api.planningcenteronline.com/docs/apps,
// fetched 2026-12-11); planningcenteronline-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PlanningCenterOnlineJsonValue =
	| null
	| boolean
	| number
	| string
	| PlanningCenterOnlineJsonValue[]
	| { [key: string]: PlanningCenterOnlineJsonValue | undefined };

export const PLANNINGCENTERONLINE_OPERATION_IDS = [
	'api.organization.get',
	'api.organization.list',
	'calendar.event.get',
	'calendar.event.list',
	'calendar.eventInstance.get',
	'calendar.eventInstance.list',
	'calendar.eventResourceRequest.get',
	'calendar.eventResourceRequest.list',
	'calendar.resource.create',
	'calendar.resource.delete',
	'calendar.resource.get',
	'calendar.resource.list',
	'calendar.resource.update',
	'calendar.roomSetup.get',
	'calendar.roomSetup.list',
	'checkIns.checkIn.get',
	'checkIns.checkIn.list',
	'checkIns.checkInGroup.get',
	'checkIns.checkInGroup.list',
	'checkIns.event.get',
	'checkIns.event.list',
	'checkIns.eventPeriod.get',
	'checkIns.eventPeriod.list',
	'checkIns.eventTime.get',
	'checkIns.eventTime.list',
	'checkIns.location.get',
	'checkIns.location.list',
	'checkIns.station.get',
	'checkIns.station.list',
	'current.organization.get',
	'current.organization.list',
	'current.person.get',
	'current.person.list',
	'giving.batch.get',
	'giving.batch.list',
	'giving.batchGroup.get',
	'giving.batchGroup.list',
	'giving.campus.get',
	'giving.campus.list',
	'giving.donation.get',
	'giving.donation.list',
	'giving.donorSummary.list',
	'giving.fund.get',
	'giving.fund.list',
	'giving.pledge.get',
	'giving.pledge.list',
	'giving.pledgeCampaign.get',
	'giving.pledgeCampaign.list',
	'giving.recurringDonation.get',
	'giving.recurringDonation.list',
	'groups.event.get',
	'groups.event.list',
	'groups.group.get',
	'groups.group.list',
	'groups.group.update',
	'groups.groupType.get',
	'groups.groupType.list',
	'groups.location.get',
	'groups.location.list',
	'groups.membership.create',
	'groups.membership.delete',
	'groups.membership.get',
	'groups.membership.list',
	'groups.membership.update',
	'groups.person.get',
	'groups.person.list',
	'groups.tag.get',
	'groups.tag.list',
	'groups.tagGroup.get',
	'groups.tagGroup.list',
	'people.address.create',
	'people.address.delete',
	'people.address.get',
	'people.address.list',
	'people.address.update',
	'people.campus.create',
	'people.campus.delete',
	'people.campus.get',
	'people.campus.list',
	'people.campus.update',
	'people.email.create',
	'people.email.delete',
	'people.email.get',
	'people.email.list',
	'people.email.update',
	'people.household.create',
	'people.household.delete',
	'people.household.get',
	'people.household.list',
	'people.household.update',
	'people.list.get',
	'people.list.list',
	'people.note.create',
	'people.note.delete',
	'people.note.get',
	'people.note.list',
	'people.note.update',
	'people.noteCategory.create',
	'people.noteCategory.delete',
	'people.noteCategory.get',
	'people.noteCategory.list',
	'people.noteCategory.update',
	'people.organization.get',
	'people.organization.list',
	'people.person.create',
	'people.person.delete',
	'people.person.get',
	'people.person.list',
	'people.person.update',
	'people.phoneNumber.create',
	'people.phoneNumber.delete',
	'people.phoneNumber.get',
	'people.phoneNumber.list',
	'people.phoneNumber.update',
	'people.workflow.create',
	'people.workflow.delete',
	'people.workflow.get',
	'people.workflow.list',
	'people.workflow.update',
	'people.workflowCard.create',
	'people.workflowCard.delete',
	'people.workflowCard.get',
	'people.workflowCard.list',
	'people.workflowCard.update',
	'publishing.channel.create',
	'publishing.channel.delete',
	'publishing.channel.get',
	'publishing.channel.list',
	'publishing.channel.update',
	'publishing.episode.create',
	'publishing.episode.delete',
	'publishing.episode.get',
	'publishing.episode.list',
	'publishing.episode.update',
	'publishing.series.create',
	'publishing.series.delete',
	'publishing.series.get',
	'publishing.series.list',
	'publishing.series.update',
	'publishing.speaker.get',
	'publishing.speaker.list',
	'registrations.attendee.get',
	'registrations.attendee.list',
	'registrations.category.get',
	'registrations.category.list',
	'registrations.registration.get',
	'registrations.registration.list',
	'registrations.selectionType.get',
	'registrations.selectionType.list',
	'registrations.signup.get',
	'registrations.signup.list',
	'services.arrangement.create',
	'services.arrangement.delete',
	'services.arrangement.get',
	'services.arrangement.list',
	'services.arrangement.update',
	'services.attachment.create',
	'services.attachment.delete',
	'services.attachment.get',
	'services.attachment.list',
	'services.attachment.update',
	'services.folder.create',
	'services.folder.delete',
	'services.folder.get',
	'services.folder.list',
	'services.folder.update',
	'services.item.create',
	'services.item.delete',
	'services.item.get',
	'services.item.list',
	'services.item.update',
	'services.itemNote.create',
	'services.itemNote.delete',
	'services.itemNote.get',
	'services.itemNote.list',
	'services.itemNote.update',
	'services.plan.create',
	'services.plan.delete',
	'services.plan.get',
	'services.plan.list',
	'services.plan.update',
	'services.planNote.create',
	'services.planNote.delete',
	'services.planNote.get',
	'services.planNote.list',
	'services.planNote.update',
	'services.planTime.create',
	'services.planTime.delete',
	'services.planTime.get',
	'services.planTime.list',
	'services.planTime.update',
	'services.serviceType.create',
	'services.serviceType.delete',
	'services.serviceType.get',
	'services.serviceType.list',
	'services.serviceType.update',
	'services.song.create',
	'services.song.delete',
	'services.song.get',
	'services.song.list',
	'services.song.update',
	'services.team.create',
	'services.team.get',
	'services.team.list',
	'services.teamPosition.get',
	'services.teamPosition.list',
	'webhooks.availableEvent.list',
	'webhooks.event.get',
	'webhooks.event.list',
	'webhooks.organization.get',
	'webhooks.organization.list',
	'webhooks.webhookSubscription.create',
	'webhooks.webhookSubscription.delete',
	'webhooks.webhookSubscription.get',
	'webhooks.webhookSubscription.list',
	'webhooks.webhookSubscription.update',
] as const;

export type PlanningCenterOnlineOperationId =
	(typeof PLANNINGCENTERONLINE_OPERATION_IDS)[number];

export type PlanningCenterOnlineApiOrganization = {
	type?: string | null;
	id?: string | null;
	attributes?: Record<string, PlanningCenterOnlineJsonValue> | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCalendarEvent = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		approval_status?: string | null;
		created_at?: string | null;
		description?: string | null;
		featured?: boolean | null;
		image_url?: string | null;
		link_only?: boolean | null;
		name?: string | null;
		percent_approved?: number | null;
		percent_rejected?: number | null;
		registration_url?: string | null;
		summary?: string | null;
		updated_at?: string | null;
		visible_in_church_center?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCalendarEventInstance = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		all_day_event?: boolean | null;
		canceled?: boolean | null;
		canceled_at?: string | null;
		church_center_url?: string | null;
		compact_recurrence_description?: string | null;
		created_at?: string | null;
		description?: string | null;
		ends_at?: string | null;
		image_url?: string | null;
		kind?: string | null;
		location?: string | null;
		name?: string | null;
		published_ends_at?: string | null;
		published_starts_at?: string | null;
		recurrence?: string | null;
		recurrence_description?: string | null;
		starts_at?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCalendarEventResourceRequest = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		approval_sent?: boolean | null;
		approval_status?: string | null;
		created_at?: string | null;
		notes?: string | null;
		quantity?: number | null;
		updated_at?: string | null;
		visible_on_kiosks?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCalendarResource = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		description?: string | null;
		expires_at?: string | null;
		home_location?: string | null;
		image?: string | null;
		kind?: string | null;
		name?: string | null;
		path_name?: string | null;
		quantity?: number | null;
		serial_number?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCalendarRoomSetup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		description?: string | null;
		diagram?: string | null;
		diagram_thumbnail_url?: string | null;
		diagram_url?: string | null;
		name?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsCheckIn = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		checked_out_at?: string | null;
		confirmed_at?: string | null;
		created_at?: string | null;
		emergency_contact_name?: string | null;
		emergency_contact_phone_number?: string | null;
		first_name?: string | null;
		kind?: string | null;
		last_name?: string | null;
		number?: number | null;
		one_time_guest?: boolean | null;
		security_code?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsCheckInGroup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		check_ins_count?: number | null;
		created_at?: string | null;
		name_labels_count?: number | null;
		print_status?: string | null;
		security_labels_count?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsEvent = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		app_source?: string | null;
		archived_at?: string | null;
		created_at?: string | null;
		enable_services_integration?: boolean | null;
		frequency?: string | null;
		integration_key?: string | null;
		location_times_enabled?: boolean | null;
		name?: string | null;
		pre_select_enabled?: boolean | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsEventPeriod = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		ends_at?: string | null;
		guest_count?: number | null;
		note?: string | null;
		regular_count?: number | null;
		starts_at?: string | null;
		unique_guest_count?: number | null;
		unique_regular_count?: number | null;
		unique_total_count?: number | null;
		unique_volunteer_count?: number | null;
		updated_at?: string | null;
		volunteer_count?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsEventTime = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		day_of_week?: number | null;
		guest_count?: number | null;
		hides_at?: string | null;
		hour?: number | null;
		minute?: number | null;
		name?: string | null;
		regular_count?: number | null;
		shows_at?: string | null;
		starts_at?: string | null;
		total_count?: number | null;
		updated_at?: string | null;
		volunteer_count?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsLocation = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		age_max_in_months?: number | null;
		age_min_in_months?: number | null;
		age_on?: string | null;
		age_range_by?: string | null;
		attendees_per_volunteer?: number | null;
		child_or_adult?: string | null;
		created_at?: string | null;
		effective_date?: string | null;
		gender?: string | null;
		grade_max?: number | null;
		grade_min?: number | null;
		kind?: string | null;
		max_occupancy?: number | null;
		milestone?: string | null;
		min_volunteers?: number | null;
		name?: string | null;
		opened?: boolean | null;
		position?: number | null;
		questions?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCheckInsStation = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		check_in_count?: number | null;
		closes_at?: string | null;
		created_at?: string | null;
		input_type?: string | null;
		input_type_options?: string | null;
		mode?: number | null;
		name?: string | null;
		next_shows_at?: string | null;
		online?: boolean | null;
		open_for_check_in?: boolean | null;
		seconds_until_closes_at?: number | null;
		seconds_until_next_shows_at?: number | null;
		timeout_seconds?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCurrentOrganization = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		name?: string | null;
		subdomain?: string | null;
		time_zone?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineCurrentPerson = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		email?: string | null;
		first_name?: string | null;
		last_name?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingBatch = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		committed_at?: string | null;
		created_at?: string | null;
		description?: string | null;
		donations_count?: number | null;
		status?: string | null;
		total_cents?: number | null;
		total_currency?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingBatchGroup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		committed?: boolean | null;
		created_at?: string | null;
		description?: string | null;
		status?: string | null;
		total_cents?: number | null;
		total_currency?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingCampus = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		address?: Record<string, PlanningCenterOnlineJsonValue> | null;
		name?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingDonation = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		amount_cents?: number | null;
		amount_currency?: string | null;
		completed_at?: string | null;
		created_at?: string | null;
		fee_cents?: number | null;
		fee_covered?: boolean | null;
		fee_currency?: string | null;
		memo?: string | null;
		payment_brand?: string | null;
		payment_channel?: string | null;
		payment_check_dated_at?: string | null;
		payment_check_number?: number | null;
		payment_last4?: string | null;
		payment_method?: string | null;
		payment_method_sub?: string | null;
		payment_status?: string | null;
		received_at?: string | null;
		refundable?: boolean | null;
		refunded?: boolean | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingDonorSummary = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		donation_count?: number | null;
		donor_number?: string | null;
		first_donated?: string | null;
		name?: string | null;
		total_received_donation_amount_cents?: number | null;
		total_received_donation_amount_currency?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingFund = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		color?: string | null;
		created_at?: string | null;
		default?: boolean | null;
		deletable?: boolean | null;
		description?: string | null;
		ledger_code?: string | null;
		name?: string | null;
		slug?: string | null;
		updated_at?: string | null;
		visibility?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingPledge = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		amount_cents?: number | null;
		amount_currency?: string | null;
		created_at?: string | null;
		donated_total_cents?: number | null;
		joint_giver_amount_cents?: number | null;
		joint_giver_donated_total_cents?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingPledgeCampaign = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		accepts_pledges?: boolean | null;
		created_at?: string | null;
		description?: string | null;
		donor_count?: number | null;
		ends_at?: string | null;
		goal_cents?: number | null;
		goal_currency?: string | null;
		image?: string | null;
		image_url?: string | null;
		name?: string | null;
		progress_visibility?: string | null;
		public_url?: string | null;
		published?: boolean | null;
		published_at?: string | null;
		received_total_cents?: number | null;
		received_total_from_pledges_cents?: number | null;
		received_total_outside_of_pledges_cents?: number | null;
		show_goal_in_church_center?: boolean | null;
		show_pledged_total?: boolean | null;
		starts_at?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGivingRecurringDonation = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		amount_cents?: number | null;
		amount_currency?: string | null;
		created_at?: string | null;
		last_donation_received_at?: string | null;
		next_occurrence?: string | null;
		release_hold_at?: string | null;
		schedule?: Record<string, PlanningCenterOnlineJsonValue> | null;
		status?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsEvent = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		attendance_last_requested_at?: string | null;
		attendance_requests_enabled?: boolean | null;
		automated_reminder_enabled?: boolean | null;
		canceled?: boolean | null;
		canceled_at?: string | null;
		description?: string | null;
		ends_at?: string | null;
		image?: Record<string, PlanningCenterOnlineJsonValue> | null;
		location_type_preference?: string | null;
		multi_day?: boolean | null;
		name?: string | null;
		reminders_sent?: boolean | null;
		reminders_sent_at?: string | null;
		repeating?: boolean | null;
		rsvp_guests_enabled?: boolean | null;
		rsvps_enabled?: boolean | null;
		starts_at?: string | null;
		virtual_location_url?: string | null;
		visitors_count?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsGroup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived_at?: string | null;
		can_create_conversation?: boolean | null;
		can_create_conversation_reason_code?: string | null;
		chat_enabled?: boolean | null;
		contact_email?: string | null;
		created_at?: string | null;
		default_event_automated_reminders_enabled?: boolean | null;
		default_event_rsvp_guests_enabled?: boolean | null;
		default_event_rsvps_enabled?: boolean | null;
		description?: string | null;
		description_as_plain_text?: string | null;
		direct_messages_enabled?: boolean | null;
		events_listed?: boolean | null;
		events_visibility?: string | null;
		header_image?: Record<string, PlanningCenterOnlineJsonValue> | null;
		leader_name_visible_on_public_page?: boolean | null;
		leaders_can_search_people_database?: boolean | null;
		location_type_preference?: string | null;
		members_are_confidential?: boolean | null;
		members_can_create_conversations?: boolean | null;
		memberships_count?: number | null;
		name?: string | null;
		public_church_center_web_url?: string | null;
		publicly_display_meeting_schedule?: boolean | null;
		request_event_attendance_from_leaders?: boolean | null;
		schedule?: string | null;
		tag_ids?: number | null;
		virtual_location_url?: string | null;
		visibility?: string | null;
		widget_status?: Record<string, PlanningCenterOnlineJsonValue> | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsGroupType = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		church_center_closed_and_full_groups_visible?: boolean | null;
		church_center_map_visible?: boolean | null;
		church_center_visible?: boolean | null;
		color?: string | null;
		default_group_settings?: string | null;
		description?: string | null;
		leaders_can_enable_chat?: boolean | null;
		name?: string | null;
		position?: number | null;
		public_church_center_web_url?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsLocation = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		display_preference?: string | null;
		full_formatted_address?: string | null;
		latitude?: number | null;
		longitude?: number | null;
		name?: string | null;
		radius?: string | null;
		strategy?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsMembership = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		joined_at?: string | null;
		role?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsPerson = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		addresses?: Array<PlanningCenterOnlineJsonValue> | null;
		avatar_url?: string | null;
		child?: boolean | null;
		created_at?: string | null;
		email_addresses?: Array<PlanningCenterOnlineJsonValue> | null;
		first_name?: string | null;
		gender?: string | null;
		last_name?: string | null;
		permissions?: string | null;
		phone_numbers?: Array<PlanningCenterOnlineJsonValue> | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsTag = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		name?: string | null;
		position?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineGroupsTagGroup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		display_publicly?: boolean | null;
		multiple_options_enabled?: boolean | null;
		name?: string | null;
		position?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleAddress = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		city?: string | null;
		country_code?: string | null;
		country_name?: string | null;
		created_at?: string | null;
		location?: string | null;
		primary?: boolean | null;
		state?: string | null;
		street_line_1?: string | null;
		street_line_2?: string | null;
		updated_at?: string | null;
		zip?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleCampus = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		church_center_enabled?: boolean | null;
		city?: string | null;
		contact_email_address?: string | null;
		country?: string | null;
		created_at?: string | null;
		date_format?: number | null;
		description?: string | null;
		geolocation_set_manually?: boolean | null;
		latitude?: string | null;
		longitude?: string | null;
		name?: string | null;
		phone_number?: string | null;
		state?: string | null;
		street?: string | null;
		time_zone?: string | null;
		time_zone_raw?: string | null;
		twenty_four_hour_time?: boolean | null;
		updated_at?: string | null;
		website?: string | null;
		zip?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleEmail = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		address?: string | null;
		blocked?: boolean | null;
		created_at?: string | null;
		location?: string | null;
		primary?: boolean | null;
		updated_at?: string | null;
		verified?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleHousehold = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		avatar?: string | null;
		created_at?: string | null;
		member_count?: number | null;
		name?: string | null;
		primary_contact_id?: string | null;
		primary_contact_name?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleList = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		active_automations_count?: number | null;
		auto_generated_name?: boolean | null;
		auto_refresh?: boolean | null;
		auto_refresh_frequency?: string | null;
		automations_active?: boolean | null;
		automations_count?: number | null;
		batch_completed_at?: string | null;
		created_at?: string | null;
		description?: string | null;
		has_inactive_results?: boolean | null;
		include_inactive?: boolean | null;
		invalid?: boolean | null;
		name?: string | null;
		name_or_description?: string | null;
		paused_automations_count?: number | null;
		recently_viewed?: boolean | null;
		refreshed_at?: string | null;
		return_original_if_none?: boolean | null;
		returns?: string | null;
		starred?: boolean | null;
		status?: string | null;
		subset?: string | null;
		total_people?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleNote = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		created_by_id?: number | null;
		display_date?: string | null;
		note?: string | null;
		note_category_id?: number | null;
		organization_id?: number | null;
		person_id?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleNoteCategory = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		locked?: boolean | null;
		name?: string | null;
		organization_id?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleOrganization = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		avatar_url?: string | null;
		church_center_subdomain?: string | null;
		contact_website?: string | null;
		country_code?: string | null;
		created_at?: string | null;
		date_format?: string | null;
		grades?: Array<PlanningCenterOnlineJsonValue> | null;
		name?: string | null;
		time_zone?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeoplePerson = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		anniversary?: string | null;
		avatar?: string | null;
		birthdate?: string | null;
		can_create_forms?: boolean | null;
		can_email_lists?: boolean | null;
		child?: boolean | null;
		created_at?: string | null;
		demographic_avatar_url?: string | null;
		directory_status?: string | null;
		first_name?: string | null;
		gender?: string | null;
		given_name?: string | null;
		grade?: number | null;
		graduation_year?: number | null;
		inactivated_at?: string | null;
		last_name?: string | null;
		membership?: string | null;
		middle_name?: string | null;
		name?: string | null;
		nickname?: string | null;
		remote_id?: number | null;
		school_type?: string | null;
		status?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeoplePhoneNumber = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		carrier?: string | null;
		country_code?: string | null;
		created_at?: string | null;
		e164?: string | null;
		formatted_number?: string | null;
		international?: string | null;
		location?: string | null;
		national?: string | null;
		number?: string | null;
		primary?: boolean | null;
		updated_at?: string | null;
		verified?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleWorkflow = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived_at?: string | null;
		campus_id?: number | null;
		completed_card_count?: number | null;
		created_at?: string | null;
		deleted_at?: string | null;
		my_due_soon_card_count?: number | null;
		my_overdue_card_count?: number | null;
		my_ready_card_count?: number | null;
		name?: string | null;
		recently_viewed?: boolean | null;
		total_cards_count?: number | null;
		total_overdue_card_count?: number | null;
		total_ready_and_snoozed_card_count?: number | null;
		total_ready_card_count?: number | null;
		total_steps_count?: number | null;
		total_unassigned_card_count?: number | null;
		total_unassigned_steps_count?: number | null;
		updated_at?: string | null;
		workflow_category_id?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePeopleWorkflowCard = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		awaiting_automation?: boolean | null;
		calculated_due_at?: string | null;
		calculated_due_at_in_days_ago?: number | null;
		completed_at?: string | null;
		created_at?: string | null;
		flagged_for_notification_at?: string | null;
		moved_to_step_at?: string | null;
		overdue?: boolean | null;
		pending_skip_evaluation?: boolean | null;
		removed_at?: string | null;
		snooze_until?: string | null;
		stage?: string | null;
		sticky_assignment?: boolean | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePublishingChannel = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		activate_episode_minutes_before?: number | null;
		archived?: boolean | null;
		art?: Record<string, PlanningCenterOnlineJsonValue> | null;
		can_enable_chat?: boolean | null;
		church_center_url?: string | null;
		created_at?: string | null;
		default_video_duration?: number | null;
		default_video_embed_code?: string | null;
		default_video_url?: string | null;
		description?: string | null;
		enable_audio?: boolean | null;
		enable_on_demand_video?: boolean | null;
		enable_watch_live?: boolean | null;
		general_chat_enabled?: boolean | null;
		group_chat_enabled?: boolean | null;
		name?: string | null;
		podcast_art?: Record<string, PlanningCenterOnlineJsonValue> | null;
		podcast_feed_url?: string | null;
		podcast_settings?: Record<string, PlanningCenterOnlineJsonValue> | null;
		position?: number | null;
		published?: boolean | null;
		sermon_notes_enabled?: boolean | null;
		services_service_type_remote_identifier?: string | null;
		updated_at?: string | null;
		url?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePublishingEpisode = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		art?: Record<string, PlanningCenterOnlineJsonValue> | null;
		church_center_url?: string | null;
		created_at?: string | null;
		description?: string | null;
		library_audio_url?: string | null;
		library_streaming_service?: string | null;
		library_video_embed_code?: string | null;
		library_video_thumbnail_url?: string | null;
		library_video_url?: string | null;
		needs_library_audio_or_video_url?: boolean | null;
		needs_notes_template?: boolean | null;
		needs_video_url?: boolean | null;
		page_actions?: Array<PlanningCenterOnlineJsonValue> | null;
		published_live_at?: string | null;
		published_to_library_at?: string | null;
		sermon_audio?: Record<string, PlanningCenterOnlineJsonValue> | null;
		services_plan_remote_identifier?: string | null;
		services_service_type_remote_identifier?: string | null;
		stream_type?: string | null;
		streaming_service?: string | null;
		summary?: string | null;
		title?: string | null;
		updated_at?: string | null;
		video_embed_code?: string | null;
		video_thumbnail_url?: string | null;
		video_url?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePublishingSeries = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		art?: Record<string, PlanningCenterOnlineJsonValue> | null;
		church_center_url?: string | null;
		created_at?: string | null;
		description?: string | null;
		ended_at?: string | null;
		episodes_count?: number | null;
		published?: boolean | null;
		started_at?: string | null;
		title?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlinePublishingSpeaker = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		avatar_url?: string | null;
		episodes_count?: number | null;
		first_name?: string | null;
		formatted_name?: string | null;
		last_name?: string | null;
		name_prefix?: string | null;
		name_suffix?: string | null;
		speaker_type?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineRegistrationsAttendee = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		active?: boolean | null;
		canceled?: boolean | null;
		complete?: boolean | null;
		created_at?: string | null;
		name?: string | null;
		updated_at?: string | null;
		waitlisted?: boolean | null;
		waitlisted_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineRegistrationsCategory = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		name?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineRegistrationsRegistration = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		total_cost?: string | null;
		total_cost_cents?: number | null;
		total_due?: string | null;
		total_due_cents?: number | null;
		total_paid?: string | null;
		total_paid_cents?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineRegistrationsSelectionType = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		at_maximum_capacity?: boolean | null;
		available_capacity?: number | null;
		created_at?: string | null;
		maximum_capacity?: number | null;
		name?: string | null;
		price_cents?: number | null;
		price_currency?: string | null;
		price_currency_symbol?: string | null;
		price_formatted?: string | null;
		publicly_available?: boolean | null;
		updated_at?: string | null;
		waitlist?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineRegistrationsSignup = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived?: boolean | null;
		at_maximum_capacity?: boolean | null;
		close_at?: string | null;
		closed?: boolean | null;
		created_at?: string | null;
		description?: string | null;
		logo_url?: string | null;
		maximum_capacity?: number | null;
		name?: string | null;
		new_registration_url?: string | null;
		open?: boolean | null;
		open_at?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesArrangement = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived_at?: string | null;
		bpm?: number | null;
		chord_chart?: string | null;
		chord_chart_chord_color?: number | null;
		chord_chart_columns?: number | null;
		chord_chart_font?: string | null;
		chord_chart_font_size?: number | null;
		chord_chart_key?: string | null;
		created_at?: string | null;
		has_chord_chart?: boolean | null;
		has_chords?: boolean | null;
		length?: number | null;
		lyrics?: string | null;
		lyrics_enabled?: boolean | null;
		meter?: string | null;
		name?: string | null;
		notes?: string | null;
		number_chart_enabled?: boolean | null;
		numeral_chart_enabled?: boolean | null;
		print_margin?: string | null;
		print_orientation?: string | null;
		print_page_size?: string | null;
		sequence?: Array<PlanningCenterOnlineJsonValue> | null;
		sequence_full?: Array<PlanningCenterOnlineJsonValue> | null;
		sequence_short?: Array<PlanningCenterOnlineJsonValue> | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesAttachment = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		allow_mp3_download?: boolean | null;
		attachable_type?: string | null;
		content?: string | null;
		content_type?: string | null;
		created_at?: string | null;
		deleted_at?: string | null;
		display_name?: string | null;
		downloadable?: boolean | null;
		file_size?: number | null;
		file_upload_identifier?: string | null;
		filename?: string | null;
		filetype?: string | null;
		has_preview?: boolean | null;
		import_to_item_details?: boolean | null;
		licenses_purchased?: number | null;
		licenses_remaining?: number | null;
		licenses_used?: number | null;
		linked_url?: string | null;
		page_order?: string | null;
		pco_type?: string | null;
		remote_link?: string | null;
		streamable?: boolean | null;
		thumbnail_url?: string | null;
		transposable?: boolean | null;
		updated_at?: string | null;
		url?: string | null;
		web_streamable?: boolean | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesFolder = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		container?: string | null;
		created_at?: string | null;
		name?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesItem = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		custom_arrangement_sequence?: Array<PlanningCenterOnlineJsonValue> | null;
		custom_arrangement_sequence_full?: Array<PlanningCenterOnlineJsonValue> | null;
		custom_arrangement_sequence_short?: Array<PlanningCenterOnlineJsonValue> | null;
		description?: string | null;
		html_details?: string | null;
		item_type?: string | null;
		key_name?: string | null;
		length?: number | null;
		sequence?: number | null;
		service_position?: string | null;
		title?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesItemNote = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		category_name?: string | null;
		content?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesPlan = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		can_view_order?: boolean | null;
		created_at?: string | null;
		dates?: string | null;
		files_expire_at?: string | null;
		items_count?: number | null;
		last_time_at?: string | null;
		multi_day?: boolean | null;
		needed_positions_count?: number | null;
		other_time_count?: number | null;
		permissions?: string | null;
		plan_notes_count?: number | null;
		plan_people_count?: number | null;
		planning_center_url?: string | null;
		prefers_order_view?: boolean | null;
		public?: boolean | null;
		public_by_schedule?: boolean | null;
		rehearsable?: boolean | null;
		rehearsal_time_count?: number | null;
		reminders_disabled?: boolean | null;
		series_title?: string | null;
		service_time_count?: number | null;
		short_dates?: string | null;
		sort_date?: string | null;
		title?: string | null;
		total_length?: number | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesPlanNote = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		category_name?: string | null;
		content?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesPlanTime = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		ends_at?: string | null;
		live_ends_at?: string | null;
		live_starts_at?: string | null;
		name?: string | null;
		recorded?: boolean | null;
		scheduled_team_ids?: Array<PlanningCenterOnlineJsonValue> | null;
		special_service_time?: boolean | null;
		starts_at?: string | null;
		team_reminders?: Array<PlanningCenterOnlineJsonValue> | null;
		time_type?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesServiceType = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived_at?: string | null;
		attachment_types_enabled?: boolean | null;
		comment_permissions?: string | null;
		created_at?: string | null;
		custom_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
		deleted_at?: string | null;
		frequency?: string | null;
		last_plan_from?: string | null;
		name?: string | null;
		permissions?: string | null;
		scheduled_publish?: boolean | null;
		sequence?: number | null;
		standard_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesSong = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		admin?: string | null;
		author?: string | null;
		ccli_number?: number | null;
		copyright?: string | null;
		created_at?: string | null;
		hidden?: boolean | null;
		last_scheduled_at?: string | null;
		last_scheduled_short_dates?: string | null;
		notes?: string | null;
		themes?: string | null;
		title?: string | null;
		updated_at?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesTeam = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		archived_at?: string | null;
		assigned_directly?: boolean | null;
		created_at?: string | null;
		default_prepare_notifications?: boolean | null;
		default_status?: string | null;
		deleted_at?: string | null;
		direct_messages_enabled?: boolean | null;
		last_plan_from?: string | null;
		name?: string | null;
		rehearsal_team?: boolean | null;
		schedule_to?: string | null;
		secure_team?: boolean | null;
		sequence?: number | null;
		stage_color?: string | null;
		stage_variant?: string | null;
		updated_at?: string | null;
		viewers_see?: number | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineServicesTeamPosition = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		name?: string | null;
		negative_tag_groups?: Array<PlanningCenterOnlineJsonValue> | null;
		sequence?: number | null;
		tag_groups?: Array<PlanningCenterOnlineJsonValue> | null;
		tags?: Array<PlanningCenterOnlineJsonValue> | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineWebhooksAvailableEvent = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		action?: string | null;
		app?: string | null;
		name?: string | null;
		resource?: string | null;
		type?: string | null;
		version?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineWebhooksEvent = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		created_at?: string | null;
		payload?: string | null;
		status?: string | null;
		updated_at?: string | null;
		uuid?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineWebhooksOrganization = {
	type?: string | null;
	id?: string | null;
	attributes?: Record<string, PlanningCenterOnlineJsonValue> | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineWebhooksWebhookSubscription = {
	type?: string | null;
	id?: string | null;
	attributes?: {
		active?: boolean | null;
		application_id?: string | null;
		created_at?: string | null;
		name?: string | null;
		updated_at?: string | null;
		url?: string | null;
	} | null;
	relationships?: Record<string, PlanningCenterOnlineJsonValue> | null;
	links?: Record<string, PlanningCenterOnlineJsonValue> | null;
};

export type PlanningCenterOnlineOperationInputs = {
	'api.organization.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'api.organization.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'calendar.event.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.event.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific approval_status */
		whereApprovalStatus?: string;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific featured */
		whereFeatured?: boolean;
		/** Query on a specific link_only */
		whereLinkOnly?: boolean;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific percent_approved */
		wherePercentApproved?: number;
		/** Query on a specific percent_rejected */
		wherePercentRejected?: number;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Query on a specific visibleinchurch_center */
		whereVisibleInChurchCenter?: boolean;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.eventInstance.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.eventInstance.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific ends_at */
		whereEndsAt?: string;
		/** Query on a specific kind */
		whereKind?: string;
		/** Query on a specific starts_at */
		whereStartsAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.eventResourceRequest.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.eventResourceRequest.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific approval_sent */
		whereApprovalSent?: boolean;
		/** Query on a specific approval_status */
		whereApprovalStatus?: string;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.resource.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Resource';
			attributes: {
				/** The type of resource, can either be Room or Resource */
				kind?: string | null;
				/** Description of the room or resource */
				description?: string | null;
				/** UTC time at which the resource expires */
				expires_at?: string | null;
				/** Where the resource is normally kept */
				home_location?: string | null;
				/** The name of the room or resource */
				name?: string | null;
				/** The quantity of the resource */
				quantity?: number | null;
				/** The serial number of the resource */
				serial_number?: string | null;
			};
		};
	};
	'calendar.resource.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.resource.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.resource.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific kind */
		whereKind?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific path_name */
		wherePathName?: string;
		/** Query on a specific serial_number */
		whereSerialNumber?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.resource.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Resource';
			attributes: {
				/** Description of the room or resource */
				description?: string | null;
				/** UTC time at which the resource expires */
				expires_at?: string | null;
				/** Where the resource is normally kept */
				home_location?: string | null;
				/** The name of the room or resource */
				name?: string | null;
				/** The quantity of the resource */
				quantity?: number | null;
				/** The serial number of the resource */
				serial_number?: string | null;
			};
		};
	};
	'calendar.roomSetup.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'calendar.roomSetup.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.checkIn.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.checkIn.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a related person */
		whereAccountCenterPersonId?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific security_code */
		whereSecurityCode?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.checkInGroup.get': {
		/** Planning Center resource ID. */
		station_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.checkInGroup.list': {
		/** Planning Center resource ID. */
		station_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.event.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.event.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.eventPeriod.get': {
		/** Planning Center resource ID. */
		check_in_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.eventPeriod.list': {
		/** Planning Center resource ID. */
		check_in_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific ends_at */
		whereEndsAt?: string;
		/** Query on a specific starts_at */
		whereStartsAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.eventTime.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.eventTime.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.location.get': {
		/** Planning Center resource ID. */
		check_in_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.location.list': {
		/** Planning Center resource ID. */
		check_in_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.station.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'checkIns.station.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'current.organization.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'current.organization.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'current.person.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'current.person.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.batch.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.batch.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific committed_at */
		whereCommittedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.batchGroup.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.batchGroup.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific description */
		whereDescription?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.campus.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'giving.campus.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'giving.donation.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.donation.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific completed_at */
		whereCompletedAt?: string;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific payment_method Possible values: ach, cash, check, or card */
		wherePaymentMethod?: string;
		/** Query on a specific received_at */
		whereReceivedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.donorSummary.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific campus_id */
		whereCampusId?: string;
		/** Query on a specific person_id */
		wherePersonId?: string;
		/** Query on a specific received_at */
		whereReceivedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.fund.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'giving.fund.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific default */
		whereDefault?: boolean;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific visibility Possible values: everywhere, admin_only, nowhere, or hidden */
		whereVisibility?: string;
	};
	'giving.pledge.get': {
		/** Planning Center resource ID. */
		person_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.pledge.list': {
		/** Planning Center resource ID. */
		person_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.pledgeCampaign.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.pledgeCampaign.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific accepts_pledges */
		whereAcceptsPledges?: boolean;
		/** Query on a specific ends_at */
		whereEndsAt?: string;
		/** Query on a related fund */
		whereFundId?: number;
		/** Query on a specific starts_at */
		whereStartsAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.recurringDonation.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'giving.recurringDonation.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Filter to recurring donations designated to the given fund. */
		whereFundId?: string;
		/** Query on a specific status */
		whereStatus?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.event.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.event.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific ends_at */
		whereEndsAt?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific starts_at */
		whereStartsAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.group.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.group.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific archive_status Possible values: not_archived, only, or include */
		whereArchiveStatus?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific visibility Possible values: private, link_only, or public */
		whereVisibility?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.group.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Group';
			attributes: {
				/** The name/title of the group. */
				name?: string | null;
				group_type_id?: (string | number) | null;
				/** Whether or not the group's meeting schedule is displayed on its public Church Center page. */
				publicly_display_meeting_schedule?: boolean | null;
				/** A text summary of the group's typical meeting schedule. Can be a string like "Sundays at 9:30am" or "Every other Tuesday at 7pm". If the group has a structured meeting schedule, this returns a summary of it instead. */
				schedule?: string | null;
				/** The IDs of the tags associated with the group. Only available when requested with the ?fields param */
				tag_ids?: number | null;
				/** If and how the group is visible on Church Center: "private": Not visible to anyone, aside from members of the group. "link_only": Visible by sharing a direct link to the group, as well as by the group's members. "public": Visible in the public group directory. When ordering, values sort as… */
				visibility?: string | null;
			};
		};
	};
	'groups.groupType.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'groups.groupType.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'groups.location.get': {
		/** Planning Center resource ID. */
		event_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.location.list': {
		/** Planning Center resource ID. */
		event_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.membership.create': {
		/** Planning Center resource ID. */
		group_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Membership';
			attributes: {
				/** The date and time the person joined the group. */
				joined_at?: string | null;
				/** The role of the person in the group. Possible values: member or leader */
				role?: string | null;
				person_id?: (string | number) | null;
			};
		};
	};
	'groups.membership.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.membership.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.membership.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific role */
		whereRole?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'groups.membership.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Membership';
			attributes: {
				/** The date and time the person joined the group. */
				joined_at?: string | null;
				/** The role of the person in the group. Possible values: member or leader */
				role?: string | null;
			};
		};
	};
	'groups.person.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'groups.person.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific first_name */
		whereFirstName?: string;
		/** Query on a specific last_name */
		whereLastName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'groups.tag.get': {
		/** Planning Center resource ID. */
		group_id: string;
		/** Planning Center resource ID. */
		id: string;
	};
	'groups.tag.list': {
		/** Planning Center resource ID. */
		group_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'groups.tagGroup.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'groups.tagGroup.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific name */
		whereName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'people.address.create': {
		/** Planning Center resource ID. */
		person_id: string;
		data: {
			type: 'Address';
			attributes: {
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				country_code?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.address.delete': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.address.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.address.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific city */
		whereCity?: string;
		/** Query on a specific country_code */
		whereCountryCode?: string;
		/** Query on a specific location */
		whereLocation?: string;
		/** Query on a specific primary */
		wherePrimary?: boolean;
		/** Query on a specific state */
		whereState?: string;
		/** Query on a specific zip */
		whereZip?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'people.address.update': {
		/** Planning Center resource ID. */
		id: string;
		data: {
			type: 'Address';
			attributes: {
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				country_code?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.campus.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Campus';
			attributes: {
				latitude?: string | null;
				longitude?: string | null;
				description?: string | null;
				street?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				country?: string | null;
				phone_number?: string | null;
				website?: string | null;
				twenty_four_hour_time?: boolean | null;
				date_format?: number | null;
				church_center_enabled?: boolean | null;
				contact_email_address?: string | null;
				time_zone?: string | null;
				geolocation_set_manually?: boolean | null;
				name?: string | null;
			};
		};
	};
	'people.campus.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.campus.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.campus.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.campus.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Campus';
			attributes: {
				latitude?: string | null;
				longitude?: string | null;
				description?: string | null;
				street?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				country?: string | null;
				phone_number?: string | null;
				website?: string | null;
				twenty_four_hour_time?: boolean | null;
				date_format?: number | null;
				church_center_enabled?: boolean | null;
				contact_email_address?: string | null;
				time_zone?: string | null;
				geolocation_set_manually?: boolean | null;
				name?: string | null;
			};
		};
	};
	'people.email.create': {
		/** Planning Center resource ID. */
		person_id: string;
		data: {
			type: 'Email';
			attributes: {
				address?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.email.delete': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.email.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.email.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific address */
		whereAddress?: string;
		/** Query on a specific blocked */
		whereBlocked?: boolean;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific location */
		whereLocation?: string;
		/** Query on a specific primary */
		wherePrimary?: boolean;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'people.email.update': {
		/** Planning Center resource ID. */
		id: string;
		data: {
			type: 'Email';
			attributes: {
				address?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.household.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Household';
			attributes: {
				name?: string | null;
				member_count?: number | null;
				/** File UUID (see File Uploads section) */
				avatar?: string | null;
				primary_contact_id?: string | null;
			};
		};
	};
	'people.household.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.household.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.household.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific member_count */
		whereMemberCount?: number;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific primarycontactname */
		wherePrimaryContactName?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.household.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Household';
			attributes: {
				name?: string | null;
				member_count?: number | null;
				/** File UUID (see File Uploads section) */
				avatar?: string | null;
				primary_contact_id?: string | null;
			};
		};
	};
	'people.list.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.list.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific batchcompletedat */
		whereBatchCompletedAt?: string;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.note.create': {
		/** Planning Center resource ID. */
		person_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Note';
			attributes: {
				note?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				display_date?: string | null;
				note_category_id?: number | null;
			};
		};
	};
	'people.note.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.note.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.note.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific note */
		whereNote?: string;
		/** Query on a specific notecategoryid */
		whereNoteCategoryId?: number;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.note.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Note';
			attributes: {
				note?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				display_date?: string | null;
				note_category_id?: number | null;
			};
		};
	};
	'people.noteCategory.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'NoteCategory';
			attributes: {
				name?: string | null;
			};
		};
	};
	'people.noteCategory.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.noteCategory.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.noteCategory.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific locked */
		whereLocked?: boolean;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific organization_id */
		whereOrganizationId?: number;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.noteCategory.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'NoteCategory';
			attributes: {
				name?: string | null;
			};
		};
	};
	'people.organization.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.organization.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'people.person.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Person';
			attributes: {
				child?: boolean | null;
				anniversary?: string | null;
				birthdate?: string | null;
				given_name?: string | null;
				grade?: number | null;
				graduation_year?: number | null;
				middle_name?: string | null;
				nickname?: string | null;
				gender?: string | null;
				/** Set to an ISO 8601 date or time to make the profile inactive. Set to "null" to reactivate the profile. */
				inactivated_at?: string | null;
				membership?: string | null;
				created_by_id?: (string | number) | null;
				/** File UUID (see File Uploads section) */
				avatar?: string | null;
				first_name: string | null;
				last_name: string | null;
				primary_campus_id?: (string | number) | null;
				remote_id?: number | null;
				/** Set to "inactive" to set "inactivatedat" to the current time and make the profile inactive. Set to anything else to clear "inactivatedat" and reactivate the profile. */
				status?: string | null;
			};
		};
	};
	'people.person.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.person.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.person.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific anniversary */
		whereAnniversary?: string;
		/** Query on a specific birthdate */
		whereBirthdate?: string;
		/** Query on a specific child */
		whereChild?: boolean;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific first_name */
		whereFirstName?: string;
		/** Query on a specific gender */
		whereGender?: string;
		/** Query on a specific given_name */
		whereGivenName?: string;
		/** Query on a specific grade */
		whereGrade?: number;
		/** Query on a specific graduation_year */
		whereGraduationYear?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Set to an ISO 8601 date or time to make the profile inactive. Set to "null" to reactivate the profile. */
		whereInactivatedAt?: string;
		/** Query on a specific last_name */
		whereLastName?: string;
		/** Query on a specific membership */
		whereMembership?: string;
		/** Query on a specific middle_name */
		whereMiddleName?: string;
		/** Query on a specific nickname */
		whereNickname?: string;
		/** Query on a related primary_campus */
		wherePrimaryCampusId?: number;
		/** Query on a specific remote_id */
		whereRemoteId?: number;
		/** Query on a specific search_name */
		whereSearchName?: string;
		/** Query on a specific searchnameor_email */
		whereSearchNameOrEmail?: string;
		/** Query on a specific searchnameoremailorphonenumber */
		whereSearchNameOrEmailOrPhoneNumber?: string;
		/** Query on a specific searchphonenumber */
		whereSearchPhoneNumber?: string;
		/** Set to "inactive" to set "inactivatedat" to the current time and make the profile inactive. Set to anything else to clear "inactivatedat" and reactivate the profile. */
		whereStatus?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.person.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Person';
			attributes: {
				child?: boolean | null;
				anniversary?: string | null;
				birthdate?: string | null;
				given_name?: string | null;
				grade?: number | null;
				graduation_year?: number | null;
				middle_name?: string | null;
				nickname?: string | null;
				gender?: string | null;
				/** Set to an ISO 8601 date or time to make the profile inactive. Set to "null" to reactivate the profile. */
				inactivated_at?: string | null;
				membership?: string | null;
				/** File UUID (see File Uploads section) */
				avatar?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				primary_campus_id?: (string | number) | null;
				remote_id?: number | null;
				/** Set to "inactive" to set "inactivatedat" to the current time and make the profile inactive. Set to anything else to clear "inactivatedat" and reactivate the profile. */
				status?: string | null;
			};
		};
	};
	'people.phoneNumber.create': {
		/** Planning Center resource ID. */
		person_id: string;
		data: {
			type: 'PhoneNumber';
			attributes: {
				number?: string | null;
				carrier?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.phoneNumber.delete': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.phoneNumber.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'people.phoneNumber.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific carrier */
		whereCarrier?: string;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific location */
		whereLocation?: string;
		/** Query on a specific number */
		whereNumber?: string;
		/** Query on a specific primary */
		wherePrimary?: boolean;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'people.phoneNumber.update': {
		/** Planning Center resource ID. */
		id: string;
		data: {
			type: 'PhoneNumber';
			attributes: {
				number?: string | null;
				carrier?: string | null;
				location?: string | null;
				primary?: boolean | null;
			};
		};
	};
	'people.workflow.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Workflow';
			attributes: {
				name?: string | null;
				campus_id?: number | null;
				workflow_category_id?: number | null;
			};
		};
	};
	'people.workflow.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflow.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflow.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific archived_at */
		whereArchivedAt?: string;
		/** Query on a specific campus_id */
		whereCampusId?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific deleted_at */
		whereDeletedAt?: string;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Query on a specific workflowcategoryid */
		whereWorkflowCategoryId?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflow.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Workflow';
			attributes: {
				name?: string | null;
				campus_id?: number | null;
				workflow_category_id?: number | null;
			};
		};
	};
	'people.workflowCard.create': {
		/** Planning Center resource ID. */
		workflow_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'WorkflowCard';
			attributes: {
				sticky_assignment?: boolean | null;
				assignee_id?: (string | number) | null;
				person_id?: (string | number) | null;
			};
		};
	};
	'people.workflowCard.delete': {
		/** Planning Center resource ID. */
		person_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflowCard.get': {
		/** Planning Center resource ID. */
		person_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflowCard.list': {
		/** Planning Center resource ID. */
		person_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a related assignee */
		whereAssigneeId?: number;
		/** Query on a specific overdue */
		whereOverdue?: boolean;
		/** Query on a specific stage */
		whereStage?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'people.workflowCard.update': {
		/** Planning Center resource ID. */
		person_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'WorkflowCard';
			attributes: {
				sticky_assignment?: boolean | null;
				assignee_id?: (string | number) | null;
				person_id?: (string | number) | null;
			};
		};
	};
	'publishing.channel.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Channel';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				podcast_art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				podcast_settings?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** The activation time for an episode, expressed in minutes before its start */
				activate_episode_minutes_before?: number | null;
				default_video_embed_code?: string | null;
				description?: string | null;
				url?: string | null;
				default_video_duration?: number | null;
				default_video_url?: string | null;
				enable_audio?: boolean | null;
				enable_on_demand_video?: boolean | null;
				enable_watch_live?: boolean | null;
				general_chat_enabled?: boolean | null;
				group_chat_enabled?: boolean | null;
				name?: string | null;
				position?: number | null;
				archived?: boolean | null;
				published?: boolean | null;
				sermon_notes_enabled?: boolean | null;
			};
		};
	};
	'publishing.channel.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.channel.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.channel.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.channel.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Channel';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				podcast_art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				podcast_settings?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** The activation time for an episode, expressed in minutes before its start */
				activate_episode_minutes_before?: number | null;
				default_video_embed_code?: string | null;
				description?: string | null;
				url?: string | null;
				default_video_duration?: number | null;
				default_video_url?: string | null;
				enable_audio?: boolean | null;
				enable_on_demand_video?: boolean | null;
				enable_watch_live?: boolean | null;
				general_chat_enabled?: boolean | null;
				group_chat_enabled?: boolean | null;
				name?: string | null;
				position?: number | null;
				archived?: boolean | null;
				published?: boolean | null;
				sermon_notes_enabled?: boolean | null;
			};
		};
	};
	'publishing.episode.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Episode';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				series_id?: (string | number) | null;
				title?: string | null;
				description?: string | null;
				/** The description as HTML, limited to paragraphs, line breaks, bold, and italics. Setting it also replaces description with its plain text. */
				summary?: string | null;
				/** An audio file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				sermon_audio?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** Possible values: channel_default_livestream, livestream, or prerecorded */
				stream_type?: string | null;
				video_url?: string | null;
				/** The time the episode is added to the channel's library and podcast feed. If null, the episode is left out of both. It can still be opened by direct link, and it still shows on the channel page during its live times. On create, this is automatically set from the channel's default start times (or… */
				published_to_library_at?: string | null;
				library_audio_url?: string | null;
				library_video_url?: string | null;
			};
		};
	};
	'publishing.episode.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.episode.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.episode.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a related series */
		whereSeriesId?: number;
		/** Query on a specific servicesplanremote_identifier */
		whereServicesPlanRemoteIdentifier?: string;
		/** Query on a specific servicesservicetyperemoteidentifier */
		whereServicesServiceTypeRemoteIdentifier?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.episode.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Episode';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				series_id?: (string | number) | null;
				title?: string | null;
				description?: string | null;
				/** The description as HTML, limited to paragraphs, line breaks, bold, and italics. Setting it also replaces description with its plain text. */
				summary?: string | null;
				/** An audio file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				sermon_audio?: Record<string, PlanningCenterOnlineJsonValue> | null;
				/** Possible values: channel_default_livestream, livestream, or prerecorded */
				stream_type?: string | null;
				video_url?: string | null;
				/** The time the episode is added to the channel's library and podcast feed. If null, the episode is left out of both. It can still be opened by direct link, and it still shows on the channel page during its live times. On create, this is automatically set from the channel's default start times (or… */
				published_to_library_at?: string | null;
				library_audio_url?: string | null;
				library_video_url?: string | null;
			};
		};
	};
	'publishing.series.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Series';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				description?: string | null;
				published?: boolean | null;
				title?: string | null;
			};
		};
	};
	'publishing.series.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.series.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.series.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'publishing.series.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Series';
			attributes: {
				/** An image file object. When setting, pass an upload UUID from the Uploads API (https://api.planningcenteronline.com/docs/overview/file-uploads) or a signed_identifier from an existing File. */
				art?: Record<string, PlanningCenterOnlineJsonValue> | null;
				description?: string | null;
				published?: boolean | null;
				title?: string | null;
			};
		};
	};
	'publishing.speaker.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'publishing.speaker.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'registrations.attendee.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'registrations.attendee.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'registrations.category.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'registrations.category.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'registrations.registration.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'registrations.registration.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'registrations.selectionType.get': {
		/** Planning Center resource ID. */
		attendee_id: string;
		/** Planning Center resource ID. */
		id: string;
	};
	'registrations.selectionType.list': {
		/** Planning Center resource ID. */
		attendee_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'registrations.signup.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'registrations.signup.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.arrangement.create': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Arrangement';
			attributes: {
				bpm?: number | null;
				/** A string of lyrics and chords. Supports standard and ChordPro formats. */
				chord_chart?: string | null;
				chord_chart_chord_color?: number | null;
				chord_chart_columns?: number | null;
				chord_chart_font?: string | null;
				/** Possible Values: 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 32, 36, 42, 48 */
				chord_chart_font_size?: number | null;
				chord_chart_key?: string | null;
				length?: number | null;
				lyrics_enabled?: boolean | null;
				/** Possible Values: 2/2 2/4 3/2 3/4 4/2 4/4 5/4 6/4 3/8 6/8 7/4 7/8 9/8 12/4 12/8 */
				meter?: string | null;
				name?: string | null;
				notes?: string | null;
				number_chart_enabled?: boolean | null;
				numeral_chart_enabled?: boolean | null;
				/** Possible Values: 0.0in 0.25in 0.5in 0.75in 1.0in */
				print_margin?: string | null;
				/** Possible Values: Portrait Landscape */
				print_orientation?: string | null;
				/** Possible Values: Widescreen (16x9) Fullscreen (4x3) A4 Letter Legal 11x17 */
				print_page_size?: string | null;
				/** An array of strings containing a label and a number describing the section: ['Verse 1', 'Chorus 1', 'Verse 2'] */
				sequence?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.arrangement.delete': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.arrangement.get': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.arrangement.list': {
		/** Planning Center resource ID. */
		song_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.arrangement.update': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Arrangement';
			attributes: {
				bpm?: number | null;
				/** A string of lyrics and chords. Supports standard and ChordPro formats. */
				chord_chart?: string | null;
				chord_chart_chord_color?: number | null;
				chord_chart_columns?: number | null;
				chord_chart_font?: string | null;
				/** Possible Values: 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 32, 36, 42, 48 */
				chord_chart_font_size?: number | null;
				chord_chart_key?: string | null;
				length?: number | null;
				lyrics_enabled?: boolean | null;
				/** Possible Values: 2/2 2/4 3/2 3/4 4/2 4/4 5/4 6/4 3/8 6/8 7/4 7/8 9/8 12/4 12/8 */
				meter?: string | null;
				name?: string | null;
				notes?: string | null;
				number_chart_enabled?: boolean | null;
				numeral_chart_enabled?: boolean | null;
				/** Possible Values: 0.0in 0.25in 0.5in 0.75in 1.0in */
				print_margin?: string | null;
				/** Possible Values: Portrait Landscape */
				print_orientation?: string | null;
				/** Possible Values: Widescreen (16x9) Fullscreen (4x3) A4 Letter Legal 11x17 */
				print_page_size?: string | null;
				/** An array of strings containing a label and a number describing the section: ['Verse 1', 'Chorus 1', 'Verse 2'] */
				sequence?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.attachment.create': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		arrangement_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Attachment';
			attributes: {
				attachment_type_ids?: string | null;
				content?: string | null;
				/** Planning Center File UUID. Required only when creating a file attachment. See the "File Uploads" section of the API documentation for more information. Only available when requested with the ?fields param */
				file_upload_identifier?: string | null;
				filename?: string | null;
				import_to_item_details?: boolean | null;
				remote_link?: string | null;
				/** The shared order of pages to display for this file in Music Stand. Page numbers start at 1 and 0 inserts a blank page. Blank pages are left out of responses unless the request includes blank_pages=true. A person can override this for themselves with a PageOrder. */
				page_order?: string | null;
			};
		};
	};
	'services.attachment.delete': {
		/** Planning Center resource ID. */
		media_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.attachment.get': {
		/** Planning Center resource ID. */
		media_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.attachment.list': {
		/** Planning Center resource ID. */
		media_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a related administrator */
		whereAdministratorId?: number;
		/** Query on a specific attachable_type */
		whereAttachableType?: string;
		/** Query on a specific licenses_purchased */
		whereLicensesPurchased?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.attachment.update': {
		/** Planning Center resource ID. */
		media_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Attachment';
			attributes: {
				attachment_type_ids?: string | null;
				content?: string | null;
				/** Planning Center File UUID. Required only when creating a file attachment. See the "File Uploads" section of the API documentation for more information. Only available when requested with the ?fields param */
				file_upload_identifier?: string | null;
				filename?: string | null;
				import_to_item_details?: boolean | null;
				remote_link?: string | null;
				/** The shared order of pages to display for this file in Music Stand. Page numbers start at 1 and 0 inserts a blank page. Blank pages are left out of responses unless the request includes blank_pages=true. A person can override this for themselves with a PageOrder. */
				page_order?: string | null;
			};
		};
	};
	'services.folder.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Folder';
			attributes: {
				name?: string | null;
				parent_id?: (string | number) | null;
				campus_id?: (string | number) | null;
			};
		};
	};
	'services.folder.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.folder.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.folder.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a related parent */
		whereParentId?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.folder.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Folder';
			attributes: {
				name?: string | null;
				parent_id?: (string | number) | null;
				campus_id?: (string | number) | null;
			};
		};
	};
	'services.item.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Item';
			attributes: {
				arrangement_id?: (string | number) | null;
				/** An array of strings containing a label and a number describing the section: ['Verse 1', 'Chorus 1', 'Verse 2'] */
				custom_arrangement_sequence?: Array<PlanningCenterOnlineJsonValue> | null;
				description?: string | null;
				html_details?: string | null;
				key_id?: (string | number) | null;
				length?: number | null;
				selected_layout_id?: (string | number) | null;
				/** There are 3 possible values: pre: the item happens before the service starts post: the item happens after the service ends during: the item happens during the service */
				service_position?: string | null;
				song_id?: (string | number) | null;
				title?: string | null;
				/** There are 4 possible values: song: The item is a song header: The item is a header media: The item is a piece of media item: The default item type This value can only be set when an item is created. The only value that you can pass is header. If no value is passed then item will be used. To… */
				item_type?: string | null;
				sequence?: number | null;
			};
		};
	};
	'services.item.delete': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.item.get': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.item.list': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.item.update': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Item';
			attributes: {
				arrangement_id?: (string | number) | null;
				/** An array of strings containing a label and a number describing the section: ['Verse 1', 'Chorus 1', 'Verse 2'] */
				custom_arrangement_sequence?: Array<PlanningCenterOnlineJsonValue> | null;
				description?: string | null;
				html_details?: string | null;
				key_id?: (string | number) | null;
				length?: number | null;
				selected_layout_id?: (string | number) | null;
				/** There are 3 possible values: pre: the item happens before the service starts post: the item happens after the service ends during: the item happens during the service */
				service_position?: string | null;
				song_id?: (string | number) | null;
				title?: string | null;
			};
		};
	};
	'services.itemNote.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Planning Center resource ID. */
		item_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'ItemNote';
			attributes: {
				content?: string | null;
			};
		};
	};
	'services.itemNote.delete': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		last_scheduled_item_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.itemNote.get': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		last_scheduled_item_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.itemNote.list': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		last_scheduled_item_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.itemNote.update': {
		/** Planning Center resource ID. */
		song_id: string;
		/** Planning Center resource ID. */
		last_scheduled_item_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'ItemNote';
			attributes: {
				content?: string | null;
			};
		};
	};
	'services.plan.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Plan';
			attributes: {
				title?: string | null;
				/** True if Public Access has been enabled. */
				public?: boolean | null;
				series_id?: (string | number) | null;
				series_title?: string | null;
			};
		};
	};
	'services.plan.delete': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.plan.get': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.plan.list': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific series_title */
		whereSeriesTitle?: string;
		/** Query on a specific title */
		whereTitle?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.plan.update': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Plan';
			attributes: {
				title?: string | null;
				/** True if Public Access has been enabled. */
				public?: boolean | null;
				series_id?: (string | number) | null;
				series_title?: string | null;
				reminders_disabled?: boolean | null;
			};
		};
	};
	'services.planNote.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'PlanNote';
			attributes: {
				content?: string | null;
			};
		};
	};
	'services.planNote.delete': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_template_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planNote.get': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_template_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planNote.list': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_template_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific created_at */
		whereCreatedAt?: string;
		/** Query on a specific updated_at */
		whereUpdatedAt?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planNote.update': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_template_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'PlanNote';
			attributes: {
				content?: string | null;
			};
		};
	};
	'services.planTime.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		plan_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'PlanTime';
			attributes: {
				/** Planned start time. */
				starts_at?: string | null;
				/** Planned end time. */
				ends_at?: string | null;
				name?: string | null;
				/** Possible values are: rehearsal service other */
				time_type?: string | null;
				/** A Hash that maps a Team ID to a reminder value. If nothing is specified, no reminder is set for that team. A reminder value is an integer (0-7) equal to the number of days before the selected time a reminder should be sent. */
				team_reminders?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.planTime.delete': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planTime.get': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planTime.list': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific time_type */
		whereTimeType?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.planTime.update': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'PlanTime';
			attributes: {
				/** Planned start time. */
				starts_at?: string | null;
				/** Planned end time. */
				ends_at?: string | null;
				name?: string | null;
				/** Possible values are: rehearsal service other */
				time_type?: string | null;
				/** A Hash that maps a Team ID to a reminder value. If nothing is specified, no reminder is set for that team. A reminder value is an integer (0-7) equal to the number of days before the selected time a reminder should be sent. */
				team_reminders?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.serviceType.create': {
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'ServiceType';
			attributes: {
				attachment_types_enabled?: boolean | null;
				/** A array of hashes that maps an item title substring matcher to a color: [{ name: "Announcements", color: "#FFFFFF" }] Valid substring matchers are any string that could be used as an item title. A color is the hexadecimal value of a valid color e.g. #FFFFFF Valid colors values are #e8f6df,… */
				custom_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
				frequency?: string | null;
				last_plan_from?: string | null;
				name?: string | null;
				parent_id?: (string | number) | null;
				scheduled_publish?: boolean | null;
				sequence?: number | null;
				/** An array of hashes that maps an item type to a color: [{ name: "Header", color: "#FFFFFF" }] Valid names are Header, Song, and Media. A color is the hexadecimal value of a valid color e.g. #FFFFFF Valid colors values are #e8f6df, #e0f7ff, #e6e2fd, #ffe0e8, #ffedd1, #cfcfcf, #eaebeb, and #ffffff */
				standard_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.serviceType.delete': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.serviceType.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.serviceType.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Query on a related parent */
		whereParentId?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.serviceType.update': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'ServiceType';
			attributes: {
				attachment_types_enabled?: boolean | null;
				/** A array of hashes that maps an item title substring matcher to a color: [{ name: "Announcements", color: "#FFFFFF" }] Valid substring matchers are any string that could be used as an item title. A color is the hexadecimal value of a valid color e.g. #FFFFFF Valid colors values are #e8f6df,… */
				custom_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
				frequency?: string | null;
				last_plan_from?: string | null;
				name?: string | null;
				parent_id?: (string | number) | null;
				scheduled_publish?: boolean | null;
				sequence?: number | null;
				/** An array of hashes that maps an item type to a color: [{ name: "Header", color: "#FFFFFF" }] Valid names are Header, Song, and Media. A color is the hexadecimal value of a valid color e.g. #FFFFFF Valid colors values are #e8f6df, #e0f7ff, #e6e2fd, #ffe0e8, #ffedd1, #cfcfcf, #eaebeb, and #ffffff */
				standard_item_types?: Array<PlanningCenterOnlineJsonValue> | null;
			};
		};
	};
	'services.song.create': {
		data: {
			type: 'Song';
			attributes: {
				/** The name of the song. When setting this value on a create you can pass a CCLI number and Services will fetch the song metadata for you. */
				title?: string | null;
				admin?: string | null;
				author?: string | null;
				copyright?: string | null;
				ccli_number?: number | null;
				hidden?: boolean | null;
				themes?: string | null;
			};
		};
	};
	'services.song.delete': {
		/** Planning Center resource ID. */
		id: string;
	};
	'services.song.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'services.song.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific author */
		whereAuthor?: string;
		/** Query on a specific ccli_number */
		whereCcliNumber?: number;
		/** Query on a specific hidden */
		whereHidden?: boolean;
		/** Query on a specific themes */
		whereThemes?: string;
		/** Query on a specific title */
		whereTitle?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'services.song.update': {
		/** Planning Center resource ID. */
		id: string;
		data: {
			type: 'Song';
			attributes: {
				/** The name of the song. When setting this value on a create you can pass a CCLI number and Services will fetch the song metadata for you. */
				title?: string | null;
				admin?: string | null;
				author?: string | null;
				copyright?: string | null;
				ccli_number?: number | null;
				hidden?: boolean | null;
				themes?: string | null;
			};
		};
	};
	'services.team.create': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
		data: {
			type: 'Team';
			attributes: {
				name?: string | null;
				assigned_directly?: boolean | null;
				rehearsal_team?: boolean | null;
				secure_team?: boolean | null;
				/** This determines whether a team is a split team or not.Accepted values: 1. "plan" (default) 2. "time" (designates as a split team) */
				schedule_to?: string | null;
				stage_color?: string | null;
				stage_variant?: string | null;
				service_type_ids?: string | null;
			};
		};
	};
	'services.team.get': {
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.team.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific id */
		whereId?: string;
		/** Query on a specific name */
		whereName?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.teamPosition.get': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** Planning Center resource ID. */
		id: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'services.teamPosition.list': {
		/** Planning Center resource ID. */
		service_type_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
		/** Comma-separated supported relationships to include in the result. */
		include?: string;
	};
	'webhooks.availableEvent.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'webhooks.event.get': {
		/** Planning Center resource ID. */
		webhook_subscription_id: string;
		/** Planning Center resource ID. */
		id: string;
	};
	'webhooks.event.list': {
		/** Planning Center resource ID. */
		webhook_subscription_id: string;
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific status Possible values: pending, delivered, failed, skipped, duplicated, ignored_failed, ignored_skipped, or ignored_duplicated */
		whereStatus?: string;
		/** Query on a specific uuid */
		whereUuid?: string;
		/** Sort by a documented field. Prefix its name with a hyphen for descending order. */
		order?: string;
	};
	'webhooks.organization.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'webhooks.organization.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
	};
	'webhooks.webhookSubscription.create': {
		data: {
			type: 'WebhookSubscription';
			attributes: {
				name: string | null;
				url: string | null;
				active?: boolean | null;
			};
		};
	};
	'webhooks.webhookSubscription.delete': {
		/** Planning Center resource ID. */
		id: string;
	};
	'webhooks.webhookSubscription.get': {
		/** Planning Center resource ID. */
		id: string;
	};
	'webhooks.webhookSubscription.list': {
		/** how many records to return per page (min=1, max=100, default=25) */
		perPage?: number;
		/** get results from given offset */
		offset?: number;
		/** Query on a specific application_id */
		whereApplicationId?: string;
	};
	'webhooks.webhookSubscription.update': {
		/** Planning Center resource ID. */
		id: string;
		data: {
			type: 'WebhookSubscription';
			attributes: {
				active?: boolean | null;
			};
		};
	};
};

type PlanningCenterOnlineDocumentedOutputs = {
	'api.organization.get': {
		data?: PlanningCenterOnlineApiOrganization | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'api.organization.list': {
		data?: Array<PlanningCenterOnlineApiOrganization> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'calendar.event.get': {
		data?: PlanningCenterOnlineCalendarEvent | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.event.list': {
		data?: Array<PlanningCenterOnlineCalendarEvent> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.eventInstance.get': {
		data?: PlanningCenterOnlineCalendarEventInstance | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.eventInstance.list': {
		data?: Array<PlanningCenterOnlineCalendarEventInstance> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.eventResourceRequest.get': {
		data?: PlanningCenterOnlineCalendarEventResourceRequest | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.eventResourceRequest.list': {
		data?: Array<PlanningCenterOnlineCalendarEventResourceRequest> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.resource.create': {
		data?: PlanningCenterOnlineCalendarResource | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.resource.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'calendar.resource.get': {
		data?: PlanningCenterOnlineCalendarResource | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.resource.list': {
		data?: Array<PlanningCenterOnlineCalendarResource> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.resource.update': {
		data?: PlanningCenterOnlineCalendarResource | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.roomSetup.get': {
		data?: PlanningCenterOnlineCalendarRoomSetup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'calendar.roomSetup.list': {
		data?: Array<PlanningCenterOnlineCalendarRoomSetup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.checkIn.get': {
		data?: PlanningCenterOnlineCheckInsCheckIn | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.checkIn.list': {
		data?: Array<PlanningCenterOnlineCheckInsCheckIn> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.checkInGroup.get': {
		data?: PlanningCenterOnlineCheckInsCheckInGroup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.checkInGroup.list': {
		data?: Array<PlanningCenterOnlineCheckInsCheckInGroup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.event.get': {
		data?: PlanningCenterOnlineCheckInsEvent | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.event.list': {
		data?: Array<PlanningCenterOnlineCheckInsEvent> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.eventPeriod.get': {
		data?: PlanningCenterOnlineCheckInsEventPeriod | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.eventPeriod.list': {
		data?: Array<PlanningCenterOnlineCheckInsEventPeriod> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.eventTime.get': {
		data?: PlanningCenterOnlineCheckInsEventTime | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.eventTime.list': {
		data?: Array<PlanningCenterOnlineCheckInsEventTime> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.location.get': {
		data?: PlanningCenterOnlineCheckInsLocation | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.location.list': {
		data?: Array<PlanningCenterOnlineCheckInsLocation> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.station.get': {
		data?: PlanningCenterOnlineCheckInsStation | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'checkIns.station.list': {
		data?: Array<PlanningCenterOnlineCheckInsStation> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'current.organization.get': {
		data?: PlanningCenterOnlineCurrentOrganization | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'current.organization.list': {
		data?: Array<PlanningCenterOnlineCurrentOrganization> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'current.person.get': {
		data?: PlanningCenterOnlineCurrentPerson | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'current.person.list': {
		data?: Array<PlanningCenterOnlineCurrentPerson> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.batch.get': {
		data?: PlanningCenterOnlineGivingBatch | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.batch.list': {
		data?: Array<PlanningCenterOnlineGivingBatch> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.batchGroup.get': {
		data?: PlanningCenterOnlineGivingBatchGroup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.batchGroup.list': {
		data?: Array<PlanningCenterOnlineGivingBatchGroup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.campus.get': {
		data?: PlanningCenterOnlineGivingCampus | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'giving.campus.list': {
		data?: Array<PlanningCenterOnlineGivingCampus> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'giving.donation.get': {
		data?: PlanningCenterOnlineGivingDonation | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.donation.list': {
		data?: Array<PlanningCenterOnlineGivingDonation> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.donorSummary.list': {
		data?: Array<PlanningCenterOnlineGivingDonorSummary> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.fund.get': {
		data?: PlanningCenterOnlineGivingFund | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'giving.fund.list': {
		data?: Array<PlanningCenterOnlineGivingFund> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'giving.pledge.get': {
		data?: PlanningCenterOnlineGivingPledge | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.pledge.list': {
		data?: Array<PlanningCenterOnlineGivingPledge> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.pledgeCampaign.get': {
		data?: PlanningCenterOnlineGivingPledgeCampaign | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.pledgeCampaign.list': {
		data?: Array<PlanningCenterOnlineGivingPledgeCampaign> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.recurringDonation.get': {
		data?: PlanningCenterOnlineGivingRecurringDonation | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'giving.recurringDonation.list': {
		data?: Array<PlanningCenterOnlineGivingRecurringDonation> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.event.get': {
		data?: PlanningCenterOnlineGroupsEvent | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.event.list': {
		data?: Array<PlanningCenterOnlineGroupsEvent> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.group.get': {
		data?: PlanningCenterOnlineGroupsGroup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.group.list': {
		data?: Array<PlanningCenterOnlineGroupsGroup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.group.update': {
		data?: PlanningCenterOnlineGroupsGroup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.groupType.get': {
		data?: PlanningCenterOnlineGroupsGroupType | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.groupType.list': {
		data?: Array<PlanningCenterOnlineGroupsGroupType> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.location.get': {
		data?: PlanningCenterOnlineGroupsLocation | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.location.list': {
		data?: Array<PlanningCenterOnlineGroupsLocation> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.membership.create': {
		data?: PlanningCenterOnlineGroupsMembership | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.membership.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'groups.membership.get': {
		data?: PlanningCenterOnlineGroupsMembership | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.membership.list': {
		data?: Array<PlanningCenterOnlineGroupsMembership> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.membership.update': {
		data?: PlanningCenterOnlineGroupsMembership | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'groups.person.get': {
		data?: PlanningCenterOnlineGroupsPerson | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.person.list': {
		data?: Array<PlanningCenterOnlineGroupsPerson> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.tag.get': {
		data?: PlanningCenterOnlineGroupsTag | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.tag.list': {
		data?: Array<PlanningCenterOnlineGroupsTag> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.tagGroup.get': {
		data?: PlanningCenterOnlineGroupsTagGroup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'groups.tagGroup.list': {
		data?: Array<PlanningCenterOnlineGroupsTagGroup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.address.create': {
		data?: PlanningCenterOnlinePeopleAddress | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.address.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.address.get': {
		data?: PlanningCenterOnlinePeopleAddress | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.address.list': {
		data?: Array<PlanningCenterOnlinePeopleAddress> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.address.update': {
		data?: PlanningCenterOnlinePeopleAddress | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.campus.create': {
		data?: PlanningCenterOnlinePeopleCampus | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.campus.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.campus.get': {
		data?: PlanningCenterOnlinePeopleCampus | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.campus.list': {
		data?: Array<PlanningCenterOnlinePeopleCampus> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.campus.update': {
		data?: PlanningCenterOnlinePeopleCampus | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.email.create': {
		data?: PlanningCenterOnlinePeopleEmail | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.email.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.email.get': {
		data?: PlanningCenterOnlinePeopleEmail | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.email.list': {
		data?: Array<PlanningCenterOnlinePeopleEmail> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.email.update': {
		data?: PlanningCenterOnlinePeopleEmail | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.household.create': {
		data?: PlanningCenterOnlinePeopleHousehold | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.household.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.household.get': {
		data?: PlanningCenterOnlinePeopleHousehold | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.household.list': {
		data?: Array<PlanningCenterOnlinePeopleHousehold> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.household.update': {
		data?: PlanningCenterOnlinePeopleHousehold | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.list.get': {
		data?: PlanningCenterOnlinePeopleList | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.list.list': {
		data?: Array<PlanningCenterOnlinePeopleList> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.note.create': {
		data?: PlanningCenterOnlinePeopleNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.note.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.note.get': {
		data?: PlanningCenterOnlinePeopleNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.note.list': {
		data?: Array<PlanningCenterOnlinePeopleNote> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.note.update': {
		data?: PlanningCenterOnlinePeopleNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.noteCategory.create': {
		data?: PlanningCenterOnlinePeopleNoteCategory | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.noteCategory.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.noteCategory.get': {
		data?: PlanningCenterOnlinePeopleNoteCategory | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.noteCategory.list': {
		data?: Array<PlanningCenterOnlinePeopleNoteCategory> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.noteCategory.update': {
		data?: PlanningCenterOnlinePeopleNoteCategory | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.organization.get': {
		data?: PlanningCenterOnlinePeopleOrganization | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.organization.list': {
		data?: Array<PlanningCenterOnlinePeopleOrganization> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.person.create': {
		data?: PlanningCenterOnlinePeoplePerson | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.person.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.person.get': {
		data?: PlanningCenterOnlinePeoplePerson | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.person.list': {
		data?: Array<PlanningCenterOnlinePeoplePerson> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.person.update': {
		data?: PlanningCenterOnlinePeoplePerson | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.phoneNumber.create': {
		data?: PlanningCenterOnlinePeoplePhoneNumber | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.phoneNumber.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.phoneNumber.get': {
		data?: PlanningCenterOnlinePeoplePhoneNumber | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.phoneNumber.list': {
		data?: Array<PlanningCenterOnlinePeoplePhoneNumber> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.phoneNumber.update': {
		data?: PlanningCenterOnlinePeoplePhoneNumber | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'people.workflow.create': {
		data?: PlanningCenterOnlinePeopleWorkflow | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflow.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.workflow.get': {
		data?: PlanningCenterOnlinePeopleWorkflow | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflow.list': {
		data?: Array<PlanningCenterOnlinePeopleWorkflow> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflow.update': {
		data?: PlanningCenterOnlinePeopleWorkflow | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflowCard.create': {
		data?: PlanningCenterOnlinePeopleWorkflowCard | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflowCard.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'people.workflowCard.get': {
		data?: PlanningCenterOnlinePeopleWorkflowCard | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflowCard.list': {
		data?: Array<PlanningCenterOnlinePeopleWorkflowCard> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'people.workflowCard.update': {
		data?: PlanningCenterOnlinePeopleWorkflowCard | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.channel.create': {
		data?: PlanningCenterOnlinePublishingChannel | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.channel.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'publishing.channel.get': {
		data?: PlanningCenterOnlinePublishingChannel | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.channel.list': {
		data?: Array<PlanningCenterOnlinePublishingChannel> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.channel.update': {
		data?: PlanningCenterOnlinePublishingChannel | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.episode.create': {
		data?: PlanningCenterOnlinePublishingEpisode | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.episode.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'publishing.episode.get': {
		data?: PlanningCenterOnlinePublishingEpisode | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.episode.list': {
		data?: Array<PlanningCenterOnlinePublishingEpisode> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.episode.update': {
		data?: PlanningCenterOnlinePublishingEpisode | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.series.create': {
		data?: PlanningCenterOnlinePublishingSeries | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.series.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'publishing.series.get': {
		data?: PlanningCenterOnlinePublishingSeries | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.series.list': {
		data?: Array<PlanningCenterOnlinePublishingSeries> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.series.update': {
		data?: PlanningCenterOnlinePublishingSeries | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'publishing.speaker.get': {
		data?: PlanningCenterOnlinePublishingSpeaker | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'publishing.speaker.list': {
		data?: Array<PlanningCenterOnlinePublishingSpeaker> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'registrations.attendee.get': {
		data?: PlanningCenterOnlineRegistrationsAttendee | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'registrations.attendee.list': {
		data?: Array<PlanningCenterOnlineRegistrationsAttendee> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'registrations.category.get': {
		data?: PlanningCenterOnlineRegistrationsCategory | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'registrations.category.list': {
		data?: Array<PlanningCenterOnlineRegistrationsCategory> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'registrations.registration.get': {
		data?: PlanningCenterOnlineRegistrationsRegistration | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'registrations.registration.list': {
		data?: Array<PlanningCenterOnlineRegistrationsRegistration> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'registrations.selectionType.get': {
		data?: PlanningCenterOnlineRegistrationsSelectionType | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'registrations.selectionType.list': {
		data?: Array<PlanningCenterOnlineRegistrationsSelectionType> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'registrations.signup.get': {
		data?: PlanningCenterOnlineRegistrationsSignup | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'registrations.signup.list': {
		data?: Array<PlanningCenterOnlineRegistrationsSignup> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.arrangement.create': {
		data?: PlanningCenterOnlineServicesArrangement | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.arrangement.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.arrangement.get': {
		data?: PlanningCenterOnlineServicesArrangement | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.arrangement.list': {
		data?: Array<PlanningCenterOnlineServicesArrangement> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.arrangement.update': {
		data?: PlanningCenterOnlineServicesArrangement | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.attachment.create': {
		data?: PlanningCenterOnlineServicesAttachment | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.attachment.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.attachment.get': {
		data?: PlanningCenterOnlineServicesAttachment | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.attachment.list': {
		data?: Array<PlanningCenterOnlineServicesAttachment> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.attachment.update': {
		data?: PlanningCenterOnlineServicesAttachment | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.folder.create': {
		data?: PlanningCenterOnlineServicesFolder | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.folder.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.folder.get': {
		data?: PlanningCenterOnlineServicesFolder | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.folder.list': {
		data?: Array<PlanningCenterOnlineServicesFolder> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.folder.update': {
		data?: PlanningCenterOnlineServicesFolder | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.item.create': {
		data?: PlanningCenterOnlineServicesItem | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.item.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.item.get': {
		data?: PlanningCenterOnlineServicesItem | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.item.list': {
		data?: Array<PlanningCenterOnlineServicesItem> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.item.update': {
		data?: PlanningCenterOnlineServicesItem | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.itemNote.create': {
		data?: PlanningCenterOnlineServicesItemNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.itemNote.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.itemNote.get': {
		data?: PlanningCenterOnlineServicesItemNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.itemNote.list': {
		data?: Array<PlanningCenterOnlineServicesItemNote> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.itemNote.update': {
		data?: PlanningCenterOnlineServicesItemNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.plan.create': {
		data?: PlanningCenterOnlineServicesPlan | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.plan.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.plan.get': {
		data?: PlanningCenterOnlineServicesPlan | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.plan.list': {
		data?: Array<PlanningCenterOnlineServicesPlan> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.plan.update': {
		data?: PlanningCenterOnlineServicesPlan | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planNote.create': {
		data?: PlanningCenterOnlineServicesPlanNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planNote.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.planNote.get': {
		data?: PlanningCenterOnlineServicesPlanNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planNote.list': {
		data?: Array<PlanningCenterOnlineServicesPlanNote> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planNote.update': {
		data?: PlanningCenterOnlineServicesPlanNote | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planTime.create': {
		data?: PlanningCenterOnlineServicesPlanTime | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planTime.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.planTime.get': {
		data?: PlanningCenterOnlineServicesPlanTime | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planTime.list': {
		data?: Array<PlanningCenterOnlineServicesPlanTime> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.planTime.update': {
		data?: PlanningCenterOnlineServicesPlanTime | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.serviceType.create': {
		data?: PlanningCenterOnlineServicesServiceType | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.serviceType.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.serviceType.get': {
		data?: PlanningCenterOnlineServicesServiceType | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.serviceType.list': {
		data?: Array<PlanningCenterOnlineServicesServiceType> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.serviceType.update': {
		data?: PlanningCenterOnlineServicesServiceType | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.song.create': {
		data?: PlanningCenterOnlineServicesSong | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'services.song.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'services.song.get': {
		data?: PlanningCenterOnlineServicesSong | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'services.song.list': {
		data?: Array<PlanningCenterOnlineServicesSong> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'services.song.update': {
		data?: PlanningCenterOnlineServicesSong | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'services.team.create': {
		data?: PlanningCenterOnlineServicesTeam | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.team.get': {
		data?: PlanningCenterOnlineServicesTeam | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.team.list': {
		data?: Array<PlanningCenterOnlineServicesTeam> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.teamPosition.get': {
		data?: PlanningCenterOnlineServicesTeamPosition | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'services.teamPosition.list': {
		data?: Array<PlanningCenterOnlineServicesTeamPosition> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
		included?: Array<Record<string, PlanningCenterOnlineJsonValue>> | null;
	};
	'webhooks.availableEvent.list': {
		data?: Array<PlanningCenterOnlineWebhooksAvailableEvent> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.event.get': {
		data?: PlanningCenterOnlineWebhooksEvent | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.event.list': {
		data?: Array<PlanningCenterOnlineWebhooksEvent> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.organization.get': {
		data?: PlanningCenterOnlineWebhooksOrganization | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.organization.list': {
		data?: Array<PlanningCenterOnlineWebhooksOrganization> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.webhookSubscription.create': {
		data?: PlanningCenterOnlineWebhooksWebhookSubscription | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.webhookSubscription.delete': {
		/** PlanningCenterOnline accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.webhookSubscription.get': {
		data?: PlanningCenterOnlineWebhooksWebhookSubscription | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.webhookSubscription.list': {
		data?: Array<PlanningCenterOnlineWebhooksWebhookSubscription> | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
	'webhooks.webhookSubscription.update': {
		data?: PlanningCenterOnlineWebhooksWebhookSubscription | null;
		links?: Record<string, PlanningCenterOnlineJsonValue> | null;
		meta?: Record<string, PlanningCenterOnlineJsonValue> | null;
	};
};

/** A successful request can have no body or an unexpected mutation response. */
export type PlanningCenterOnlineOperationOutputs = {
	[Id in keyof PlanningCenterOnlineDocumentedOutputs]:
		| PlanningCenterOnlineDocumentedOutputs[Id]
		| ({
				success: true;
				rawResponse?: PlanningCenterOnlineJsonValue;
				unconfirmedResponse?: true;
		  } & Partial<
				Record<
					Exclude<keyof PlanningCenterOnlineDocumentedOutputs[Id], 'success'>,
					never
				>
		  >);
};
