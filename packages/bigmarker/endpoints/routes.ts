export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The input fields that go out as a form. The body is JSON without this. */
	form?: readonly string[];
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The other address the reference gives. Asked when the first does not exist. */
	alternate?: string;
	/** Input field, and the field of the reply that has to agree with it. */
	matches?: Readonly<Record<string, string>>;
	/** Fields of the reply and what they say when the change is made. */
	proof?: Readonly<Record<string, string>>;
	/** The input that names the field of the reply that has to say "enable". */
	proves?: string;
	/** Done when the reply says {"status":"success"}. */
	accepted?: true;
	/** Words in a reply that is no JSON, and that mean the change is made. */
	says?: string;
	/** The read whose settings go along with this change. */
	saved?: string;
	/** Links that this reply is allowed to show. */
	reveals?: readonly string[];
	/** Email addresses this writes to, so they can not be placeholders. */
	mails?: readonly string[];
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'channels.list': {
		method: 'GET',
		path: '/channels/',
		query: [],
		riskLevel: 'read',
		description: 'List your channels.',
	},
	'channels.get': {
		method: 'GET',
		path: '/channels/{channel_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one channel.',
	},
	'channels.listSubchannels': {
		method: 'GET',
		path: '/channels/sub_channels/{channel_url}',
		query: [],
		riskLevel: 'read',
		description: 'List the channels under a channel.',
	},
	'channels.listConferences': {
		method: 'GET',
		path: '/channels/{channel_url}/conferences',
		query: [
			'timing',
			'show_template',
			'sort_start_date',
			'included_sub_channel_ids',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the webinars of a channel. Only future ones come back unless timing says otherwise. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'channels.listStats': {
		method: 'GET',
		path: '/channels/{channel_url}/conferences/stats',
		query: ['timing', 'sort_start_date', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the webinars of a channel with how many people registered, came live and watched the recording. Only future ones come back unless timing says otherwise. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'channels.listAuditLogs': {
		method: 'GET',
		path: '/channel_analytics/audit_logs',
		query: [
			'channel_id',
			'conference_ids',
			'sort_start_date',
			'show_admin_logins',
			'show_admin_invitations',
			'show_channel_logs',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List who edited the webinars of a channel, and when. The flags add sign-in attempts, invitations and removals of admins. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'channels.listLogins': {
		method: 'GET',
		path: '/channel_analytics/logins',
		query: ['channel_id', 'from', 'to', 'time_zone', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who signed in to a channel, newest first, and how many different people that were. Sign-ins with a remembered cookie or with single sign-on for one event are not in it. BigMarker returns one page at a time: total_pages says how many there are.',
	},
	'channels.listSubscribers': {
		method: 'GET',
		path: '/channels/{channel_id}/subscribers',
		query: [],
		riskLevel: 'read',
		description: 'List the people who follow a channel.',
	},
	'channels.listBlocked': {
		method: 'GET',
		path: '/channels/block_list/{channel_id}',
		query: ['list_type', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the emails on the block list or the allow list of a channel, 100 to a page. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'channels.createSubchannel': {
		method: 'POST',
		path: '/channels/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a channel under one of yours. The organizer gets control of it. BigMarker does not say if they get an email about it.',
		mails: ['organizer_email'],
		tells: ['channel_id'],
	},
	'channels.deleteSubchannel': {
		method: 'DELETE',
		path: '/channels/{channel_url}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a subchannel. BigMarker does not say what happens to its webinars, so count on losing them. The same address deletes any channel, so the plugin looks first if this one is really under parent_channel_url.',
		empty: true,
	},
	'channels.addSubscriber': {
		method: 'POST',
		path: '/channels/{channel_id}/add_subscriber',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make someone a subscriber of a channel. Subscribers can get the emails of the channel and see what is only for them, so ask the person first.',
		mails: ['email'],
		tells: ['first_name', 'last_name', 'email', 'bmid'],
	},
	'channels.removeSubscriber': {
		method: 'DELETE',
		path: '/channels/{channel_id}/remove_subscriber',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a subscriber off a channel.',
		empty: true,
	},
	'channels.deletePersonData': {
		method: 'DELETE',
		path: '/channels/{channel_url}/delete_member',
		query: ['email'],
		riskLevel: 'destructive',
		description:
			'Delete all registration data of an email address from your channels. Count on it being final.',
		empty: true,
	},
	'channels.addToList': {
		method: 'POST',
		path: '/channels/block_list/{channel_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put emails on the block list or the allow list of a channel. Blocked people cannot register for its webinars. With an allow list, everybody who is not on it cannot either.',
		empty: true,
	},
	'channels.removeFromList': {
		method: 'DELETE',
		path: '/channels/block_list/{channel_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take emails off the block list or the allow list of a channel. On an allow list, those people can then no longer register.',
		empty: true,
	},
	'admins.list': {
		method: 'GET',
		path: '/channel_admins/{channel_url}',
		query: [],
		riskLevel: 'read',
		description: 'List the admins of a channel.',
	},
	'admins.create': {
		method: 'POST',
		path: '/channel_admins',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give someone full admin rights on a channel: they can change and delete its webinars and see all registrations. BigMarker does not say if they get an email about it.',
		mails: ['email'],
		tells: ['admin_id'],
	},
	'admins.update': {
		method: 'PUT',
		path: '/channel_admins/{admin_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, photo, title or bio of an admin. People see them at once on the pages of the channel.',
		tells: ['admin_id'],
	},
	'admins.delete': {
		method: 'DELETE',
		path: '/channel_admins',
		query: [],
		riskLevel: 'destructive',
		description: 'Take the admin rights on a channel from someone.',
		empty: true,
	},
	'conferences.list': {
		method: 'GET',
		path: '/conferences/',
		query: [
			'role',
			'type',
			'query',
			'start_time',
			'end_time',
			'include_series',
			'include_recurring_sessions',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the webinars of all your channels. Only future ones come back unless type says otherwise. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'conferences.get': {
		method: 'GET',
		path: '/conferences/{conference_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one webinar: its times, page, settings, phone access and recording. dial_in_information has the passcode with which anyone can call in. Webhook addresses show their host only.',
		matches: { conference_id: 'id' },
	},
	'conferences.search': {
		method: 'POST',
		path: '/conferences/search',
		query: [],
		riskLevel: 'read',
		description:
			'Find webinars in all your channels by title, time, ID, presenter, kind or tag. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'conferences.listSessions': {
		method: 'GET',
		path: '/conferences/get_associated_sessions/{conference_id}',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the sessions that belong to a webinar. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'conferences.listRecurring': {
		method: 'GET',
		path: '/conferences/recurring/{conference_id}',
		query: ['start_time', 'end_time', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the sessions of a recurring webinar in a time span. Each session has an ID of its own. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'conferences.listCustomFields': {
		method: 'GET',
		path: '/conferences/custom_fields/{conference_id}',
		query: [],
		riskLevel: 'read',
		description:
			'List the fields that people added to the registration form of a webinar. registrations.create takes them by id.',
	},
	'conferences.getIntegrationSettings': {
		method: 'GET',
		path: '/conferences/get_integration_settings/{conference_id}',
		query: ['integration_type'],
		riskLevel: 'read',
		description:
			'Read to which Salesforce campaigns a webinar sends its leads and contacts.',
	},
	'conferences.listPresenterActivity': {
		method: 'GET',
		path: '/conferences/{conference_id}/activity_logs',
		query: [],
		riskLevel: 'read',
		description:
			'List who started and ended a webinar and its recording, and when.',
	},
	'conferences.create': {
		method: 'POST',
		path: '/conferences',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a webinar. A public one is listed for everybody at once. Unless you turn them off, BigMarker emails its presenters, and later everybody who registers: a confirmation, reminders and a request for a review. Everybody can watch the recording unless who_can_watch_recording says otherwise. Read the webinar right afterwards: with auto_invite_all_channel_members BigMarker invites everybody who follows the channel after 24 hours, and that is switched off in BigMarker.',
		tells: ['id'],
	},
	'conferences.update': {
		method: 'PUT',
		path: '/conferences/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a webinar. People see it at once on its page. BigMarker names defaults for fields that are left out, such as a recording that everyone can watch. So the plugin reads the webinar first and sends its privacy, recording access, length, webcast mode and presenter reminders along. Webhooks and the title banner cannot be read, and BigMarker switches off what is left out by default: send every one that should stay in the same call. A webhook address gets names, emails and personal join links. BigMarker has an email for a new date and does not say if this call sends it.',
		matches: { conference_id: 'id' },
		saved: 'conferences.get',
		tells: ['id'],
	},
	'conferences.setWebhooks': {
		method: 'PUT',
		path: '/conferences/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set where BigMarker sends the registrations, attendance and other events of a webinar. That address then gets names, emails and personal join links. BigMarker switches off what is left out by default and does not show what is on, so send every webhook that should stay. Privacy and recording access are read first and sent along. Most kinds need an Enterprise plan.',
		matches: { conference_id: 'id' },
		saved: 'conferences.get',
		tells: ['id'],
	},
	'conferences.cancel': {
		method: 'POST',
		path: '/conferences/{conference_id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel a webinar, or one session of a recurring one. It stays on record, its reminders stop, and people can reopen it in BigMarker. No cancellation email goes out, whatever send_cancellation_email says: people who registered do not hear of it unless you tell them.',
		proof: { status: 'cancelled' },
		matches: { conference_id: 'conference_id' },
		tells: ['conference_id'],
	},
	'conferences.delete': {
		method: 'DELETE',
		path: '/conferences/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a webinar for good, with its registrations, content and settings. BigMarker does not say if registered people get an email about it. conferences.cancel keeps everything.',
		empty: true,
	},
	'conferences.createEntryLink': {
		method: 'POST',
		path: '/conferences/enter',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a personal link that takes someone straight into the room, past the registration. Whoever has the link is that person, and with the role moderator or presenter they can run the webinar. They can get an email when the recording is posted. It works from 15 minutes before the start, or 30 for presenters.',
		mails: ['attendee_email'],
		tells: ['enter_token', 'enter_uri'],
	},
	'files.add': {
		method: 'PUT',
		path: '/conferences/{conference_id}/upload_file',
		query: [],
		riskLevel: 'write',
		description:
			'Load a file into a webinar before it starts, such as slides or a video. BigMarker fetches it from a public address. Attendees see it when a presenter shows it, or by itself with autoplay.',
		tells: ['id'],
	},
	'files.delete': {
		method: 'PUT',
		path: '/conferences/{conference_id}/upload_file/delete_file/{file_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a file that was loaded into a webinar.',
		alternate: '/conferences/{conference_id}/delete_file/{file_id}',
		empty: true,
	},
	'handouts.create': {
		method: 'POST',
		path: '/conferences/{conference_id}/add_handout_with_url',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give the attendees of a webinar a file or a link. They can open it at once in the room, and on the page of the webinar where handouts are shown.',
		tells: ['id'],
	},
	'handouts.list': {
		method: 'GET',
		path: '/conferences/{conference_id}/handouts',
		query: [],
		riskLevel: 'read',
		description: 'List the handouts of a webinar.',
	},
	'handouts.update': {
		method: 'PUT',
		path: '/conferences/{handout_id}/update_handout',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the title, file or link of a handout. Attendees get the new one at once.',
		matches: { handout_id: 'id' },
		tells: ['id'],
	},
	'handouts.delete': {
		method: 'POST',
		path: '/conferences/{handout_id}/delete_handout',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a handout.',
		empty: true,
	},
	'recordings.getStatus': {
		method: 'GET',
		path: '/conferences/{conference_id}/recording',
		query: ['include_speech_transcript'],
		riskLevel: 'read',
		description:
			'See if the recording of a webinar is ready and published. With include_speech_transcript a link to the transcript comes along: it works for 10 minutes, for anyone who has it.',
	},
	'recordings.publish': {
		method: 'GET',
		path: '/conferences/{conference_id}/publish_recording',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish the recording of a webinar. Who can watch it depends on who_can_watch_recording of the webinar, which is everyone unless it was changed. BigMarker has an email for this that goes to everybody who registered. In BigMarker a person chooses who gets it, here nobody is asked: look at the emails of the webinar first.',
		proof: { published_status: 'Your recording is now published.' },
		tells: ['published_status'],
	},
	'recordings.unpublish': {
		method: 'GET',
		path: '/conferences/{conference_id}/unpublish_recording',
		query: [],
		riskLevel: 'destructive',
		description: 'Take the recording of a webinar offline.',
		proof: { published_status: 'Your recording is now unpublished.' },
		tells: ['published_status'],
	},
	'recordings.listViews': {
		method: 'GET',
		path: '/conferences/{conference_id}/recording_views',
		query: [],
		riskLevel: 'read',
		description:
			'List who watched the recording of a webinar and for how many minutes.',
	},
	'series.create': {
		method: 'POST',
		path: '/series',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a series, an event with several sessions. BigMarker does not say if its page is public at once. The reply has the address only: find the ID with conferences.list and include_series.',
		tells: ['series_url'],
	},
	'series.update': {
		method: 'PUT',
		path: '/series',
		query: [],
		riskLevel: 'destructive',
		description: 'Change a series. People see it at once on its page.',
		tells: ['series_url'],
	},
	'series.addSessions': {
		method: 'POST',
		path: '/series/add_sessions',
		query: [],
		riskLevel: 'destructive',
		description: 'Put webinars into a series. They show at once on its page.',
		says: 'succesfully added|successfully added',
		empty: true,
	},
	'series.removeSessions': {
		method: 'DELETE',
		path: '/series',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete sessions from their series. BigMarker answers "Your session has been deleted!" and does not say if the webinar itself stays, so count on losing it.',
		empty: true,
	},
	'registrations.list': {
		method: 'GET',
		path: '/conferences/registrations/{conference_id}',
		query: [
			'page',
			'per_page',
			'start_time',
			'end_time',
			'email',
			'updated_since',
			'include_all_status',
		],
		riskLevel: 'read',
		description:
			'List who registered for a webinar. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'registrations.listWithFields': {
		method: 'GET',
		path: '/conferences/registrations_with_fields/{conference_id}',
		query: [
			'page',
			'per_page',
			'start_time',
			'end_time',
			'email',
			'updated_since',
			'use_api_name',
			'include_all_status',
		],
		riskLevel: 'read',
		description:
			'List who registered for a webinar, newest first, with their answers on the form, status, country and attendance. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. BigMarker returns one page at a time: total_pages says how many there are.',
	},
	'registrations.listCheckedIn': {
		method: 'GET',
		path: '/conferences/checked_in_registrants/{conference_id}',
		query: ['page', 'per_page', 'start_time', 'end_time'],
		riskLevel: 'read',
		description:
			'List who checked in to a webinar in person. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
	},
	'registrations.listForChannel': {
		method: 'GET',
		path: '/conferences/registrations/channel/{channel_url}',
		query: [
			'page',
			'per_page',
			'start_time',
			'end_time',
			'email',
			'use_api_name',
		],
		riskLevel: 'read',
		description:
			'List who registered for any webinar of a channel. The same person comes once for each webinar. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'registrations.listConferences': {
		method: 'GET',
		path: '/channels/{channel_id}/list_registered_conferences',
		query: ['email', 'page'],
		riskLevel: 'read',
		description:
			'List the IDs of the webinars of a channel that an email address is registered for.',
	},
	'registrations.revealJoinLink': {
		method: 'GET',
		path: '/conferences/registrations_with_fields/{conference_id}',
		query: ['email'],
		riskLevel: 'destructive',
		description:
			'Get the personal join link of one person who registered. Whoever has it gets into the webinar as that person, so give it to nobody else. BigMarker emails it to them with the confirmation, unless the webinar has registration_conf_emails turned off.',
		reveals: ['enter_url'],
		tells: ['registrations'],
	},
	'registrations.getStatus': {
		method: 'GET',
		path: '/conferences/{conference_id}/check_registration_status',
		query: ['bmid', 'email'],
		riskLevel: 'read',
		description: 'See if someone is registered for a webinar.',
	},
	'registrations.create': {
		method: 'PUT',
		path: '/conferences/register',
		query: [],
		riskLevel: 'destructive',
		description:
			'Register someone for a webinar. The reply has their personal link into the room. Ask the person first: this skips the consent box of the form. BigMarker emails them a confirmation and reminders, unless those are turned off for the webinar. For someone who is registered already use registrations.createOrUpdate.',
		tells: ['conference_url', 'conference_registration'],
		reveals: ['conference_url', 'assessment_url'],
		form: [
			'id',
			'email',
			'first_name',
			'last_name',
			'custom_fields',
			'utm_bmcr_source',
			'custom_user_id',
			'show_full_data',
			'include_assessment_url',
		],
		mails: ['email'],
	},
	'registrations.createOrUpdate': {
		method: 'POST',
		path: '/conferences/register_or_update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Register someone for a webinar, or change the registration they have. Only the answers you send change. The reply has their personal link into the room. Ask the person first: this skips the consent box of the form. BigMarker emails them a confirmation and reminders, unless those are turned off for the webinar.',
		tells: ['conference_url', 'conference_registration'],
		reveals: ['conference_url', 'assessment_url'],
		form: [
			'id',
			'email',
			'first_name',
			'last_name',
			'custom_fields',
			'utm_bmcr_source',
			'custom_user_id',
			'show_full_data',
			'include_assessment_url',
		],
		mails: ['email'],
	},
	'registrations.delete': {
		method: 'DELETE',
		path: '/conferences/register',
		query: [],
		riskLevel: 'destructive',
		description:
			'Unregister someone from a webinar. Their data is removed from the registrations for good. registrations.cancel keeps it.',
		empty: true,
		form: ['id', 'email'],
	},
	'registrations.cancel': {
		method: 'POST',
		path: '/conferences/cancel_registration',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel the registration of someone. Their data stays, and their link no longer lets them in. BigMarker can email them a cancellation.',
		proof: { registration_status: 'cancelled' },
		form: ['id', 'email'],
		tells: ['registration_id'],
	},
	'registrations.setWaitlistStatus': {
		method: 'PUT',
		path: '/conferences/{conference_id}/waitlist_status',
		query: [],
		riskLevel: 'destructive',
		description:
			'Accept or deny someone on the waitlist. BigMarker emails them about it when that email is on for the webinar. For a recurring webinar give the ID of the session. registrations.listWithFields with include_all_status shows who waits.',
		proof: { waitlist_status: 'args.status' },
		form: ['status', 'bmid', 'email'],
		tells: ['registration_id'],
	},
	'registrations.checkIn': {
		method: 'PUT',
		path: '/conferences/{conference_id}/check_in',
		query: [],
		riskLevel: 'write',
		description:
			'Check someone in to a webinar in person. registrations.undoCheckIn takes it back.',
		fixed: { check_in: true },
		proof: { status: 'checked_in' },
		matches: { 'body.bmid': 'bmid' },
		tells: ['member_email', 'bmid'],
	},
	'registrations.undoCheckIn': {
		method: 'PUT',
		path: '/conferences/{conference_id}/check_in',
		query: [],
		riskLevel: 'write',
		description: 'Take back the check-in of someone.',
		fixed: { check_in: false },
		proof: { status: 'checked_out' },
		matches: { 'body.bmid': 'bmid' },
		tells: ['member_email', 'bmid'],
	},
	'registrationLists.list': {
		method: 'POST',
		path: '/registration_block_list/{conference_id}',
		query: [],
		riskLevel: 'read',
		description:
			'List the emails on the block list or the allow list of a webinar, 500 to a page. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { page: 'current_page' },
		form: ['list_type', 'page', 'per_page'],
	},
	'registrationLists.add': {
		method: 'POST',
		path: '/registration_block_list/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put emails on the block list or the allow list of a webinar. Once the list is on, blocked people cannot register, and with an allow list only the people on it can.',
		form: ['list_type', 'emails'],
		csv: ['emails'],
		tells: ['list'],
	},
	'registrationLists.remove': {
		method: 'DELETE',
		path: '/registration_block_list/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take emails off the block list or the allow list of a webinar. On an allow list, those people can then no longer register.',
		empty: true,
		form: ['list_type', 'emails'],
		csv: ['emails'],
	},
	'registrationLists.enable': {
		method: 'POST',
		path: '/registration_block_list/enable/{conference_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn on the block list or the allow list of a webinar, which turns the other one off. With the allow list on, only people on it can register: an empty one locks everybody out.',
		proves: 'list_type',
		form: ['list_type'],
		tells: ['block_list', 'allow_list'],
	},
	'presenters.create': {
		method: 'POST',
		path: '/presenters',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a presenter to a webinar. They can speak in it, and with can_manage or is_moderator also run it. No email goes to them unless you ask for it.',
		tells: ['presenter_id', 'member_id'],
		fixed: {
			send_presenter_invitation_email_on_create: false,
			schedule_presenter_reminder_email_on_create: false,
			add_to_channel_subscriber_list: false,
		},
		mails: ['presenter_email'],
	},
	'presenters.list': {
		method: 'GET',
		path: '/conferences/{conference_id}/presenters',
		query: [],
		riskLevel: 'read',
		description: 'List the presenters of a webinar.',
	},
	'presenters.listConferences': {
		method: 'GET',
		path: '/presenters/{member_id}/list_conferences',
		query: ['channel_id'],
		riskLevel: 'read',
		description: 'List the webinars of a presenter in a channel.',
	},
	'presenters.update': {
		method: 'PUT',
		path: '/presenters/{presenter_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the profile of a presenter: name, photo, texts, links and where they show. Fields you leave out stay, and an empty text clears one. People see it at once on the page of the webinar. Their rights have presenters.setRights.',
		tells: ['presenter_id', 'member_id'],
	},
	'presenters.setRights': {
		method: 'PUT',
		path: '/presenters/{presenter_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set what a presenter may do: manage or moderate the webinar, share their screen, mute people, start and end it, or download reports. Rights you leave out stay. The allow_to_… rights count only with enable_individual.',
		tells: ['presenter_id', 'member_id'],
	},
	'presenters.delete': {
		method: 'DELETE',
		path: '/presenters/{presenter_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a presenter off a webinar.',
		empty: true,
	},
	'polls.create': {
		method: 'POST',
		path: '/polls',
		query: [],
		riskLevel: 'write',
		description:
			'Create a poll for a webinar. It waits until someone opens it with polls.setState or in the room. polls.update can put it on the landing page.',
		tells: ['id'],
	},
	'polls.update': {
		method: 'PUT',
		path: '/polls',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a poll, or put it on the landing page of the webinar, where everybody can answer it. BigMarker does not say what new choices do to answers that were given.',
		matches: { 'body.poll_id': 'id' },
		tells: ['id'],
	},
	'polls.setState': {
		method: 'PUT',
		path: '/polls',
		query: [],
		riskLevel: 'destructive',
		description:
			'Open, close or reopen polls. Attendees see an open poll at once.',
		accepted: true,
	},
	'polls.delete': {
		method: 'DELETE',
		path: '/polls',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a poll, with the answers it has.',
		empty: true,
	},
	'polls.updateChoice': {
		method: 'PUT',
		path: '/polls/choice/{choice_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the text of an answer of a poll. BigMarker does not say what happens to the votes for it.',
		empty: true,
	},
	'polls.deleteChoice': {
		method: 'DELETE',
		path: '/polls/choice/{choice_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an answer of a poll. BigMarker does not say what happens to the votes for it.',
		empty: true,
	},
	'categories.create': {
		method: 'POST',
		path: '/category',
		query: [],
		riskLevel: 'write',
		description: 'Add a category to a channel.',
		tells: ['category'],
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/category',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a category of a channel. The reference does not say what happens to the webinars in it.',
		empty: true,
	},
	'categories.addConference': {
		method: 'POST',
		path: '/category/add_conference',
		query: [],
		riskLevel: 'write',
		description: 'Put a webinar into a category of its channel.',
		tells: ['category'],
	},
	'categories.removeConference': {
		method: 'DELETE',
		path: '/category/remove_conference',
		query: [],
		riskLevel: 'write',
		description: 'Take a webinar out of a category. The webinar itself stays.',
		empty: true,
	},
	'meetingSpaces.create': {
		method: 'POST',
		path: '/meeting_spaces',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a meeting space, a room that is always open under its own address.',
		tells: ['id'],
	},
	'meetingSpaces.get': {
		method: 'GET',
		path: '/meeting_spaces/{meeting_space_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one meeting space.',
		matches: { meeting_space_id: 'id' },
	},
	'meetingSpaces.update': {
		method: 'PUT',
		path: '/meeting_spaces/{meeting_space_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a meeting space. BigMarker wants the title and url every time: another url breaks the address people have. The plugin reads it first and sends the camera, phone and style settings along, because BigMarker names defaults for them. It does not say if pictures and the owner stay when they are left out.',
		matches: { meeting_space_id: 'id' },
		saved: 'meetingSpaces.get',
		tells: ['id'],
	},
	'automations.list': {
		method: 'GET',
		path: '/automations/{conference_id}',
		query: [],
		riskLevel: 'read',
		description: 'List what an automated webinar does by itself, and when.',
	},
	'automations.createAttendanceMonitor': {
		method: 'POST',
		path: '/conferences/automations/create_monitor',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn the attendance monitor on or off at a set time around the start of a webinar. It asks every attendee to click that they are there. The API has no call to take this back.',
		empty: true,
	},
	'reports.attendees': {
		method: 'GET',
		path: '/conferences/{conference_id}/attendees',
		query: ['show_chat', 'current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who came to a webinar that is over, how long they stayed, and what they asked, answered and downloaded. Durations are in seconds. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
		matches: { current_page: 'current_page' },
	},
	'reports.registrations': {
		method: 'GET',
		path: '/reporting/conferences/registrations/{conference_id}',
		query: ['watched_on_demand', 'attended_live', 'current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the registrations of a webinar with source, country and attendance. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'reports.liveAttendees': {
		method: 'GET',
		path: '/reporting/conferences/live_attendees/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who came live, with their engagement. For live, recurring and evergreen webinars. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'reports.noShows': {
		method: 'GET',
		path: '/reporting/conferences/no_shows/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List who registered and did not come. For live, recurring and evergreen webinars. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'reports.onDemandAttendees': {
		method: 'GET',
		path: '/reporting/conferences/on_demand_attendees/{conference_id}',
		query: [
			'registration_range_start',
			'registration_range_end',
			'certificate_qualification_range_start',
			'certificate_qualification_range_end',
			'current_page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List who watched the recording, with their engagement. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows.',
	},
	'reports.chats': {
		method: 'GET',
		path: '/reporting/conferences/chat_transcript/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the chat messages of a webinar, with the name and email of who wrote them. BigMarker does not say if private messages are among them. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.questions': {
		method: 'GET',
		path: '/reporting/conferences/q_and_a_transcript/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the questions people asked in a webinar, with the answers. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.summary': {
		method: 'GET',
		path: '/reporting/conferences/event_summary/{conference_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many minutes were watched live, and who made the webinar.',
	},
	'reports.enterExitLog': {
		method: 'GET',
		path: '/reporting/conferences/enter_exit_log/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List when each live attendee came in and left. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.presenterEngagement': {
		method: 'GET',
		path: '/reporting/conferences/presenter_engagement/{conference_id}',
		query: [],
		riskLevel: 'read',
		description:
			'List what the presenters did in a webinar: chats, handouts, questions and when they came and left.',
	},
	'reports.attendanceMonitor': {
		method: 'GET',
		path: '/reporting/conferences/attendance_monitor_data/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List when the attendance monitor asked someone, and when they clicked. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.polls': {
		method: 'GET',
		path: '/reporting/conferences/poll_transcript/{conference_id}',
		query: [],
		riskLevel: 'read',
		description: 'List the polls of a webinar with who answered what.',
	},
	'reports.offers': {
		method: 'GET',
		path: '/reporting/conferences/offer_transcript/{conference_id}',
		query: [],
		riskLevel: 'read',
		description: 'List the offers of a webinar with who clicked them.',
	},
	'reports.reactions': {
		method: 'GET',
		path: '/reporting/conferences/audience_reactions/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the emoji people sent during a webinar. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.assessments': {
		method: 'GET',
		path: '/reporting/conferences/assessment_results/{conference_id}',
		query: ['current_page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the results of the assessment of a webinar, with every answer. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'reports.handoutDownloads': {
		method: 'GET',
		path: '/conferences/handout_download_data/{conference_id}',
		query: [],
		riskLevel: 'read',
		description: 'List who downloaded which handout, and how often.',
	},
	'reports.dialIns': {
		method: 'GET',
		path: '/conferences/dial_in_list/{conference_id}',
		query: [],
		riskLevel: 'read',
		description: 'List who called in by phone, and for how long.',
	},
	'reports.survey': {
		method: 'GET',
		path: '/conferences/survey/{conference_id}',
		query: ['created_since'],
		riskLevel: 'read',
		description: 'List the answers to the survey of a webinar.',
	},
	'reports.refresh': {
		method: 'GET',
		path: '/conferences/refresh_analytics_report/{conference_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Have BigMarker work out the analytics of a webinar again. It goes on in the background, so read the reports some minutes later.',
		tells: ['status'],
		proof: { status: 'creating' },
	},
	'emails.getAnalytics': {
		method: 'GET',
		path: '/custom_emails/{custom_email_id}/email_analytics',
		query: [
			'date_start',
			'date_end',
			'action_type',
			'current_page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List who got, opened or clicked an email of a webinar. BigMarker returns one page at a time: total_pages says how many there are.',
		matches: { current_page: 'current_page' },
	},
	'emails.listSuppressed': {
		method: 'GET',
		path: '/custom_emails/{custom_email_id}/suppressions',
		query: [],
		riskLevel: 'read',
		description: 'List the people an email of a webinar did not go to.',
	},
	'emails.getStatistics': {
		method: 'GET',
		path: '/custom_emails/email_statistics_data',
		query: ['conference_id', 'custom_email_id'],
		riskLevel: 'read',
		description:
			'Read the delivery, open and click rates of the emails of a webinar, with the ID of each email.',
	},
} as const satisfies Record<string, Route>;
