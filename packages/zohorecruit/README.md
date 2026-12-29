# @corsair-dev/zohorecruit

Zoho Recruit API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohorecruit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.delete` | `zohorecruit.api.attachments.delete` | `destructive` | Delete a file attached to a Recruit record. |
| `attachments.download` | `zohorecruit.api.attachments.download` | `read` | Download a file attached to a Recruit record. |
| `attachments.list` | `zohorecruit.api.attachments.list` | `read` | List attachments for a Recruit record. |
| `attachments.upload` | `zohorecruit.api.attachments.upload` | `write` | Attach a file or URL to a record. Provide attachments_category or attachments_category_id. |
| `customViews.get` | `zohorecruit.api.customViews.get` | `read` | Get a custom view for a Recruit module. |
| `customViews.list` | `zohorecruit.api.customViews.list` | `read` | List custom views for a Recruit module. |
| `fields.list` | `zohorecruit.api.fields.list` | `read` | List fields for a Recruit module. |
| `modules.get` | `zohorecruit.api.modules.get` | `read` | Get the metadata for a Recruit module. |
| `notes.create` | `zohorecruit.api.notes.create` | `write` | Create notes linked to Recruit records. |
| `notes.delete` | `zohorecruit.api.notes.delete` | `destructive` | Delete one note by its record ID. |
| `notes.deleteMany` | `zohorecruit.api.notes.deleteMany` | `destructive` | Delete notes by a comma-separated list of record IDs. |
| `notes.list` | `zohorecruit.api.notes.list` | `read` | List notes in the connected Recruit account. |
| `notes.update` | `zohorecruit.api.notes.update` | `write` | Update a note by its record ID. |
| `notes.updateMany` | `zohorecruit.api.notes.updateMany` | `write` | Update multiple notes in Recruit. |
| `noteTypes.list` | `zohorecruit.api.noteTypes.list` | `read` | List note types available in Recruit. |
| `organizations.get` | `zohorecruit.api.organizations.get` | `read` | Get the connected Recruit organization. |
| `profiles.get` | `zohorecruit.api.profiles.get` | `read` | Get one of the profiles in the Recruit organization. |
| `profiles.list` | `zohorecruit.api.profiles.list` | `read` | List profiles in the Recruit organization. |
| `records.create` | `zohorecruit.api.records.create` | `destructive` | Create records and run the enabled Recruit workflows. |
| `records.delete` | `zohorecruit.api.records.delete` | `destructive` | Delete one record from a Recruit module. |
| `records.deleteMany` | `zohorecruit.api.records.deleteMany` | `destructive` | Delete multiple records from a Recruit module. |
| `records.get` | `zohorecruit.api.records.get` | `read` | Get a record from a Recruit module. |
| `records.list` | `zohorecruit.api.records.list` | `read` | List records from a Recruit module. |
| `records.listDeleted` | `zohorecruit.api.records.listDeleted` | `read` | List record IDs deleted from a Recruit module. |
| `records.listRelated` | `zohorecruit.api.records.listRelated` | `read` | List records linked to an existing record. |
| `records.search` | `zohorecruit.api.records.search` | `read` | Search for records in a Recruit module. |
| `records.update` | `zohorecruit.api.records.update` | `destructive` | Update records and run the enabled Recruit workflows. |
| `records.updateMany` | `zohorecruit.api.records.updateMany` | `destructive` | Update records and run the enabled Recruit workflows. |
| `records.upsert` | `zohorecruit.api.records.upsert` | `destructive` | Insert or update records by a duplicate-check field. |
| `relatedLists.list` | `zohorecruit.api.relatedLists.list` | `read` | List related lists for a Recruit module. |
| `roles.get` | `zohorecruit.api.roles.get` | `read` | Get one of the roles in the Recruit organization. |
| `roles.list` | `zohorecruit.api.roles.list` | `read` | List roles in the Recruit organization. |
| `submissions.create` | `zohorecruit.api.submissions.create` | `destructive` | Submit candidates to a client or hiring manager. |
| `tags.list` | `zohorecruit.api.tags.list` | `read` | List tags for a Recruit module. |
| `users.list` | `zohorecruit.api.users.list` | `read` | List users in the connected Recruit organization. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohorecruit

## License

Apache-2.0
