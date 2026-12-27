# @corsair-dev/methodcrm

Read and change the records of a Method CRM account: customers, leads, contacts, estimates, invoices, activities, custom tables and files.

## Install

```bash
pnpm add @corsair-dev/methodcrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `methodcrm.api.account.get` | `read` | Read which user and account this connection belongs to. |
| `activities.create` | `methodcrm.api.activities.create` | `write` | Log a call, note or to-do. Send both Contacts_RecordID and Entity_RecordID, or it does not show in the history of the company. The text goes in Comments and the time in DueDateStart. Copy ActivityType_RecordID from an activity of the same kind. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it. |
| `activities.update` | `methodcrm.api.activities.update` | `write` | Change an activity. Only the fields you send change. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it. |
| `contacts.create` | `methodcrm.api.contacts.create` | `write` | Add another person to a customer, lead or vendor that is there already. Link them with Entity_RecordID. For a new lead use leads.create. The main contact of a customer may be sent to QuickBooks, and with QuickBooks Desktop a second one too. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it. |
| `contacts.update` | `methodcrm.api.contacts.update` | `write` | Change a contact. Only the fields you send change. Consent, portal access and the company it belongs to are changed with records.update. The main contact of a customer may be sent to QuickBooks, and with QuickBooks Desktop a second one too. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it. |
| `files.delete` | `methodcrm.api.files.delete` | `destructive` | Delete a file. |
| `files.download` | `methodcrm.api.files.download` | `read` | Download a file. The link in the reply works for 20 minutes, for anyone who has it. |
| `files.getUrl` | `methodcrm.api.files.getUrl` | `read` | Get a download link for a file. It works for 20 minutes, for anyone who has it. |
| `files.list` | `methodcrm.api.files.list` | `read` | List the files attached to a record. |
| `files.setAttachToEmail` | `methodcrm.api.files.setAttachToEmail` | `destructive` | Say whether a file goes along when its record is emailed to someone. |
| `files.upload` | `methodcrm.api.files.upload` | `write` | Attach a file of up to 50 MB to a record. It does not go along when the record is emailed, unless files.setAttachToEmail says so. |
| `leads.create` | `methodcrm.api.leads.create` | `write` | Create a lead. Method makes its contact as well: find it with a filter on Entity_RecordID. Leads are not sent to QuickBooks or Xero. The account decides which fields are required. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it. |
| `records.count` | `methodcrm.api.records.count` | `read` | Count the records in a table that match a filter. |
| `records.create` | `methodcrm.api.records.create` | `destructive` | Create a record in any table, such as a customer, estimate, invoice or payment. Lines go along in a list named after their table with two underscores, such as __InvoiceLine, 50 at most. Records of QuickBooks and Xero tables are sent there by themselves. By its name, IsToBeEmailed puts an invoice or estimate in line to be emailed to the customer: set it only when the user asks for that. IsOptOutOfMarketing and IsOptOutOfBilling hold what a person agreed to: false means that they get those emails again. Tables of users, roles, permissions and API keys are refused. A field the table does not have is refused before anything is sent. The reply is the RecordID of the new one. Routines that are set up in the account may react to it. |
| `records.delete` | `methodcrm.api.records.delete` | `destructive` | Delete a record from a table. It cannot be brought back. For customers Method says: with QuickBooks Online a delete only makes the customer inactive and adds "Deleted" to the name, and with QuickBooks Desktop one with transactions cannot be deleted. Invoices of a deleted customer and activities of a deleted contact stay, without their link. An invoice is probably deleted in QuickBooks too. Tables of users, roles, permissions and API keys are refused. |
| `records.get` | `methodcrm.api.records.get` | `read` | Read one record. expand adds the lines of a table that belongs to it, such as InvoiceLine for an invoice, 50 at most. |
| `records.query` | `methodcrm.api.records.query` | `read` | Find records in a table, or count and sum them. nextLink is null on the last page. Otherwise it holds the skip or skiptoken for the next one. |
| `records.sync` | `methodcrm.api.records.sync` | `destructive` | Send a record to QuickBooks or Xero now. For invoices and estimates it also works out the total. Records are sent by themselves, so this is only for when it cannot wait. |
| `records.update` | `methodcrm.api.records.update` | `destructive` | Change a record in any table. Only the fields you send change. Lines in a list such as __InvoiceLine are changed when they have a RecordID and added when they have none. Lines you leave out stay. Records of QuickBooks and Xero tables are sent there by themselves. By its name, IsToBeEmailed puts an invoice or estimate in line to be emailed to the customer: set it only when the user asks for that. IsOptOutOfMarketing and IsOptOutOfBilling hold what a person agreed to: false means that they get those emails again. Tables of users, roles, permissions and API keys are refused. A field the table does not have is refused before anything is sent. Routines that are set up in the account may react to it. |
| `tables.getFields` | `methodcrm.api.tables.getFields` | `read` | List the fields of a table: their type, if they are required, and if they can be set or changed. Look here before you write. |
| `tables.list` | `methodcrm.api.tables.list` | `read` | List the tables of the account, with where they come from: QuickBooks, Xero, Method or Custom. Tables where canCreate, canUpdate and canDelete are false can only be read. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/methodcrm

## License

Apache-2.0
