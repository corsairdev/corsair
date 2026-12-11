# @corsair-dev/planningcenteronline

Manage Planning Center people, schedules, groups, service plans, and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/planningcenteronline
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `api.organization.get` | `planningcenteronline.api.api.organization.get` | `read` | Read a Organization in Planning Center Api using API version 2026-09-24. |
| `api.organization.list` | `planningcenteronline.api.api.organization.list` | `read` | List Organization records in Planning Center Api using API version 2026-09-24. Use the response links and metadata to navigate pages. |
| `calendar.event.get` | `planningcenteronline.api.calendar.event.get` | `read` | Read a Event in Planning Center Calendar using API version 2026-10-19. |
| `calendar.event.list` | `planningcenteronline.api.calendar.event.list` | `read` | List Event records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages. |
| `calendar.eventInstance.get` | `planningcenteronline.api.calendar.eventInstance.get` | `read` | Read a EventInstance in Planning Center Calendar using API version 2026-10-19. |
| `calendar.eventInstance.list` | `planningcenteronline.api.calendar.eventInstance.list` | `read` | List EventInstance records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages. |
| `calendar.eventResourceRequest.get` | `planningcenteronline.api.calendar.eventResourceRequest.get` | `read` | Read a EventResourceRequest in Planning Center Calendar using API version 2026-10-19. |
| `calendar.eventResourceRequest.list` | `planningcenteronline.api.calendar.eventResourceRequest.list` | `read` | List EventResourceRequest records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages. |
| `calendar.resource.create` | `planningcenteronline.api.calendar.resource.create` | `write` | Create a Resource in Planning Center Calendar using API version 2026-10-19. |
| `calendar.resource.delete` | `planningcenteronline.api.calendar.resource.delete` | `destructive` | Delete a Resource in Planning Center Calendar using API version 2026-10-19. |
| `calendar.resource.get` | `planningcenteronline.api.calendar.resource.get` | `read` | Read a Resource in Planning Center Calendar using API version 2026-10-19. |
| `calendar.resource.list` | `planningcenteronline.api.calendar.resource.list` | `read` | List Resource records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages. |
| `calendar.resource.update` | `planningcenteronline.api.calendar.resource.update` | `write` | Update a Resource in Planning Center Calendar using API version 2026-10-19. |
| `calendar.roomSetup.get` | `planningcenteronline.api.calendar.roomSetup.get` | `read` | Read a RoomSetup in Planning Center Calendar using API version 2026-10-19. |
| `calendar.roomSetup.list` | `planningcenteronline.api.calendar.roomSetup.list` | `read` | List RoomSetup records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages. |
| `checkIns.checkIn.get` | `planningcenteronline.api.checkIns.checkIn.get` | `read` | Read a CheckIn in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.checkIn.list` | `planningcenteronline.api.checkIns.checkIn.list` | `read` | List CheckIn records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.checkInGroup.get` | `planningcenteronline.api.checkIns.checkInGroup.get` | `read` | Read a CheckInGroup in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.checkInGroup.list` | `planningcenteronline.api.checkIns.checkInGroup.list` | `read` | List CheckInGroup records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.event.get` | `planningcenteronline.api.checkIns.event.get` | `read` | Read a Event in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.event.list` | `planningcenteronline.api.checkIns.event.list` | `read` | List Event records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.eventPeriod.get` | `planningcenteronline.api.checkIns.eventPeriod.get` | `read` | Read a EventPeriod in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.eventPeriod.list` | `planningcenteronline.api.checkIns.eventPeriod.list` | `read` | List EventPeriod records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.eventTime.get` | `planningcenteronline.api.checkIns.eventTime.get` | `read` | Read a EventTime in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.eventTime.list` | `planningcenteronline.api.checkIns.eventTime.list` | `read` | List EventTime records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.location.get` | `planningcenteronline.api.checkIns.location.get` | `read` | Read a Location in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.location.list` | `planningcenteronline.api.checkIns.location.list` | `read` | List Location records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `checkIns.station.get` | `planningcenteronline.api.checkIns.station.get` | `read` | Read a Station in Planning Center Check Ins using API version 2025-05-28. |
| `checkIns.station.list` | `planningcenteronline.api.checkIns.station.list` | `read` | List Station records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages. |
| `current.organization.get` | `planningcenteronline.api.current.organization.get` | `read` | Read a Organization in Planning Center Current using API version 2018-08-01. |
| `current.organization.list` | `planningcenteronline.api.current.organization.list` | `read` | List Organization records in Planning Center Current using API version 2018-08-01. Use the response links and metadata to navigate pages. |
| `current.person.get` | `planningcenteronline.api.current.person.get` | `read` | Read a Person in Planning Center Current using API version 2018-08-01. |
| `current.person.list` | `planningcenteronline.api.current.person.list` | `read` | List Person records in Planning Center Current using API version 2018-08-01. Use the response links and metadata to navigate pages. |
| `giving.batch.get` | `planningcenteronline.api.giving.batch.get` | `read` | Read a Batch in Planning Center Giving using API version 2019-10-18. |
| `giving.batch.list` | `planningcenteronline.api.giving.batch.list` | `read` | List Batch records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.batchGroup.get` | `planningcenteronline.api.giving.batchGroup.get` | `read` | Read a BatchGroup in Planning Center Giving using API version 2019-10-18. |
| `giving.batchGroup.list` | `planningcenteronline.api.giving.batchGroup.list` | `read` | List BatchGroup records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.campus.get` | `planningcenteronline.api.giving.campus.get` | `read` | Read a Campus in Planning Center Giving using API version 2019-10-18. |
| `giving.campus.list` | `planningcenteronline.api.giving.campus.list` | `read` | List Campus records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.donation.get` | `planningcenteronline.api.giving.donation.get` | `read` | Read a Donation in Planning Center Giving using API version 2019-10-18. |
| `giving.donation.list` | `planningcenteronline.api.giving.donation.list` | `read` | List Donation records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.donorSummary.list` | `planningcenteronline.api.giving.donorSummary.list` | `read` | List DonorSummary records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.fund.get` | `planningcenteronline.api.giving.fund.get` | `read` | Read a Fund in Planning Center Giving using API version 2019-10-18. |
| `giving.fund.list` | `planningcenteronline.api.giving.fund.list` | `read` | List Fund records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.pledge.get` | `planningcenteronline.api.giving.pledge.get` | `read` | Read a Pledge in Planning Center Giving using API version 2019-10-18. |
| `giving.pledge.list` | `planningcenteronline.api.giving.pledge.list` | `read` | List Pledge records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.pledgeCampaign.get` | `planningcenteronline.api.giving.pledgeCampaign.get` | `read` | Read a PledgeCampaign in Planning Center Giving using API version 2019-10-18. |
| `giving.pledgeCampaign.list` | `planningcenteronline.api.giving.pledgeCampaign.list` | `read` | List PledgeCampaign records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `giving.recurringDonation.get` | `planningcenteronline.api.giving.recurringDonation.get` | `read` | Read a RecurringDonation in Planning Center Giving using API version 2019-10-18. |
| `giving.recurringDonation.list` | `planningcenteronline.api.giving.recurringDonation.list` | `read` | List RecurringDonation records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages. |
| `groups.event.get` | `planningcenteronline.api.groups.event.get` | `read` | Read a Event in Planning Center Groups using API version 2026-11-10. |
| `groups.event.list` | `planningcenteronline.api.groups.event.list` | `read` | List Event records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.group.get` | `planningcenteronline.api.groups.group.get` | `read` | Read a Group in Planning Center Groups using API version 2026-11-10. |
| `groups.group.list` | `planningcenteronline.api.groups.group.list` | `read` | List Group records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.group.update` | `planningcenteronline.api.groups.group.update` | `write` | Update a Group in Planning Center Groups using API version 2026-11-10. |
| `groups.groupType.get` | `planningcenteronline.api.groups.groupType.get` | `read` | Read a GroupType in Planning Center Groups using API version 2026-11-10. |
| `groups.groupType.list` | `planningcenteronline.api.groups.groupType.list` | `read` | List GroupType records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.location.get` | `planningcenteronline.api.groups.location.get` | `read` | Read a Location in Planning Center Groups using API version 2026-11-10. |
| `groups.location.list` | `planningcenteronline.api.groups.location.list` | `read` | List Location records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.membership.create` | `planningcenteronline.api.groups.membership.create` | `write` | Create a Membership in Planning Center Groups using API version 2026-11-10. |
| `groups.membership.delete` | `planningcenteronline.api.groups.membership.delete` | `destructive` | Delete a Membership in Planning Center Groups using API version 2026-11-10. |
| `groups.membership.get` | `planningcenteronline.api.groups.membership.get` | `read` | Read a Membership in Planning Center Groups using API version 2026-11-10. |
| `groups.membership.list` | `planningcenteronline.api.groups.membership.list` | `read` | List Membership records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.membership.update` | `planningcenteronline.api.groups.membership.update` | `write` | Update a Membership in Planning Center Groups using API version 2026-11-10. |
| `groups.person.get` | `planningcenteronline.api.groups.person.get` | `read` | Read a Person in Planning Center Groups using API version 2026-11-10. |
| `groups.person.list` | `planningcenteronline.api.groups.person.list` | `read` | List Person records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.tag.get` | `planningcenteronline.api.groups.tag.get` | `read` | Read a Tag in Planning Center Groups using API version 2026-11-10. |
| `groups.tag.list` | `planningcenteronline.api.groups.tag.list` | `read` | List Tag records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `groups.tagGroup.get` | `planningcenteronline.api.groups.tagGroup.get` | `read` | Read a TagGroup in Planning Center Groups using API version 2026-11-10. |
| `groups.tagGroup.list` | `planningcenteronline.api.groups.tagGroup.list` | `read` | List TagGroup records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages. |
| `people.address.create` | `planningcenteronline.api.people.address.create` | `write` | Create a Address in Planning Center People using API version 2026-10-05. |
| `people.address.delete` | `planningcenteronline.api.people.address.delete` | `destructive` | Delete a Address in Planning Center People using API version 2026-10-05. |
| `people.address.get` | `planningcenteronline.api.people.address.get` | `read` | Read a Address in Planning Center People using API version 2026-10-05. |
| `people.address.list` | `planningcenteronline.api.people.address.list` | `read` | List Address records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.address.update` | `planningcenteronline.api.people.address.update` | `write` | Update a Address in Planning Center People using API version 2026-10-05. |
| `people.campus.create` | `planningcenteronline.api.people.campus.create` | `write` | Create a Campus in Planning Center People using API version 2026-10-05. |
| `people.campus.delete` | `planningcenteronline.api.people.campus.delete` | `destructive` | Delete a Campus in Planning Center People using API version 2026-10-05. |
| `people.campus.get` | `planningcenteronline.api.people.campus.get` | `read` | Read a Campus in Planning Center People using API version 2026-10-05. |
| `people.campus.list` | `planningcenteronline.api.people.campus.list` | `read` | List Campus records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.campus.update` | `planningcenteronline.api.people.campus.update` | `write` | Update a Campus in Planning Center People using API version 2026-10-05. |
| `people.email.create` | `planningcenteronline.api.people.email.create` | `write` | Create a Email in Planning Center People using API version 2026-10-05. |
| `people.email.delete` | `planningcenteronline.api.people.email.delete` | `destructive` | Delete a Email in Planning Center People using API version 2026-10-05. |
| `people.email.get` | `planningcenteronline.api.people.email.get` | `read` | Read a Email in Planning Center People using API version 2026-10-05. |
| `people.email.list` | `planningcenteronline.api.people.email.list` | `read` | List Email records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.email.update` | `planningcenteronline.api.people.email.update` | `write` | Update a Email in Planning Center People using API version 2026-10-05. |
| `people.household.create` | `planningcenteronline.api.people.household.create` | `write` | Create a Household in Planning Center People using API version 2026-10-05. |
| `people.household.delete` | `planningcenteronline.api.people.household.delete` | `destructive` | Delete a Household in Planning Center People using API version 2026-10-05. |
| `people.household.get` | `planningcenteronline.api.people.household.get` | `read` | Read a Household in Planning Center People using API version 2026-10-05. |
| `people.household.list` | `planningcenteronline.api.people.household.list` | `read` | List Household records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.household.update` | `planningcenteronline.api.people.household.update` | `write` | Update a Household in Planning Center People using API version 2026-10-05. |
| `people.list.get` | `planningcenteronline.api.people.list.get` | `read` | Read a List in Planning Center People using API version 2026-10-05. |
| `people.list.list` | `planningcenteronline.api.people.list.list` | `read` | List List records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.note.create` | `planningcenteronline.api.people.note.create` | `write` | Create a Note in Planning Center People using API version 2026-10-05. |
| `people.note.delete` | `planningcenteronline.api.people.note.delete` | `destructive` | Delete a Note in Planning Center People using API version 2026-10-05. |
| `people.note.get` | `planningcenteronline.api.people.note.get` | `read` | Read a Note in Planning Center People using API version 2026-10-05. |
| `people.note.list` | `planningcenteronline.api.people.note.list` | `read` | List Note records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.note.update` | `planningcenteronline.api.people.note.update` | `write` | Update a Note in Planning Center People using API version 2026-10-05. |
| `people.noteCategory.create` | `planningcenteronline.api.people.noteCategory.create` | `write` | Create a NoteCategory in Planning Center People using API version 2026-10-05. |
| `people.noteCategory.delete` | `planningcenteronline.api.people.noteCategory.delete` | `destructive` | Delete a NoteCategory in Planning Center People using API version 2026-10-05. |
| `people.noteCategory.get` | `planningcenteronline.api.people.noteCategory.get` | `read` | Read a NoteCategory in Planning Center People using API version 2026-10-05. |
| `people.noteCategory.list` | `planningcenteronline.api.people.noteCategory.list` | `read` | List NoteCategory records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.noteCategory.update` | `planningcenteronline.api.people.noteCategory.update` | `write` | Update a NoteCategory in Planning Center People using API version 2026-10-05. |
| `people.organization.get` | `planningcenteronline.api.people.organization.get` | `read` | Read a Organization in Planning Center People using API version 2026-10-05. |
| `people.organization.list` | `planningcenteronline.api.people.organization.list` | `read` | List Organization records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.person.create` | `planningcenteronline.api.people.person.create` | `write` | Create a Person in Planning Center People using API version 2026-10-05. |
| `people.person.delete` | `planningcenteronline.api.people.person.delete` | `destructive` | Delete a Person in Planning Center People using API version 2026-10-05. |
| `people.person.get` | `planningcenteronline.api.people.person.get` | `read` | Read a Person in Planning Center People using API version 2026-10-05. |
| `people.person.list` | `planningcenteronline.api.people.person.list` | `read` | List Person records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.person.update` | `planningcenteronline.api.people.person.update` | `write` | Update a Person in Planning Center People using API version 2026-10-05. |
| `people.phoneNumber.create` | `planningcenteronline.api.people.phoneNumber.create` | `write` | Create a PhoneNumber in Planning Center People using API version 2026-10-05. |
| `people.phoneNumber.delete` | `planningcenteronline.api.people.phoneNumber.delete` | `destructive` | Delete a PhoneNumber in Planning Center People using API version 2026-10-05. |
| `people.phoneNumber.get` | `planningcenteronline.api.people.phoneNumber.get` | `read` | Read a PhoneNumber in Planning Center People using API version 2026-10-05. |
| `people.phoneNumber.list` | `planningcenteronline.api.people.phoneNumber.list` | `read` | List PhoneNumber records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.phoneNumber.update` | `planningcenteronline.api.people.phoneNumber.update` | `write` | Update a PhoneNumber in Planning Center People using API version 2026-10-05. |
| `people.workflow.create` | `planningcenteronline.api.people.workflow.create` | `write` | Create a Workflow in Planning Center People using API version 2026-10-05. |
| `people.workflow.delete` | `planningcenteronline.api.people.workflow.delete` | `destructive` | Delete a Workflow in Planning Center People using API version 2026-10-05. |
| `people.workflow.get` | `planningcenteronline.api.people.workflow.get` | `read` | Read a Workflow in Planning Center People using API version 2026-10-05. |
| `people.workflow.list` | `planningcenteronline.api.people.workflow.list` | `read` | List Workflow records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.workflow.update` | `planningcenteronline.api.people.workflow.update` | `write` | Update a Workflow in Planning Center People using API version 2026-10-05. |
| `people.workflowCard.create` | `planningcenteronline.api.people.workflowCard.create` | `destructive` | Create a WorkflowCard in Planning Center People using API version 2026-10-05. |
| `people.workflowCard.delete` | `planningcenteronline.api.people.workflowCard.delete` | `destructive` | Delete a WorkflowCard in Planning Center People using API version 2026-10-05. |
| `people.workflowCard.get` | `planningcenteronline.api.people.workflowCard.get` | `read` | Read a WorkflowCard in Planning Center People using API version 2026-10-05. |
| `people.workflowCard.list` | `planningcenteronline.api.people.workflowCard.list` | `read` | List WorkflowCard records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages. |
| `people.workflowCard.update` | `planningcenteronline.api.people.workflowCard.update` | `destructive` | Update a WorkflowCard in Planning Center People using API version 2026-10-05. |
| `publishing.channel.create` | `planningcenteronline.api.publishing.channel.create` | `destructive` | Create a Channel in Planning Center Publishing using API version 2024-03-25. |
| `publishing.channel.delete` | `planningcenteronline.api.publishing.channel.delete` | `destructive` | Delete a Channel in Planning Center Publishing using API version 2024-03-25. |
| `publishing.channel.get` | `planningcenteronline.api.publishing.channel.get` | `read` | Read a Channel in Planning Center Publishing using API version 2024-03-25. |
| `publishing.channel.list` | `planningcenteronline.api.publishing.channel.list` | `read` | List Channel records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages. |
| `publishing.channel.update` | `planningcenteronline.api.publishing.channel.update` | `destructive` | Update a Channel in Planning Center Publishing using API version 2024-03-25. |
| `publishing.episode.create` | `planningcenteronline.api.publishing.episode.create` | `destructive` | Create a Episode in Planning Center Publishing using API version 2024-03-25. |
| `publishing.episode.delete` | `planningcenteronline.api.publishing.episode.delete` | `destructive` | Delete a Episode in Planning Center Publishing using API version 2024-03-25. |
| `publishing.episode.get` | `planningcenteronline.api.publishing.episode.get` | `read` | Read a Episode in Planning Center Publishing using API version 2024-03-25. |
| `publishing.episode.list` | `planningcenteronline.api.publishing.episode.list` | `read` | List Episode records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages. |
| `publishing.episode.update` | `planningcenteronline.api.publishing.episode.update` | `destructive` | Update a Episode in Planning Center Publishing using API version 2024-03-25. |
| `publishing.series.create` | `planningcenteronline.api.publishing.series.create` | `destructive` | Create a Series in Planning Center Publishing using API version 2024-03-25. |
| `publishing.series.delete` | `planningcenteronline.api.publishing.series.delete` | `destructive` | Delete a Series in Planning Center Publishing using API version 2024-03-25. |
| `publishing.series.get` | `planningcenteronline.api.publishing.series.get` | `read` | Read a Series in Planning Center Publishing using API version 2024-03-25. |
| `publishing.series.list` | `planningcenteronline.api.publishing.series.list` | `read` | List Series records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages. |
| `publishing.series.update` | `planningcenteronline.api.publishing.series.update` | `destructive` | Update a Series in Planning Center Publishing using API version 2024-03-25. |
| `publishing.speaker.get` | `planningcenteronline.api.publishing.speaker.get` | `read` | Read a Speaker in Planning Center Publishing using API version 2024-03-25. |
| `publishing.speaker.list` | `planningcenteronline.api.publishing.speaker.list` | `read` | List Speaker records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages. |
| `registrations.attendee.get` | `planningcenteronline.api.registrations.attendee.get` | `read` | Read a Attendee in Planning Center Registrations using API version 2025-05-01. |
| `registrations.attendee.list` | `planningcenteronline.api.registrations.attendee.list` | `read` | List Attendee records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages. |
| `registrations.category.get` | `planningcenteronline.api.registrations.category.get` | `read` | Read a Category in Planning Center Registrations using API version 2025-05-01. |
| `registrations.category.list` | `planningcenteronline.api.registrations.category.list` | `read` | List Category records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages. |
| `registrations.registration.get` | `planningcenteronline.api.registrations.registration.get` | `read` | Read a Registration in Planning Center Registrations using API version 2025-05-01. |
| `registrations.registration.list` | `planningcenteronline.api.registrations.registration.list` | `read` | List Registration records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages. |
| `registrations.selectionType.get` | `planningcenteronline.api.registrations.selectionType.get` | `read` | Read a SelectionType in Planning Center Registrations using API version 2025-05-01. |
| `registrations.selectionType.list` | `planningcenteronline.api.registrations.selectionType.list` | `read` | List SelectionType records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages. |
| `registrations.signup.get` | `planningcenteronline.api.registrations.signup.get` | `read` | Read a Signup in Planning Center Registrations using API version 2025-05-01. |
| `registrations.signup.list` | `planningcenteronline.api.registrations.signup.list` | `read` | List Signup records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages. |
| `services.arrangement.create` | `planningcenteronline.api.services.arrangement.create` | `write` | Create a Arrangement in Planning Center Services using API version 2018-11-01. |
| `services.arrangement.delete` | `planningcenteronline.api.services.arrangement.delete` | `destructive` | Delete a Arrangement in Planning Center Services using API version 2018-11-01. |
| `services.arrangement.get` | `planningcenteronline.api.services.arrangement.get` | `read` | Read a Arrangement in Planning Center Services using API version 2018-11-01. |
| `services.arrangement.list` | `planningcenteronline.api.services.arrangement.list` | `read` | List Arrangement records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.arrangement.update` | `planningcenteronline.api.services.arrangement.update` | `write` | Update a Arrangement in Planning Center Services using API version 2018-11-01. |
| `services.attachment.create` | `planningcenteronline.api.services.attachment.create` | `write` | Create a Attachment in Planning Center Services using API version 2018-11-01. |
| `services.attachment.delete` | `planningcenteronline.api.services.attachment.delete` | `destructive` | Delete a Attachment in Planning Center Services using API version 2018-11-01. |
| `services.attachment.get` | `planningcenteronline.api.services.attachment.get` | `read` | Read a Attachment in Planning Center Services using API version 2018-11-01. |
| `services.attachment.list` | `planningcenteronline.api.services.attachment.list` | `read` | List Attachment records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.attachment.update` | `planningcenteronline.api.services.attachment.update` | `write` | Update a Attachment in Planning Center Services using API version 2018-11-01. |
| `services.folder.create` | `planningcenteronline.api.services.folder.create` | `write` | Create a Folder in Planning Center Services using API version 2018-11-01. |
| `services.folder.delete` | `planningcenteronline.api.services.folder.delete` | `destructive` | Delete a Folder in Planning Center Services using API version 2018-11-01. |
| `services.folder.get` | `planningcenteronline.api.services.folder.get` | `read` | Read a Folder in Planning Center Services using API version 2018-11-01. |
| `services.folder.list` | `planningcenteronline.api.services.folder.list` | `read` | List Folder records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.folder.update` | `planningcenteronline.api.services.folder.update` | `write` | Update a Folder in Planning Center Services using API version 2018-11-01. |
| `services.item.create` | `planningcenteronline.api.services.item.create` | `write` | Create a Item in Planning Center Services using API version 2018-11-01. |
| `services.item.delete` | `planningcenteronline.api.services.item.delete` | `destructive` | Delete a Item in Planning Center Services using API version 2018-11-01. |
| `services.item.get` | `planningcenteronline.api.services.item.get` | `read` | Read a Item in Planning Center Services using API version 2018-11-01. |
| `services.item.list` | `planningcenteronline.api.services.item.list` | `read` | List Item records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.item.update` | `planningcenteronline.api.services.item.update` | `write` | Update a Item in Planning Center Services using API version 2018-11-01. |
| `services.itemNote.create` | `planningcenteronline.api.services.itemNote.create` | `write` | Create a ItemNote in Planning Center Services using API version 2018-11-01. |
| `services.itemNote.delete` | `planningcenteronline.api.services.itemNote.delete` | `destructive` | Delete a ItemNote in Planning Center Services using API version 2018-11-01. |
| `services.itemNote.get` | `planningcenteronline.api.services.itemNote.get` | `read` | Read a ItemNote in Planning Center Services using API version 2018-11-01. |
| `services.itemNote.list` | `planningcenteronline.api.services.itemNote.list` | `read` | List ItemNote records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.itemNote.update` | `planningcenteronline.api.services.itemNote.update` | `write` | Update a ItemNote in Planning Center Services using API version 2018-11-01. |
| `services.plan.create` | `planningcenteronline.api.services.plan.create` | `write` | Create a Plan in Planning Center Services using API version 2018-11-01. |
| `services.plan.delete` | `planningcenteronline.api.services.plan.delete` | `destructive` | Delete a Plan in Planning Center Services using API version 2018-11-01. |
| `services.plan.get` | `planningcenteronline.api.services.plan.get` | `read` | Read a Plan in Planning Center Services using API version 2018-11-01. |
| `services.plan.list` | `planningcenteronline.api.services.plan.list` | `read` | List Plan records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.plan.update` | `planningcenteronline.api.services.plan.update` | `write` | Update a Plan in Planning Center Services using API version 2018-11-01. |
| `services.planNote.create` | `planningcenteronline.api.services.planNote.create` | `write` | Create a PlanNote in Planning Center Services using API version 2018-11-01. |
| `services.planNote.delete` | `planningcenteronline.api.services.planNote.delete` | `destructive` | Delete a PlanNote in Planning Center Services using API version 2018-11-01. |
| `services.planNote.get` | `planningcenteronline.api.services.planNote.get` | `read` | Read a PlanNote in Planning Center Services using API version 2018-11-01. |
| `services.planNote.list` | `planningcenteronline.api.services.planNote.list` | `read` | List PlanNote records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.planNote.update` | `planningcenteronline.api.services.planNote.update` | `write` | Update a PlanNote in Planning Center Services using API version 2018-11-01. |
| `services.planTime.create` | `planningcenteronline.api.services.planTime.create` | `write` | Create a PlanTime in Planning Center Services using API version 2018-11-01. |
| `services.planTime.delete` | `planningcenteronline.api.services.planTime.delete` | `destructive` | Delete a PlanTime in Planning Center Services using API version 2018-11-01. |
| `services.planTime.get` | `planningcenteronline.api.services.planTime.get` | `read` | Read a PlanTime in Planning Center Services using API version 2018-11-01. |
| `services.planTime.list` | `planningcenteronline.api.services.planTime.list` | `read` | List PlanTime records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.planTime.update` | `planningcenteronline.api.services.planTime.update` | `write` | Update a PlanTime in Planning Center Services using API version 2018-11-01. |
| `services.serviceType.create` | `planningcenteronline.api.services.serviceType.create` | `write` | Create a ServiceType in Planning Center Services using API version 2018-11-01. |
| `services.serviceType.delete` | `planningcenteronline.api.services.serviceType.delete` | `destructive` | Delete a ServiceType in Planning Center Services using API version 2018-11-01. |
| `services.serviceType.get` | `planningcenteronline.api.services.serviceType.get` | `read` | Read a ServiceType in Planning Center Services using API version 2018-11-01. |
| `services.serviceType.list` | `planningcenteronline.api.services.serviceType.list` | `read` | List ServiceType records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.serviceType.update` | `planningcenteronline.api.services.serviceType.update` | `write` | Update a ServiceType in Planning Center Services using API version 2018-11-01. |
| `services.song.create` | `planningcenteronline.api.services.song.create` | `write` | Create a Song in Planning Center Services using API version 2018-11-01. |
| `services.song.delete` | `planningcenteronline.api.services.song.delete` | `destructive` | Delete a Song in Planning Center Services using API version 2018-11-01. |
| `services.song.get` | `planningcenteronline.api.services.song.get` | `read` | Read a Song in Planning Center Services using API version 2018-11-01. |
| `services.song.list` | `planningcenteronline.api.services.song.list` | `read` | List Song records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.song.update` | `planningcenteronline.api.services.song.update` | `write` | Update a Song in Planning Center Services using API version 2018-11-01. |
| `services.team.create` | `planningcenteronline.api.services.team.create` | `write` | Create a Team in Planning Center Services using API version 2018-11-01. |
| `services.team.get` | `planningcenteronline.api.services.team.get` | `read` | Read a Team in Planning Center Services using API version 2018-11-01. |
| `services.team.list` | `planningcenteronline.api.services.team.list` | `read` | List Team records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `services.teamPosition.get` | `planningcenteronline.api.services.teamPosition.get` | `read` | Read a TeamPosition in Planning Center Services using API version 2018-11-01. |
| `services.teamPosition.list` | `planningcenteronline.api.services.teamPosition.list` | `read` | List TeamPosition records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages. |
| `webhooks.availableEvent.list` | `planningcenteronline.api.webhooks.availableEvent.list` | `read` | List AvailableEvent records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages. |
| `webhooks.event.get` | `planningcenteronline.api.webhooks.event.get` | `read` | Read a Event in Planning Center Webhooks using API version 2022-10-20. |
| `webhooks.event.list` | `planningcenteronline.api.webhooks.event.list` | `read` | List Event records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages. |
| `webhooks.organization.get` | `planningcenteronline.api.webhooks.organization.get` | `read` | Read a Organization in Planning Center Webhooks using API version 2022-10-20. |
| `webhooks.organization.list` | `planningcenteronline.api.webhooks.organization.list` | `read` | List Organization records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages. |
| `webhooks.webhookSubscription.create` | `planningcenteronline.api.webhooks.webhookSubscription.create` | `destructive` | Create a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20. |
| `webhooks.webhookSubscription.delete` | `planningcenteronline.api.webhooks.webhookSubscription.delete` | `destructive` | Delete a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20. |
| `webhooks.webhookSubscription.get` | `planningcenteronline.api.webhooks.webhookSubscription.get` | `read` | Read a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20. |
| `webhooks.webhookSubscription.list` | `planningcenteronline.api.webhooks.webhookSubscription.list` | `read` | List WebhookSubscription records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages. |
| `webhooks.webhookSubscription.update` | `planningcenteronline.api.webhooks.webhookSubscription.update` | `destructive` | Update a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/planningcenteronline

## License

Apache-2.0
