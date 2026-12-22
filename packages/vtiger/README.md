# @corsair-dev/vtiger

Read module metadata, query and sync Vtiger CRM records, convert leads and manage relationships, tags and picklists.

## Install

```bash
pnpm add @corsair-dev/vtiger
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `vtiger.api.account.me` | `read` | Read the signed-in user |
| `files.filesRetrieve` | `vtiger.api.files.filesRetrieve` | `read` | Download file contents |
| `modules.addPicklist` | `vtiger.api.modules.addPicklist` | `write` | Add picklist values |
| `modules.deletePicklist` | `vtiger.api.modules.deletePicklist` | `destructive` | Delete picklist values |
| `modules.describe` | `vtiger.api.modules.describe` | `read` | Describe module fields and permissions |
| `modules.editPicklist` | `vtiger.api.modules.editPicklist` | `destructive` | Edit picklist values |
| `modules.listtypes` | `vtiger.api.modules.listtypes` | `read` | List accessible modules |
| `modules.picklistDependency` | `vtiger.api.modules.picklistDependency` | `read` | Read picklist dependencies |
| `modules.relatedtypes` | `vtiger.api.modules.relatedtypes` | `read` | List related modules |
| `records.convertlead` | `vtiger.api.records.convertlead` | `destructive` | Convert a lead into related records |
| `records.create` | `vtiger.api.records.create` | `write` | Create a module record |
| `records.delete` | `vtiger.api.records.delete` | `destructive` | Delete a record |
| `records.getAccountHierarchy` | `vtiger.api.records.getAccountHierarchy` | `read` | Read an account hierarchy |
| `records.lookup` | `vtiger.api.records.lookup` | `read` | Find exact phone or email matches |
| `records.query` | `vtiger.api.records.query` | `read` | Query a module with a SELECT statement |
| `records.reopen` | `vtiger.api.records.reopen` | `write` | Reopen a closed record |
| `records.retrieve` | `vtiger.api.records.retrieve` | `read` | Get a record by web service ID |
| `records.revise` | `vtiger.api.records.revise` | `write` | Revise selected fields |
| `records.sync` | `vtiger.api.records.sync` | `read` | Fetch updated and deleted record IDs |
| `records.update` | `vtiger.api.records.update` | `destructive` | Replace record fields |
| `relationships.addRelated` | `vtiger.api.relationships.addRelated` | `write` | Link two records |
| `relationships.deleteRelated` | `vtiger.api.relationships.deleteRelated` | `destructive` | Remove a relationship |
| `relationships.queryRelated` | `vtiger.api.relationships.queryRelated` | `read` | Query related records |
| `relationships.retrieveRelated` | `vtiger.api.relationships.retrieveRelated` | `read` | List records related to a record |
| `tags.tagDelete` | `vtiger.api.tags.tagDelete` | `destructive` | Remove tags |
| `tags.tagsAdd` | `vtiger.api.tags.tagsAdd` | `write` | Attach tags |
| `tags.tagsRetrieve` | `vtiger.api.tags.tagsRetrieve` | `read` | List tags |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vtiger

## License

Apache-2.0
