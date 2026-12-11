# @corsair-dev/centralstationcrm

Manage people, companies, deals, tasks, activity records, and calendar events in CentralStationCRM.

## Install

```bash
pnpm add @corsair-dev/centralstationcrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.count` | `centralstationcrm.api.activities.count` | `read` | Retrieves activities count for the record, account or user with the specified pagination and filters. |
| `activities.get` | `centralstationcrm.api.activities.get` | `read` | Retrieve activity in the connected CentralStationCRM account. |
| `activities.list` | `centralstationcrm.api.activities.list` | `read` | One of `person_id`, `company_id`, `deal_id`, `project_id`, `user_id` or `account_id` is required to scope the activities. Without any of them the request is rejected with HTTP 400. |
| `attachments.count` | `centralstationcrm.api.attachments.count` | `read` | Retrieves total amount and total file size in the connected CentralStationCRM account. |
| `attachments.create` | `centralstationcrm.api.attachments.create` | `write` | Create attachment in the connected CentralStationCRM account. |
| `attachments.delete` | `centralstationcrm.api.attachments.delete` | `destructive` | Delete attachment in the connected CentralStationCRM account. |
| `attachments.get` | `centralstationcrm.api.attachments.get` | `read` | Retrieve attachment in the connected CentralStationCRM account. |
| `attachments.list` | `centralstationcrm.api.attachments.list` | `read` | Retrieves all attachments with the specified pagination and filters. |
| `attachments.search` | `centralstationcrm.api.attachments.search` | `read` | Retrieves attachments matching the search in the connected CentralStationCRM account. |
| `avatars.count` | `centralstationcrm.api.avatars.count` | `read` | Retrieves total amount and total file size in the connected CentralStationCRM account. |
| `avatars.delete` | `centralstationcrm.api.avatars.delete` | `destructive` | Delete avatar in the connected CentralStationCRM account. |
| `avatars.get` | `centralstationcrm.api.avatars.get` | `read` | Retrieve avatar in the connected CentralStationCRM account. |
| `avatars.list` | `centralstationcrm.api.avatars.list` | `read` | Retrieves all avatars with the specified pagination and filters. |
| `calendarEvents.calEventAttendees.create` | `centralstationcrm.api.calendarEvents.calEventAttendees.create` | `write` | Creates a cal event attendee in the connected CentralStationCRM account. |
| `calendarEvents.calEventAttendees.delete` | `centralstationcrm.api.calendarEvents.calEventAttendees.delete` | `destructive` | Destroy a cal event attendee in the connected CentralStationCRM account. |
| `calendarEvents.calEventAttendees.get` | `centralstationcrm.api.calendarEvents.calEventAttendees.get` | `read` | Retrieves a cal event attendee in the connected CentralStationCRM account. |
| `calendarEvents.calEventAttendees.list` | `centralstationcrm.api.calendarEvents.calEventAttendees.list` | `read` | Retrieves all cal event attendees in the connected CentralStationCRM account. |
| `calendarEvents.calEventAttendees.update` | `centralstationcrm.api.calendarEvents.calEventAttendees.update` | `write` | Update a cal event attendee in the connected CentralStationCRM account. |
| `calendarEvents.create` | `centralstationcrm.api.calendarEvents.create` | `destructive` | Creates a cal event in the connected CentralStationCRM account. |
| `calendarEvents.delete` | `centralstationcrm.api.calendarEvents.delete` | `destructive` | Destroy a cal event in the connected CentralStationCRM account. |
| `calendarEvents.get` | `centralstationcrm.api.calendarEvents.get` | `read` | Retrieves a cal event in the connected CentralStationCRM account. |
| `calendarEvents.list` | `centralstationcrm.api.calendarEvents.list` | `read` | Retrieves all cal events of the account with the specified pagination and filters. |
| `calendarEvents.update` | `centralstationcrm.api.calendarEvents.update` | `destructive` | Update a cal event in the connected CentralStationCRM account. |
| `comments.create` | `centralstationcrm.api.comments.create` | `write` | Creates a comment in the connected CentralStationCRM account. |
| `comments.delete` | `centralstationcrm.api.comments.delete` | `destructive` | Destroy a comment in the connected CentralStationCRM account. |
| `comments.get` | `centralstationcrm.api.comments.get` | `read` | Retrieves a comment in the connected CentralStationCRM account. |
| `comments.list` | `centralstationcrm.api.comments.list` | `read` | Retrieves all comments of the account with the specified pagination and filters. |
| `comments.update` | `centralstationcrm.api.comments.update` | `write` | Update a comment in the connected CentralStationCRM account. |
| `companies.addresses.create` | `centralstationcrm.api.companies.addresses.create` | `write` | Creates a basic Addr in the connected CentralStationCRM account. |
| `companies.addresses.delete` | `centralstationcrm.api.companies.addresses.delete` | `destructive` | Destroy a addrs in the connected CentralStationCRM account. |
| `companies.addresses.get` | `centralstationcrm.api.companies.addresses.get` | `read` | Retrieves the addr in the connected CentralStationCRM account. |
| `companies.addresses.list` | `centralstationcrm.api.companies.addresses.list` | `read` | Retrieves all addrs of the company with the specified pagination and filters. |
| `companies.addresses.update` | `centralstationcrm.api.companies.addresses.update` | `write` | Update a addr in the connected CentralStationCRM account. |
| `companies.avatars.create` | `centralstationcrm.api.companies.avatars.create` | `write` | Create avatar in the connected CentralStationCRM account. |
| `companies.avatars.delete` | `centralstationcrm.api.companies.avatars.delete` | `destructive` | Delete avatar in the connected CentralStationCRM account. |
| `companies.avatars.get` | `centralstationcrm.api.companies.avatars.get` | `read` | Retrieve avatar in the connected CentralStationCRM account. |
| `companies.avatars.list` | `centralstationcrm.api.companies.avatars.list` | `read` | Retrieves all avatars with the specified pagination and filters. |
| `companies.contactDetails.create` | `centralstationcrm.api.companies.contactDetails.create` | `write` | Creates a basic tel in the connected CentralStationCRM account. |
| `companies.contactDetails.delete` | `centralstationcrm.api.companies.contactDetails.delete` | `destructive` | Destroy a contact_detail in the connected CentralStationCRM account. |
| `companies.contactDetails.get` | `centralstationcrm.api.companies.contactDetails.get` | `read` | Retrieves the tel in the connected CentralStationCRM account. |
| `companies.contactDetails.list` | `centralstationcrm.api.companies.contactDetails.list` | `read` | Retrieves all contact_details of the company with the specified pagination and filters. |
| `companies.contactDetails.update` | `centralstationcrm.api.companies.contactDetails.update` | `write` | Update a contact_detail in the connected CentralStationCRM account. |
| `companies.count` | `centralstationcrm.api.companies.count` | `read` | Retrieves total amount of companies in the connected CentralStationCRM account. |
| `companies.create` | `centralstationcrm.api.companies.create` | `destructive` | When creating a company you may add nested attributes aside the basic company attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes, avatar_attributes, tels_attributes, emails_attributes, homepages_attributes, ims_attributes, sms_attributes, addrs_attributes, tags_attributes and connections_attributes. |
| `companies.delete` | `centralstationcrm.api.companies.delete` | `destructive` | Destroy a company in the connected CentralStationCRM account. |
| `companies.externalEmails.count` | `centralstationcrm.api.companies.externalEmails.count` | `read` | Retrieves total amount of external_emails in the connected CentralStationCRM account. |
| `companies.externalEmails.list` | `centralstationcrm.api.companies.externalEmails.list` | `read` | Retrieves all external_emails with the specified pagination and filters. |
| `companies.get` | `centralstationcrm.api.companies.get` | `read` | Retrieves a company in the connected CentralStationCRM account. |
| `companies.getStats` | `centralstationcrm.api.companies.getStats` | `read` | Retrieves key information of companies in the connected CentralStationCRM account. |
| `companies.list` | `centralstationcrm.api.companies.list` | `read` | Retrieves all companies with the specified pagination and filters. |
| `companies.merge` | `centralstationcrm.api.companies.merge` | `destructive` | Merge another company in the connected CentralStationCRM account. |
| `companies.search` | `centralstationcrm.api.companies.search` | `read` | Retrieves companies matching the search with the specified pagination and filters. |
| `companies.update` | `centralstationcrm.api.companies.update` | `destructive` | Update a company in the connected CentralStationCRM account. |
| `connection.check` | `centralstationcrm.api.connection.check` | `read` | Retrieves the connection status of the api key in the connected CentralStationCRM account. |
| `contactDetails.search` | `centralstationcrm.api.contactDetails.search` | `read` | Retrieves all records matching the contact_details search with the specified pagination and filters. |
| `customFieldsTypes.create` | `centralstationcrm.api.customFieldsTypes.create` | `write` | Creates a custom field type in the connected CentralStationCRM account. |
| `customFieldsTypes.delete` | `centralstationcrm.api.customFieldsTypes.delete` | `destructive` | Destroy a custom field type in the connected CentralStationCRM account. |
| `customFieldsTypes.get` | `centralstationcrm.api.customFieldsTypes.get` | `read` | Retrieves a custom field type in the connected CentralStationCRM account. |
| `customFieldsTypes.list` | `centralstationcrm.api.customFieldsTypes.list` | `read` | Retrieves all CustomFieldTypes of the account with the specified pagination and filters. |
| `customFieldsTypes.update` | `centralstationcrm.api.customFieldsTypes.update` | `write` | The ftype of an existing custom field type cannot be changed. category and position are ignored. |
| `deals.count` | `centralstationcrm.api.deals.count` | `read` | Retrieves total amount of deals in the connected CentralStationCRM account. |
| `deals.create` | `centralstationcrm.api.deals.create` | `destructive` | When creating a deal you may add nested attributes aside the basic deal attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes and tags_attributes. |
| `deals.delete` | `centralstationcrm.api.deals.delete` | `destructive` | Destroy a deal in the connected CentralStationCRM account. |
| `deals.externalEmails.count` | `centralstationcrm.api.deals.externalEmails.count` | `read` | Retrieves total amount of external_emails in the connected CentralStationCRM account. |
| `deals.externalEmails.list` | `centralstationcrm.api.deals.externalEmails.list` | `read` | Retrieves all external_emails with the specified pagination and filters. |
| `deals.get` | `centralstationcrm.api.deals.get` | `read` | Retrieves a deal in the connected CentralStationCRM account. |
| `deals.getStats` | `centralstationcrm.api.deals.getStats` | `read` | Retrieves key information of deals in the connected CentralStationCRM account. |
| `deals.list` | `centralstationcrm.api.deals.list` | `read` | Retrieves all deals with the specified pagination and filters. |
| `deals.search` | `centralstationcrm.api.deals.search` | `read` | Retrieves deals matching the search with the specified pagination and filters. |
| `deals.update` | `centralstationcrm.api.deals.update` | `destructive` | Update a deal in the connected CentralStationCRM account. |
| `dealTypes.get` | `centralstationcrm.api.dealTypes.get` | `read` | Retrieves a deal type with its stages in the connected CentralStationCRM account. |
| `dealTypes.list` | `centralstationcrm.api.dealTypes.list` | `read` | Retrieves all deal types of the account in the connected CentralStationCRM account. |
| `externalEmails.attachments.create` | `centralstationcrm.api.externalEmails.attachments.create` | `write` | Create attachment in the connected CentralStationCRM account. |
| `externalEmails.attachments.delete` | `centralstationcrm.api.externalEmails.attachments.delete` | `destructive` | Delete attachment in the connected CentralStationCRM account. |
| `externalEmails.attachments.get` | `centralstationcrm.api.externalEmails.attachments.get` | `read` | Retrieve attachment in the connected CentralStationCRM account. |
| `externalEmails.attachments.list` | `centralstationcrm.api.externalEmails.attachments.list` | `read` | Retrieves all attachments with the specified pagination and filters. |
| `externalEmails.count` | `centralstationcrm.api.externalEmails.count` | `read` | Retrieves total amount of external_emails in the connected CentralStationCRM account. |
| `externalEmails.get` | `centralstationcrm.api.externalEmails.get` | `read` | Retrieves a external_email in the connected CentralStationCRM account. |
| `externalEmails.list` | `centralstationcrm.api.externalEmails.list` | `read` | Retrieves all external_emails with the specified pagination and filters. |
| `filterGroups.count` | `centralstationcrm.api.filterGroups.count` | `read` | Retrieves count of filter_groups matching records in the connected CentralStationCRM account. |
| `filterGroups.get` | `centralstationcrm.api.filterGroups.get` | `read` | Retrieves records matching the filter group in the connected CentralStationCRM account. |
| `filterGroups.ids.list` | `centralstationcrm.api.filterGroups.ids.list` | `read` | Retrieve ids of records matching the filter group in the connected CentralStationCRM account. |
| `filterGroups.list` | `centralstationcrm.api.filterGroups.list` | `read` | Retrieves all filter_groups of the account with the specified pagination and filters. |
| `groupCalendars.create` | `centralstationcrm.api.groupCalendars.create` | `write` | Creates a group calendar in the connected CentralStationCRM account. |
| `groupCalendars.delete` | `centralstationcrm.api.groupCalendars.delete` | `destructive` | Destroy a group calendar in the connected CentralStationCRM account. |
| `groupCalendars.get` | `centralstationcrm.api.groupCalendars.get` | `read` | Retrieves a group calendar in the connected CentralStationCRM account. |
| `groupCalendars.list` | `centralstationcrm.api.groupCalendars.list` | `read` | Retrieves all group calendars with the specified pagination and filters. |
| `groupCalendars.update` | `centralstationcrm.api.groupCalendars.update` | `write` | Update a group calendar in the connected CentralStationCRM account. |
| `historicEvents.list` | `centralstationcrm.api.historicEvents.list` | `read` | Retrieves all historic_events of the account with the specified pagination and filters. |
| `people.addresses.create` | `centralstationcrm.api.people.addresses.create` | `write` | Creates a basic Addr in the connected CentralStationCRM account. |
| `people.addresses.delete` | `centralstationcrm.api.people.addresses.delete` | `destructive` | Destroy a addrs in the connected CentralStationCRM account. |
| `people.addresses.get` | `centralstationcrm.api.people.addresses.get` | `read` | Retrieves the addr in the connected CentralStationCRM account. |
| `people.addresses.list` | `centralstationcrm.api.people.addresses.list` | `read` | Retrieves all addrs of the person with the specified pagination and filters. |
| `people.addresses.update` | `centralstationcrm.api.people.addresses.update` | `write` | Update a addr in the connected CentralStationCRM account. |
| `people.assignees.create` | `centralstationcrm.api.people.assignees.create` | `write` | Creates an assi of the person in the connected CentralStationCRM account. |
| `people.assignees.delete` | `centralstationcrm.api.people.assignees.delete` | `destructive` | Destroy a assi in the connected CentralStationCRM account. |
| `people.assignees.get` | `centralstationcrm.api.people.assignees.get` | `read` | Retrieves the assi in the connected CentralStationCRM account. |
| `people.assignees.list` | `centralstationcrm.api.people.assignees.list` | `read` | Retrieves all assis of the person with the specified pagination and filters. |
| `people.assignees.update` | `centralstationcrm.api.people.assignees.update` | `write` | Update a assi in the connected CentralStationCRM account. |
| `people.avatars.create` | `centralstationcrm.api.people.avatars.create` | `write` | Create avatar in the connected CentralStationCRM account. |
| `people.avatars.delete` | `centralstationcrm.api.people.avatars.delete` | `destructive` | Delete avatar in the connected CentralStationCRM account. |
| `people.avatars.get` | `centralstationcrm.api.people.avatars.get` | `read` | Retrieve avatar in the connected CentralStationCRM account. |
| `people.avatars.list` | `centralstationcrm.api.people.avatars.list` | `read` | Retrieves all avatars with the specified pagination and filters. |
| `people.contactDetails.create` | `centralstationcrm.api.people.contactDetails.create` | `write` | Creates a basic tel in the connected CentralStationCRM account. |
| `people.contactDetails.delete` | `centralstationcrm.api.people.contactDetails.delete` | `destructive` | Destroy a contact_detail in the connected CentralStationCRM account. |
| `people.contactDetails.get` | `centralstationcrm.api.people.contactDetails.get` | `read` | Retrieves the tel in the connected CentralStationCRM account. |
| `people.contactDetails.list` | `centralstationcrm.api.people.contactDetails.list` | `read` | Retrieves all contact_details of the person with the specified pagination and filters. |
| `people.contactDetails.update` | `centralstationcrm.api.people.contactDetails.update` | `write` | Update a contact_detail in the connected CentralStationCRM account. |
| `people.count` | `centralstationcrm.api.people.count` | `read` | Retrieves total amount of people in the connected CentralStationCRM account. |
| `people.create` | `centralstationcrm.api.people.create` | `destructive` | When creating a person you may add nested attributes aside the basic person attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes, avatar_attributes, tels_attributes, emails_attributes, homepages_attributes, ims_attributes, sms_attributes, addrs_attributes, assis_attributes, historic_events_attributes, positions_attributes, tags_attributes and connections_attributes. |
| `people.customFields.create` | `centralstationcrm.api.people.customFields.create` | `write` | Creates a basic custom field in the connected CentralStationCRM account. |
| `people.customFields.delete` | `centralstationcrm.api.people.customFields.delete` | `destructive` | Destroy a custom_field in the connected CentralStationCRM account. |
| `people.customFields.get` | `centralstationcrm.api.people.customFields.get` | `read` | Retrieves the custom field in the connected CentralStationCRM account. |
| `people.customFields.list` | `centralstationcrm.api.people.customFields.list` | `read` | Retrieves all custom_fields of the person with the specified pagination and filters. |
| `people.customFields.update` | `centralstationcrm.api.people.customFields.update` | `write` | Update a custom_field in the connected CentralStationCRM account. |
| `people.delete` | `centralstationcrm.api.people.delete` | `destructive` | Destroy a person in the connected CentralStationCRM account. |
| `people.externalEmails.count` | `centralstationcrm.api.people.externalEmails.count` | `read` | Retrieves total amount of external_emails in the connected CentralStationCRM account. |
| `people.externalEmails.list` | `centralstationcrm.api.people.externalEmails.list` | `read` | Retrieves all external_emails with the specified pagination and filters. |
| `people.get` | `centralstationcrm.api.people.get` | `read` | Retrieves a person in the connected CentralStationCRM account. |
| `people.getStats` | `centralstationcrm.api.people.getStats` | `read` | Retrieves key information of people in the connected CentralStationCRM account. |
| `people.historicEvents.create` | `centralstationcrm.api.people.historicEvents.create` | `write` | Creates a basic historic_event in the connected CentralStationCRM account. |
| `people.historicEvents.delete` | `centralstationcrm.api.people.historicEvents.delete` | `destructive` | Destroy a historic_event in the connected CentralStationCRM account. |
| `people.historicEvents.get` | `centralstationcrm.api.people.historicEvents.get` | `read` | Retrieves the historic_event in the connected CentralStationCRM account. |
| `people.historicEvents.list` | `centralstationcrm.api.people.historicEvents.list` | `read` | Retrieves all historic_events of the person with the specified pagination and filters. |
| `people.historicEvents.update` | `centralstationcrm.api.people.historicEvents.update` | `write` | Update a historic_event in the connected CentralStationCRM account. |
| `people.list` | `centralstationcrm.api.people.list` | `read` | Retrieves all people with the specified pagination and filters. |
| `people.merge` | `centralstationcrm.api.people.merge` | `destructive` | Merge another person in the connected CentralStationCRM account. |
| `people.positions.create` | `centralstationcrm.api.people.positions.create` | `write` | Creates a basic position in the connected CentralStationCRM account. |
| `people.positions.delete` | `centralstationcrm.api.people.positions.delete` | `destructive` | Destroy a position in the connected CentralStationCRM account. |
| `people.positions.get` | `centralstationcrm.api.people.positions.get` | `read` | Retrieves a position in the connected CentralStationCRM account. |
| `people.positions.list` | `centralstationcrm.api.people.positions.list` | `read` | Retrieves all positions with the specified pagination and filters. |
| `people.positions.update` | `centralstationcrm.api.people.positions.update` | `write` | Update a position in the connected CentralStationCRM account. |
| `people.search` | `centralstationcrm.api.people.search` | `read` | Retrieves people matching the search with the specified pagination and filters. |
| `people.tags.create` | `centralstationcrm.api.people.tags.create` | `write` | Creates a basic tag in the connected CentralStationCRM account. |
| `people.tags.delete` | `centralstationcrm.api.people.tags.delete` | `destructive` | Destroy a tag in the connected CentralStationCRM account. |
| `people.tags.get` | `centralstationcrm.api.people.tags.get` | `read` | Retrieves a tag in the connected CentralStationCRM account. |
| `people.tags.list` | `centralstationcrm.api.people.tags.list` | `read` | Retrieves all tags with the specified pagination and filters. |
| `people.tags.update` | `centralstationcrm.api.people.tags.update` | `write` | Update a tag in the connected CentralStationCRM account. |
| `people.update` | `centralstationcrm.api.people.update` | `destructive` | Update a person in the connected CentralStationCRM account. |
| `protocols.attachments.create` | `centralstationcrm.api.protocols.attachments.create` | `write` | Create attachment in the connected CentralStationCRM account. |
| `protocols.attachments.delete` | `centralstationcrm.api.protocols.attachments.delete` | `destructive` | Delete attachment in the connected CentralStationCRM account. |
| `protocols.attachments.get` | `centralstationcrm.api.protocols.attachments.get` | `read` | Retrieve attachment in the connected CentralStationCRM account. |
| `protocols.attachments.list` | `centralstationcrm.api.protocols.attachments.list` | `read` | Retrieves all attachments with the specified pagination and filters. |
| `protocols.count` | `centralstationcrm.api.protocols.count` | `read` | Retrieves total amount of protocols in the connected CentralStationCRM account. |
| `protocols.create` | `centralstationcrm.api.protocols.create` | `write` | Creates a protocol in the connected CentralStationCRM account. |
| `protocols.delete` | `centralstationcrm.api.protocols.delete` | `destructive` | Destroy a protocol in the connected CentralStationCRM account. |
| `protocols.get` | `centralstationcrm.api.protocols.get` | `read` | Retrieves a protocol in the connected CentralStationCRM account. |
| `protocols.list` | `centralstationcrm.api.protocols.list` | `read` | Retrieves all protocols with the specified pagination and filters. |
| `protocols.update` | `centralstationcrm.api.protocols.update` | `write` | Update a protocol in the connected CentralStationCRM account. |
| `search.search` | `centralstationcrm.api.search.search` | `read` | Retrieves search results in the connected CentralStationCRM account. |
| `tags.create` | `centralstationcrm.api.tags.create` | `write` | Creates a basic tag in the connected CentralStationCRM account. |
| `tags.list` | `centralstationcrm.api.tags.list` | `read` | Retrieves all tags with the specified pagination and filters. |
| `tags.listNames` | `centralstationcrm.api.tags.listNames` | `read` | Retrieves all tags with the specified pagination and filters. |
| `tasks.create` | `centralstationcrm.api.tasks.create` | `write` | Creates a task in the connected CentralStationCRM account. |
| `tasks.delete` | `centralstationcrm.api.tasks.delete` | `destructive` | Destroy a task in the connected CentralStationCRM account. |
| `tasks.get` | `centralstationcrm.api.tasks.get` | `read` | Retrieves a task in the connected CentralStationCRM account. |
| `tasks.list` | `centralstationcrm.api.tasks.list` | `read` | Retrieves all tasks of the account with the specified pagination and filters. |
| `tasks.update` | `centralstationcrm.api.tasks.update` | `write` | Update a task in the connected CentralStationCRM account. |
| `user.list` | `centralstationcrm.api.user.list` | `read` | Retrieve the current API user details in the connected CentralStationCRM account. |
| `users.get` | `centralstationcrm.api.users.get` | `read` | Retrieves a user in the connected CentralStationCRM account. |
| `users.list` | `centralstationcrm.api.users.list` | `read` | Retrieves all users of the account with the specified pagination and filters. |
| `users.search` | `centralstationcrm.api.users.search` | `read` | Retrieves users matching the search with the specified pagination and filters. |
| `webhooks.create` | `centralstationcrm.api.webhooks.create` | `destructive` | Creates a hook in the connected CentralStationCRM account. |
| `webhooks.delete` | `centralstationcrm.api.webhooks.delete` | `destructive` | Destroy a hook in the connected CentralStationCRM account. |
| `webhooks.get` | `centralstationcrm.api.webhooks.get` | `read` | Retrieves a hook in the connected CentralStationCRM account. |
| `webhooks.list` | `centralstationcrm.api.webhooks.list` | `read` | Retrieves all hooks of the account with the specified pagination and filters. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/centralstationcrm

## License

Apache-2.0
