# @corsair-dev/freshsales

Work with Freshsales through its documented REST API (52 operations).

## Install

```bash
pnpm add @corsair-dev/freshsales
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.create` | `freshsales.api.appointments.create` | `destructive` | Create a Appointment |
| `appointments.delete` | `freshsales.api.appointments.delete` | `destructive` | Delete an Appointment |
| `appointments.get` | `freshsales.api.appointments.get` | `read` | View an Appointment in Freshsales. |
| `appointments.list` | `freshsales.api.appointments.list` | `read` | List All Appointments |
| `appointments.update` | `freshsales.api.appointments.update` | `destructive` | Update an Appointment |
| `contacts.clone` | `freshsales.api.contacts.clone` | `write` | Clone a Contact in Freshsales. |
| `contacts.create` | `freshsales.api.contacts.create` | `write` | Create a Contact in Freshsales. |
| `contacts.delete` | `freshsales.api.contacts.delete` | `destructive` | Delete a Contact in Freshsales. |
| `contacts.forget` | `freshsales.api.contacts.forget` | `destructive` | Forget a Contact in Freshsales. |
| `contacts.get` | `freshsales.api.contacts.get` | `read` | View a Contact in Freshsales. |
| `contacts.getLists` | `freshsales.api.contacts.getLists` | `read` | Fetch All Contacts from the List |
| `contacts.listActivities` | `freshsales.api.contacts.listActivities` | `read` | List all Activites in Freshsales. |
| `contacts.listByView` | `freshsales.api.contacts.listByView` | `read` | List All Contacts in Freshsales. |
| `contacts.listDocuments` | `freshsales.api.contacts.listDocuments` | `read` | List all Files and Links |
| `contacts.listFields` | `freshsales.api.contacts.listFields` | `read` | List All Contact Fields |
| `contacts.listViews` | `freshsales.api.contacts.listViews` | `read` | List All Contacts in Freshsales. |
| `contacts.update` | `freshsales.api.contacts.update` | `write` | Update a Contact in Freshsales. |
| `contacts.updateTeam` | `freshsales.api.contacts.updateTeam` | `write` | Update Contact Team in Freshsales. |
| `contacts.upsert` | `freshsales.api.contacts.upsert` | `write` | Upsert a Contact in Freshsales. |
| `deals.clone` | `freshsales.api.deals.clone` | `write` | Clone a Deal in Freshsales. |
| `deals.create` | `freshsales.api.deals.create` | `write` | Create a Deal in Freshsales. |
| `deals.delete` | `freshsales.api.deals.delete` | `destructive` | Delete a Deal in Freshsales. |
| `deals.forget` | `freshsales.api.deals.forget` | `destructive` | Forget a Deal in Freshsales. |
| `deals.get` | `freshsales.api.deals.get` | `read` | View a Deal in Freshsales. |
| `deals.listByView` | `freshsales.api.deals.listByView` | `read` | List All Deals in Freshsales. |
| `deals.listFields` | `freshsales.api.deals.listFields` | `read` | List All Deal Fields |
| `deals.listViews` | `freshsales.api.deals.listViews` | `read` | List All Deals in Freshsales. |
| `deals.update` | `freshsales.api.deals.update` | `write` | Update a Deal in Freshsales. |
| `deals.updateTeam` | `freshsales.api.deals.updateTeam` | `write` | Update Deal Team in Freshsales. |
| `deals.upsert` | `freshsales.api.deals.upsert` | `write` | Upsert a Deal in Freshsales. |
| `notes.create` | `freshsales.api.notes.create` | `write` | Create a Note in Freshsales. |
| `notes.delete` | `freshsales.api.notes.delete` | `destructive` | Delete a note in Freshsales. |
| `notes.update` | `freshsales.api.notes.update` | `write` | Update a note in Freshsales. |
| `records.lookup` | `freshsales.api.records.lookup` | `read` | Lookup Search in Freshsales. |
| `records.search` | `freshsales.api.records.search` | `read` | Search in Freshsales. |
| `salesAccounts.clone` | `freshsales.api.salesAccounts.clone` | `write` | Clone an Account in Freshsales. |
| `salesAccounts.create` | `freshsales.api.salesAccounts.create` | `write` | Create an Account in Freshsales. |
| `salesAccounts.delete` | `freshsales.api.salesAccounts.delete` | `destructive` | Delete an Account in Freshsales. |
| `salesAccounts.forget` | `freshsales.api.salesAccounts.forget` | `destructive` | Forget an Account in Freshsales. |
| `salesAccounts.get` | `freshsales.api.salesAccounts.get` | `read` | View an Account in Freshsales. |
| `salesAccounts.listByView` | `freshsales.api.salesAccounts.listByView` | `read` | List All Accounts in Freshsales. |
| `salesAccounts.listFields` | `freshsales.api.salesAccounts.listFields` | `read` | List All Account Fields |
| `salesAccounts.listViews` | `freshsales.api.salesAccounts.listViews` | `read` | List All Accounts in Freshsales. |
| `salesAccounts.update` | `freshsales.api.salesAccounts.update` | `write` | Update an Account in Freshsales. |
| `salesAccounts.updateTeam` | `freshsales.api.salesAccounts.updateTeam` | `write` | Update Account Team in Freshsales. |
| `salesAccounts.upsert` | `freshsales.api.salesAccounts.upsert` | `write` | Upsert an Account in Freshsales. |
| `salesActivities.listFields` | `freshsales.api.salesActivities.listFields` | `read` | List All Sales Activity Fields |
| `tasks.create` | `freshsales.api.tasks.create` | `write` | Create a Task in Freshsales. |
| `tasks.delete` | `freshsales.api.tasks.delete` | `destructive` | Delete Task in Freshsales. |
| `tasks.get` | `freshsales.api.tasks.get` | `read` | View a Task in Freshsales. |
| `tasks.list` | `freshsales.api.tasks.list` | `read` | List All Tasks in Freshsales. |
| `tasks.update` | `freshsales.api.tasks.update` | `write` | Update a Task in Freshsales. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/freshsales

## License

Apache-2.0
