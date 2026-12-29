# @corsair-dev/gotomeeting

Schedule GoTo meetings, webinars and training sessions, manage registration and track attendance.

## Install

```bash
pnpm add @corsair-dev/gotomeeting
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `coorganizers.invite` | `gotomeeting.api.coorganizers.invite` | `destructive` | Invite co-organizers and give them access to manage this webinar. |
| `coorganizers.list` | `gotomeeting.api.coorganizers.list` | `read` | Returns the co-organizers for the specified webinar. |
| `coorganizers.remove` | `gotomeeting.api.coorganizers.remove` | `destructive` | Remove the co-organizer and revoke webinar access. |
| `coorganizers.resendInvitation` | `gotomeeting.api.coorganizers.resendInvitation` | `destructive` | Send another invitation email to a co-organizer. |
| `identity.me` | `gotomeeting.api.identity.me` | `read` | Identify the signed-in user. Use id as organizerKey or userKey and select an account from the returned accounts. |
| `meetingReports.groupAttendees` | `gotomeeting.api.meetingReports.groupAttendees` | `read` | Returns all attendees for all meetings within specified date range held by organizers within the specified group. Use a group key from GoTo Admin. |
| `meetingReports.groupHistory` | `gotomeeting.api.meetingReports.groupHistory` | `read` | Get historical meetings for the specified group that started within the specified date/time range. Use a group key from GoTo Admin. |
| `meetingReports.groupUpcoming` | `gotomeeting.api.meetingReports.groupUpcoming` | `read` | Get upcoming meetings for a specified group. Use a group key from GoTo Admin. |
| `meetingReports.organizerAttendees` | `gotomeeting.api.meetingReports.organizerAttendees` | `read` | Lists all attendees for all meetings within a specified date range for a specified organizer. |
| `meetingReports.organizerHistory` | `gotomeeting.api.meetingReports.organizerHistory` | `read` | Get historical meetings for the specified organizer that started within the specified date/time range. |
| `meetingReports.organizerUpcoming` | `gotomeeting.api.meetingReports.organizerUpcoming` | `read` | Get upcoming meetings for a specified organizer. |
| `meetings.attendees` | `gotomeeting.api.meetings.attendees` | `read` | List all attendees for specified meetingId of historical meeting. |
| `meetings.cancel` | `gotomeeting.api.meetings.cancel` | `destructive` | Cancel and delete the meeting. Participants lose access. |
| `meetings.create` | `gotomeeting.api.meetings.create` | `write` | Create a meeting without granting co-organizer access or sending invitations. Returns the meeting ID and join URL. |
| `meetings.createWithCoorganizers` | `gotomeeting.api.meetings.createWithCoorganizers` | `destructive` | Create a meeting and grant the selected co-organizers permission to start it on your behalf. |
| `meetings.get` | `gotomeeting.api.meetings.get` | `read` | Returns the meeting details for the specified meeting. |
| `meetings.getHostUrl` | `gotomeeting.api.meetings.getHostUrl` | `destructive` | Issue a private host URL that starts the meeting without a login. Anyone with this link can host the meeting. |
| `meetings.history` | `gotomeeting.api.meetings.history` | `read` | Get historical meetings for the currently authenticated organizer that started within the specified date/time range. |
| `meetings.historyById` | `gotomeeting.api.meetings.historyById` | `read` | Get past sessions for a meeting ID. Ongoing meetings are excluded and licensed admins can query only their own meetings. |
| `meetings.profile` | `gotomeeting.api.meetings.profile` | `read` | Get a profile meeting using the userKey from identity.me. |
| `meetings.replace` | `gotomeeting.api.meetings.replace` | `destructive` | Replace the meeting definition including time, password requirement and co-organizer access. Include all settings you want to keep. |
| `meetings.upcoming` | `gotomeeting.api.meetings.upcoming` | `read` | Gets upcoming meetings for the current authenticated organizer. |
| `meetingSessions.deleteRecordings` | `gotomeeting.api.meetingSessions.deleteRecordings` | `destructive` | Permanently delete the recordings for a meeting session. Find sessionId in meeting history. |
| `meetingSessions.remove` | `gotomeeting.api.meetingSessions.remove` | `destructive` | Delete a meeting session and its history permanently. Find sessionId in meeting history. |
| `meetingSessions.removeAttendees` | `gotomeeting.api.meetingSessions.removeAttendees` | `destructive` | Permanently remove the attendance records for a session. Find sessionId in meeting history. |
| `panelists.invite` | `gotomeeting.api.panelists.invite` | `destructive` | Invite panelists by email and grant webinar panelist access. |
| `panelists.list` | `gotomeeting.api.panelists.list` | `read` | Retrieves all the panelists for a specific webinar. |
| `panelists.remove` | `gotomeeting.api.panelists.remove` | `destructive` | Remove the panelist and revoke access to the webinar. |
| `panelists.resendInvitation` | `gotomeeting.api.panelists.resendInvitation` | `destructive` | Send another invitation email to the panelist. |
| `recordings.list` | `gotomeeting.api.recordings.list` | `read` | Get all the recording assets associated with online recordings of the webinarKey. |
| `recordings.search` | `gotomeeting.api.recordings.search` | `read` | Search completed recordings for the signed-in organizer. Recordings and transcripts come back as download links. Optional includes adds sharing links or webinar keys. |
| `recordings.searchForAccount` | `gotomeeting.api.recordings.searchForAccount` | `read` | Search recordings across an account with administrator access. |
| `registrants.cancel` | `gotomeeting.api.registrants.cancel` | `destructive` | Cancel the registration and revoke access to the webinar. |
| `registrants.fields` | `gotomeeting.api.registrants.fields` | `read` | Retrieve required, optional registration, and custom questions for a specified webinar. |
| `registrants.get` | `gotomeeting.api.registrants.get` | `read` | Retrieve registration details for a specific registrant. |
| `registrants.list` | `gotomeeting.api.registrants.list` | `read` | Retrieve registration details for all registrants of a specific webinar. |
| `registrants.register` | `gotomeeting.api.registrants.register` | `destructive` | Register an attendee and send confirmation unless the organizer disabled it. resendConfirmation can email a prior registrant again. Check registrants.fields for custom answers. Requires an eligible GoTo Webinar plan. |
| `trainingRecordings.downloadUrl` | `gotomeeting.api.trainingRecordings.downloadUrl` | `read` | Return the private HTTPS recording download URL. The client does not forward credentials to the redirect target. |
| `trainingRecordings.list` | `gotomeeting.api.trainingRecordings.list` | `read` | Retrieves all online recordings for a given training. |
| `trainingRegistrants.cancel` | `gotomeeting.api.trainingRegistrants.cancel` | `destructive` | Cancel this attendee’s registration for the entire training. |
| `trainingRegistrants.get` | `gotomeeting.api.trainingRegistrants.get` | `read` | Retrieve registration details for a specific training registrant. |
| `trainingRegistrants.list` | `gotomeeting.api.trainingRegistrants.list` | `read` | Retrieve registration details for all registrants of a specific training. |
| `trainingRegistrants.register` | `gotomeeting.api.trainingRegistrants.register` | `destructive` | Register an attendee for the whole training. GoTo can send a confirmation email. |
| `trainingReports.attendees` | `gotomeeting.api.trainingReports.attendees` | `read` | Retrieves a list of registrants from a specific completed training session. |
| `trainingReports.polls` | `gotomeeting.api.trainingReports.polls` | `read` | This API retrieves a list of polls associated with a specified training key. |
| `trainingReports.pollSubmissions` | `gotomeeting.api.trainingReports.pollSubmissions` | `read` | This API retrieves detailed submissions data for polls based on training key, session key, questionnaire key, and version. |
| `trainingReports.sessions` | `gotomeeting.api.trainingReports.sessions` | `read` | This call returns all session details over a given date range for a given organizer. |
| `trainingReports.sessionsByTraining` | `gotomeeting.api.trainingReports.sessionsByTraining` | `read` | Retrieves session details for a given training. |
| `trainingReports.surveys` | `gotomeeting.api.trainingReports.surveys` | `read` | This API retrieves a list of surveys associated with a specified training key. |
| `trainingReports.surveySubmissions` | `gotomeeting.api.trainingReports.surveySubmissions` | `read` | This API retrieves detailed submissions data for survey based on training key, session key, questionnaire key, and version. |
| `trainingReports.tests` | `gotomeeting.api.trainingReports.tests` | `read` | This API retrieves a list of tests associated with a specified training key. |
| `trainingReports.testSubmissions` | `gotomeeting.api.trainingReports.testSubmissions` | `read` | This API retrieves detailed submissions data for tests based on training key, session key, questionnaire key, and version. |
| `trainings.cancel` | `gotomeeting.api.trainings.cancel` | `destructive` | Cancel the entire training and its sessions for all registrants. |
| `trainings.create` | `gotomeeting.api.trainings.create` | `destructive` | Schedule a training. Adding other organizers grants them access and can notify them. |
| `trainings.get` | `gotomeeting.api.trainings.get` | `read` | Uses the organizer key and training key to retrieve information on a scheduled training. |
| `trainings.getHostUrl` | `gotomeeting.api.trainings.getHostUrl` | `destructive` | Issue a private host URL that starts training without a login. Anyone with it can host. |
| `trainings.getManageUrl` | `gotomeeting.api.trainings.getManageUrl` | `read` | Retrieves a direct URL to the admin portal for a specific training. |
| `trainings.getStartUrl` | `gotomeeting.api.trainings.getStartUrl` | `read` | Retrieves a URL that can be used to start a training. |
| `trainings.list` | `gotomeeting.api.trainings.list` | `read` | Retrieves all scheduled trainings for a given organizer. |
| `trainings.organizers` | `gotomeeting.api.trainings.organizers` | `read` | Retrieves organizer details for a specific training. |
| `trainings.replaceOrganizers` | `gotomeeting.api.trainings.replaceOrganizers` | `destructive` | Replace the full organizer list on a multi-user account with sharing enabled. The scheduling organizer must stay. Omitted organizers lose access. notifyOrganizers sends an email. |
| `trainings.schedule` | `gotomeeting.api.trainings.schedule` | `write` | Schedule training for the current organizer without inviting others or changing registration settings. |
| `trainings.updateDetails` | `gotomeeting.api.trainings.updateDetails` | `write` | Edit the training name and description. Include the existing description to keep it. |
| `trainings.updateRegistration` | `gotomeeting.api.trainings.updateRegistration` | `destructive` | Change who can register and whether confirmation emails are sent. |
| `trainings.updateTimes` | `gotomeeting.api.trainings.updateTimes` | `destructive` | Replace the session schedule. Supply every session to keep. notifyTrainers and notifyRegistrants send email. |
| `webinarHooks.createSigningKey` | `gotomeeting.api.webinarHooks.createSigningKey` | `destructive` | Create a signing key for your whole GoTo developer application. This can invalidate existing webhook signatures. Needs your own GoTo app, not a one-click connection. Store the returned value securely immediately. |
| `webinarHooks.get` | `gotomeeting.api.webinarHooks.get` | `read` | Get a webhook by webhookKey for the requesting user. |
| `webinarHooks.getSubscription` | `gotomeeting.api.webinarHooks.getSubscription` | `read` | Get a user subscription by userSubscriptionKey for the requesting user. |
| `webinarHooks.list` | `gotomeeting.api.webinarHooks.list` | `read` | Get the list of webhooks by product for the requesting user. |
| `webinarHooks.listSubscriptions` | `gotomeeting.api.webinarHooks.listSubscriptions` | `read` | Get the list of user subscriptions by product for the requesting user. |
| `webinars.attendees` | `gotomeeting.api.webinars.attendees` | `read` | Returns all attendees for all sessions of the specified webinar. |
| `webinars.cancel` | `gotomeeting.api.webinars.cancel` | `destructive` | Cancel a webinar. By default all sessions in the series are deleted. Set deleteAll to false for a single session. sendCancellationEmails emails registrants. |
| `webinars.copy` | `gotomeeting.api.webinars.copy` | `destructive` | Copy a webinar including its session and email settings. This can schedule participant messages. |
| `webinars.create` | `gotomeeting.api.webinars.create` | `destructive` | Schedule a webinar. Email settings can enable confirmation, reminder and follow-up messages. Send times, or for type sequence send recurrenceStart, recurrenceEnd and recurrencePattern instead. |
| `webinars.get` | `gotomeeting.api.webinars.get` | `read` | Retrieve information on a specific webinar. |
| `webinars.getAudio` | `gotomeeting.api.webinars.getAudio` | `read` | Retrieves the audio/conferencing information for a specific webinar. |
| `webinars.getStartUrl` | `gotomeeting.api.webinars.getStartUrl` | `read` | Get a start URL. The organizer must sign in to launch the webinar. |
| `webinars.inSession` | `gotomeeting.api.webinars.inSession` | `read` | Returns all insession webinars for the currently authenticated organizer that are scheduled within the specified date/time range. |
| `webinars.list` | `gotomeeting.api.webinars.list` | `read` | Returns upcoming and past webinars for the currently authenticated organizer that are scheduled within the specified date/time range. |
| `webinars.listForAccount` | `gotomeeting.api.webinars.listForAccount` | `read` | Retrieves the list of webinars for an account within a given date range. |
| `webinars.performance` | `gotomeeting.api.webinars.performance` | `read` | Gets performance details for all sessions of a specific webinar. |
| `webinars.replace` | `gotomeeting.api.webinars.replace` | `destructive` | Replace the entire webinar session, series or sequence. Include all details to retain. notifyParticipants sends email. Acceptance is asynchronous, check webinars.get. |
| `webinars.schedule` | `gotomeeting.api.webinars.schedule` | `write` | Schedule a webinar without configuring email campaigns. Send times, or for type sequence send recurrenceStart, recurrenceEnd and recurrencePattern instead. |
| `webinars.times` | `gotomeeting.api.webinars.times` | `read` | Retrieves the meeting times for a webinar. |
| `webinars.updateAudio` | `gotomeeting.api.webinars.updateAudio` | `destructive` | Change webinar audio access details. notifyParticipants sends an update to participants. |
| `webinarSessions.attendee` | `gotomeeting.api.webinarSessions.attendee` | `read` | Retrieve registration details for a particular attendee of a specific webinar session. |
| `webinarSessions.attendees` | `gotomeeting.api.webinarSessions.attendees` | `read` | Retrieve details for all attendees of a specific webinar session. |
| `webinarSessions.get` | `gotomeeting.api.webinarSessions.get` | `read` | Retrieves attendance details for a specific webinar session that has ended. |
| `webinarSessions.list` | `gotomeeting.api.webinarSessions.list` | `read` | Retrieves details for all past sessions of a specific webinar. |
| `webinarSessions.listForOrganizer` | `gotomeeting.api.webinarSessions.listForOrganizer` | `read` | Retrieve all completed sessions of all the webinars of a given organizer. |
| `webinarSessions.performance` | `gotomeeting.api.webinarSessions.performance` | `read` | Get performance details for a session. |
| `webinarSessions.pollAnswers` | `gotomeeting.api.webinarSessions.pollAnswers` | `read` | Get poll answers from a particular attendee of a specific webinar session. |
| `webinarSessions.polls` | `gotomeeting.api.webinarSessions.polls` | `read` | Retrieve all collated attendee questions and answers for polls from a specific webinar session. |
| `webinarSessions.questions` | `gotomeeting.api.webinarSessions.questions` | `read` | Retrieve questions and answers for a past webinar session. |
| `webinarSessions.questionsByAttendee` | `gotomeeting.api.webinarSessions.questionsByAttendee` | `read` | Get questions asked by an attendee during a webinar session. |
| `webinarSessions.surveyAnswers` | `gotomeeting.api.webinarSessions.surveyAnswers` | `read` | Retrieve survey answers from a particular attendee during a webinar session. |
| `webinarSessions.surveys` | `gotomeeting.api.webinarSessions.surveys` | `read` | Retrieve surveys for a past webinar session. |

## Auth

[Create a GoTo OAuth client](https://developer.goto.com/guides/Get%20Started/02_HOW_createClient/). This is for your own app (oauth_2). Set the exact callback URI, tick the collab: scope, and save the client ID and secret. With managed, people sign in through Corsair Hub and there is no client to create. Call identity.me for the organizer ID and account list. Keep long identifiers as strings.

Signed Webinar events work in a self-hosted SDK with your own GoTo app. They don't reach Corsair Cloud yet, because GoTo checks each callback with a GET request that Cloud's webhook address doesn't answer. Save the application signing key as webhook_signature and use one HTTPS callback per organizer.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gotomeeting

## License

Apache-2.0
