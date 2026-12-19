# @corsair-dev/zotero

Search, cite and update Zotero libraries, collections, items, tags and saved searches.

## Install

```bash
pnpm add @corsair-dev/zotero
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `collections.children` | `zotero.api.collections.children` | `read` | List immediate subcollections. |
| `collections.create` | `zotero.api.collections.create` | `write` | Create one to fifty collections. Check failed rows even on HTTP 200. |
| `collections.delete` | `zotero.api.collections.delete` | `destructive` | Permanently remove one collection at its last read version. |
| `collections.deleteMany` | `zotero.api.collections.deleteMany` | `destructive` | Permanently remove up to fifty collections at the last read library version. |
| `collections.get` | `zotero.api.collections.get` | `read` | Read one collection with its current object version. |
| `collections.keys` | `zotero.api.collections.keys` | `read` | List collections as object keys only. |
| `collections.list` | `zotero.api.collections.list` | `read` | List collections in a library. |
| `collections.top` | `zotero.api.collections.top` | `read` | List top-level collections. |
| `collections.update` | `zotero.api.collections.update` | `write` | Rename or move a collection at its last read version. |
| `collections.updateMany` | `zotero.api.collections.updateMany` | `write` | Update up to fifty collections using their individual keys and versions. |
| `collections.versions` | `zotero.api.collections.versions` | `read` | List collections as a key-to-version map for incremental sync. |
| `fulltext.get` | `zotero.api.fulltext.get` | `read` | Read indexed text for an attachment. |
| `fulltext.put` | `zotero.api.fulltext.put` | `destructive` | Replace an attachment’s text index with page counts for PDFs or character counts for text. |
| `fulltext.versions` | `zotero.api.fulltext.versions` | `read` | Find attachments whose indexed text changed since a library version. |
| `groups.get` | `zotero.api.groups.get` | `read` | Read group metadata and sharing policy. |
| `groups.list` | `zotero.api.groups.list` | `read` | List groups available to a Zotero user. |
| `groups.versions` | `zotero.api.groups.versions` | `read` | Get a user’s group IDs and metadata versions. |
| `items.bibliography` | `zotero.api.items.bibliography` | `read` | Format up to 150 matching items as an XHTML bibliography. |
| `items.children` | `zotero.api.items.children` | `read` | Find child notes and attachments. |
| `items.create` | `zotero.api.items.create` | `write` | Create one to fifty items. Check failed rows even on HTTP 200. |
| `items.delete` | `zotero.api.items.delete` | `destructive` | Permanently remove one item at its last read version. |
| `items.deleteMany` | `zotero.api.items.deleteMany` | `destructive` | Permanently remove up to fifty items at the last read library version. |
| `items.export` | `zotero.api.items.export` | `read` | Export selected items as BibTeX, RIS, CSL JSON, CSV or another supported format. |
| `items.get` | `zotero.api.items.get` | `read` | Read one item with its current object version. |
| `items.inCollection` | `zotero.api.items.inCollection` | `read` | Search all items in one collection. |
| `items.keys` | `zotero.api.items.keys` | `read` | List items as object keys only. |
| `items.list` | `zotero.api.items.list` | `read` | Search a library by title, creator, full text, item type or tags. |
| `items.publications` | `zotero.api.items.publications` | `read` | Search a user’s My Publications items. |
| `items.replace` | `zotero.api.items.replace` | `destructive` | Replace a whole item. Omitted fields can be cleared. |
| `items.restore` | `zotero.api.items.restore` | `write` | Restore a trashed item. |
| `items.top` | `zotero.api.items.top` | `read` | Search only top-level items. |
| `items.topInCollection` | `zotero.api.items.topInCollection` | `read` | Search top-level items in one collection. |
| `items.trash` | `zotero.api.items.trash` | `read` | List items in the trash. |
| `items.trashItem` | `zotero.api.items.trashItem` | `destructive` | Move an item to the trash. |
| `items.update` | `zotero.api.items.update` | `write` | Change specific item fields or replace its complete tags or collection membership list. |
| `items.updateMany` | `zotero.api.items.updateMany` | `write` | Update up to fifty items using their individual keys and versions. |
| `items.versions` | `zotero.api.items.versions` | `read` | List items as a key-to-version map for incremental sync. |
| `keys.current` | `zotero.api.keys.current` | `read` | Check a key and read the user ID and library grants without returning the key. |
| `metadata.creatorFields` | `zotero.api.metadata.creatorFields` | `read` | List the localized fields for creators. |
| `metadata.creatorTypes` | `zotero.api.metadata.creatorTypes` | `read` | List creator roles for an item type. |
| `metadata.fields` | `zotero.api.metadata.fields` | `read` | List bibliographic fields with localized labels. |
| `metadata.fieldsForType` | `zotero.api.metadata.fieldsForType` | `read` | List valid fields for an item type. |
| `metadata.itemTypes` | `zotero.api.metadata.itemTypes` | `read` | List item types in the requested locale. |
| `metadata.schema` | `zotero.api.metadata.schema` | `read` | Read the current schema version and the fields and roles for every item type. |
| `metadata.template` | `zotero.api.metadata.template` | `read` | Fetch editable defaults before creating an item. |
| `searches.create` | `zotero.api.searches.create` | `write` | Create one to fifty searches. Check failed rows even on HTTP 200. |
| `searches.deleteMany` | `zotero.api.searches.deleteMany` | `destructive` | Permanently remove up to fifty searches at the last read library version. |
| `searches.get` | `zotero.api.searches.get` | `read` | Read one search with its current object version. |
| `searches.keys` | `zotero.api.searches.keys` | `read` | List searches as object keys only. |
| `searches.list` | `zotero.api.searches.list` | `read` | List saved searches and their conditions. |
| `searches.updateMany` | `zotero.api.searches.updateMany` | `write` | Update up to fifty searches using their individual keys and versions. |
| `searches.versions` | `zotero.api.searches.versions` | `read` | List searches as a key-to-version map for incremental sync. |
| `sync.deleted` | `zotero.api.sync.deleted` | `read` | Get deletions since the last completed library sync. |
| `tags.deleteMany` | `zotero.api.tags.deleteMany` | `destructive` | Delete one to fifty named tags across the library. |
| `tags.forCollectionItems` | `zotero.api.tags.forCollectionItems` | `read` | List tags associated with all items in one collection. |
| `tags.forItem` | `zotero.api.tags.forItem` | `read` | List tags on a single item. |
| `tags.forItems` | `zotero.api.tags.forItems` | `read` | List tags associated with a library by title, creator, full text, item type or tags. |
| `tags.forPublications` | `zotero.api.tags.forPublications` | `read` | List tags associated with a user’s My Publications items. |
| `tags.forTopCollectionItems` | `zotero.api.tags.forTopCollectionItems` | `read` | List tags associated with top-level items in one collection. |
| `tags.forTopItems` | `zotero.api.tags.forTopItems` | `read` | List tags associated with only top-level items. |
| `tags.forTrash` | `zotero.api.tags.forTrash` | `read` | List tags on items in the trash. |
| `tags.inCollection` | `zotero.api.tags.inCollection` | `read` | List tags in a collection. |
| `tags.list` | `zotero.api.tags.list` | `read` | Search the library’s tags by prefix, substring or tag filter. |

## Auth

Public libraries can be read anonymously. Use a scoped API key for private libraries and changes. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zotero

## License

Apache-2.0
