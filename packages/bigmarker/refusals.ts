// What BigMarker says when it refuses, as its reference prints it: the code and the
// sentence. Only these are passed on. Other texts can repeat what a person sent.
export const refusals: readonly (readonly [code: string, sentence: string])[] =
	[
		['', "You don't have access to this Channel"],
		['', 'Parameter start_time need to be Unix Timestamp'],
		['', 'Parameter end_time need to be Unix Timestamp'],
		[
			'channel_permission_denied',
			'You do not have permission to access this channel.',
		],
		['conference_not_found', 'The conference you are requesting is not found.'],
		['', 'This is not a recurring conference.'],
		['channel_not_found', 'The channel you are requesting is not found.'],
		[
			'invalid_auto_unpublish_recording',
			'Set auto-unpublish on the parent recurring webinar; it applies to every session.',
		],
		[
			'conflicting_auto_unpublish_params',
			"Do not send a schedule when enable_auto_unpublish_recording is false. auto_unpublish_after 'never' is accepted, since it also means off.",
		],
		[
			'conflicting_auto_unpublish_params',
			"auto_unpublish_after 'never' cannot be used while auto-unpublish is enabled. Send enable_auto_unpublish_recording: false to turn it off, or 'specific' with unpublish_at (or a number of hours) to reschedule.",
		],
		[
			'conflicting_auto_unpublish_params',
			"unpublish_at only applies when auto_unpublish_after is 'specific'.",
		],
		[
			'invalid_auto_unpublish_after',
			"auto_unpublish_after must be 'never', 'specific', or a number of hours greater than 0 and up to 8760.",
		],
		[
			'invalid_auto_unpublish_after',
			'auto_unpublish_after is required when enabling auto-unpublish.',
		],
		[
			'invalid_unpublish_at',
			'Send auto_unpublish_after (and unpublish_at) when enabling; the stored schedule is not valid.',
		],
		[
			'invalid_unpublish_at',
			'unpublish_at must be a valid date and time when auto_unpublish_after is specific.',
		],
		['unpublish_at_in_the_past', 'unpublish_at must be in the future.'],
		['unpublish_at_out_of_range', 'unpublish_at is too far in the future.'],
		[
			'invalid_max_attendee',
			'max_attendee must be a whole number greater than 0.',
		],
		[
			'invalid_attendance_cap',
			'attendance_cap must be a whole number greater than 0.',
		],
		[
			'invalid_past_webinar_import',
			'import_past_webinar only creates a one-time live webinar: it cannot be used with conference_copy_id, evergreen_webiar, cadence parameters or webinar_format on_demand.',
		],
		[
			'invalid_past_webinar_import',
			'import_past_webinar cannot be used with enable_webinar_start_webhook or enable_waiting_room_open_webhook.',
		],
		[
			'invalid_past_webinar_import',
			'With import_past_webinar, the webinar must have ended at least an hour ago (start_time plus duration_minutes).',
		],
		['', 'You do not have access to this Channel'],
		['studio_not_supported', 'Studio is not available for this webinar type.'],
		['file_not_saved', 'We could not access this file'],
		['file_not_find', 'We could not find this file'],
		[
			'conference_permission_denied',
			'You do not have permission to access or modify this conference.',
		],
		['channel_suspended', 'This channel has been suspended.'],
		['conference_is_template', 'A webinar template cannot be cancelled.'],
		['conference_is_breakout_room', 'A breakout room cannot be cancelled.'],
		[
			'conference_already_cancelled',
			'This webinar has already been cancelled.',
		],
		['conference_ended', 'This webinar has already ended.'],
		[
			'conference_not_cancellable',
			'Only a one-time webinar or a recurring session can be cancelled.',
		],
		['conference_cancel_failed', 'This conference could not be cancelled.'],
		['', "You don't have access to this channel"],
		['', 'This conference has not ended yet.'],
		['', 'This recording is already published.'],
		['', 'This recording is already unpublished.'],
		[
			'premium_channel_required',
			'This channel does not allow entering of the conference via API, please use the conference page or upgrade your account.',
		],
		[
			'conference_setting_up',
			'The server for this conference is setting up. Please wait a few minutes and try again.',
		],
		['conference_ended', 'This conference has ended'],
		[
			'conference_not_open_for_presenter',
			'This conference is currently not open. Presenters can enter the conference 30 minutes prior to the conference start time.',
		],
		[
			'conference_not_open_for_attendee',
			'This conference is currently not open. Attendees can enter the conference 15 minutes prior to the conference start time.',
		],
		['', 'This webianr does not have any recordings.'],
		[
			'channel_permission_denied',
			'Your account cannot host webinars on this channel.',
		],
		['invalid_session_ids', 'Invalid/Missing Session IDs'],
		[
			'member_not_found',
			'The member email entered you entered is not found in our system.',
		],
		[
			'registration_not_found',
			'This member is not registered for this conference.',
		],
		['missing_parameter', 'Please provide either bmid or email.'],
		['invalid_status', 'status must be accepted or denied.'],
		[
			'session_required',
			'This webinar has several sessions. Use the conference_id of the session the registrant is waitlisted for.',
		],
		[
			'channel_suspended',
			'This channel has been suspended. Please visit www.bigmarker.com/settings/billing and update your channel billing.',
		],
		[
			'registration_not_found',
			'No registration for this bmid or email in this conference.',
		],
		['not_waitlisted', 'This registrant is not on the waitlist.'],
		['invalid_parameter', 'channel_id is required.'],
		['invalid_parameter', 'channel_id accepts at most 10 channels.'],
		['invalid_parameter', 'from must be formatted YYYY-MM-DD.'],
		['invalid_parameter', 'from is not a valid date.'],
		['invalid_parameter', 'from must not be after to.'],
		['invalid_parameter', 'time_zone xxx is not a known time zone.'],
		['channel_not_found', 'The channel xxx is not found.'],
		['', 'You do not have permission to access or modify this channel.'],
		[
			'channel_permission_denied',
			'You do not have permission to access or modify this channel.',
		],
		[
			'category_permission_denied',
			'The conference you are requesting is not found in this category.',
		],
		[
			'bad_request',
			"The presenter email you provided is not in our system. To create a new presenter profile, please provide the presenter's first name, last name, and temporary password.",
		],
		['bad_request', 'Presenter with the same email exists.'],
		[
			'bad_request',
			'The presenter does not exist - plase add the presenter using the proper API call',
		],
		['bad_request', 'The member does not exist!'],
		['', 'You do not have permission to access or modify this conference'],
		['', 'The conference you are requesting is not found.'],
	];
