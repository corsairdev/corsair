// Generated with endpoints/operation-types.ts from Circleso's OpenAPI spec:
// one entry per operation in circleso-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { circlesoSchemaEntry } from './openapi-schema';
import { createCirclesoOperation as op } from './operations';

export const circlesoEndpointsNested = {
	accessGroupMembers: {
		add: op('accessGroupMembers.add'),
		get: op('accessGroupMembers.get'),
		list: op('accessGroupMembers.list'),
		remove: op('accessGroupMembers.remove'),
	},
	accessGroups: {
		archive: op('accessGroups.archive'),
		create: op('accessGroups.create'),
		list: op('accessGroups.list'),
		unarchive: op('accessGroups.unarchive'),
		update: op('accessGroups.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
	},
	community: {
		get: op('community.get'),
		update: op('community.update'),
	},
	contactNotes: {
		create: op('contactNotes.create'),
		list: op('contactNotes.list'),
	},
	courseProgress: {
		update: op('courseProgress.update'),
	},
	courseSections: {
		create: op('courseSections.create'),
		delete: op('courseSections.delete'),
		get: op('courseSections.get'),
		list: op('courseSections.list'),
		update: op('courseSections.update'),
	},
	directoryFilterControls: {
		create: op('directoryFilterControls.create'),
		delete: op('directoryFilterControls.delete'),
		get: op('directoryFilterControls.get'),
		list: op('directoryFilterControls.list'),
		update: op('directoryFilterControls.update'),
	},
	directoryFilters: {
		get: op('directoryFilters.get'),
	},
	embeds: {
		create: op('embeds.create'),
		get: op('embeds.get'),
	},
	eventAttendees: {
		create: op('eventAttendees.create'),
		delete: op('eventAttendees.delete'),
		list: op('eventAttendees.list'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		duplicate: op('events.duplicate'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	flaggedContent: {
		approve: op('flaggedContent.approve'),
		create: op('flaggedContent.create'),
		list: op('flaggedContent.list'),
		reject: op('flaggedContent.reject'),
	},
	forms: {
		create: op('forms.create'),
		delete: op('forms.delete'),
		duplicate: op('forms.duplicate'),
		get: op('forms.get'),
		list: op('forms.list'),
		listSubmissions: op('forms.listSubmissions'),
		submit: op('forms.submit'),
		update: op('forms.update'),
	},
	gamification: {
		getLeaderboard: op('gamification.getLeaderboard'),
	},
	imagePosts: {
		create: op('imagePosts.create'),
		delete: op('imagePosts.delete'),
		duplicate: op('imagePosts.duplicate'),
		get: op('imagePosts.get'),
		list: op('imagePosts.list'),
	},
	leads: {
		create: op('leads.create'),
		delete: op('leads.delete'),
	},
	lessons: {
		create: op('lessons.create'),
		delete: op('lessons.delete'),
		get: op('lessons.get'),
		list: op('lessons.list'),
		reorder: op('lessons.reorder'),
		update: op('lessons.update'),
	},
	live: {
		listRooms: op('live.listRooms'),
	},
	locations: {
		search: op('locations.search'),
	},
	memberAccessGroups: {
		list: op('memberAccessGroups.list'),
	},
	memberSpaces: {
		list: op('memberSpaces.list'),
	},
	memberTags: {
		create: op('memberTags.create'),
		delete: op('memberTags.delete'),
		get: op('memberTags.get'),
		list: op('memberTags.list'),
		update: op('memberTags.update'),
	},
	members: {
		ban: op('members.ban'),
		create: op('members.create'),
		deactivate: op('members.deactivate'),
		delete: op('members.delete'),
		get: op('members.get'),
		list: op('members.list'),
		search: op('members.search'),
		update: op('members.update'),
	},
	messages: {
		create: op('messages.create'),
	},
	pageProfileFields: {
		list: op('pageProfileFields.list'),
	},
	postFollowers: {
		remove: op('postFollowers.remove'),
	},
	posts: {
		create: op('posts.create'),
		delete: op('posts.delete'),
		get: op('posts.get'),
		getSummary: op('posts.getSummary'),
		list: op('posts.list'),
		update: op('posts.update'),
	},
	profileFields: {
		archive: op('profileFields.archive'),
		create: op('profileFields.create'),
		delete: op('profileFields.delete'),
		list: op('profileFields.list'),
		unarchive: op('profileFields.unarchive'),
		update: op('profileFields.update'),
	},
	reviews: {
		get: op('reviews.get'),
		getSummary: op('reviews.getSummary'),
		list: op('reviews.list'),
	},
	search: {
		list: op('search.list'),
	},
	segments: {
		create: op('segments.create'),
		delete: op('segments.delete'),
		duplicate: op('segments.duplicate'),
		list: op('segments.list'),
		update: op('segments.update'),
	},
	spaceGroupMembers: {
		add: op('spaceGroupMembers.add'),
		get: op('spaceGroupMembers.get'),
		list: op('spaceGroupMembers.list'),
		remove: op('spaceGroupMembers.remove'),
	},
	spaceGroups: {
		create: op('spaceGroups.create'),
		delete: op('spaceGroups.delete'),
		get: op('spaceGroups.get'),
		list: op('spaceGroups.list'),
		update: op('spaceGroups.update'),
	},
	spaceMembers: {
		add: op('spaceMembers.add'),
		get: op('spaceMembers.get'),
		list: op('spaceMembers.list'),
		remove: op('spaceMembers.remove'),
	},
	spaces: {
		create: op('spaces.create'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		list: op('spaces.list'),
		update: op('spaces.update'),
	},
	taggedMembers: {
		create: op('taggedMembers.create'),
		delete: op('taggedMembers.delete'),
		get: op('taggedMembers.get'),
		list: op('taggedMembers.list'),
	},
	topics: {
		create: op('topics.create'),
		delete: op('topics.delete'),
		get: op('topics.get'),
		list: op('topics.list'),
		update: op('topics.update'),
	},
	workflows: {
		activate: op('workflows.activate'),
		deactivate: op('workflows.deactivate'),
		duplicate: op('workflows.duplicate'),
		get: op('workflows.get'),
		list: op('workflows.list'),
	},
} as const;

export const circlesoEndpointSchemas = {
	'accessGroupMembers.add': circlesoSchemaEntry('accessGroupMembers.add'),
	'accessGroupMembers.get': circlesoSchemaEntry('accessGroupMembers.get'),
	'accessGroupMembers.list': circlesoSchemaEntry('accessGroupMembers.list'),
	'accessGroupMembers.remove': circlesoSchemaEntry('accessGroupMembers.remove'),
	'accessGroups.archive': circlesoSchemaEntry('accessGroups.archive'),
	'accessGroups.create': circlesoSchemaEntry('accessGroups.create'),
	'accessGroups.list': circlesoSchemaEntry('accessGroups.list'),
	'accessGroups.unarchive': circlesoSchemaEntry('accessGroups.unarchive'),
	'accessGroups.update': circlesoSchemaEntry('accessGroups.update'),
	'comments.create': circlesoSchemaEntry('comments.create'),
	'comments.delete': circlesoSchemaEntry('comments.delete'),
	'comments.get': circlesoSchemaEntry('comments.get'),
	'comments.list': circlesoSchemaEntry('comments.list'),
	'community.get': circlesoSchemaEntry('community.get'),
	'community.update': circlesoSchemaEntry('community.update'),
	'contactNotes.create': circlesoSchemaEntry('contactNotes.create'),
	'contactNotes.list': circlesoSchemaEntry('contactNotes.list'),
	'courseProgress.update': circlesoSchemaEntry('courseProgress.update'),
	'courseSections.create': circlesoSchemaEntry('courseSections.create'),
	'courseSections.delete': circlesoSchemaEntry('courseSections.delete'),
	'courseSections.get': circlesoSchemaEntry('courseSections.get'),
	'courseSections.list': circlesoSchemaEntry('courseSections.list'),
	'courseSections.update': circlesoSchemaEntry('courseSections.update'),
	'directoryFilterControls.create': circlesoSchemaEntry(
		'directoryFilterControls.create',
	),
	'directoryFilterControls.delete': circlesoSchemaEntry(
		'directoryFilterControls.delete',
	),
	'directoryFilterControls.get': circlesoSchemaEntry(
		'directoryFilterControls.get',
	),
	'directoryFilterControls.list': circlesoSchemaEntry(
		'directoryFilterControls.list',
	),
	'directoryFilterControls.update': circlesoSchemaEntry(
		'directoryFilterControls.update',
	),
	'directoryFilters.get': circlesoSchemaEntry('directoryFilters.get'),
	'embeds.create': circlesoSchemaEntry('embeds.create'),
	'embeds.get': circlesoSchemaEntry('embeds.get'),
	'eventAttendees.create': circlesoSchemaEntry('eventAttendees.create'),
	'eventAttendees.delete': circlesoSchemaEntry('eventAttendees.delete'),
	'eventAttendees.list': circlesoSchemaEntry('eventAttendees.list'),
	'events.create': circlesoSchemaEntry('events.create'),
	'events.delete': circlesoSchemaEntry('events.delete'),
	'events.duplicate': circlesoSchemaEntry('events.duplicate'),
	'events.get': circlesoSchemaEntry('events.get'),
	'events.list': circlesoSchemaEntry('events.list'),
	'events.update': circlesoSchemaEntry('events.update'),
	'flaggedContent.approve': circlesoSchemaEntry('flaggedContent.approve'),
	'flaggedContent.create': circlesoSchemaEntry('flaggedContent.create'),
	'flaggedContent.list': circlesoSchemaEntry('flaggedContent.list'),
	'flaggedContent.reject': circlesoSchemaEntry('flaggedContent.reject'),
	'forms.create': circlesoSchemaEntry('forms.create'),
	'forms.delete': circlesoSchemaEntry('forms.delete'),
	'forms.duplicate': circlesoSchemaEntry('forms.duplicate'),
	'forms.get': circlesoSchemaEntry('forms.get'),
	'forms.list': circlesoSchemaEntry('forms.list'),
	'forms.listSubmissions': circlesoSchemaEntry('forms.listSubmissions'),
	'forms.submit': circlesoSchemaEntry('forms.submit'),
	'forms.update': circlesoSchemaEntry('forms.update'),
	'gamification.getLeaderboard': circlesoSchemaEntry(
		'gamification.getLeaderboard',
	),
	'imagePosts.create': circlesoSchemaEntry('imagePosts.create'),
	'imagePosts.delete': circlesoSchemaEntry('imagePosts.delete'),
	'imagePosts.duplicate': circlesoSchemaEntry('imagePosts.duplicate'),
	'imagePosts.get': circlesoSchemaEntry('imagePosts.get'),
	'imagePosts.list': circlesoSchemaEntry('imagePosts.list'),
	'leads.create': circlesoSchemaEntry('leads.create'),
	'leads.delete': circlesoSchemaEntry('leads.delete'),
	'lessons.create': circlesoSchemaEntry('lessons.create'),
	'lessons.delete': circlesoSchemaEntry('lessons.delete'),
	'lessons.get': circlesoSchemaEntry('lessons.get'),
	'lessons.list': circlesoSchemaEntry('lessons.list'),
	'lessons.reorder': circlesoSchemaEntry('lessons.reorder'),
	'lessons.update': circlesoSchemaEntry('lessons.update'),
	'live.listRooms': circlesoSchemaEntry('live.listRooms'),
	'locations.search': circlesoSchemaEntry('locations.search'),
	'memberAccessGroups.list': circlesoSchemaEntry('memberAccessGroups.list'),
	'memberSpaces.list': circlesoSchemaEntry('memberSpaces.list'),
	'memberTags.create': circlesoSchemaEntry('memberTags.create'),
	'memberTags.delete': circlesoSchemaEntry('memberTags.delete'),
	'memberTags.get': circlesoSchemaEntry('memberTags.get'),
	'memberTags.list': circlesoSchemaEntry('memberTags.list'),
	'memberTags.update': circlesoSchemaEntry('memberTags.update'),
	'members.ban': circlesoSchemaEntry('members.ban'),
	'members.create': circlesoSchemaEntry('members.create'),
	'members.deactivate': circlesoSchemaEntry('members.deactivate'),
	'members.delete': circlesoSchemaEntry('members.delete'),
	'members.get': circlesoSchemaEntry('members.get'),
	'members.list': circlesoSchemaEntry('members.list'),
	'members.search': circlesoSchemaEntry('members.search'),
	'members.update': circlesoSchemaEntry('members.update'),
	'messages.create': circlesoSchemaEntry('messages.create'),
	'pageProfileFields.list': circlesoSchemaEntry('pageProfileFields.list'),
	'postFollowers.remove': circlesoSchemaEntry('postFollowers.remove'),
	'posts.create': circlesoSchemaEntry('posts.create'),
	'posts.delete': circlesoSchemaEntry('posts.delete'),
	'posts.get': circlesoSchemaEntry('posts.get'),
	'posts.getSummary': circlesoSchemaEntry('posts.getSummary'),
	'posts.list': circlesoSchemaEntry('posts.list'),
	'posts.update': circlesoSchemaEntry('posts.update'),
	'profileFields.archive': circlesoSchemaEntry('profileFields.archive'),
	'profileFields.create': circlesoSchemaEntry('profileFields.create'),
	'profileFields.delete': circlesoSchemaEntry('profileFields.delete'),
	'profileFields.list': circlesoSchemaEntry('profileFields.list'),
	'profileFields.unarchive': circlesoSchemaEntry('profileFields.unarchive'),
	'profileFields.update': circlesoSchemaEntry('profileFields.update'),
	'reviews.get': circlesoSchemaEntry('reviews.get'),
	'reviews.getSummary': circlesoSchemaEntry('reviews.getSummary'),
	'reviews.list': circlesoSchemaEntry('reviews.list'),
	'search.list': circlesoSchemaEntry('search.list'),
	'segments.create': circlesoSchemaEntry('segments.create'),
	'segments.delete': circlesoSchemaEntry('segments.delete'),
	'segments.duplicate': circlesoSchemaEntry('segments.duplicate'),
	'segments.list': circlesoSchemaEntry('segments.list'),
	'segments.update': circlesoSchemaEntry('segments.update'),
	'spaceGroupMembers.add': circlesoSchemaEntry('spaceGroupMembers.add'),
	'spaceGroupMembers.get': circlesoSchemaEntry('spaceGroupMembers.get'),
	'spaceGroupMembers.list': circlesoSchemaEntry('spaceGroupMembers.list'),
	'spaceGroupMembers.remove': circlesoSchemaEntry('spaceGroupMembers.remove'),
	'spaceGroups.create': circlesoSchemaEntry('spaceGroups.create'),
	'spaceGroups.delete': circlesoSchemaEntry('spaceGroups.delete'),
	'spaceGroups.get': circlesoSchemaEntry('spaceGroups.get'),
	'spaceGroups.list': circlesoSchemaEntry('spaceGroups.list'),
	'spaceGroups.update': circlesoSchemaEntry('spaceGroups.update'),
	'spaceMembers.add': circlesoSchemaEntry('spaceMembers.add'),
	'spaceMembers.get': circlesoSchemaEntry('spaceMembers.get'),
	'spaceMembers.list': circlesoSchemaEntry('spaceMembers.list'),
	'spaceMembers.remove': circlesoSchemaEntry('spaceMembers.remove'),
	'spaces.create': circlesoSchemaEntry('spaces.create'),
	'spaces.delete': circlesoSchemaEntry('spaces.delete'),
	'spaces.get': circlesoSchemaEntry('spaces.get'),
	'spaces.list': circlesoSchemaEntry('spaces.list'),
	'spaces.update': circlesoSchemaEntry('spaces.update'),
	'taggedMembers.create': circlesoSchemaEntry('taggedMembers.create'),
	'taggedMembers.delete': circlesoSchemaEntry('taggedMembers.delete'),
	'taggedMembers.get': circlesoSchemaEntry('taggedMembers.get'),
	'taggedMembers.list': circlesoSchemaEntry('taggedMembers.list'),
	'topics.create': circlesoSchemaEntry('topics.create'),
	'topics.delete': circlesoSchemaEntry('topics.delete'),
	'topics.get': circlesoSchemaEntry('topics.get'),
	'topics.list': circlesoSchemaEntry('topics.list'),
	'topics.update': circlesoSchemaEntry('topics.update'),
	'workflows.activate': circlesoSchemaEntry('workflows.activate'),
	'workflows.deactivate': circlesoSchemaEntry('workflows.deactivate'),
	'workflows.duplicate': circlesoSchemaEntry('workflows.duplicate'),
	'workflows.get': circlesoSchemaEntry('workflows.get'),
	'workflows.list': circlesoSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof circlesoEndpointsNested>;

export const circlesoEndpointMeta = {
	'accessGroupMembers.add': {
		riskLevel: 'destructive',
		description:
			'Adds an existing community member, identified by email or community_member_id, to an active access group. The email and community_member_id must belong to a member of this community. Provide exactly one of community_member_id or email.',
	},
	'accessGroupMembers.get': {
		riskLevel: 'read',
		description:
			"Look up an Access Group membership by email, including the member's name and email for the requesting admin.",
	},
	'accessGroupMembers.list': {
		riskLevel: 'read',
		description:
			"List Community Members in an Access Group, including each member's name and email for the requesting admin.",
	},
	'accessGroupMembers.remove': {
		riskLevel: 'destructive',
		description:
			'Removes a community member, identified by email or community_member_id, from an active access group they belong to. Provide exactly one of community_member_id or email.',
	},
	'accessGroups.archive': {
		riskLevel: 'destructive',
		description:
			'Archives an access group; the record is kept and can be restored by unarchiving it. Archiving is rejected while the group is still used by a paywall, invitation link, form, onboarding or community setting, or is linked to newsletter posts. After archiving, access granted through the group is revoked from its members asynchronously.',
	},
	'accessGroups.create': {
		riskLevel: 'destructive',
		description:
			'Creates an active access group in the community with a name and an optional description. The name must be unique within the community.',
	},
	'accessGroups.list': {
		riskLevel: 'read',
		description:
			"Lists the community's access groups as a paginated list. Returns only active groups unless status is set to archived or all, and can be filtered by IDs or a case-insensitive partial name match.",
	},
	'accessGroups.unarchive': {
		riskLevel: 'destructive',
		description:
			'Restores an archived access group by setting its status back to active.',
	},
	'accessGroups.update': {
		riskLevel: 'destructive',
		description:
			'Updates the name and/or description of an access group. It does not change which spaces and space groups the group grants.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			"Creates a comment on a post, or a reply when parent_comment_id is given. The comment is authored by the API token's user unless user_email or user_id names another member. Its author is added to the post's space if not already a member. Notifications for the new comment are skipped unless skip_notifications is false.",
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a comment by ID. Replies to the comment are deleted with it.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Returns a single comment by ID, including its replies, author, post and space.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Lists comments in the community, newest first, optionally filtered by post or space. Results are paginated.',
	},
	'community.get': {
		riskLevel: 'read',
		description:
			'Gets the community the API token belongs to, including its general, access, landing page, branding and digest settings and its community_setting feature toggles.',
	},
	'community.update': {
		riskLevel: 'destructive',
		description:
			'Updates the community the API token belongs to. The required community object holds general, access, landing page, branding and digest settings; the optional community_setting object holds feature toggles. Only the fields sent are changed.',
	},
	'contactNotes.create': {
		riskLevel: 'destructive',
		description: 'Adds an internal note to a contact in the community.',
	},
	'contactNotes.list': {
		riskLevel: 'read',
		description:
			'Lists the notes admins have added to a contact, newest first.',
	},
	'courseProgress.update': {
		riskLevel: 'destructive',
		description:
			"Marks a course lesson as completed or incomplete for a member of the lesson's course space, identified by email.",
	},
	'courseSections.create': {
		riskLevel: 'destructive',
		description:
			'Creates a section in a course space. The section is added at the end of the course and starts with no lessons. Returns 422 if space_id identifies an accessible non-course space or name is blank. Unavailable spaces return 404.',
	},
	'courseSections.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes a course section together with all of its lessons, and removes it from the course's section order.",
	},
	'courseSections.get': {
		riskLevel: 'read',
		description:
			"Gets a single section from one of the community's course spaces by ID.",
	},
	'courseSections.list': {
		riskLevel: 'read',
		description:
			"Lists sections across the community's course spaces as a paginated list, oldest first by default. Can be filtered by course space.",
	},
	'courseSections.update': {
		riskLevel: 'destructive',
		description: 'Renames a course section.',
	},
	'directoryFilterControls.create': {
		riskLevel: 'destructive',
		description:
			'Creates one saved filter customisation for the member directory or a member space. Use this to hide a default filter, or use key "profile_field" with profile_field_id to show a profile field as a filter. Omit space_id for the member directory.',
	},
	'directoryFilterControls.delete': {
		riskLevel: 'destructive',
		description: 'Deletes one member filter kit control.',
	},
	'directoryFilterControls.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single member directory or member space filter customisation by ID.',
	},
	'directoryFilterControls.list': {
		riskLevel: 'read',
		description:
			"Lists a community's saved filter customisations, including whether each filter is enabled and the member directory, member space, or profile field it applies to. Results are ordered by sort key.",
	},
	'directoryFilterControls.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing member directory or member space filter customisation.',
	},
	'directoryFilters.get': {
		riskLevel: 'read',
		description:
			'Returns the resolved runtime filter configuration members currently see, including defaults and saved customizations.',
	},
	'embeds.create': {
		riskLevel: 'destructive',
		description:
			'Creates an embed from a URL and returns the embed data with an sgid.',
	},
	'embeds.get': {
		riskLevel: 'read',
		description: 'Retrieves an embed by its sgid.',
	},
	'eventAttendees.create': {
		riskLevel: 'destructive',
		description:
			"Invites a community member, identified by email, to an event and adds them to the event's space if needed. The member is RSVPed directly when the event auto-RSVPs invited attendees; otherwise their status is invited and an invitation email is sent if the event is published. The optional rsvp_status describes a confirmed attendee's resulting RSVP state. A successful request can return only a neutral message when an existing checkout is not confirmed; success does not complete payment or guarantee an RSVP.",
	},
	'eventAttendees.delete': {
		riskLevel: 'destructive',
		description:
			"Removes a member's RSVP from an event by setting their RSVP status to no. The member is identified by email and the attendee record is kept.",
	},
	'eventAttendees.list': {
		riskLevel: 'read',
		description:
			'By default, lists confirmed Going RSVPs, including hosts, without attendance fields. To list people who joined a live event: `/api/admin/v2/event_attendees?event_id=4482&filter[live_attendance]=attended` The filter automatically includes `live_attendance_available` (a top-level boolean) and `live_attendance` (the status on each record). `include_live_attendance=true` includes the same fields for all eligible people, including people who did not join. Attendance statuses: - `attended`: joined the live event. - `no_show`: Going or invited, but did not join. - `didnt_attend`: RSVPed no and did not join. Attendance results include confirmed participants and cohosts, including identifiable guests. Hosts are excluded; Live Room events include participants only. Attendance becomes available after a live session ends and no others are preparing, running or finishing. Updates may take time to appear. When unavailable, an unfiltered request returns `live_attendance_available=false` and null attendance statuses. A filtered request returns an empty paginated response with `live_attendance_available=false`.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description:
			'Creates a named draft or published event in an event-type space. space_id must be provided both at the top level and inside the event object; the top-level value determines the space. An authorized non-event space returns 400; missing or other-community spaces return 404.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an event by ID, along with its attendees and comments. space_id must be the space the event belongs to.',
	},
	'events.duplicate': {
		riskLevel: 'destructive',
		description:
			"Duplicates an event as a new draft in the event space given by event.space_id, which must belong to the same community. The path space_id is the source event's space. The copy keeps the source event's body, cover image and settings, resets the ticket type to free, and starts one hour from now if the source event has already started.",
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Gets an event by ID, including its schedule, location, RSVP and notification settings, and its space.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Lists published events in the community, newest first by default. Filter by space_id, or by a date range (send both filter_date[start_date] and filter_date[end_date]) that matches events starting or ending within it. Results are paginated.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description:
			'Updates an event by ID. The top-level space_id must be the space the event currently belongs to. Only the fields sent are changed. For a recurring event, set event_type to recurring and recurring_setting_attributes.edit_mode to update more than this occurrence.',
	},
	'flaggedContent.approve': {
		riskLevel: 'destructive',
		description:
			"Approves a moderation report as the API token's user. Every report on the same content (a post, comment, chat message or connection) is set to approved, including reports that were already decided. If the content was held for approval, it becomes visible to members and its new-post notifications are sent. Approving a report that is already approved changes nothing and returns it.",
	},
	'flaggedContent.create': {
		riskLevel: 'destructive',
		description:
			"Reports a post, comment, connection or chat message for moderation as the API token's user, with a reason category and explanation. Depending on the community's moderation settings, the reported content may also be flagged for admin approval.",
	},
	'flaggedContent.list': {
		riskLevel: 'read',
		description:
			"Lists moderation reports for content in the community, most recently updated first, optionally filtered by review status (inbox for reports not yet reviewed). Reports with reported_reason_type automatically_flagged_for_approval are content held by the community's moderation settings; the others were reported by members. Results are paginated.",
	},
	'flaggedContent.reject': {
		riskLevel: 'destructive',
		description:
			"Rejects a moderation report as the API token's user. Every report on the same content (a post, comment, chat message or connection) is set to rejected, including reports that were already decided, and the content is removed from the community. Rejecting a report that is already rejected changes nothing and returns it.",
	},
	'forms.create': {
		riskLevel: 'destructive',
		description:
			'Creates a draft form in the current community, even if it has no forms yet. Only a nonblank name is required; there are no optional creation inputs. Uses the same default settings and elements as UI creation: title, subtitle, name field, required email field, and submit button. Returns the new form with its ID and elements. Use the existing update operation to change settings or elements.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a form along with its elements and submissions.',
	},
	'forms.duplicate': {
		riskLevel: 'destructive',
		description:
			'Creates a copy of a form and its elements as a new draft form, named after the original with " (copy)" appended. Returns the new form.',
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			"Returns a form by ID with its settings, styles, submission count and element tree. Element IDs from this response are needed to update the form's elements and to submit answers.",
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			"Lists the community's forms, newest first, optionally filtered by a case-insensitive partial match on name. Elements are not included; fetch a single form to get its elements. Results are paginated.",
	},
	'forms.listSubmissions': {
		riskLevel: 'read',
		description:
			'Lists the submissions of a form, each with its creation time and the label and value of each form field. Results are paginated.',
	},
	'forms.submit': {
		riskLevel: 'destructive',
		description:
			"Submits answers to a published form. If submission_on_behalf_of matches a community member's email, the submission is recorded for that member. Otherwise, a supplied contact email field is used to find or create a contact. If neither identifies a contact, the submission is stored without a contact. Draft forms are rejected with a 422 response. Invalid answers are rejected with a message identifying the field element ID and validation reason; unknown element IDs are also rejected. Only visible field elements accept answers. Field validation error_details include element_id (the ID supplied in elements) and elementable_id (the field definition ID).",
	},
	'forms.update': {
		riskLevel: 'destructive',
		description:
			"Updates a form's settings and styles, and its elements when a non-empty elements list is sent. Unspecified settings remain unchanged, except that sending a non-empty elements list also publishes a draft form.",
	},
	'gamification.getLeaderboard': {
		riskLevel: 'read',
		description:
			"Returns the community's gamification leaderboard: up to 10 active members ranked by points, for all time or the last 7 or 30 days. Requires gamification to be enabled for the community.",
	},
	'imagePosts.create': {
		riskLevel: 'destructive',
		description:
			'Creates an image post (a gallery of one or more images with an optional caption) in an image space. Each image is referenced by the signed_id of a file uploaded through a direct upload. The post is published by default. Invalid or expired image signed_ids, files that have not been uploaded, empty galleries, non-positive image dimensions and non-image spaces return a client validation error without creating a post. Image reference and missing-upload errors identify the zero-based index in gallery_attributes.images_attributes. Upload each file to direct_upload.url before creating the post.',
	},
	'imagePosts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an image post from an image space. The post is soft-deleted and unpinned if it was the pinned post.',
	},
	'imagePosts.duplicate': {
		riskLevel: 'destructive',
		description:
			'Creates a copy of an image post in the same image space, with the same author, images, caption and settings, and any of its topics that are still assigned to the space. Notifications for the copy are not sent unless post.send_notifications is true.',
	},
	'imagePosts.get': {
		riskLevel: 'read',
		description:
			'Returns a single image post from an image space, including its gallery images.',
	},
	'imagePosts.list': {
		riskLevel: 'read',
		description:
			'Lists the active image posts in an image space. Results are paginated.',
	},
	'leads.create': {
		riskLevel: 'destructive',
		description:
			"Creates a non-member contact (also called a lead) in the community from an email address. A non-member contact appears in the community's audience and can be reached by email marketing, but has no login and no access to the community. The email must not already belong to a member or to an existing non-member contact in this community - both cases return a 422.",
	},
	'leads.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes a non-member contact (also called a lead) from the community's audience. This is a soft delete: the contact is removed from the audience and no longer appears in listings, but is retained and is restored automatically if the same contact is re-added. It only removes non-member contacts: pass the numeric id of a non-member contact in this community. An id that belongs to a full community member (or to a contact in another community) returns a 404 and deletes nothing.",
	},
	'lessons.create': {
		riskLevel: 'destructive',
		description:
			'Creates a lesson in a course section. section_id is required. Use rich_text_body instead of body_html for rich text content.',
	},
	'lessons.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes a course lesson, including members' completion records for it.",
	},
	'lessons.get': {
		riskLevel: 'read',
		description:
			"Gets a single lesson from one of the community's course spaces by ID.",
	},
	'lessons.list': {
		riskLevel: 'read',
		description:
			"Lists lessons across the community's course spaces as a paginated list, oldest first by default. Can be filtered by course space, section and status.",
	},
	'lessons.reorder': {
		riskLevel: 'destructive',
		description:
			"Reorders a course's sections and lessons, and moves lessons between sections. The new_order array must contain every course section in its final order, with every lesson listed under its destination section in its final order.",
	},
	'lessons.update': {
		riskLevel: 'destructive',
		description:
			'Updates a course lesson. Use rich_text_body instead of body_html for rich text content.',
	},
	'live.listRooms': {
		riskLevel: 'read',
		description: 'Returns a paginated list of live rooms for the community.',
	},
	'locations.search': {
		riskLevel: 'read',
		description:
			"Resolves a free-text location query into geocoded candidates via Mapbox. Read-only lookup used to resolve a place before setting a location profile field (pass a result's source and source_id as the field value when updating a community member) or filtering contacts by geo_location.",
	},
	'memberAccessGroups.list': {
		riskLevel: 'read',
		description:
			"List Access Groups a Community Member belongs to, including each group's saved description (null if unset).",
	},
	'memberSpaces.list': {
		riskLevel: 'read',
		description:
			'Lists the spaces a community member belongs to, as a paginated list. Identify the member by community_member_id or user_email; when neither is given, returns the spaces of the member who owns the API token.',
	},
	'memberTags.create': {
		riskLevel: 'destructive',
		description:
			'Creates a member tag in the community. Tags are labels admins apply to members to organize and segment them.',
	},
	'memberTags.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a member tag and removes it from every member who has it.',
	},
	'memberTags.get': {
		riskLevel: 'read',
		description:
			'Gets a single member tag by ID, including its appearance and display settings.',
	},
	'memberTags.list': {
		riskLevel: 'read',
		description:
			"Lists the community's member tags as a paginated list, oldest first by default. Can be filtered by a case-insensitive partial name match and by is_public.",
	},
	'memberTags.update': {
		riskLevel: 'destructive',
		description:
			'Updates the name, appearance or visibility of a member tag. Only the fields provided are changed. It does not add or remove the tag on members.',
	},
	'members.ban': {
		riskLevel: 'destructive',
		description:
			"Ban a community member and delete all associated records including posts, comments, likes, and chat messages. This action also bans the member's IP addresses and email.",
	},
	'members.create': {
		riskLevel: 'destructive',
		description:
			'Creates a community member with the given email. Avatar requires using the direct_upload flow first (upload to presigned URL, then use signed_id and url). Removing a member from the community does not delete their Circle account, so creating the same email again re-adds the existing account. If the email already belongs to a member of this community, no new member is created and the response is still 201: the existing member is updated with every field supplied (name, headline, avatar, is_flagged, preferences and community_member_profile_fields), overwriting their current values, and is added to any given spaces, space groups and member tags. To add an existing member to spaces or tags without changing their details, send only email and those IDs.',
	},
	'members.deactivate': {
		riskLevel: 'destructive',
		description:
			'Removes a member from the community by deactivating (soft-deleting) their membership after canceling their running paywall subscriptions. Their posts and comments are kept, their Circle account is not deleted, and adding the same email again restores the membership. This is not a permanent delete; permanently deleting a member and their content is a separate operation.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a community member and all associated records including posts, comments, likes, and chat messages. This action permanently removes the member from the community.',
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Gets a single community member by ID.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"Lists the community's members as a paginated list. Returns active members by default; use status to include invited members who have not completed profile setup, and member_tag_ids to filter by member tags.",
	},
	'members.search': {
		riskLevel: 'read',
		description:
			'Finds a single community member by exact email address, including invited members who have not completed profile setup.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			"Updates a community member's profile, avatar, profile fields, moderation flag and preferences, and adds them to the given spaces, space groups and member tags. Existing space memberships and tags are not removed.",
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Sends a chat message from the authenticated community member. Provide user_email for a direct message, user_emails for a group chat, or chat_room_uuid to post in an existing chat room. Set parent_message_id to reply in a thread.',
	},
	'pageProfileFields.list': {
		riskLevel: 'read',
		description:
			"Lists every active profile field placed on the page, including fields hidden from members. Each record's pages holds only this page's entry: visible says whether members see the field on the page, and position is its order among the visible fields or among the hidden fields.",
	},
	'postFollowers.remove': {
		riskLevel: 'destructive',
		description:
			'Unfollows a post on behalf of a community member. Unfollowing again for a member who already unfollowed the post still succeeds; the request fails only if the member never followed it.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a basic post in a basic-type space. Use tiptap_body instead of body_html for rich text content.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a basic post by ID from its space and unpins it if it was the pinned post. The post is soft deleted and related cleanup runs in the background.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Returns a single basic post by ID, including its content, status, settings and engagement counts.',
	},
	'posts.getSummary': {
		riskLevel: 'read',
		description: 'Retrieve AI-generated summary for a specific post.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'Lists basic posts in the community, optionally filtered by space, space group, status or a search on the post name. Only published posts are returned unless status is given (use all for every status). Results are paginated.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			"Updates a basic post by ID. Only the fields provided are changed; tiptap_body replaces the content only for posts that already use the Tiptap editor, and topics replaces the post's current topics.",
	},
	'profileFields.archive': {
		riskLevel: 'destructive',
		description:
			'Archives an active profile field, removing it from the default (active) profile field list. Archived fields can be restored, and only archived fields can be deleted.',
	},
	'profileFields.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new custom profile field for the community. Every part of the field is stated explicitly: `pages_attributes` lists the pages the field appears on and whether it is visible on each, `choices_attributes` lists the options for a select or checkbox field in the order given by `sort_key`, and `number_options_attributes` configures a number field. Nothing is derived — what you send is what is stored. To hide a field everywhere, send every page with `visible: false`.',
	},
	'profileFields.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes an archived custom profile field. The field must be archived first — deleting an active field returns a 404 telling you to archive it. Archiving is reversible; this is not. Deletion cascades: the field's pages, choices and number options go with it, along with every member's stored value for the field. There is no undo and no confirmation step.",
	},
	'profileFields.list': {
		riskLevel: 'read',
		description:
			"Lists the community's profile fields as a paginated list. Returns active fields by default, or archived fields when archived is 'true', and can be filtered by a case-insensitive partial label match.",
	},
	'profileFields.unarchive': {
		riskLevel: 'destructive',
		description:
			'Restores an archived profile field in this community to active.',
	},
	'profileFields.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing custom profile field. Only the attributes sent are changed; anything omitted is left as it is. Nested records are addressed by `id`: send `pages_attributes` with a page id to change its visibility, and `choices_attributes` with a choice id to rename or reorder that option. Omit the id to add a new choice, or send `_destroy: true` to remove one — removing a choice also removes every member's selection of it. `field_type` cannot be changed once the field exists.",
	},
	'reviews.get': {
		riskLevel: 'read',
		description: 'Retrieves a single community review by id.',
	},
	'reviews.getSummary': {
		riskLevel: 'read',
		description:
			"Returns the community's precomputed review totals: review count, average rating, and the rating distribution.",
	},
	'reviews.list': {
		riskLevel: 'read',
		description: "Lists the community's reviews.",
	},
	'search.list': {
		riskLevel: 'read',
		description:
			'Searches the community by keyword across members, spaces, posts, comments, lessons and events. The type parameter picks what to search (general searches members and spaces), and filters narrow the results. Results are paginated and include highlighted matches.',
	},
	'segments.create': {
		riskLevel: 'destructive',
		description: 'Creates a community segment.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes a community segment. Deletion is blocked when the segment is referenced in another audience's filters or a bot's member filters.",
	},
	'segments.duplicate': {
		riskLevel: 'destructive',
		description:
			'Creates a copy of a community segment with the same rules under the given title. The authenticated community member becomes the author of the copy.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			"Lists the segments shown on the community's Segments page, newest first, optionally filtered by a case-insensitive partial match on title. Audiences built inside broadcasts or workflows are not included. Results are paginated.",
	},
	'segments.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing community segment.',
	},
	'spaceGroupMembers.add': {
		riskLevel: 'destructive',
		description:
			'Adds a community member, identified by email, to a space group and to every space in the group. If they are already in the group, nothing changes.',
	},
	'spaceGroupMembers.get': {
		riskLevel: 'read',
		description:
			'Returns the space group membership of a user, identified by email, in a space group.',
	},
	'spaceGroupMembers.list': {
		riskLevel: 'read',
		description:
			'List Space Group Members. This operation is scoped to the community connected by the Admin API v2 token.',
	},
	'spaceGroupMembers.remove': {
		riskLevel: 'destructive',
		description:
			'Removes a user, identified by email, from a space group and from every space in the group. They stay a member of the community.',
	},
	'spaceGroups.create': {
		riskLevel: 'destructive',
		description:
			"Creates a space group, the sidebar section that spaces are organized under. The community member who owns the API token is added as its first member. To add a space to the group, pass this group's ID as space_group_id when creating the space.",
	},
	'spaceGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a space group by ID together with every space in it. The group and its spaces are soft-deleted right away, and their content is soft-deleted in a background job.',
	},
	'spaceGroups.get': {
		riskLevel: 'read',
		description: 'Returns a single space group by ID with its settings.',
	},
	'spaceGroups.list': {
		riskLevel: 'read',
		description:
			'Lists the space groups in the community, newest first, optionally filtered by name. Results are paginated.',
	},
	'spaceGroups.update': {
		riskLevel: 'destructive',
		description:
			"Updates the name, slug and settings of a space group by ID. A non-empty moderator_community_member_ids list replaces the group's current moderators; omitted or empty lists leave moderators unchanged. Only the fields sent are changed.",
	},
	'spaceMembers.add': {
		riskLevel: 'destructive',
		description:
			'Adds a person to a space by email. The email must belong to an existing Circle user; if that user is not yet a member of the community, they are also added to the community and emailed about it. If the space group adds members on space join, the person is added to the space group too. Adding an existing space member also returns success.',
	},
	'spaceMembers.get': {
		riskLevel: 'read',
		description:
			'Returns the space membership of a user, identified by email, in a space.',
	},
	'spaceMembers.list': {
		riskLevel: 'read',
		description:
			'Lists the members of a space, optionally filtered by status. Results are paginated.',
	},
	'spaceMembers.remove': {
		riskLevel: 'destructive',
		description:
			'Removes a community member, identified by email, from a space. They stay a member of the community.',
	},
	'spaces.create': {
		riskLevel: 'destructive',
		description:
			'Creates a space. space_type defaults to "basic" if not provided. Use course_setting for course-type spaces. Access levels are controlled via is_private and is_hidden_from_non_members.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a space by ID. The space is soft-deleted right away and its content is soft-deleted in a background job.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description:
			'Returns a single space by ID, including its settings, space group, topics and post IDs.',
	},
	'spaces.list': {
		riskLevel: 'read',
		description: 'Lists the spaces in the community. Results are paginated.',
	},
	'spaces.update': {
		riskLevel: 'destructive',
		description:
			"Updates the settings of a space by ID. Only the fields sent are changed; space_type cannot be changed. Sending topics replaces the space's topics, and is_draft can only be set to false, to publish a course space.",
	},
	'taggedMembers.create': {
		riskLevel: 'destructive',
		description:
			'Applies a member tag to the community member with the given email. If the member already has the tag, the existing assignment is kept.',
	},
	'taggedMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a member tag from the community member with the given email. Only the tag assignment is deleted; the member tag itself is kept.',
	},
	'taggedMembers.get': {
		riskLevel: 'read',
		description:
			'Gets a single tagged member record, the assignment of a member tag to a community member, by its ID.',
	},
	'taggedMembers.list': {
		riskLevel: 'read',
		description:
			'Lists member tag assignments in the community, newest first, as a paginated list. Each record links a member tag to a community member. Can be filtered by member tag IDs.',
	},
	'topics.create': {
		riskLevel: 'destructive',
		description:
			'Creates a topic, a label members can add to posts, and optionally assigns it to spaces.',
	},
	'topics.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a topic by ID. The topic is removed from its posts and spaces in background jobs.',
	},
	'topics.get': {
		riskLevel: 'read',
		description: 'Returns a single topic by ID.',
	},
	'topics.list': {
		riskLevel: 'read',
		description:
			'Lists the topics in the community, optionally filtered by name and sorted. Results are paginated.',
	},
	'topics.update': {
		riskLevel: 'destructive',
		description:
			'Updates a topic by ID. Omit space_ids or send null to keep existing assignments. Supply an array to replace them. An empty array removes all assignments. Every space ID must belong to this community.',
	},
	'workflows.activate': {
		riskLevel: 'destructive',
		description:
			'Activates an automation (dynamic) workflow, setting its status to active so it starts running automatically. Only automation workflows can be activated: run a bulk action workflow immediately with run_workflow_now, and start a scheduled workflow from the workflow editor. Activation is immediate and enforces plan limits and eligibility (a valid trigger and at least one action); it is not gated behind a confirmation step.',
	},
	'workflows.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates an active automation (dynamic) workflow, setting its status to inactive so it stops running automatically. Only automation workflows can be deactivated — bulk action and scheduled workflows cannot. The workflow must currently be active. Deactivation is immediate and is not gated behind a confirmation step.',
	},
	'workflows.duplicate': {
		riskLevel: 'destructive',
		description:
			"Duplicate (clone) an existing workflow. The copy is created in draft status and includes all of the original's triggers, actions and schedule configuration. No workflow run is triggered by the duplication. Returns the new workflow together with a URL to open it in Settings.",
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Gets a single workflow by its UUID, including its trigger and all action steps in execution order. Each action carries a 1-indexed `list_position` for placement decisions; the raw `position` can have gaps.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			"Lists the community's automations/workflows, newest first, paginated. Each record is a lean summary (id, name, status, type); it omits the trigger/actions graph and any URL - fetch a single workflow to get the full graph. Filters are optional and combine with AND. `status` semantics (note the omit-vs-all difference): - omit -> all workflows, INCLUDING archived - `all` -> all workflows EXCEPT archived - `archived` -> only archived workflows - `draft` / `active` / `inactive` -> only workflows with that status.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof circlesoEndpointsNested>;
