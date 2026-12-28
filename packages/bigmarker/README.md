# @corsair-dev/bigmarker

BigMarker plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/bigmarker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `admins.create` | `bigmarker.api.admins.create` | `destructive` | Give someone full admin rights on a channel: they can change and delete its webinars and see all registrations. BigMarker does not say if they get an email about it. |
| `admins.delete` | `bigmarker.api.admins.delete` | `destructive` | Take the admin rights on a channel from someone. |
| `admins.list` | `bigmarker.api.admins.list` | `read` | List the admins of a channel. |
| `admins.update` | `bigmarker.api.admins.update` | `write` | Change the name, photo, title or bio of an admin. People see them at once on the pages of the channel. |
| `automations.createAttendanceMonitor` | `bigmarker.api.automations.createAttendanceMonitor` | `destructive` | Turn the attendance monitor on or off at a set time around the start of a webinar. It asks every attendee to click that they are there. The API has no call to take this back. |
| `automations.list` | `bigmarker.api.automations.list` | `read` | List what an automated webinar does by itself, and when. |
| `categories.addConference` | `bigmarker.api.categories.addConference` | `write` | Put a webinar into a category of its channel. |
| `categories.create` | `bigmarker.api.categories.create` | `write` | Add a category to a channel. |
| `categories.delete` | `bigmarker.api.categories.delete` | `destructive` | Delete a category of a channel. The reference does not say what happens to the webinars in it. |
| `categories.removeConference` | `bigmarker.api.categories.removeConference` | `write` | Take a webinar out of a category. The webinar itself stays. |
| `channels.addSubscriber` | `bigmarker.api.channels.addSubscriber` | `destructive` | Make someone a subscriber of a channel. Subscribers can get the emails of the channel and see what is only for them, so ask the person first. |
| `channels.addToList` | `bigmarker.api.channels.addToList` | `destructive` | Put emails on the block list or the allow list of a channel. Blocked people cannot register for its webinars. With an allow list, everybody who is not on it cannot either. |
| `channels.createSubchannel` | `bigmarker.api.channels.createSubchannel` | `destructive` | Create a channel under one of yours. The organizer gets control of it. BigMarker does not say if they get an email about it. |
| `channels.deletePersonData` | `bigmarker.api.channels.deletePersonData` | `destructive` | Delete all registration data of an email address from your channels. Count on it being final. |
| `channels.deleteSubchannel` | `bigmarker.api.channels.deleteSubchannel` | `destructive` | Delete a subchannel. BigMarker does not say what happens to its webinars, so count on losing them. The same address deletes any channel, so the plugin looks first if this one is really under parent_channel_url. |
| `channels.get` | `bigmarker.api.channels.get` | `read` | Read one channel. |
| `channels.list` | `bigmarker.api.channels.list` | `read` | List your channels. |
| `channels.listAuditLogs` | `bigmarker.api.channels.listAuditLogs` | `read` | List who edited the webinars of a channel, and when. The flags add sign-in attempts, invitations and removals of admins. BigMarker returns one page at a time: total_pages says how many there are. |
| `channels.listBlocked` | `bigmarker.api.channels.listBlocked` | `read` | List the emails on the block list or the allow list of a channel, 100 to a page. BigMarker returns one page at a time: total_pages says how many there are. |
| `channels.listConferences` | `bigmarker.api.channels.listConferences` | `read` | List the webinars of a channel. Only future ones come back unless timing says otherwise. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `channels.listLogins` | `bigmarker.api.channels.listLogins` | `read` | List who signed in to a channel, newest first, and how many different people that were. Sign-ins with a remembered cookie or with single sign-on for one event are not in it. BigMarker returns one page at a time: total_pages says how many there are. |
| `channels.listStats` | `bigmarker.api.channels.listStats` | `read` | List the webinars of a channel with how many people registered, came live and watched the recording. Only future ones come back unless timing says otherwise. BigMarker returns one page at a time: total_pages says how many there are. |
| `channels.listSubchannels` | `bigmarker.api.channels.listSubchannels` | `read` | List the channels under a channel. |
| `channels.listSubscribers` | `bigmarker.api.channels.listSubscribers` | `read` | List the people who follow a channel. |
| `channels.removeFromList` | `bigmarker.api.channels.removeFromList` | `destructive` | Take emails off the block list or the allow list of a channel. On an allow list, those people can then no longer register. |
| `channels.removeSubscriber` | `bigmarker.api.channels.removeSubscriber` | `destructive` | Take a subscriber off a channel. |
| `conferences.cancel` | `bigmarker.api.conferences.cancel` | `destructive` | Cancel a webinar, or one session of a recurring one. It stays on record, its reminders stop, and people can reopen it in BigMarker. No cancellation email goes out, whatever send_cancellation_email says: people who registered do not hear of it unless you tell them. |
| `conferences.create` | `bigmarker.api.conferences.create` | `destructive` | Create a webinar. A public one is listed for everybody at once. Unless you turn them off, BigMarker emails its presenters, and later everybody who registers: a confirmation, reminders and a request for a review. Everybody can watch the recording unless who_can_watch_recording says otherwise. Read the webinar right afterwards: with auto_invite_all_channel_members BigMarker invites everybody who follows the channel after 24 hours, and that is switched off in BigMarker. |
| `conferences.createEntryLink` | `bigmarker.api.conferences.createEntryLink` | `destructive` | Make a personal link that takes someone straight into the room, past the registration. Whoever has the link is that person, and with the role moderator or presenter they can run the webinar. They can get an email when the recording is posted. It works from 15 minutes before the start, or 30 for presenters. |
| `conferences.delete` | `bigmarker.api.conferences.delete` | `destructive` | Delete a webinar for good, with its registrations, content and settings. BigMarker does not say if registered people get an email about it. conferences.cancel keeps everything. |
| `conferences.get` | `bigmarker.api.conferences.get` | `read` | Read one webinar: its times, page, settings, phone access and recording. dial_in_information has the passcode with which anyone can call in. Webhook addresses show their host only. |
| `conferences.getIntegrationSettings` | `bigmarker.api.conferences.getIntegrationSettings` | `read` | Read to which Salesforce campaigns a webinar sends its leads and contacts. |
| `conferences.list` | `bigmarker.api.conferences.list` | `read` | List the webinars of all your channels. Only future ones come back unless type says otherwise. BigMarker returns one page at a time: total_pages says how many there are. |
| `conferences.listCustomFields` | `bigmarker.api.conferences.listCustomFields` | `read` | List the fields that people added to the registration form of a webinar. registrations.create takes them by id. |
| `conferences.listPresenterActivity` | `bigmarker.api.conferences.listPresenterActivity` | `read` | List who started and ended a webinar and its recording, and when. |
| `conferences.listRecurring` | `bigmarker.api.conferences.listRecurring` | `read` | List the sessions of a recurring webinar in a time span. Each session has an ID of its own. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `conferences.listSessions` | `bigmarker.api.conferences.listSessions` | `read` | List the sessions that belong to a webinar. BigMarker returns one page at a time: total_pages says how many there are. |
| `conferences.search` | `bigmarker.api.conferences.search` | `read` | Find webinars in all your channels by title, time, ID, presenter, kind or tag. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `conferences.setWebhooks` | `bigmarker.api.conferences.setWebhooks` | `destructive` | Set where BigMarker sends the registrations, attendance and other events of a webinar. That address then gets names, emails and personal join links. BigMarker switches off what is left out by default and does not show what is on, so send every webhook that should stay. Privacy and recording access are read first and sent along. Most kinds need an Enterprise plan. |
| `conferences.update` | `bigmarker.api.conferences.update` | `destructive` | Change a webinar. People see it at once on its page. BigMarker names defaults for fields that are left out, such as a recording that everyone can watch. So the plugin reads the webinar first and sends its privacy, recording access, length, webcast mode and presenter reminders along. Webhooks and the title banner cannot be read, and BigMarker switches off what is left out by default: send every one that should stay in the same call. A webhook address gets names, emails and personal join links. BigMarker has an email for a new date and does not say if this call sends it. |
| `emails.getAnalytics` | `bigmarker.api.emails.getAnalytics` | `read` | List who got, opened or clicked an email of a webinar. BigMarker returns one page at a time: total_pages says how many there are. |
| `emails.getStatistics` | `bigmarker.api.emails.getStatistics` | `read` | Read the delivery, open and click rates of the emails of a webinar, with the ID of each email. |
| `emails.listSuppressed` | `bigmarker.api.emails.listSuppressed` | `read` | List the people an email of a webinar did not go to. |
| `files.add` | `bigmarker.api.files.add` | `write` | Load a file into a webinar before it starts, such as slides or a video. BigMarker fetches it from a public address. Attendees see it when a presenter shows it, or by itself with autoplay. |
| `files.delete` | `bigmarker.api.files.delete` | `destructive` | Delete a file that was loaded into a webinar. |
| `handouts.create` | `bigmarker.api.handouts.create` | `destructive` | Give the attendees of a webinar a file or a link. They can open it at once in the room, and on the page of the webinar where handouts are shown. |
| `handouts.delete` | `bigmarker.api.handouts.delete` | `destructive` | Delete a handout. |
| `handouts.list` | `bigmarker.api.handouts.list` | `read` | List the handouts of a webinar. |
| `handouts.update` | `bigmarker.api.handouts.update` | `destructive` | Change the title, file or link of a handout. Attendees get the new one at once. |
| `meetingSpaces.create` | `bigmarker.api.meetingSpaces.create` | `destructive` | Create a meeting space, a room that is always open under its own address. |
| `meetingSpaces.get` | `bigmarker.api.meetingSpaces.get` | `read` | Read one meeting space. |
| `meetingSpaces.update` | `bigmarker.api.meetingSpaces.update` | `destructive` | Change a meeting space. BigMarker wants the title and url every time: another url breaks the address people have. The plugin reads it first and sends the camera, phone and style settings along, because BigMarker names defaults for them. It does not say if pictures and the owner stay when they are left out. |
| `polls.create` | `bigmarker.api.polls.create` | `write` | Create a poll for a webinar. It waits until someone opens it with polls.setState or in the room. polls.update can put it on the landing page. |
| `polls.delete` | `bigmarker.api.polls.delete` | `destructive` | Delete a poll, with the answers it has. |
| `polls.deleteChoice` | `bigmarker.api.polls.deleteChoice` | `destructive` | Delete an answer of a poll. BigMarker does not say what happens to the votes for it. |
| `polls.setState` | `bigmarker.api.polls.setState` | `destructive` | Open, close or reopen polls. Attendees see an open poll at once. |
| `polls.update` | `bigmarker.api.polls.update` | `destructive` | Change a poll, or put it on the landing page of the webinar, where everybody can answer it. BigMarker does not say what new choices do to answers that were given. |
| `polls.updateChoice` | `bigmarker.api.polls.updateChoice` | `destructive` | Change the text of an answer of a poll. BigMarker does not say what happens to the votes for it. |
| `presenters.create` | `bigmarker.api.presenters.create` | `destructive` | Add a presenter to a webinar. They can speak in it, and with can_manage or is_moderator also run it. No email goes to them unless you ask for it. |
| `presenters.delete` | `bigmarker.api.presenters.delete` | `destructive` | Take a presenter off a webinar. |
| `presenters.list` | `bigmarker.api.presenters.list` | `read` | List the presenters of a webinar. |
| `presenters.listConferences` | `bigmarker.api.presenters.listConferences` | `read` | List the webinars of a presenter in a channel. |
| `presenters.setRights` | `bigmarker.api.presenters.setRights` | `destructive` | Set what a presenter may do: manage or moderate the webinar, share their screen, mute people, start and end it, or download reports. Rights you leave out stay. The allow_to_… rights count only with enable_individual. |
| `presenters.update` | `bigmarker.api.presenters.update` | `write` | Change the profile of a presenter: name, photo, texts, links and where they show. Fields you leave out stay, and an empty text clears one. People see it at once on the page of the webinar. Their rights have presenters.setRights. |
| `recordings.getStatus` | `bigmarker.api.recordings.getStatus` | `read` | See if the recording of a webinar is ready and published. With include_speech_transcript a link to the transcript comes along: it works for 10 minutes, for anyone who has it. |
| `recordings.listViews` | `bigmarker.api.recordings.listViews` | `read` | List who watched the recording of a webinar and for how many minutes. |
| `recordings.publish` | `bigmarker.api.recordings.publish` | `destructive` | Publish the recording of a webinar. Who can watch it depends on who_can_watch_recording of the webinar, which is everyone unless it was changed. BigMarker has an email for this that goes to everybody who registered. In BigMarker a person chooses who gets it, here nobody is asked: look at the emails of the webinar first. |
| `recordings.unpublish` | `bigmarker.api.recordings.unpublish` | `destructive` | Take the recording of a webinar offline. |
| `registrationLists.add` | `bigmarker.api.registrationLists.add` | `destructive` | Put emails on the block list or the allow list of a webinar. Once the list is on, blocked people cannot register, and with an allow list only the people on it can. |
| `registrationLists.enable` | `bigmarker.api.registrationLists.enable` | `destructive` | Turn on the block list or the allow list of a webinar, which turns the other one off. With the allow list on, only people on it can register: an empty one locks everybody out. |
| `registrationLists.list` | `bigmarker.api.registrationLists.list` | `read` | List the emails on the block list or the allow list of a webinar, 500 to a page. BigMarker returns one page at a time: total_pages says how many there are. |
| `registrationLists.remove` | `bigmarker.api.registrationLists.remove` | `destructive` | Take emails off the block list or the allow list of a webinar. On an allow list, those people can then no longer register. |
| `registrations.cancel` | `bigmarker.api.registrations.cancel` | `destructive` | Cancel the registration of someone. Their data stays, and their link no longer lets them in. BigMarker can email them a cancellation. |
| `registrations.checkIn` | `bigmarker.api.registrations.checkIn` | `write` | Check someone in to a webinar in person. registrations.undoCheckIn takes it back. |
| `registrations.create` | `bigmarker.api.registrations.create` | `destructive` | Register someone for a webinar. The reply has their personal link into the room. Ask the person first: this skips the consent box of the form. BigMarker emails them a confirmation and reminders, unless those are turned off for the webinar. For someone who is registered already use registrations.createOrUpdate. |
| `registrations.createOrUpdate` | `bigmarker.api.registrations.createOrUpdate` | `destructive` | Register someone for a webinar, or change the registration they have. Only the answers you send change. The reply has their personal link into the room. Ask the person first: this skips the consent box of the form. BigMarker emails them a confirmation and reminders, unless those are turned off for the webinar. |
| `registrations.delete` | `bigmarker.api.registrations.delete` | `destructive` | Unregister someone from a webinar. Their data is removed from the registrations for good. registrations.cancel keeps it. |
| `registrations.getStatus` | `bigmarker.api.registrations.getStatus` | `read` | See if someone is registered for a webinar. |
| `registrations.list` | `bigmarker.api.registrations.list` | `read` | List who registered for a webinar. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `registrations.listCheckedIn` | `bigmarker.api.registrations.listCheckedIn` | `read` | List who checked in to a webinar in person. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. BigMarker returns one page at a time: total_pages says how many there are. |
| `registrations.listConferences` | `bigmarker.api.registrations.listConferences` | `read` | List the IDs of the webinars of a channel that an email address is registered for. |
| `registrations.listForChannel` | `bigmarker.api.registrations.listForChannel` | `read` | List who registered for any webinar of a channel. The same person comes once for each webinar. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `registrations.listWithFields` | `bigmarker.api.registrations.listWithFields` | `read` | List who registered for a webinar, newest first, with their answers on the form, status, country and attendance. Personal join links and BMIDs are left out: registrations.revealJoinLink gives the link of one person. BigMarker returns one page at a time: total_pages says how many there are. |
| `registrations.revealJoinLink` | `bigmarker.api.registrations.revealJoinLink` | `destructive` | Get the personal join link of one person who registered. Whoever has it gets into the webinar as that person, so give it to nobody else. BigMarker emails it to them with the confirmation, unless the webinar has registration_conf_emails turned off. |
| `registrations.setWaitlistStatus` | `bigmarker.api.registrations.setWaitlistStatus` | `destructive` | Accept or deny someone on the waitlist. BigMarker emails them about it when that email is on for the webinar. For a recurring webinar give the ID of the session. registrations.listWithFields with include_all_status shows who waits. |
| `registrations.undoCheckIn` | `bigmarker.api.registrations.undoCheckIn` | `write` | Take back the check-in of someone. |
| `reports.assessments` | `bigmarker.api.reports.assessments` | `read` | List the results of the assessment of a webinar, with every answer. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.attendanceMonitor` | `bigmarker.api.reports.attendanceMonitor` | `read` | List when the attendance monitor asked someone, and when they clicked. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.attendees` | `bigmarker.api.reports.attendees` | `read` | List who came to a webinar that is over, how long they stayed, and what they asked, answered and downloaded. Durations are in seconds. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `reports.chats` | `bigmarker.api.reports.chats` | `read` | List the chat messages of a webinar, with the name and email of who wrote them. BigMarker does not say if private messages are among them. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.dialIns` | `bigmarker.api.reports.dialIns` | `read` | List who called in by phone, and for how long. |
| `reports.enterExitLog` | `bigmarker.api.reports.enterExitLog` | `read` | List when each live attendee came in and left. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.handoutDownloads` | `bigmarker.api.reports.handoutDownloads` | `read` | List who downloaded which handout, and how often. |
| `reports.liveAttendees` | `bigmarker.api.reports.liveAttendees` | `read` | List who came live, with their engagement. For live, recurring and evergreen webinars. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `reports.noShows` | `bigmarker.api.reports.noShows` | `read` | List who registered and did not come. For live, recurring and evergreen webinars. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `reports.offers` | `bigmarker.api.reports.offers` | `read` | List the offers of a webinar with who clicked them. |
| `reports.onDemandAttendees` | `bigmarker.api.reports.onDemandAttendees` | `read` | List who watched the recording, with their engagement. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `reports.polls` | `bigmarker.api.reports.polls` | `read` | List the polls of a webinar with who answered what. |
| `reports.presenterEngagement` | `bigmarker.api.reports.presenterEngagement` | `read` | List what the presenters did in a webinar: chats, handouts, questions and when they came and left. |
| `reports.questions` | `bigmarker.api.reports.questions` | `read` | List the questions people asked in a webinar, with the answers. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.reactions` | `bigmarker.api.reports.reactions` | `read` | List the emoji people sent during a webinar. BigMarker returns one page at a time: total_pages says how many there are. |
| `reports.refresh` | `bigmarker.api.reports.refresh` | `write` | Have BigMarker work out the analytics of a webinar again. It goes on in the background, so read the reports some minutes later. |
| `reports.registrations` | `bigmarker.api.reports.registrations` | `read` | List the registrations of a webinar with source, country and attendance. The reply does not say if there are more, so ask for the next page until one comes back with fewer rows. |
| `reports.summary` | `bigmarker.api.reports.summary` | `read` | Read how many minutes were watched live, and who made the webinar. |
| `reports.survey` | `bigmarker.api.reports.survey` | `read` | List the answers to the survey of a webinar. |
| `series.addSessions` | `bigmarker.api.series.addSessions` | `destructive` | Put webinars into a series. They show at once on its page. |
| `series.create` | `bigmarker.api.series.create` | `destructive` | Create a series, an event with several sessions. BigMarker does not say if its page is public at once. The reply has the address only: find the ID with conferences.list and include_series. |
| `series.removeSessions` | `bigmarker.api.series.removeSessions` | `destructive` | Delete sessions from their series. BigMarker answers "Your session has been deleted!" and does not say if the webinar itself stays, so count on losing it. |
| `series.update` | `bigmarker.api.series.update` | `destructive` | Change a series. People see it at once on its page. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bigmarker

## License

Apache-2.0
