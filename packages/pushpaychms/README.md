# @corsair-dev/pushpaychms

Work with people, groups, events, schedules and workflows in Pushpay ChMS.

## Install

```bash
pnpm add @corsair-dev/pushpaychms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assignments.createSwap` | `pushpaychms.api.assignments.createSwap` | `destructive` | Creates requests to swap serving assignments. Requires write:scheduling. |
| `assignments.delete` | `pushpaychms.api.assignments.delete` | `destructive` | Delete an assignment. Requires write:scheduling. |
| `assignments.deleteMany` | `pushpaychms.api.assignments.deleteMany` | `destructive` | Delete all assignments of the given events. Requires write:scheduling. |
| `assignments.get` | `pushpaychms.api.assignments.get` | `read` | Get an assignment. Requires read:scheduling. |
| `assignments.getAssociatedTimes` | `pushpaychms.api.assignments.getAssociatedTimes` | `read` | Get associated times for an assignment. Requires read:scheduling. |
| `assignments.getAvailableAssignmentSwaps` | `pushpaychms.api.assignments.getAvailableAssignmentSwaps` | `read` | Get list of assignments that could possibly swap with the supplied assignment. Requires read:scheduling. |
| `assignments.update` | `pushpaychms.api.assignments.update` | `destructive` | Update an assignment. Requires write:scheduling. |
| `assignments.updateAssociatedTimes` | `pushpaychms.api.assignments.updateAssociatedTimes` | `destructive` | Updates an assignment associated time. Requires write:schedules. |
| `assignmentSwaps.get` | `pushpaychms.api.assignmentSwaps.get` | `read` | get an assignment swap record. Requires read:scheduling. |
| `assignmentSwaps.update` | `pushpaychms.api.assignmentSwaps.update` | `destructive` | Update an assignment swap. Requires write:scheduling. |
| `autoSchedule.autoScheduleAssignments` | `pushpaychms.api.autoSchedule.autoScheduleAssignments` | `destructive` | Creates as many assignments as possible for the given scheduling events. Requires write:auto_schedule, write:scheduling. |
| `blockoutDates.deleteIndividualBlockoutDate` | `pushpaychms.api.blockoutDates.deleteIndividualBlockoutDate` | `destructive` | Delete an individual blockout date. Requires write:scheduling, write:serving_preferences. |
| `blockoutDates.deleteIndividualBlockoutDateOccurrence` | `pushpaychms.api.blockoutDates.deleteIndividualBlockoutDateOccurrence` | `destructive` | Remove a single occurrence from a recurring blockout date. Requires write:scheduling. |
| `blockoutDates.updateIndividualBlockoutDate` | `pushpaychms.api.blockoutDates.updateIndividualBlockoutDate` | `write` | Update an individual blockout date. Requires write:scheduling, write:serving_preferences. |
| `campuses.list` | `pushpaychms.api.campuses.list` | `read` | Get campus list. Requires read:campuses. |
| `campuses.updateCampus` | `pushpaychms.api.campuses.updateCampus` | `write` | Update campus information. Requires write:campuses. |
| `church.addIndividualFavoriteCampus` | `pushpaychms.api.church.addIndividualFavoriteCampus` | `write` | Mark a campus as a favorite for an individual. Must be the currently logged in user. Requires write:individuals. |
| `church.deleteIndividualFavoriteCampus` | `pushpaychms.api.church.deleteIndividualFavoriteCampus` | `destructive` | Remove a favorite campus from an individual. Must be the currently logged in user. Requires write:individuals. |
| `church.get` | `pushpaychms.api.church.get` | `read` | Get current church information. Requires read:church. |
| `church.getPrivacyDefaults` | `pushpaychms.api.church.getPrivacyDefaults` | `read` | Get privacy defaults. Requires read:privacy_defaults. |
| `church.listAreasOfTown` | `pushpaychms.api.church.listAreasOfTown` | `read` | Get schools. Use page and per_page to continue and read the pagination object in the result. Requires read:church. |
| `church.listAttendanceGroupings` | `pushpaychms.api.church.listAttendanceGroupings` | `read` | Get attendance groupings. Use page and per_page to continue and read the pagination object in the result. Requires read:attendance_groupings. |
| `church.listCampusServiceTimes` | `pushpaychms.api.church.listCampusServiceTimes` | `read` | Get campus service times. Requires read:service_times. |
| `church.listCountries` | `pushpaychms.api.church.listCountries` | `read` | Get countries. Requires read:church. |
| `church.listCustomFields` | `pushpaychms.api.church.listCustomFields` | `read` | Get custom fields. Requires read:custom_fields. |
| `church.listEnvelopeUserOptions` | `pushpaychms.api.church.listEnvelopeUserOptions` | `read` | Get envelope user options. Requires read:church. |
| `church.listEthnicities` | `pushpaychms.api.church.listEthnicities` | `read` | Get ethinicity options. Requires read:church. |
| `church.listHomeboundMinistryOptions` | `pushpaychms.api.church.listHomeboundMinistryOptions` | `read` | Get homebound ministry options. Requires read:church. |
| `church.listLeadershipRoles` | `pushpaychms.api.church.listLeadershipRoles` | `read` | Get campus leadership roles. Requires read:leadership_roles. |
| `church.listMembershipTypes` | `pushpaychms.api.church.listMembershipTypes` | `read` | Get membership types. Requires read:church. |
| `church.listMobileCarriers` | `pushpaychms.api.church.listMobileCarriers` | `read` | Get mobile carriers. Requires read:church. |
| `church.listPreferredLanguages` | `pushpaychms.api.church.listPreferredLanguages` | `read` | Get preferred language options. Requires read:church. |
| `church.listReasonsLeft` | `pushpaychms.api.church.listReasonsLeft` | `read` | Get reasons left options. Requires read:church. |
| `church.listReligions` | `pushpaychms.api.church.listReligions` | `read` | Get religion options. Requires read:church. |
| `church.listSchoolGrades` | `pushpaychms.api.church.listSchoolGrades` | `read` | Get school grades. Requires read:church. |
| `church.listSchools` | `pushpaychms.api.church.listSchools` | `read` | Get schools. Requires read:church. |
| `church.listServices` | `pushpaychms.api.church.listServices` | `read` | Get services. Requires read:church. |
| `church.listSocialNetworks` | `pushpaychms.api.church.listSocialNetworks` | `read` | Get social networks. Requires read:church. |
| `church.updatePrivacyDefaults` | `pushpaychms.api.church.updatePrivacyDefaults` | `destructive` | Update privacy defaults. Requires write:privacy_defaults. |
| `departments.list` | `pushpaychms.api.departments.list` | `read` | Get Departments. Use page and per_page to continue and read the pagination object in the result. Requires read:departments. |
| `departments.listIndividualsDepartments` | `pushpaychms.api.departments.listIndividualsDepartments` | `read` | Get the departments the individual is a department admin of. Requires read:individual_departments. |
| `eventPositions.copyEventPositionAssignments` | `pushpaychms.api.eventPositions.copyEventPositionAssignments` | `destructive` | Copy assignments from a source to a target. Requires write:scheduling. |
| `eventPositions.createAssignment` | `pushpaychms.api.eventPositions.createAssignment` | `destructive` | Creates a event position assignment. Requires write:scheduling. |
| `eventPositions.listCandidates` | `pushpaychms.api.eventPositions.listCandidates` | `read` | Returns candidates for an event position. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `eventPositions.update` | `pushpaychms.api.eventPositions.update` | `destructive` | Updates the quantity required for an event position. Requires write:scheduling. |
| `eventPositions.updateAssociatedTimes` | `pushpaychms.api.eventPositions.updateAssociatedTimes` | `destructive` | Updates all associated time associated times in an event position. Requires write:schedules. |
| `events.assignEventAttendanceGrouping` | `pushpaychms.api.events.assignEventAttendanceGrouping` | `write` | Assign an attendance grouping to an event. Requires write:event_attendance. |
| `events.create` | `pushpaychms.api.events.create` | `destructive` | Create event. Requires write:events. |
| `events.createSharedCampuses` | `pushpaychms.api.events.createSharedCampuses` | `destructive` | Share an event with other campuses. Requires write:events. |
| `events.delete` | `pushpaychms.api.events.delete` | `destructive` | Delete event. Requires write:events. |
| `events.deleteOccurrence` | `pushpaychms.api.events.deleteOccurrence` | `destructive` | Delete event occurrence. Requires write:events. |
| `events.deletePhoto` | `pushpaychms.api.events.deletePhoto` | `destructive` | Remove the event photo. Requires write:events. |
| `events.get` | `pushpaychms.api.events.get` | `read` | Get event information. Requires read:events. |
| `events.getCalendar` | `pushpaychms.api.events.getCalendar` | `read` | Get event calendar. Requires read:events. |
| `events.getOccurrence` | `pushpaychms.api.events.getOccurrence` | `read` | Get a specific occurrence of an event. Requires read:events. |
| `events.getRegistration` | `pushpaychms.api.events.getRegistration` | `read` | Get an individual's event details. Requires read:individual_events. |
| `events.getSummary` | `pushpaychms.api.events.getSummary` | `read` | Get event summary details. Requires read:event_attendance. |
| `events.list` | `pushpaychms.api.events.list` | `read` | Get event list. Use page and per_page to continue and read the pagination object in the result. Requires read:events. |
| `events.listAttendees` | `pushpaychms.api.events.listAttendees` | `read` | Get event attendees list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_attendance. |
| `events.listCalendar` | `pushpaychms.api.events.listCalendar` | `read` | Get the event calendar. Requires read:events. |
| `events.listCandidates` | `pushpaychms.api.events.listCandidates` | `read` | Get event candidate list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_attendance. |
| `events.listGuests` | `pushpaychms.api.events.listGuests` | `read` | Get event guest list. Use page and per_page to continue and read the pagination object in the result. Requires read:events. |
| `events.listIndividualAdminEvents` | `pushpaychms.api.events.listIndividualAdminEvents` | `read` | Get individual events they organize. Use page and per_page to continue and read the pagination object in the result. Requires read:events. |
| `events.listIndividualCalendar` | `pushpaychms.api.events.listIndividualCalendar` | `read` | Get event calendar for an individual. Requires read:events. |
| `events.listResources` | `pushpaychms.api.events.listResources` | `read` | Get event resource list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_resources. |
| `events.listRooms` | `pushpaychms.api.events.listRooms` | `read` | Get event room list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_resources. |
| `events.listSharedCampuses` | `pushpaychms.api.events.listSharedCampuses` | `read` | Get an events's shared campuses. Requires read:events. |
| `events.listSharedEvent` | `pushpaychms.api.events.listSharedEvent` | `read` | Get a shared event. Requires read:events. |
| `events.listSharedEvents` | `pushpaychms.api.events.listSharedEvents` | `read` | Get list of shared events, campuses, statuses. Use page and per_page to continue and read the pagination object in the result. Requires read:events. |
| `events.registerIndividual` | `pushpaychms.api.events.registerIndividual` | `destructive` | Create a batch of individual's event status. Requires write:events. |
| `events.search` | `pushpaychms.api.events.search` | `read` | Search events. Use page and per_page to continue and read the pagination object in the result. Requires read:events. |
| `events.update` | `pushpaychms.api.events.update` | `destructive` | Update event. Requires write:events. |
| `events.updateAttendees` | `pushpaychms.api.events.updateAttendees` | `destructive` | Update event attendees. Use page and per_page to continue and read the pagination object in the result. Requires write:event_attendance. |
| `events.updateInvitationSettings` | `pushpaychms.api.events.updateInvitationSettings` | `destructive` | Get event information. Requires write:events. |
| `events.updateRegistration` | `pushpaychms.api.events.updateRegistration` | `destructive` | Update an individual's event status. Requires write:individual_events. |
| `events.updateSharedCampus` | `pushpaychms.api.events.updateSharedCampus` | `destructive` | Update shared event invite for campus. Requires write:events. |
| `events.updateSummary` | `pushpaychms.api.events.updateSummary` | `destructive` | Create/update event summary details. Requires write:event_attendance. |
| `eventTeams.updateAssociatedTimes` | `pushpaychms.api.eventTeams.updateAssociatedTimes` | `write` | Updates all assignment associated times in an event team. Requires write:schedules. |
| `families.create` | `pushpaychms.api.families.create` | `write` | Create family. Requires write:individuals. |
| `families.deletePhoto` | `pushpaychms.api.families.deletePhoto` | `destructive` | Remove family photo. Requires write:individuals. |
| `families.get` | `pushpaychms.api.families.get` | `read` | Get family. Requires read:individuals. |
| `families.list` | `pushpaychms.api.families.list` | `read` | Get families. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `families.listFamilyMetricsGiving` | `pushpaychms.api.families.listFamilyMetricsGiving` | `read` | Get family giving metrics. Requires read:individuals_metrics. |
| `families.listFamilyNotes` | `pushpaychms.api.families.listFamilyNotes` | `read` | Get notes for all family members. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes. |
| `families.update` | `pushpaychms.api.families.update` | `write` | Update family. Requires write:individuals. |
| `files.deleteIndividualFile` | `pushpaychms.api.files.deleteIndividualFile` | `destructive` | Deletes file. Requires write:individual_files. |
| `files.get` | `pushpaychms.api.files.get` | `read` | Get a file. Requires read:files. |
| `files.importIndividuals` | `pushpaychms.api.files.importIndividuals` | `destructive` | Upload a CSV file for import with the following columns of data as families of individuals. Expected columns - First Name, Last Name, Email, Phone, Address. Address must be formatted as - street, city, state abbreviation, zip code. Requires write:individuals. |
| `files.importSacraments` | `pushpaychms.api.files.importSacraments` | `destructive` | Upload a CSV file for importing sacraments for an individual. Expected columns - individual id, Name, sacrament data columns. Requires write:individuals. |
| `files.listIndividualFiles` | `pushpaychms.api.files.listIndividualFiles` | `read` | Get an individual's profile files. Requires read:individual_files. |
| `files.updateIndividualFile` | `pushpaychms.api.files.updateIndividualFile` | `write` | Updates file. Requires write:individual_files. |
| `files.upload` | `pushpaychms.api.files.upload` | `destructive` | This endpoint creates a temporary file that can be associated to a type of file upload. Currently supports form response attachments. Requires write:files. |
| `files.uploadIndividualFile` | `pushpaychms.api.files.uploadIndividualFile` | `destructive` | Upload a file to an individual's profile. Requires write:individual_files. |
| `forms.addManager` | `pushpaychms.api.forms.addManager` | `destructive` | Add form manager. Requires write:forms. |
| `forms.createAutomation` | `pushpaychms.api.forms.createAutomation` | `destructive` | Create form automation. Requires write:forms. |
| `forms.createResponse` | `pushpaychms.api.forms.createResponse` | `write` | Create a new form response. Requires write:form_responses. |
| `forms.deleteAutomation` | `pushpaychms.api.forms.deleteAutomation` | `destructive` | Delete form automation. Requires write:forms. |
| `forms.deleteManager` | `pushpaychms.api.forms.deleteManager` | `destructive` | Remove form manager. Requires delete:forms. |
| `forms.get` | `pushpaychms.api.forms.get` | `read` | Get a specific form. Requires read:forms. |
| `forms.getIndividualForms` | `pushpaychms.api.forms.getIndividualForms` | `read` | Get list of forms individual manages. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_forms. |
| `forms.getResponse` | `pushpaychms.api.forms.getResponse` | `read` | get a form response. Requires read:form_responses. |
| `forms.list` | `pushpaychms.api.forms.list` | `read` | Get list of forms. Use page and per_page to continue and read the pagination object in the result. Requires read:forms. |
| `forms.listAutomations` | `pushpaychms.api.forms.listAutomations` | `read` | Get a list of form automations. Requires read:forms. |
| `forms.listIndividualFormResponses` | `pushpaychms.api.forms.listIndividualFormResponses` | `read` | Get an individual's form responses. Use page and per_page to continue and read the pagination object in the result. Requires read:form_responses. |
| `forms.listQuestions` | `pushpaychms.api.forms.listQuestions` | `read` | get a list of questions for a specific form. Use page and per_page to continue and read the pagination object in the result. Requires read:forms. |
| `forms.listRespondents` | `pushpaychms.api.forms.listRespondents` | `read` | Get the list of individuals you can make responses for. Use page and per_page to continue and read the pagination object in the result. Requires read:forms. |
| `forms.listResponses` | `pushpaychms.api.forms.listResponses` | `read` | Get a list of form responses. Use page and per_page to continue and read the pagination object in the result. Requires read:forms. |
| `forms.updateAutomation` | `pushpaychms.api.forms.updateAutomation` | `destructive` | Update form automation. Requires write:forms. |
| `groups.addMembers` | `pushpaychms.api.groups.addMembers` | `destructive` | Add individuals to a group. Requires write:group_members. |
| `groups.createMessageComment` | `pushpaychms.api.groups.createMessageComment` | `destructive` | Create group message comment. Requires write:messages. |
| `groups.deleteMembers` | `pushpaychms.api.groups.deleteMembers` | `destructive` | Remove individuals from a group. Requires write:group_members. |
| `groups.deleteMessage` | `pushpaychms.api.groups.deleteMessage` | `destructive` | Remove group message. Requires delete:messages. |
| `groups.deleteMessageComment` | `pushpaychms.api.groups.deleteMessageComment` | `destructive` | Remove group message comment. Requires delete:messages. |
| `groups.deletePhoto` | `pushpaychms.api.groups.deletePhoto` | `destructive` | Remove group's photo. Requires write:groups. |
| `groups.get` | `pushpaychms.api.groups.get` | `read` | Get group. Requires read:groups. |
| `groups.getAttendanceNeededCount` | `pushpaychms.api.groups.getAttendanceNeededCount` | `read` | Get the group attendance needed count. Requires read:events. |
| `groups.getIndividualsGroup` | `pushpaychms.api.groups.getIndividualsGroup` | `read` | Get individual's group membership details. Requires read:individual_groups. |
| `groups.getMessage` | `pushpaychms.api.groups.getMessage` | `read` | Get the group message details. Requires read:messages. |
| `groups.getSettings` | `pushpaychms.api.groups.getSettings` | `read` | Returns meeting, location, notifications, leader-privilege, organization, and attendance-grouping information for a single group in one round-trip. Caller must have canEditGroup permission on the target group. Requires read:groups. |
| `groups.joinGroup` | `pushpaychms.api.groups.joinGroup` | `write` | Join a group. Requires write:individual_groups. |
| `groups.leaveGroup` | `pushpaychms.api.groups.leaveGroup` | `destructive` | If you need to remove an individual from multiple groups at once, use the [/individuals/{id}/groups/bulk](#/groups/updateIndividualGroups) API instead. Requires write:individual_groups. |
| `groups.list` | `pushpaychms.api.groups.list` | `read` | Get groups. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listAdmin` | `pushpaychms.api.groups.listAdmin` | `read` | Get groups. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listAreas` | `pushpaychms.api.groups.listAreas` | `read` | Get Group Areas of Town. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listAttendance` | `pushpaychms.api.groups.listAttendance` | `read` | Get the group events in the timeframe. Requires read:events. |
| `groups.listAttendanceGroupings` | `pushpaychms.api.groups.listAttendanceGroupings` | `read` | Get group's attendance groupings. Requires write:groups. |
| `groups.listCalendar` | `pushpaychms.api.groups.listCalendar` | `read` | Get the group events in the timeframe. Requires read:events. |
| `groups.listEventOwnerCandidates` | `pushpaychms.api.groups.listEventOwnerCandidates` | `read` | Get group event owner candidates list. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listEvents` | `pushpaychms.api.groups.listEvents` | `read` | Get list of group events. Requires read:events. |
| `groups.listIndividualsGroups` | `pushpaychms.api.groups.listIndividualsGroups` | `read` | Get individuals groups. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_groups. |
| `groups.listIndividualsGroupsHistory` | `pushpaychms.api.groups.listIndividualsGroupsHistory` | `read` | Get individuals groups history. Requires read:individual_groups. |
| `groups.listIndividualsRequestingToJoinGroup` | `pushpaychms.api.groups.listIndividualsRequestingToJoinGroup` | `read` | Get individual's requesting to join the group. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members. |
| `groups.listLeaders` | `pushpaychms.api.groups.listLeaders` | `read` | Get group leaders list. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listMeetDays` | `pushpaychms.api.groups.listMeetDays` | `read` | Get Group Meet Days. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listMeetTimes` | `pushpaychms.api.groups.listMeetTimes` | `read` | Get Group Meet Times. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.listMembers` | `pushpaychms.api.groups.listMembers` | `read` | Get group members list. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members. |
| `groups.listMessageComments` | `pushpaychms.api.groups.listMessageComments` | `read` | Get the group message comments. Requires read:messages. |
| `groups.listMessages` | `pushpaychms.api.groups.listMessages` | `read` | Get group messages. Use page and per_page to continue and read the pagination object in the result. Requires read:messages. |
| `groups.listSpecialDays` | `pushpaychms.api.groups.listSpecialDays` | `read` | Get the group special days. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members. |
| `groups.listTypes` | `pushpaychms.api.groups.listTypes` | `read` | Get Group Types. Use page and per_page to continue and read the pagination object in the result. Requires read:groups. |
| `groups.searchParticipantCandidates` | `pushpaychms.api.groups.searchParticipantCandidates` | `write` | Runs the individual advanced-search filters with the caller's search and campus permissions, then excludes every existing association with the target group plus its coach and director. Results are ordered deterministically and contain only the fields needed by the add-member modal. The server caps each page at 100 rows. Use page and per_page to continue and read the pagination object in the result. Requires write:group_members. |
| `groups.syncGroupAttendanceGroupings` | `pushpaychms.api.groups.syncGroupAttendanceGroupings` | `write` | Sync group's attendance groupings. Requires write:groups. |
| `groups.update` | `pushpaychms.api.groups.update` | `destructive` | Update group (currently only main leader is implemented). Requires write:groups. |
| `groups.updateIndividualGroups` | `pushpaychms.api.groups.updateIndividualGroups` | `destructive` | Mass remove individual from multiple groups. Requires write:individual_groups. |
| `groups.updateIndividualsGroup` | `pushpaychms.api.groups.updateIndividualsGroup` | `destructive` | Update individual's group membership details. Requires write:individual_groups. |
| `groups.updateMemberRoles` | `pushpaychms.api.groups.updateMemberRoles` | `destructive` | Single endpoint for the "Change Roles" modal. Applies a primary role change (LEADER, MEMBER, MAIN_LEADER, or NONE for removal) and/or coach/director column toggles in one transaction, recording history_groups rows for every transition (status_id 110 for coach, 120 for director). At least one of primary_role, is_coach, or is_director must be provided. is_coach/is_director are single-individual only. Administrative-DB groups (interaction_type='d') skip history_groups writes for coach/director column changes — these synthetic groups don't keep individual involvement timelines, matching the legacy remove_director behavior in group_manage_list.php. Requires write:group_members. |
| `groups.updateMembers` | `pushpaychms.api.groups.updateMembers` | `destructive` | Update individuals status in a group. Requires write:group_members. |
| `groups.updateMessage` | `pushpaychms.api.groups.updateMessage` | `destructive` | Update group message. Requires write:messages. |
| `groups.updateMessageComment` | `pushpaychms.api.groups.updateMessageComment` | `destructive` | Update group message comment. Requires write:messages. |
| `groups.updateSettings` | `pushpaychms.api.groups.updateSettings` | `destructive` | Accepts any subset of the sections returned by GET /groups/{group_id}/settings. Each section is independently optional — sending only meeting updates only meeting fields. Within a section, only properties that are explicitly set are persisted. Returns the full updated settings shape on success. Concurrency model: last-write-wins (no optimistic-locking version field). Authorization: caller must have canEditGroup. Group Leaders are blocked (403) from writing the privileges, organization, or attendance_grouping_ids sections — those require admin / department-admin / master-admin rights. Requires write:groups. |
| `individuals.create` | `pushpaychms.api.individuals.create` | `write` | Creates an individual. Requires write:individuals. |
| `individuals.createNote` | `pushpaychms.api.individuals.createNote` | `write` | Create note. Requires write:individual_notes. |
| `individuals.deleteMessage` | `pushpaychms.api.individuals.deleteMessage` | `destructive` | Deletes a message. Requires write:individual_messages. |
| `individuals.deleteMessageReply` | `pushpaychms.api.individuals.deleteMessageReply` | `destructive` | Deletes a message reply. Requires write:individual_messages. |
| `individuals.deletePhoto` | `pushpaychms.api.individuals.deletePhoto` | `destructive` | Remove individual's photo. Requires write:individuals. |
| `individuals.get` | `pushpaychms.api.individuals.get` | `read` | Get details about an individual. Requires read:individuals. |
| `individuals.getDuplicateIndividualsForIndividual` | `pushpaychms.api.individuals.getDuplicateIndividualsForIndividual` | `read` | Get potential duplicates matching the giving query parameters. Requires read:individuals. |
| `individuals.getIgnoredIndividualsForIndividual` | `pushpaychms.api.individuals.getIgnoredIndividualsForIndividual` | `read` | Get profiles ingnored by an individual. Requires read:individuals. |
| `individuals.getMergedIndividualHistory` | `pushpaychms.api.individuals.getMergedIndividualHistory` | `read` | Returns a paginated list of merged individual records. Requires read:individuals. |
| `individuals.getMetricsDuplicates` | `pushpaychms.api.individuals.getMetricsDuplicates` | `read` | Get individual duplicate metrics. Requires read:individuals_metrics. |
| `individuals.getMetricsFormResponses` | `pushpaychms.api.individuals.getMetricsFormResponses` | `read` | Get aggregate information about an individual's form response history. Requires read:individuals_metrics. |
| `individuals.getMetricsGroups` | `pushpaychms.api.individuals.getMetricsGroups` | `read` | Get statistics about the individual's groups. Requires read:individuals_metrics. |
| `individuals.getPrivacySettings` | `pushpaychms.api.individuals.getPrivacySettings` | `read` | Get an individual's privacy settings. Requires read:individuals_privacy_settings. |
| `individuals.list` | `pushpaychms.api.individuals.list` | `read` | Get individuals. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listAbilities` | `pushpaychms.api.individuals.listAbilities` | `read` | Get an individual's my fit abilities. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listCategorizedTimelines` | `pushpaychms.api.individuals.listCategorizedTimelines` | `read` | Get an individual's timeline by categories. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listContextualTimelines` | `pushpaychms.api.individuals.listContextualTimelines` | `read` | Get an individual's timeline by context. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listDuplicateIndividuals` | `pushpaychms.api.individuals.listDuplicateIndividuals` | `read` | Matching Scores The following table shows how parameters are compared to individual fields, and what the resulting score is when they are considered a match. The soundex comparison is run on the first 4 characters of the two values. parameter \| individual field \| comparison \| score --------- \| ---------------- \| ------------ \| ----- last name \| last name \| exact match \| 10 last name \| last name \| soundex \| 7 first name \| legal name \| exact match \| 5 first name \| legal name \| soundex \| 4 first name \| middle name \| exact match \| 5 first name \| middle name \| soudex \| 4 first name \| first name \| exact match \| 8 first name \| first name \| sondex \| 5 email \| primary email \| exact match \| 16 phone \| mobile phone \| exact match \| 15 phone \| mobile phone \| last 7 match \| 10 phone \| home phone \| exact match \| 9 phone \| home phone \| last 7 match \| 6 phone \| work phone \| exact match \| 9 phone \| work phone \| last 7 match \| 6 street \| mailing street \| exact match \| 9 street \| home street \| exact match \| 9 street \| work street \| exact match \| 9. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listGifts` | `pushpaychms.api.individuals.listGifts` | `read` | Get an individual's my fit gifts. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listHistory` | `pushpaychms.api.individuals.listHistory` | `read` | Gets recent edits associated with the individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listMergeIndividuals` | `pushpaychms.api.individuals.listMergeIndividuals` | `read` | Find profiles to merge with another profile. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listMessageReplies` | `pushpaychms.api.individuals.listMessageReplies` | `read` | Gets messages replies for an individual message. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_messages. |
| `individuals.listMessages` | `pushpaychms.api.individuals.listMessages` | `read` | Gets messages sent or received by an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_messages. |
| `individuals.listMetricsAttendance` | `pushpaychms.api.individuals.listMetricsAttendance` | `read` | Get individual attendance metrics. Requires read:individuals_metrics. |
| `individuals.listMetricsAttendanceRange` | `pushpaychms.api.individuals.listMetricsAttendanceRange` | `read` | Get occurrence of first and latest individual attendance metrics. Requires read:individuals_metrics. |
| `individuals.listMetricsGiving` | `pushpaychms.api.individuals.listMetricsGiving` | `read` | Get individual giving metrics. Requires read:individuals_metrics. |
| `individuals.listMetricsGivingRange` | `pushpaychms.api.individuals.listMetricsGivingRange` | `read` | Get occurrence of first and latest individual giving metrics. Requires read:individuals_metrics. |
| `individuals.listMetricsGroupsHistory` | `pushpaychms.api.individuals.listMetricsGroupsHistory` | `read` | Get the individual's group totals for the past X months. Requires read:individuals_metrics. |
| `individuals.listMetricsServing` | `pushpaychms.api.individuals.listMetricsServing` | `read` | Get individual serving metrics. Requires read:individuals_metrics. |
| `individuals.listMetricsServingRange` | `pushpaychms.api.individuals.listMetricsServingRange` | `read` | Get occurrence of first and latest individual serving metrics. Requires read:individuals_metrics. |
| `individuals.listNotes` | `pushpaychms.api.individuals.listNotes` | `read` | Get notes for an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes. |
| `individuals.listPassions` | `pushpaychms.api.individuals.listPassions` | `read` | Get an individual's my fit passions. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.listPledges` | `pushpaychms.api.individuals.listPledges` | `read` | Get an individual's pledges. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_pledges. |
| `individuals.listScheduledGifts` | `pushpaychms.api.individuals.listScheduledGifts` | `read` | Get an individual's scheduled gifts. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_scheduled_gifts. |
| `individuals.listSocialNetworks` | `pushpaychms.api.individuals.listSocialNetworks` | `read` | Get an individual's social networks. Requires read:individuals. |
| `individuals.listTimeline` | `pushpaychms.api.individuals.listTimeline` | `read` | Get an individual's timeline. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals. |
| `individuals.mergeIndividuals` | `pushpaychms.api.individuals.mergeIndividuals` | `destructive` | Merge the loser individual profile into the winner's. Requires write:individuals. |
| `individuals.sendIndividualMessage` | `pushpaychms.api.individuals.sendIndividualMessage` | `destructive` | Sends an individual a message. Requires write:individual_messages. |
| `individuals.sendIndividualMessageReply` | `pushpaychms.api.individuals.sendIndividualMessageReply` | `destructive` | Sends a reply to an individual message. Requires write:individual_messages. |
| `individuals.update` | `pushpaychms.api.individuals.update` | `write` | Updates individual. Requires write:individuals. |
| `individuals.updateContactInfo` | `pushpaychms.api.individuals.updateContactInfo` | `write` | Updates individual's contact info. Requires write:individuals. |
| `individuals.updateMessage` | `pushpaychms.api.individuals.updateMessage` | `write` | Edit an individual a message. Requires write:individual_messages. |
| `individuals.updateMessageReply` | `pushpaychms.api.individuals.updateMessageReply` | `write` | Edit an individual a message reply. Requires write:individual_messages. |
| `individuals.updatePrivacySettings` | `pushpaychms.api.individuals.updatePrivacySettings` | `destructive` | Update an individual's privacy settings. Requires write:individuals_privacy_settings. |
| `individuals.updateScheduledGift` | `pushpaychms.api.individuals.updateScheduledGift` | `destructive` | Update an individual's scheduled gift. Requires write:individual_scheduled_gifts. |
| `individuals.updateSocialNetworks` | `pushpaychms.api.individuals.updateSocialNetworks` | `write` | Update an individual's social networks. Requires write:individuals. |
| `needs.create` | `pushpaychms.api.needs.create` | `write` | Create need. Requires write:needs. |
| `needs.createItem` | `pushpaychms.api.needs.createItem` | `write` | Create need item. Requires write:needs. |
| `needs.delete` | `pushpaychms.api.needs.delete` | `destructive` | Remove a need. Requires delete:needs. |
| `needs.deleteItem` | `pushpaychms.api.needs.deleteItem` | `destructive` | Remove need item. Requires delete:needs. |
| `needs.deleteItemAssignee` | `pushpaychms.api.needs.deleteItemAssignee` | `destructive` | Remove need item's assignee. Requires write:needs. |
| `needs.listGroupNeeds` | `pushpaychms.api.needs.listGroupNeeds` | `read` | Get group needs. Use page and per_page to continue and read the pagination object in the result. Requires read:needs. |
| `needs.listIndividualNeeds` | `pushpaychms.api.needs.listIndividualNeeds` | `read` | Get list of needs an individual coordinates. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_needs. |
| `needs.listItems` | `pushpaychms.api.needs.listItems` | `read` | Get need items. Use page and per_page to continue and read the pagination object in the result. Requires read:needs. |
| `needs.reassignNeedCoordinator` | `pushpaychms.api.needs.reassignNeedCoordinator` | `destructive` | Reassign need coordinator. Requires write:needs. |
| `needs.sendNeedInformEmail` | `pushpaychms.api.needs.sendNeedInformEmail` | `destructive` | Send need inform emails. Requires write:needs. |
| `needs.update` | `pushpaychms.api.needs.update` | `write` | Update a need. Requires write:needs. |
| `needs.updateItem` | `pushpaychms.api.needs.updateItem` | `write` | Update need item. Requires write:needs. |
| `needs.updateItemAssignee` | `pushpaychms.api.needs.updateItemAssignee` | `write` | Update need item's assignee. Requires write:needs. |
| `notes.delete` | `pushpaychms.api.notes.delete` | `destructive` | Delete note. Requires delete:notes. |
| `notes.get` | `pushpaychms.api.notes.get` | `read` | Get note. Requires read:notes. |
| `notes.list` | `pushpaychms.api.notes.list` | `read` | Get notes. Use page and per_page to continue and read the pagination object in the result. Requires read:notes. |
| `notes.listIndividualNoteLeaders` | `pushpaychms.api.notes.listIndividualNoteLeaders` | `read` | Get the sharing level leaders associated to an individual's notes. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes. |
| `notes.update` | `pushpaychms.api.notes.update` | `write` | Updates note. Requires write:notes. |
| `sacraments.create` | `pushpaychms.api.sacraments.create` | `write` | Create individual sacrament. Requires write:individuals. |
| `sacraments.deleteIndividualSacrament` | `pushpaychms.api.sacraments.deleteIndividualSacrament` | `destructive` | Delete an individual sacrament. Requires write:individuals. |
| `sacraments.get` | `pushpaychms.api.sacraments.get` | `read` | gets individual sacraments. Requires read:individuals. |
| `sacraments.updateIndividualSacrament` | `pushpaychms.api.sacraments.updateIndividualSacrament` | `write` | Update individual sacrament. Requires write:individuals. |
| `savedSearches.addUpdateSavedAdvancedSearchIndividual` | `pushpaychms.api.savedSearches.addUpdateSavedAdvancedSearchIndividual` | `write` | Update and share individual saved searches. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches. |
| `savedSearches.deleteSavedSearch` | `pushpaychms.api.savedSearches.deleteSavedSearch` | `destructive` | Delete an advanced search. Requires write:advanced_searches. |
| `savedSearches.duplicateSavedAdvancedSearch` | `pushpaychms.api.savedSearches.duplicateSavedAdvancedSearch` | `write` | Create a duplicate of a saved search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches. |
| `savedSearches.leaveSavedSearch` | `pushpaychms.api.savedSearches.leaveSavedSearch` | `destructive` | Removes an individual's association with a saved search. Requires write:advanced_searches. |
| `savedSearches.listSavedAdvancedSearch` | `pushpaychms.api.savedSearches.listSavedAdvancedSearch` | `read` | Search for an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `savedSearches.listSavedAdvancedSearches` | `pushpaychms.api.savedSearches.listSavedAdvancedSearches` | `read` | Search for the user's saved searches. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `savedSearches.listSavedAdvancedSearchesList` | `pushpaychms.api.savedSearches.listSavedAdvancedSearchesList` | `read` | Search for a user's list of saved advanced searches. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `savedSearches.listSavedAdvancedSearchIndividual` | `pushpaychms.api.savedSearches.listSavedAdvancedSearchIndividual` | `read` | Get the individual associated with the saved search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `savedSearches.listSavedAdvancedSearchIndividuals` | `pushpaychms.api.savedSearches.listSavedAdvancedSearchIndividuals` | `read` | Get the individuals associated with the saved search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `savedSearches.updateSavedSearchIndividualStar` | `pushpaychms.api.savedSearches.updateSavedSearchIndividualStar` | `write` | Update whether a saved search is starred or not. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches. |
| `scheduleCategories.createCategoryFile` | `pushpaychms.api.scheduleCategories.createCategoryFile` | `destructive` | Upload file for category. Requires write:scheduling. |
| `scheduleCategories.createCategoryOrganizer` | `pushpaychms.api.scheduleCategories.createCategoryOrganizer` | `destructive` | Create new category organizer. Requires write:scheduling. |
| `scheduleCategories.createPlanOrganizer` | `pushpaychms.api.scheduleCategories.createPlanOrganizer` | `destructive` | Create a plan organizer. Requires write:scheduling. |
| `scheduleCategories.createScheduleCategory` | `pushpaychms.api.scheduleCategories.createScheduleCategory` | `destructive` | Creates a new category e.g. Children's Ministry. Requires write:scheduling. |
| `scheduleCategories.createScheduleServicePlan` | `pushpaychms.api.scheduleCategories.createScheduleServicePlan` | `destructive` | Create a service plan. Requires write:scheduling. |
| `scheduleCategories.createServingRotationPlan` | `pushpaychms.api.scheduleCategories.createServingRotationPlan` | `destructive` | Create a serving rotation. Requires write:scheduling. |
| `scheduleCategories.deleteEvents` | `pushpaychms.api.scheduleCategories.deleteEvents` | `destructive` | Delete multiple schedule events. Requires write:scheduling. |
| `scheduleCategories.deletePlanOrganizer` | `pushpaychms.api.scheduleCategories.deletePlanOrganizer` | `destructive` | Remove a plan organizer. Requires write:scheduling. |
| `scheduleCategories.deleteScheduleCategory` | `pushpaychms.api.scheduleCategories.deleteScheduleCategory` | `destructive` | Deletes a category. Requires read:scheduling. |
| `scheduleCategories.deleteSchedules` | `pushpaychms.api.scheduleCategories.deleteSchedules` | `destructive` | Delete multiple schedules. Requires write:scheduling. |
| `scheduleCategories.deleteServingRotationPlan` | `pushpaychms.api.scheduleCategories.deleteServingRotationPlan` | `destructive` | Delete a serving rotation. Requires write:scheduling. |
| `scheduleCategories.get` | `pushpaychms.api.scheduleCategories.get` | `read` | Gets a category. Requires read:scheduling. |
| `scheduleCategories.getNotificationMetrics` | `pushpaychms.api.scheduleCategories.getNotificationMetrics` | `read` | Gets notification metrics. Requires read:scheduling. |
| `scheduleCategories.list` | `pushpaychms.api.scheduleCategories.list` | `read` | Gets all categories. Requires read:scheduling. |
| `scheduleCategories.listCategoryEvents` | `pushpaychms.api.scheduleCategories.listCategoryEvents` | `read` | Gets events in the category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleCategories.listCategoryIndividuals` | `pushpaychms.api.scheduleCategories.listCategoryIndividuals` | `read` | Gets individuals serving in a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleCategories.listCategoryOrganizers` | `pushpaychms.api.scheduleCategories.listCategoryOrganizers` | `read` | Get category's organizers. Requires read:scheduling. |
| `scheduleCategories.listPlanOrganizers` | `pushpaychms.api.scheduleCategories.listPlanOrganizers` | `read` | Get plan organizers. Requires write:scheduling. |
| `scheduleCategories.listScheduleDates` | `pushpaychms.api.scheduleCategories.listScheduleDates` | `read` | Get available schedule dates for a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleCategories.listScheduleServicePlan` | `pushpaychms.api.scheduleCategories.listScheduleServicePlan` | `read` | Get category service plans. Requires write:scheduling. |
| `scheduleCategories.listServingRotations` | `pushpaychms.api.scheduleCategories.listServingRotations` | `read` | Get serving rotations for a category. Requires read:scheduling. |
| `scheduleCategories.messageVolunteers` | `pushpaychms.api.scheduleCategories.messageVolunteers` | `destructive` | Sends notifications. Requires write:scheduling. |
| `scheduleCategories.sendScheduleCategoryNotifications` | `pushpaychms.api.scheduleCategories.sendScheduleCategoryNotifications` | `destructive` | Sends notifications. Requires write:scheduling. |
| `scheduleCategories.updateScheduleCategory` | `pushpaychms.api.scheduleCategories.updateScheduleCategory` | `destructive` | Updates a category. Requires write:scheduling. |
| `scheduleCategories.updateServingRotationPlan` | `pushpaychms.api.scheduleCategories.updateServingRotationPlan` | `destructive` | Update a serving rotation. Requires write:scheduling. |
| `scheduleEvents.assignServingRotationToEvent` | `pushpaychms.api.scheduleEvents.assignServingRotationToEvent` | `destructive` | Assign a serving rotation to an event. Requires write:scheduling. |
| `scheduleEvents.conflictsServingRotationToEvent` | `pushpaychms.api.scheduleEvents.conflictsServingRotationToEvent` | `read` | Get event assignment conflicts with serving rotation. Requires read:scheduling. |
| `scheduleEvents.copyEventAssignmentsEvent` | `pushpaychms.api.scheduleEvents.copyEventAssignmentsEvent` | `destructive` | Update an event with assignments from another event. Requires write:scheduling. |
| `scheduleEvents.copyEventsAssignmentsEvent` | `pushpaychms.api.scheduleEvents.copyEventsAssignmentsEvent` | `destructive` | Update multiple events with assignments from another event. Requires write:scheduling. |
| `scheduleEvents.createEventFile` | `pushpaychms.api.scheduleEvents.createEventFile` | `destructive` | Upload file for event. Requires write:scheduling. |
| `scheduleEvents.getSchedulingEvent` | `pushpaychms.api.scheduleEvents.getSchedulingEvent` | `read` | Get scheduling event. Requires read:scheduling. |
| `scheduleEvents.setCheckinLabels` | `pushpaychms.api.scheduleEvents.setCheckinLabels` | `destructive` | Sets event checkin labels status. Requires write:scheduling. |
| `scheduleEvents.updateEventPositionsAssociatedTimes` | `pushpaychms.api.scheduleEvents.updateEventPositionsAssociatedTimes` | `destructive` | Updates all event position associated times in an event. Requires write:schedules. |
| `scheduleEvents.updateSchedulingEvent` | `pushpaychms.api.scheduleEvents.updateSchedulingEvent` | `destructive` | Update an event. Requires write:scheduling. |
| `scheduleFamilies.createFamilyBlockoutDate` | `pushpaychms.api.scheduleFamilies.createFamilyBlockoutDate` | `destructive` | Create a blockout date range for all family members. Requires write:scheduling, write:serving_preferences. |
| `scheduleFamilies.listFamilyAssignments` | `pushpaychms.api.scheduleFamilies.listFamilyAssignments` | `read` | Gets a family's assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleFamilies.listFamilyBlockoutDates` | `pushpaychms.api.scheduleFamilies.listFamilyBlockoutDates` | `read` | Get a familiy's blockout dates for a date range. Requires read:scheduling, read:serving_preferences. |
| `scheduleFamilies.listFamilyOpenEventPositions` | `pushpaychms.api.scheduleFamilies.listFamilyOpenEventPositions` | `read` | Get a family's open event positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleFamilies.updateFamilyAssignments` | `pushpaychms.api.scheduleFamilies.updateFamilyAssignments` | `destructive` | Updates all assignments to given status for a family. Requires read:scheduling. |
| `scheduleIndividuals.createIndividualBlockoutDate` | `pushpaychms.api.scheduleIndividuals.createIndividualBlockoutDate` | `destructive` | Create a blockout date range. Requires write:scheduling, write:serving_preferences. |
| `scheduleIndividuals.createVolunteerPosition` | `pushpaychms.api.scheduleIndividuals.createVolunteerPosition` | `destructive` | Adds an individual to positions. Requires write:scheduling. |
| `scheduleIndividuals.getIndividualOpenEventPosition` | `pushpaychms.api.scheduleIndividuals.getIndividualOpenEventPosition` | `read` | Get an individual's open event position. Requires read:scheduling. |
| `scheduleIndividuals.getIndividualUnifiedServingPreferences` | `pushpaychms.api.scheduleIndividuals.getIndividualUnifiedServingPreferences` | `read` | Replaces the deprecated /scheduling/individuals/{id}/preferences and /scheduling/individuals/{individual_id}/preference_times endpoints. Requires read:scheduling, read:serving_preferences. |
| `scheduleIndividuals.listIndividualBlockoutDates` | `pushpaychms.api.scheduleIndividuals.listIndividualBlockoutDates` | `read` | Get an individuals blockout dates for a date range. Requires read:scheduling, read:serving_preferences. |
| `scheduleIndividuals.listIndividualOpenEventPositions` | `pushpaychms.api.scheduleIndividuals.listIndividualOpenEventPositions` | `read` | Get an individual's open event positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleIndividuals.listIndividualPositions` | `pushpaychms.api.scheduleIndividuals.listIndividualPositions` | `read` | Get an individual's filled positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduleIndividuals.updateIndividualUnifiedServingPreferences` | `pushpaychms.api.scheduleIndividuals.updateIndividualUnifiedServingPreferences` | `destructive` | Replaces the deprecated /scheduling/individuals/{id}/preferences and /scheduling/preference_times/{id} endpoints. Requires write:scheduling, write:serving_preferences. |
| `schedulePositions.createVolunteer` | `pushpaychms.api.schedulePositions.createVolunteer` | `destructive` | Adds a volunteer to the position. Requires write:scheduling. |
| `schedulePositions.migrateVolunteer` | `pushpaychms.api.schedulePositions.migrateVolunteer` | `destructive` | Pulls group members into a position. Requires write:scheduling. |
| `schedulePositions.searchPositions` | `pushpaychms.api.schedulePositions.searchPositions` | `read` | Search for positions. Requires read:scheduling. |
| `schedulePositions.updatePosition` | `pushpaychms.api.schedulePositions.updatePosition` | `destructive` | Update a position. Requires write:scheduling. |
| `schedules.createMany` | `pushpaychms.api.schedules.createMany` | `destructive` | Create new schedules. Requires write:scheduling. |
| `schedules.createOrganizer` | `pushpaychms.api.schedules.createOrganizer` | `destructive` | Create a schedule organizer. Requires write:scheduling. |
| `schedules.createServingReminderTime` | `pushpaychms.api.schedules.createServingReminderTime` | `destructive` | Create a serving reminder time. Requires write:scheduling. |
| `schedules.delete` | `pushpaychms.api.schedules.delete` | `destructive` | Delete a schedule. Requires write:scheduling. |
| `schedules.deleteOrganizer` | `pushpaychms.api.schedules.deleteOrganizer` | `destructive` | Remove a schedule organizer. Requires write:scheduling. |
| `schedules.get` | `pushpaychms.api.schedules.get` | `read` | Get a schedule. Requires read:scheduling. |
| `schedules.list` | `pushpaychms.api.schedules.list` | `read` | Get schedules for a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `schedules.listAssignmentMetrics` | `pushpaychms.api.schedules.listAssignmentMetrics` | `read` | Get schedule assignment metrics. Requires read:scheduling. |
| `schedules.listOrganizer` | `pushpaychms.api.schedules.listOrganizer` | `read` | Get schedule organizers. Requires write:scheduling. |
| `schedules.listServingReminderTimes` | `pushpaychms.api.schedules.listServingReminderTimes` | `read` | Get the serving reminder times for the schedule. Requires write:scheduling. |
| `schedules.messageSchedulers` | `pushpaychms.api.schedules.messageSchedulers` | `destructive` | Sends a message to the schedule's schedulers. Requires write:scheduling, write:scheduling_assignments. |
| `schedules.openEventPositions` | `pushpaychms.api.schedules.openEventPositions` | `destructive` | Sets event positions as open or closed. Requires write:scheduling. |
| `schedules.openScheduleNotification` | `pushpaychms.api.schedules.openScheduleNotification` | `destructive` | Sends schedule notification for open positions. Requires write:scheduling. |
| `schedules.openScheduleNotificationRecipients` | `pushpaychms.api.schedules.openScheduleNotificationRecipients` | `read` | Gets recipient info. Requires read:scheduling. |
| `schedules.update` | `pushpaychms.api.schedules.update` | `destructive` | Updates the schedule. Requires write:scheduling. |
| `scheduleTeams.createTeamOrganizer` | `pushpaychms.api.scheduleTeams.createTeamOrganizer` | `destructive` | Create a team organizer. Requires write:scheduling. |
| `scheduleTeams.deleteTeamOrganizer` | `pushpaychms.api.scheduleTeams.deleteTeamOrganizer` | `destructive` | Remove a team organizer. Requires write:scheduling. |
| `scheduleTeams.listTeamOrganizers` | `pushpaychms.api.scheduleTeams.listTeamOrganizers` | `read` | Get team organizers. Requires write:scheduling. |
| `scheduleTeams.searchTeams` | `pushpaychms.api.scheduleTeams.searchTeams` | `read` | Search teams. Requires read:scheduling. |
| `scheduling.listIndividualAssignments` | `pushpaychms.api.scheduling.listIndividualAssignments` | `read` | Gets an individual's assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling. |
| `scheduling.updateIndividualAssignments` | `pushpaychms.api.scheduling.updateIndividualAssignments` | `write` | Updates all assignments to given status. Requires read:scheduling. |
| `search.listDepartmentDetailAdvancedSearchResults` | `pushpaychms.api.search.listDepartmentDetailAdvancedSearchResults` | `write` | Search for department details. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listEventAttendanceAdvancedSearchResults` | `pushpaychms.api.search.listEventAttendanceAdvancedSearchResults` | `write` | Search for event attendance. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listGroupAdvancedSearchResults` | `pushpaychms.api.search.listGroupAdvancedSearchResults` | `write` | Search for groups. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listIndividualAdvancedSearchResults` | `pushpaychms.api.search.listIndividualAdvancedSearchResults` | `write` | Search for individuals. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listIndividualGroupAdvancedSearchResults` | `pushpaychms.api.search.listIndividualGroupAdvancedSearchResults` | `write` | Search for groups associated to an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listScheduleAdvancedSearchResults` | `pushpaychms.api.search.listScheduleAdvancedSearchResults` | `write` | Search for schedules. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listScheduleFileAdvancedSearchResults` | `pushpaychms.api.search.listScheduleFileAdvancedSearchResults` | `write` | Search for scheduling files. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listScheduleTotalAdvancedSearchResults` | `pushpaychms.api.search.listScheduleTotalAdvancedSearchResults` | `write` | Search for totals for schedule results. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingAssignmentAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingAssignmentAdvancedSearchResults` | `write` | Search for scheduling assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingCategoriesAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingCategoriesAdvancedSearchResults` | `write` | Search for scheduling categories. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingIndividualAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingIndividualAdvancedSearchResults` | `write` | Search for individuals under a scheduling context. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingOrganizerAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingOrganizerAdvancedSearchResults` | `destructive` | Search for scheduling organizers. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingPositionAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingPositionAdvancedSearchResults` | `write` | Search for scheduling positions. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSchedulingVolunteerAdvancedSearchResults` | `pushpaychms.api.search.listSchedulingVolunteerAdvancedSearchResults` | `write` | Search for scheduling volunteers. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.listSongAdvancedSearchResults` | `pushpaychms.api.search.listSongAdvancedSearchResults` | `write` | Search for songs. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches. |
| `search.saveAdvancedSearch` | `pushpaychms.api.search.saveAdvancedSearch` | `write` | Save an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches. |
| `search.updateAdvancedSearch` | `pushpaychms.api.search.updateAdvancedSearch` | `write` | Update an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches. |
| `servicePlans.createScheduleServicePlanItem` | `pushpaychms.api.servicePlans.createScheduleServicePlanItem` | `write` | Create a service plan item. Requires write:scheduling. |
| `servicePlans.deleteScheduleServicePlan` | `pushpaychms.api.servicePlans.deleteScheduleServicePlan` | `destructive` | Delete a service plan. Requires write:scheduling. |
| `servicePlans.deleteScheduleServicePlanItem` | `pushpaychms.api.servicePlans.deleteScheduleServicePlanItem` | `destructive` | delete a service plan item. Requires write:scheduling. |
| `servicePlans.updateBulkServicePlanItems` | `pushpaychms.api.servicePlans.updateBulkServicePlanItems` | `write` | Update bulk service plan items. Requires write:scheduling. |
| `servicePlans.updateScheduleServicePlan` | `pushpaychms.api.servicePlans.updateScheduleServicePlan` | `write` | Update a service plan. Requires write:scheduling. |
| `servicePlans.updateScheduleServicePlanItem` | `pushpaychms.api.servicePlans.updateScheduleServicePlanItem` | `write` | Update a service plan item. Requires write:scheduling. |
| `servingReminders.deleteTime` | `pushpaychms.api.servingReminders.deleteTime` | `destructive` | Delete a serving reminder time. Requires write:scheduling. |
| `servingReminders.updateTime` | `pushpaychms.api.servingReminders.updateTime` | `write` | Update serving reminder time. Requires write:scheduling. |
| `servingRotations.createPositionAssignment` | `pushpaychms.api.servingRotations.createPositionAssignment` | `write` | Creates serving rotation position assignments. Requires write:scheduling. |
| `servingRotations.listPositionCandidates` | `pushpaychms.api.servingRotations.listPositionCandidates` | `read` | Get serving rotation position candidates. Requires read:scheduling. |
| `servingRotations.updatePosition` | `pushpaychms.api.servingRotations.updatePosition` | `write` | Updates the quantity required for a serving rotation position. Requires write:scheduling. |
| `session.get` | `pushpaychms.api.session.get` | `read` | Returns the individual associated with the access token. |
| `settings.listFinancialSettings` | `pushpaychms.api.settings.listFinancialSettings` | `read` | Returns organization financial settings. Requires read:settings_financial. |
| `settings.updateFinancialSettings` | `pushpaychms.api.settings.updateFinancialSettings` | `destructive` | Update organization financial settings. Requires write:settings_financial. |
| `songs.getDetail` | `pushpaychms.api.songs.getDetail` | `read` | Get song detail. Requires read:scheduling. |
| `songs.getVersionLinks` | `pushpaychms.api.songs.getVersionLinks` | `read` | Get song version links. Requires read:scheduling. |
| `stepIndividuals.complete` | `pushpaychms.api.stepIndividuals.complete` | `destructive` | Mark the person done and run the step’s actions, which can send mail or change group, event, workflow or profile records. Supply completed_date in church local time as YYYY-MM-DD HH:MM:SS. Requires write:step_individuals. |
| `stepIndividuals.delete` | `pushpaychms.api.stepIndividuals.delete` | `destructive` | Delete a step individual. Requires delete:step_individuals. |
| `stepIndividuals.get` | `pushpaychms.api.stepIndividuals.get` | `read` | Get a step individual by ID. Requires read:step_individuals. |
| `stepIndividuals.list` | `pushpaychms.api.stepIndividuals.list` | `read` | List all step individuals across all steps. Use page and per_page to continue and read the pagination object in the result. Requires read:step_individuals. |
| `stepIndividuals.update` | `pushpaychms.api.stepIndividuals.update` | `write` | Update a step individual. Supply completed_date in church local time as YYYY-MM-DD HH:MM:SS. Requires write:step_individuals. |
| `templates.create` | `pushpaychms.api.templates.create` | `write` | create a new template. Requires write:templates. |
| `templates.delete` | `pushpaychms.api.templates.delete` | `destructive` | delete a template. Requires write:templates. |
| `templates.get` | `pushpaychms.api.templates.get` | `read` | get a single template. Requires read:templates. |
| `templates.list` | `pushpaychms.api.templates.list` | `read` | Search and filter templates. Requires read:templates. |
| `templates.update` | `pushpaychms.api.templates.update` | `write` | edit a template. Requires write:templates. |
| `templates.useTemplateToCreateEntity` | `pushpaychms.api.templates.useTemplateToCreateEntity` | `write` | Use a template to create a new entity, such as a form or mail merge. Requires write:templates. |
| `volunteers.update` | `pushpaychms.api.volunteers.update` | `destructive` | updates a volunteer. Requires write:scheduling. |
| `workflows.get` | `pushpaychms.api.workflows.get` | `read` | Get a workflow by ID. Requires read:workflows. |
| `workflows.list` | `pushpaychms.api.workflows.list` | `read` | List workflows. Use page and per_page to continue and read the pagination object in the result. Requires read:workflows. |
| `workflows.listManagers` | `pushpaychms.api.workflows.listManagers` | `read` | Get the managers of a specific workflow. Requires read:workflow_managers. |
| `workflowSteps.get` | `pushpaychms.api.workflowSteps.get` | `read` | Get a step by ID. Requires read:steps. |
| `workflowSteps.list` | `pushpaychms.api.workflowSteps.list` | `read` | List steps across all workflows. Use page and per_page to continue and read the pagination object in the result. Requires read:steps. |
| `workflowSteps.listForWorkflow` | `pushpaychms.api.workflowSteps.listForWorkflow` | `read` | Get a list of steps in a workflow. Use page and per_page to continue and read the pagination object in the result. Requires read:workflows. |
| `workflowSteps.listManagers` | `pushpaychms.api.workflowSteps.listManagers` | `read` | Get the managers assigned to a step. Requires read:step_managers. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pushpaychms

## License

Apache-2.0
