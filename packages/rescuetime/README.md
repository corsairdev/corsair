# @corsair-dev/rescuetime

Read how you spend your time in RescueTime, start focus sessions, log offline time and keep timesheets, goals and alerts.

## Install

```bash
pnpm add @corsair-dev/rescuetime
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `rescuetime.api.accounts.get` | `read` | Get the account settings on what RescueTime records. |
| `accounts.setBeta` | `rescuetime.api.accounts.setBeta` | `write` | Join or leave the beta features. |
| `accounts.startRecording` | `rescuetime.api.accounts.startRecording` | `destructive` | Record more private activity from now on: the title of every window, which can hold names of documents, emails and chats, or the time on adult sites. |
| `accounts.update` | `rescuetime.api.accounts.update` | `write` | Stop recording window titles, or leave adult content out of the log. To record more, use accounts.startRecording. |
| `alerts.create` | `rescuetime.api.alerts.create` | `write` | Create an alert that tells you in the RescueTime app when you spent a set time on something. It blocks nothing and sends no email: use alerts.createBlocking for that. |
| `alerts.createBlocking` | `rescuetime.api.alerts.createBlocking` | `destructive` | Create an alert that blocks distracting apps and sites, or emails you, each time you reach the limit. RescueTime documents no call that ends such a block early. |
| `alerts.list` | `rescuetime.api.alerts.list` | `read` | List your alerts. Alerts that belong to a goal are not included. |
| `alerts.listTriggered` | `rescuetime.api.alerts.listTriggered` | `read` | List the alerts that went off lately, newest first. |
| `alerts.remove` | `rescuetime.api.alerts.remove` | `destructive` | Delete an alert. |
| `alerts.update` | `rescuetime.api.alerts.update` | `write` | Change an alert, or switch its blocking or email off. If the alert blocks or sends email, a new limit, target or schedule needs alerts.updateBlocking: this call checks the alert first and refuses. |
| `alerts.updateBlocking` | `rescuetime.api.alerts.updateBlocking` | `destructive` | Change an alert so that it blocks distracting apps and sites, or emails you, each time you reach the limit. RescueTime documents no call that ends such a block early. |
| `calendar.getEvent` | `rescuetime.api.calendar.getEvent` | `read` | Get one calendar event. |
| `calendar.listEvents` | `rescuetime.api.calendar.listEvents` | `read` | List events from the calendars connected to RescueTime. Today if you name no period. |
| `calendar.listMeetings` | `rescuetime.api.calendar.listMeetings` | `read` | List only the calendar events that are meetings. |
| `categories.get` | `rescuetime.api.categories.get` | `read` | Get one of the categories of activities, such as Software Development, with their productivity score. |
| `categories.list` | `rescuetime.api.categories.list` | `read` | List the categories of activities, such as Software Development, with their productivity score. |
| `clients.archive` | `rescuetime.api.clients.archive` | `write` | Hide a client and keep its history. In an organization it is hidden for everyone who uses it. Undo it with clients.restore. |
| `clients.assignTeams` | `rescuetime.api.clients.assignTeams` | `destructive` | Set which teams can use an organization client. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `clients.assignUsers` | `rescuetime.api.clients.assignUsers` | `destructive` | Set which users can use an organization client. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `clients.create` | `rescuetime.api.clients.create` | `write` | Create a client. In an organization it belongs to the organization unless personal is true. |
| `clients.get` | `rescuetime.api.clients.get` | `read` | Get one client. |
| `clients.linkProject` | `rescuetime.api.clients.linkProject` | `write` | Put a personal project under a personal client. |
| `clients.list` | `rescuetime.api.clients.list` | `read` | List clients. Only your personal ones unless you ask for include_teams. |
| `clients.remove` | `rescuetime.api.clients.remove` | `destructive` | Permanently delete a client. clients.archive hides it and keeps the history. |
| `clients.restore` | `rescuetime.api.clients.restore` | `write` | Bring back an archived client. |
| `clients.update` | `rescuetime.api.clients.update` | `write` | Change the name, rate or other details of a client. In an organization it changes for everyone who uses it. RescueTime doesn't say whether time already logged gets a new rate. details may be replaced whole, so read the client first and send all of it. |
| `dailySummaries.list` | `rescuetime.api.dailySummaries.list` | `read` | Get one summary for each day of a period, with productive and distracting time. |
| `dailySummaries.listFeed` | `rescuetime.api.dailySummaries.listFeed` | `read` | Get the last two weeks day by day, with the productivity pulse and hours and percentages per category. Today is not included. |
| `data.query` | `rescuetime.api.data.query` | `read` | Ask how time was spent, by category, app, site, document or productivity, for any period. rows holds the numbers, and row_headers names their columns. |
| `devices.get` | `rescuetime.api.devices.get` | `read` | Get one device. |
| `devices.list` | `rescuetime.api.devices.list` | `read` | List the devices that logged time in the last 90 days, or all of them. |
| `deviceTypes.list` | `rescuetime.api.deviceTypes.list` | `read` | List the kinds of devices RescueTime runs on. |
| `events.create` | `rescuetime.api.events.create` | `write` | Log your own event next to your time, such as a milestone. |
| `events.get` | `rescuetime.api.events.get` | `read` | Get one event. |
| `events.list` | `rescuetime.api.events.list` | `read` | List events that apps logged today, such as focus_session_started. |
| `events.update` | `rescuetime.api.events.update` | `write` | Change the details or length of an event. Details you send replace all the old ones, so read the event first and send what should stay. |
| `extraWork.create` | `rescuetime.api.extraWork.create` | `write` | Log time on top of what the computer logged at that moment. For time that should replace it, use offlineTime.add. An entry with the same start and name is refused. |
| `extraWork.list` | `rescuetime.api.extraWork.list` | `read` | List extra work: time counted on top of what the computer logged. Today if you name no period. |
| `extraWork.remove` | `rescuetime.api.extraWork.remove` | `destructive` | Delete an extra work entry. |
| `extraWork.update` | `rescuetime.api.extraWork.update` | `write` | Change the length or details of extra work. Details you send replace all the old ones, so read the entry first and send what should stay. |
| `finalizedDays.list` | `rescuetime.api.finalizedDays.list` | `read` | List the days whose timesheet is final. |
| `finalizedDays.listRange` | `rescuetime.api.finalizedDays.listRange` | `read` | List the final days in a period, for yourself or for someone you manage. |
| `finalizedDays.set` | `rescuetime.api.finalizedDays.set` | `write` | Finalize the timesheet of a day, which locks its project time, or open it again. |
| `focus.clear` | `rescuetime.api.focus.clear` | `write` | Reset a focus state that got stuck, whatever is running. |
| `focus.countBuddies` | `rescuetime.api.focus.countBuddies` | `read` | Count how many RescueTime users are focusing right now. |
| `focus.extendSession` | `rescuetime.api.focus.extendSession` | `destructive` | Make the running session longer. A strict session keeps blocking for the longer time, with nothing you can unblock. Send the new total length, not the extra time. The most is 8 hours. |
| `focus.getState` | `rescuetime.api.focus.getState` | `read` | See whether a focus session or zone is running now. An empty list means neither. |
| `focus.startSession` | `rescuetime.api.focus.startSession` | `write` | Start a focus session on your devices now. Distracting apps and sites are blocked unless you say no, and you can still end it early. It can't start while another session runs. |
| `focus.startStrictSession` | `rescuetime.api.focus.startStrictSession` | `destructive` | Start a focus session that allows no unblocking. RescueTime doesn't say whether it can be ended early. The most is 8 hours. |
| `focus.startZone` | `rescuetime.api.focus.startZone` | `write` | Start a focus zone, a light do-not-disturb time. It can't start while a session runs. |
| `focus.stopSession` | `rescuetime.api.focus.stopSession` | `write` | Stop the running session. One stopped very early is thrown away, others are kept with their real length. RescueTime also cleans up project time linked to the session, which can change a timesheet. It doesn't say whether a strict session can be stopped. |
| `focusSessions.complete` | `rescuetime.api.focusSessions.complete` | `write` | Mark a session as completed or not. |
| `focusSessions.create` | `rescuetime.api.focusSessions.create` | `write` | Add a focus session to your history. This starts nothing: use focus.startSession for that. |
| `focusSessions.list` | `rescuetime.api.focusSessions.list` | `read` | List focus sessions. Today if you name no period. |
| `focusSessions.listEnded` | `rescuetime.api.focusSessions.listEnded` | `read` | List focus sessions that ended lately, newest first. |
| `focusSessions.listStarted` | `rescuetime.api.focusSessions.listStarted` | `read` | List focus sessions that started lately, newest first, with their planned minutes. |
| `focusSessions.remove` | `rescuetime.api.focusSessions.remove` | `destructive` | Delete a focus session from your history. |
| `focusSessions.setDistractions` | `rescuetime.api.focusSessions.setDistractions` | `write` | Record how often the phone distracted you in a session. |
| `focusSessions.setLocation` | `rescuetime.api.focusSessions.setLocation` | `write` | Set where a session took place. |
| `focusSessions.update` | `rescuetime.api.focusSessions.update` | `write` | Change the length or details of a past session. Details you send replace all the old ones, its project and task included, so read the session first and send what should stay. |
| `goals.create` | `rescuetime.api.goals.create` | `write` | Set a goal to spend more or less time on something. Free accounts can have only a few. |
| `goals.list` | `rescuetime.api.goals.list` | `read` | List your goals. |
| `goals.remove` | `rescuetime.api.goals.remove` | `destructive` | Delete a goal. |
| `goals.update` | `rescuetime.api.goals.update` | `write` | Change a goal. If the goal has an alert that blocks, it may block sooner. |
| `highlights.create` | `rescuetime.api.highlights.create` | `write` | Add a daily highlight, a line on what you got done. The API has no call to delete it. |
| `highlights.list` | `rescuetime.api.highlights.list` | `read` | List the daily highlights you wrote lately. |
| `notifications.count` | `rescuetime.api.notifications.count` | `read` | Count your read and unread notifications. |
| `notifications.create` | `rescuetime.api.notifications.create` | `write` | Put a notification for yourself in RescueTime. |
| `notifications.get` | `rescuetime.api.notifications.get` | `read` | Get one notification. |
| `notifications.list` | `rescuetime.api.notifications.list` | `read` | List your current notifications, or only the read or unread ones. |
| `notifications.mark` | `rescuetime.api.notifications.mark` | `write` | Mark a notification as read, unread or dismissed. |
| `notifications.remove` | `rescuetime.api.notifications.remove` | `destructive` | Permanently delete a notification. notifications.mark can dismiss it instead. |
| `offlineTime.add` | `rescuetime.api.offlineTime.add` | `write` | Log time away from the computer. It replaces what the computer logged at that moment. If the day already has an entry with this name, the time is added to it, so don't send it twice. |
| `offlineTime.get` | `rescuetime.api.offlineTime.get` | `read` | Get one entry of offline time. |
| `offlineTime.list` | `rescuetime.api.offlineTime.list` | `read` | List time logged away from the computer. Today if you name no period. |
| `offlineTime.remove` | `rescuetime.api.offlineTime.remove` | `destructive` | Delete an offline time entry. |
| `offlineTime.update` | `rescuetime.api.offlineTime.update` | `write` | Change the length or details of an offline time entry. Details you send replace all the old ones, so read the entry first and send what should stay. |
| `organizations.get` | `rescuetime.api.organizations.get` | `read` | Get your organization, its plan and your role in it. |
| `organizations.listManagedTeams` | `rescuetime.api.organizations.listManagedTeams` | `read` | List the teams you manage. |
| `organizations.listManagedUsers` | `rescuetime.api.organizations.listManagedUsers` | `read` | List the people in the teams you manage. |
| `organizations.listTeamMembers` | `rescuetime.api.organizations.listTeamMembers` | `read` | List the members of a team you manage. |
| `organizations.listTeams` | `rescuetime.api.organizations.listTeams` | `read` | List the teams you are in. |
| `overrides.get` | `rescuetime.api.overrides.get` | `read` | Get one of your changed apps or sites. |
| `overrides.list` | `rescuetime.api.overrides.list` | `read` | List the apps and sites whose category or score you changed. |
| `overrides.remove` | `rescuetime.api.overrides.remove` | `destructive` | Drop an override, so the app or site gets its usual category and score again. |
| `overrides.set` | `rescuetime.api.overrides.set` | `write` | Give an app or site your own category or productivity score. An override it already has is changed. |
| `overrides.update` | `rescuetime.api.overrides.update` | `write` | Change the category or score of an override. |
| `overviews.get` | `rescuetime.api.overviews.get` | `read` | Get one of the top-level groups of categories. |
| `overviews.list` | `rescuetime.api.overviews.list` | `read` | List the top-level groups of categories. |
| `productivities.list` | `rescuetime.api.productivities.list` | `read` | List the five productivity levels, from very productive to very distracting. |
| `projects.addTask` | `rescuetime.api.projects.addTask` | `write` | Make an existing task available on a project. |
| `projects.archive` | `rescuetime.api.projects.archive` | `write` | Hide a project and keep its history. In an organization it is hidden for everyone who uses it. Undo it with projects.restore. |
| `projects.assignTeams` | `rescuetime.api.projects.assignTeams` | `destructive` | Set which teams can use an organization project. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `projects.assignUsers` | `rescuetime.api.projects.assignUsers` | `destructive` | Set which users can use an organization project. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `projects.create` | `rescuetime.api.projects.create` | `write` | Create a project. In an organization it belongs to the organization unless personal is true. |
| `projects.createTask` | `rescuetime.api.projects.createTask` | `write` | Create a new task on a project. |
| `projects.get` | `rescuetime.api.projects.get` | `read` | Get one project. |
| `projects.list` | `rescuetime.api.projects.list` | `read` | List projects. Only your personal ones unless you ask for include_teams. |
| `projects.remove` | `rescuetime.api.projects.remove` | `destructive` | Permanently delete a project. projects.archive hides it and keeps the history. |
| `projects.removeClient` | `rescuetime.api.projects.removeClient` | `write` | Take a project off its client. Both stay. |
| `projects.removeTask` | `rescuetime.api.projects.removeTask` | `write` | Take a task off a project. The task itself stays. |
| `projects.restore` | `rescuetime.api.projects.restore` | `write` | Bring back an archived project. |
| `projects.update` | `rescuetime.api.projects.update` | `write` | Change the name, rate or other details of a project. In an organization it changes for everyone who uses it. RescueTime doesn't say whether time already logged gets a new rate. details may be replaced whole, so read the project first and send all of it. |
| `projectTimes.create` | `rescuetime.api.projectTimes.create` | `write` | Log time on a project. An entry with the same start and project is refused. |
| `projectTimes.list` | `rescuetime.api.projectTimes.list` | `write` | List the time on projects. Today if you name no period. If the day has no timesheet yet, RescueTime first writes suggestions for it as drafts: while is_complete is false, ask again with the returned job_id. |
| `projectTimes.listUnreviewedDays` | `rescuetime.api.projectTimes.listUnreviewedDays` | `read` | List the days with project time you have not reviewed. |
| `projectTimes.merge` | `rescuetime.api.projectTimes.merge` | `destructive` | Join two entries that follow each other on the same project. Both are deleted and one new entry takes their place. |
| `projectTimes.remove` | `rescuetime.api.projectTimes.remove` | `destructive` | Delete time from a project. Days that are finalized are refused. |
| `projectTimes.removeDrafts` | `rescuetime.api.projectTimes.removeDrafts` | `destructive` | Delete all project time of one day that you have not reviewed. |
| `projectTimes.replace` | `rescuetime.api.projectTimes.replace` | `destructive` | Change an entry by deleting it and writing a new one. Send the comment again if you want to keep it. Other details of the old entry are lost. |
| `projectTimes.split` | `rescuetime.api.projectTimes.split` | `destructive` | Put time for another project inside an entry. The entry is cut up around it. |
| `schedules.create` | `rescuetime.api.schedules.create` | `write` | Create a weekly schedule for goals and alerts. |
| `schedules.list` | `rescuetime.api.schedules.list` | `read` | List your weekly schedules with their hours. |
| `schedules.remove` | `rescuetime.api.schedules.remove` | `destructive` | Delete a schedule. First give the goals and alerts that use it another one. |
| `schedules.update` | `rescuetime.api.schedules.update` | `write` | Rename a schedule or change its hours. The hours you send replace all the old ones. |
| `tasks.archive` | `rescuetime.api.tasks.archive` | `write` | Hide a task and keep its history. In an organization it is hidden for everyone who uses it. Undo it with tasks.restore. |
| `tasks.assignTeams` | `rescuetime.api.tasks.assignTeams` | `destructive` | Set which teams can use an organization task. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `tasks.assignUsers` | `rescuetime.api.tasks.assignUsers` | `destructive` | Set which users can use an organization task. The list replaces the old one, and an empty list takes everyone off. For managers and administrators. |
| `tasks.create` | `rescuetime.api.tasks.create` | `write` | Create a task. In an organization it belongs to the organization unless personal is true. |
| `tasks.get` | `rescuetime.api.tasks.get` | `read` | Get one task. |
| `tasks.linkProject` | `rescuetime.api.tasks.linkProject` | `write` | Make a task available on a project. |
| `tasks.list` | `rescuetime.api.tasks.list` | `read` | List tasks. Only your personal ones unless you ask for include_teams. |
| `tasks.remove` | `rescuetime.api.tasks.remove` | `destructive` | Permanently delete a task. tasks.archive hides it and keeps the history. |
| `tasks.restore` | `rescuetime.api.tasks.restore` | `write` | Bring back an archived task. |
| `tasks.unlinkProject` | `rescuetime.api.tasks.unlinkProject` | `write` | Take a task off a project. |
| `tasks.update` | `rescuetime.api.tasks.update` | `write` | Change the name, rate or other details of a task. In an organization it changes for everyone who uses it. RescueTime doesn't say whether time already logged gets a new rate. details may be replaced whole, so read the task first and send all of it. |
| `taxonomies.get` | `rescuetime.api.taxonomies.get` | `read` | Get one of the kinds of things that goals and alerts can measure. |
| `taxonomies.getTree` | `rescuetime.api.taxonomies.getTree` | `read` | Get your whole tree of groups, categories and activities with your own scores. |
| `taxonomies.list` | `rescuetime.api.taxonomies.list` | `read` | List the kinds of things that goals and alerts can measure. |
| `timeline.getDay` | `rescuetime.api.timeline.getDay` | `read` | Get everything on the timesheet timeline of one day. |
| `timeline.removeRange` | `rescuetime.api.timeline.removeRange` | `destructive` | Delete all time logged in a period. It can't be brought back. Periods over seven days are deleted in the background. |
| `users.getSettings` | `rescuetime.api.users.getSettings` | `read` | Get your settings by number, with their options and current values. |
| `users.ignoreActivity` | `rescuetime.api.users.ignoreActivity` | `write` | Stop logging an activity from now on. The time logged so far stays. |
| `users.ignoreAndDeleteActivity` | `rescuetime.api.users.ignoreAndDeleteActivity` | `destructive` | Stop logging an activity and delete all the time ever logged for it. The deleted time can't be brought back. |
| `users.listIgnoredActivities` | `rescuetime.api.users.listIgnoredActivities` | `read` | List the activities RescueTime does not log. |
| `users.me` | `rescuetime.api.users.me` | `read` | Get the profile of the person this key belongs to. |
| `users.unignoreActivity` | `rescuetime.api.users.unignoreActivity` | `write` | Log an activity again from now on. Time deleted before stays deleted. |
| `users.update` | `rescuetime.api.users.update` | `write` | Change profile settings, such as the time zone, the start of the week and which emails you get. |
| `users.updateSettings` | `rescuetime.api.users.updateSettings` | `write` | Change one or more settings. users.getSettings lists the numbers, what each one does and the values it takes, so read the setting first. |

## Auth

In RescueTime, open the API key management page (rescuetime.com/anapi/manage) and create a key. Choose a normal API key. An AI agents (MCP) key is read-only and made for the RescueTime MCP server.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rescuetime

## License

Apache-2.0
