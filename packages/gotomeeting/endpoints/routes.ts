export const routes = {
	'identity.me': {
		method: 'GET',
		path: '/identity/v1/Users/me',
		query: [],
		description:
			'Identify the signed-in user. Use id as organizerKey or userKey and select an account from the returned accounts.',
		riskLevel: 'read',
	},
	'meetingReports.organizerAttendees': {
		method: 'GET',
		path: '/G2M/rest/organizers/{organizerKey}/attendees',
		query: ['startDate', 'endDate'],
		description:
			'Lists all attendees for all meetings within a specified date range for a specified organizer.',
		riskLevel: 'read',
	},
	'meetingReports.organizerHistory': {
		method: 'GET',
		path: '/G2M/rest/organizers/{organizerKey}/historicalMeetings',
		query: ['startDate', 'endDate'],
		description:
			'Get historical meetings for the specified organizer that started within the specified date/time range.',
		riskLevel: 'read',
	},
	'meetingReports.organizerUpcoming': {
		method: 'GET',
		path: '/G2M/rest/organizers/{organizerKey}/upcomingMeetings',
		query: [],
		description: 'Get upcoming meetings for a specified organizer.',
		riskLevel: 'read',
	},
	'meetingSessions.remove': {
		method: 'DELETE',
		path: '/G2M/rest/organizers/{organizerKey}/sessions/{sessionId}',
		query: [],
		description:
			'Delete a meeting session and its history permanently. Find sessionId in meeting history.',
		riskLevel: 'destructive',
	},
	'meetingSessions.removeAttendees': {
		method: 'DELETE',
		path: '/G2M/rest/organizers/{organizerKey}/sessions/{sessionId}/attendees',
		query: [],
		description:
			'Permanently remove the attendance records for a session. Find sessionId in meeting history.',
		riskLevel: 'destructive',
	},
	'meetingSessions.deleteRecordings': {
		method: 'DELETE',
		path: '/G2M/rest/organizers/{organizerKey}/sessions/{sessionId}/recordings',
		query: [],
		description:
			'Permanently delete the recordings for a meeting session. Find sessionId in meeting history.',
		riskLevel: 'destructive',
	},
	'meetingReports.groupAttendees': {
		method: 'GET',
		path: '/G2M/rest/groups/{groupKey}/attendees',
		query: ['startDate', 'endDate'],
		description:
			'Returns all attendees for all meetings within specified date range held by organizers within the specified group. Use a group key from GoTo Admin.',
		riskLevel: 'read',
	},
	'meetingReports.groupHistory': {
		method: 'GET',
		path: '/G2M/rest/groups/{groupKey}/historicalMeetings',
		query: ['startDate', 'endDate'],
		description:
			'Get historical meetings for the specified group that started within the specified date/time range. Use a group key from GoTo Admin.',
		riskLevel: 'read',
	},
	'meetingReports.groupUpcoming': {
		method: 'GET',
		path: '/G2M/rest/groups/{groupKey}/upcomingMeetings',
		query: [],
		description:
			'Get upcoming meetings for a specified group. Use a group key from GoTo Admin.',
		riskLevel: 'read',
	},
	'meetings.history': {
		method: 'GET',
		path: '/G2M/rest/historicalMeetings',
		query: ['startDate', 'endDate'],
		description:
			'Get historical meetings for the currently authenticated organizer that started within the specified date/time range.',
		riskLevel: 'read',
	},
	'meetings.historyById': {
		method: 'GET',
		path: '/G2M/rest/meetings/{meetingId}/historicalMeetings',
		query: ['startDate', 'endDate', 'firstResult', 'maxResults'],
		description:
			'Get past sessions for a meeting ID. Ongoing meetings are excluded and licensed admins can query only their own meetings.',
		riskLevel: 'read',
	},
	'meetings.upcoming': {
		method: 'GET',
		path: '/G2M/rest/upcomingMeetings',
		query: [],
		description:
			'Gets upcoming meetings for the current authenticated organizer.',
		riskLevel: 'read',
	},
	'meetings.create': {
		method: 'POST',
		path: '/G2M/rest/meetings',
		query: [],
		description:
			'Create a meeting without granting co-organizer access or sending invitations. Returns the meeting ID and join URL.',
		riskLevel: 'write',
	},
	'meetings.createWithCoorganizers': {
		method: 'POST',
		path: '/G2M/rest/meetings',
		query: [],
		description:
			'Create a meeting and grant the selected co-organizers permission to start it on your behalf.',
		riskLevel: 'destructive',
	},
	'meetings.get': {
		method: 'GET',
		path: '/G2M/rest/meetings/{meetingId}',
		query: [],
		description: 'Returns the meeting details for the specified meeting.',
		riskLevel: 'read',
	},
	'meetings.cancel': {
		method: 'DELETE',
		path: '/G2M/rest/meetings/{meetingId}',
		query: [],
		description: 'Cancel and delete the meeting. Participants lose access.',
		riskLevel: 'destructive',
	},
	'meetings.replace': {
		method: 'PUT',
		path: '/G2M/rest/meetings/{meetingId}',
		query: [],
		description:
			'Replace the meeting definition including time, password requirement and co-organizer access. Include all settings you want to keep.',
		riskLevel: 'destructive',
	},
	'meetings.getHostUrl': {
		method: 'GET',
		path: '/G2M/rest/meetings/{meetingId}/start',
		query: [],
		description:
			'Issue a private host URL that starts the meeting without a login. Anyone with this link can host the meeting.',
		riskLevel: 'destructive',
	},
	'meetings.attendees': {
		method: 'GET',
		path: '/G2M/rest/meetings/{meetingId}/attendees',
		query: [],
		description:
			'List all attendees for specified meetingId of historical meeting.',
		riskLevel: 'read',
	},
	'meetings.profile': {
		method: 'GET',
		path: '/G2M/rest/meeting-room/v1/profiles',
		query: ['userKey'],
		description: 'Get a profile meeting using the userKey from identity.me.',
		riskLevel: 'read',
	},
	'webinars.listForAccount': {
		method: 'GET',
		path: '/G2W/rest/v2/accounts/{accountKey}/webinars',
		query: ['fromTime', 'toTime', 'page', 'size'],
		description:
			'Retrieves the list of webinars for an account within a given date range.',
		riskLevel: 'read',
	},
	'webinarSessions.listForOrganizer': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/sessions',
		query: ['fromTime', 'toTime', 'page', 'size'],
		description:
			'Retrieve all completed sessions of all the webinars of a given organizer.',
		riskLevel: 'read',
	},
	'webinars.list': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars',
		query: ['fromTime', 'toTime', 'page', 'size'],
		description:
			'Returns upcoming and past webinars for the currently authenticated organizer that are scheduled within the specified date/time range.',
		riskLevel: 'read',
	},
	'webinars.create': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars',
		query: [],
		description:
			'Schedule a webinar. Email settings can enable confirmation, reminder and follow-up messages. Send times, or for type sequence send recurrenceStart, recurrenceEnd and recurrencePattern instead.',
		riskLevel: 'destructive',
	},
	'webinars.schedule': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars',
		query: [],
		description:
			'Schedule a webinar without configuring email campaigns. Send times, or for type sequence send recurrenceStart, recurrenceEnd and recurrencePattern instead.',
		riskLevel: 'write',
	},
	'webinars.inSession': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/insessionWebinars',
		query: ['fromTime', 'toTime'],
		description:
			'Returns all insession webinars for the currently authenticated organizer that are scheduled within the specified date/time range.',
		riskLevel: 'read',
	},
	'webinars.get': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}',
		query: [],
		description: 'Retrieve information on a specific webinar.',
		riskLevel: 'read',
	},
	'webinars.replace': {
		method: 'PUT',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}',
		query: ['notifyParticipants'],
		description:
			'Replace the entire webinar session, series or sequence. Include all details to retain. notifyParticipants sends email. Acceptance is asynchronous, check webinars.get.',
		riskLevel: 'destructive',
	},
	'webinars.cancel': {
		method: 'DELETE',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}',
		query: ['sendCancellationEmails', 'deleteAll'],
		description:
			'Cancel a webinar. By default all sessions in the series are deleted. Set deleteAll to false for a single session. sendCancellationEmails emails registrants.',
		riskLevel: 'destructive',
	},
	'webinars.attendees': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/attendees',
		query: ['page', 'size'],
		description:
			'Returns all attendees for all sessions of the specified webinar.',
		riskLevel: 'read',
	},
	'coorganizers.list': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/coorganizers',
		query: [],
		description: 'Returns the co-organizers for the specified webinar.',
		riskLevel: 'read',
	},
	'coorganizers.invite': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/coorganizers',
		query: [],
		description:
			'Invite co-organizers and give them access to manage this webinar.',
		riskLevel: 'destructive',
	},
	'coorganizers.remove': {
		method: 'DELETE',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/coorganizers/{coorganizerKey}',
		query: ['external'],
		description: 'Remove the co-organizer and revoke webinar access.',
		riskLevel: 'destructive',
	},
	'coorganizers.resendInvitation': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/coorganizers/{coorganizerKey}/resendInvitation',
		query: ['external'],
		description: 'Send another invitation email to a co-organizer.',
		riskLevel: 'destructive',
	},
	'webinars.times': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/meetingtimes',
		query: [],
		description: 'Retrieves the meeting times for a webinar.',
		riskLevel: 'read',
	},
	'panelists.list': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/panelists',
		query: [],
		description: 'Retrieves all the panelists for a specific webinar.',
		riskLevel: 'read',
	},
	'panelists.invite': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/panelists',
		query: [],
		description: 'Invite panelists by email and grant webinar panelist access.',
		riskLevel: 'destructive',
	},
	'webinars.getAudio': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/audio',
		query: [],
		description:
			'Retrieves the audio/conferencing information for a specific webinar.',
		riskLevel: 'read',
	},
	'webinars.updateAudio': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/audio',
		query: ['notifyParticipants'],
		description:
			'Change webinar audio access details. notifyParticipants sends an update to participants.',
		riskLevel: 'destructive',
	},
	'webinars.performance': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/performance',
		query: [],
		description:
			'Gets performance details for all sessions of a specific webinar.',
		riskLevel: 'read',
	},
	'webinars.getStartUrl': {
		method: 'GET',
		path: '/G2W/rest/v2/webinars/{webinarKey}/startUrl',
		query: [],
		description:
			'Get a start URL. The organizer must sign in to launch the webinar.',
		riskLevel: 'read',
	},
	'webinars.copy': {
		method: 'PUT',
		path: '/G2W/rest/v2/webinars/{webinarKey}/copy',
		query: [],
		description:
			'Copy a webinar including its session and email settings. This can schedule participant messages.',
		riskLevel: 'destructive',
	},
	'registrants.register': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/registrants',
		query: ['resendConfirmation'],
		description:
			'Register an attendee and send confirmation unless the organizer disabled it. resendConfirmation can email a prior registrant again. Check registrants.fields for custom answers. Requires an eligible GoTo Webinar plan.',
		riskLevel: 'destructive',
	},
	'registrants.list': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/registrants',
		query: ['page', 'limit'],
		description:
			'Retrieve registration details for all registrants of a specific webinar.',
		riskLevel: 'read',
	},
	'registrants.cancel': {
		method: 'DELETE',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/registrants/{registrantKey}',
		query: [],
		description: 'Cancel the registration and revoke access to the webinar.',
		riskLevel: 'destructive',
	},
	'registrants.get': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/registrants/{registrantKey}',
		query: [],
		description: 'Retrieve registration details for a specific registrant.',
		riskLevel: 'read',
	},
	'registrants.fields': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/registrants/fields',
		query: [],
		description:
			'Retrieve required, optional registration, and custom questions for a specified webinar.',
		riskLevel: 'read',
	},
	'webinarSessions.list': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions',
		query: ['page', 'size'],
		description:
			'Retrieves details for all past sessions of a specific webinar.',
		riskLevel: 'read',
	},
	'webinarSessions.get': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}',
		query: [],
		description:
			'Retrieves attendance details for a specific webinar session that has ended.',
		riskLevel: 'read',
	},
	'webinarSessions.attendees': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/attendees',
		query: [],
		description:
			'Retrieve details for all attendees of a specific webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.attendee': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/attendees/{registrantKey}',
		query: [],
		description:
			'Retrieve registration details for a particular attendee of a specific webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.pollAnswers': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/attendees/{registrantKey}/polls',
		query: [],
		description:
			'Get poll answers from a particular attendee of a specific webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.questionsByAttendee': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/attendees/{registrantKey}/questions',
		query: [],
		description: 'Get questions asked by an attendee during a webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.surveyAnswers': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/attendees/{registrantKey}/surveys',
		query: [],
		description:
			'Retrieve survey answers from a particular attendee during a webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.performance': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/performance',
		query: [],
		description: 'Get performance details for a session.',
		riskLevel: 'read',
	},
	'webinarSessions.polls': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/polls',
		query: [],
		description:
			'Retrieve all collated attendee questions and answers for polls from a specific webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.questions': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/questions',
		query: [],
		description: 'Retrieve questions and answers for a past webinar session.',
		riskLevel: 'read',
	},
	'webinarSessions.surveys': {
		method: 'GET',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/sessions/{sessionKey}/surveys',
		query: [],
		description: 'Retrieve surveys for a past webinar session.',
		riskLevel: 'read',
	},
	'panelists.resendInvitation': {
		method: 'POST',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/panelists/{panelistKey}/resendInvitation',
		query: [],
		description: 'Send another invitation email to the panelist.',
		riskLevel: 'destructive',
	},
	'panelists.remove': {
		method: 'DELETE',
		path: '/G2W/rest/v2/organizers/{organizerKey}/webinars/{webinarKey}/panelists/{panelistKey}',
		query: [],
		description: 'Remove the panelist and revoke access to the webinar.',
		riskLevel: 'destructive',
	},
	'recordings.search': {
		method: 'POST',
		path: '/G2W/rest/v2/recordingassets/search',
		query: ['page', 'size', 'includes'],
		description:
			'Search completed recordings for the signed-in organizer. Recordings and transcripts come back as download links. Optional includes adds sharing links or webinar keys.',
		riskLevel: 'read',
	},
	'recordings.searchForAccount': {
		method: 'POST',
		path: '/G2W/rest/v2/accounts/{accountKey}/recordingassets/search',
		query: ['page', 'size', 'includes'],
		description:
			'Search recordings across an account with administrator access.',
		riskLevel: 'read',
	},
	'recordings.list': {
		method: 'GET',
		path: '/G2W/rest/v2/webinars/{webinarKey}/recordingAssets',
		query: ['page', 'limit'],
		description:
			'Get all the recording assets associated with online recordings of the webinarKey.',
		riskLevel: 'read',
	},
	'webinarHooks.createSigningKey': {
		method: 'POST',
		path: '/G2W/rest/v2/webhooks/secretkey',
		query: [],
		description:
			'Create a signing key for your whole GoTo developer application. This can invalidate existing webhook signatures. Needs your own GoTo app, not a one-click connection. Store the returned value securely immediately.',
		riskLevel: 'destructive',
	},
	'webinarHooks.list': {
		method: 'GET',
		path: '/G2W/rest/v2/webhooks',
		query: ['product'],
		description: 'Get the list of webhooks by product for the requesting user.',
		riskLevel: 'read',
	},
	'webinarHooks.get': {
		method: 'GET',
		path: '/G2W/rest/v2/webhooks/{webhookKey}',
		query: [],
		description: 'Get a webhook by webhookKey for the requesting user.',
		riskLevel: 'read',
	},
	'webinarHooks.listSubscriptions': {
		method: 'GET',
		path: '/G2W/rest/v2/userSubscriptions',
		query: ['product'],
		description:
			'Get the list of user subscriptions by product for the requesting user.',
		riskLevel: 'read',
	},
	'webinarHooks.getSubscription': {
		method: 'GET',
		path: '/G2W/rest/v2/userSubscriptions/{userSubscriptionsKey}',
		query: [],
		description:
			'Get a user subscription by userSubscriptionKey for the requesting user.',
		riskLevel: 'read',
	},
	'trainings.create': {
		method: 'POST',
		path: '/G2T/rest/organizers/{organizerKey}/trainings',
		query: [],
		description:
			'Schedule a training. Adding other organizers grants them access and can notify them.',
		riskLevel: 'destructive',
	},
	'trainings.schedule': {
		method: 'POST',
		path: '/G2T/rest/organizers/{organizerKey}/trainings',
		query: [],
		description:
			'Schedule training for the current organizer without inviting others or changing registration settings.',
		riskLevel: 'write',
	},
	'trainings.list': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings',
		query: [],
		description: 'Retrieves all scheduled trainings for a given organizer.',
		riskLevel: 'read',
	},
	'trainings.get': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}',
		query: [],
		description:
			'Uses the organizer key and training key to retrieve information on a scheduled training.',
		riskLevel: 'read',
	},
	'trainings.cancel': {
		method: 'DELETE',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}',
		query: [],
		description:
			'Cancel the entire training and its sessions for all registrants.',
		riskLevel: 'destructive',
	},
	'trainings.getManageUrl': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/manageUrl',
		query: [],
		description:
			'Retrieves a direct URL to the admin portal for a specific training.',
		riskLevel: 'read',
	},
	'trainings.updateDetails': {
		method: 'PUT',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/nameDescription',
		query: [],
		description:
			'Edit the training name and description. Include the existing description to keep it.',
		riskLevel: 'write',
	},
	'trainings.organizers': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/organizers',
		query: [],
		description: 'Retrieves organizer details for a specific training.',
		riskLevel: 'read',
	},
	'trainings.replaceOrganizers': {
		method: 'PUT',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/organizers',
		query: [],
		description:
			'Replace the full organizer list on a multi-user account with sharing enabled. The scheduling organizer must stay. Omitted organizers lose access. notifyOrganizers sends an email.',
		riskLevel: 'destructive',
	},
	'trainingRecordings.list': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/recordings',
		query: [],
		description: 'Retrieves all online recordings for a given training.',
		riskLevel: 'read',
	},
	'trainingRecordings.downloadUrl': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/recordings/{recordingId}',
		query: [],
		description:
			'Return the private HTTPS recording download URL. The client does not forward credentials to the redirect target.',
		riskLevel: 'read',
	},
	'trainingRegistrants.register': {
		method: 'POST',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/registrants',
		query: [],
		description:
			'Register an attendee for the whole training. GoTo can send a confirmation email.',
		riskLevel: 'destructive',
	},
	'trainingRegistrants.list': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/registrants',
		query: [],
		description:
			'Retrieve registration details for all registrants of a specific training.',
		riskLevel: 'read',
	},
	'trainingRegistrants.get': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/registrants/{registrantKey}',
		query: [],
		description:
			'Retrieve registration details for a specific training registrant.',
		riskLevel: 'read',
	},
	'trainingRegistrants.cancel': {
		method: 'DELETE',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/registrants/{registrantKey}',
		query: [],
		description: 'Cancel this attendee’s registration for the entire training.',
		riskLevel: 'destructive',
	},
	'trainings.updateRegistration': {
		method: 'PUT',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/registrationSettings',
		query: [],
		description:
			'Change who can register and whether confirmation emails are sent.',
		riskLevel: 'destructive',
	},
	'trainings.getStartUrl': {
		method: 'GET',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/startUrl',
		query: [],
		description: 'Retrieves a URL that can be used to start a training.',
		riskLevel: 'read',
	},
	'trainings.getHostUrl': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/start',
		query: [],
		description:
			'Issue a private host URL that starts training without a login. Anyone with it can host.',
		riskLevel: 'destructive',
	},
	'trainings.updateTimes': {
		method: 'PUT',
		path: '/G2T/rest/organizers/{organizerKey}/trainings/{trainingKey}/times',
		query: [],
		description:
			'Replace the session schedule. Supply every session to keep. notifyTrainers and notifyRegistrants send email.',
		riskLevel: 'destructive',
	},
	'trainingReports.sessions': {
		method: 'POST',
		path: '/G2T/rest/reports/organizers/{organizerKey}/sessions',
		query: [],
		description:
			'This call returns all session details over a given date range for a given organizer.',
		riskLevel: 'read',
	},
	'trainingReports.attendees': {
		method: 'GET',
		path: '/G2T/rest/reports/organizers/{organizerKey}/sessions/{sessionKey}/attendees',
		query: [],
		description:
			'Retrieves a list of registrants from a specific completed training session.',
		riskLevel: 'read',
	},
	'trainingReports.sessionsByTraining': {
		method: 'GET',
		path: '/G2T/rest/reports/organizers/{organizerKey}/trainings/{trainingKey}',
		query: [],
		description: 'Retrieves session details for a given training.',
		riskLevel: 'read',
	},
	'trainingReports.tests': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/tests',
		query: ['sessionKey', 'page', 'size', 'sort'],
		description:
			'This API retrieves a list of tests associated with a specified training key.',
		riskLevel: 'read',
	},
	'trainingReports.polls': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/polls',
		query: ['sessionKey', 'page', 'size', 'sort'],
		description:
			'This API retrieves a list of polls associated with a specified training key.',
		riskLevel: 'read',
	},
	'trainingReports.surveys': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/surveys',
		query: ['sessionKey', 'page', 'size', 'sort'],
		description:
			'This API retrieves a list of surveys associated with a specified training key.',
		riskLevel: 'read',
	},
	'trainingReports.testSubmissions': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/tests/submissions',
		query: [
			'sessionKey',
			'questionnaireKey',
			'questionnaireVersion',
			'page',
			'size',
			'sort',
		],
		description:
			'This API retrieves detailed submissions data for tests based on training key, session key, questionnaire key, and version.',
		riskLevel: 'read',
	},
	'trainingReports.pollSubmissions': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/polls/submissions',
		query: [
			'sessionKey',
			'questionnaireKey',
			'questionnaireVersion',
			'page',
			'size',
			'sort',
		],
		description:
			'This API retrieves detailed submissions data for polls based on training key, session key, questionnaire key, and version.',
		riskLevel: 'read',
	},
	'trainingReports.surveySubmissions': {
		method: 'GET',
		path: '/G2T/rest/trainings/{trainingKey}/surveys/submissions',
		query: [
			'sessionKey',
			'questionnaireKey',
			'questionnaireVersion',
			'page',
			'size',
			'sort',
		],
		description:
			'This API retrieves detailed submissions data for survey based on training key, session key, questionnaire key, and version.',
		riskLevel: 'read',
	},
} as const;
