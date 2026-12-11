# @corsair-dev/azureblobstorage

Azure Blob Storage data-plane operations for containers, blobs and inventory.

## Install

```bash
pnpm add @corsair-dev/azureblobstorage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getInfo` | `azureblobstorage.api.account.getInfo` | `read` | Read the storage account kind, SKU and hierarchical namespace flag. |
| `blobs.delete` | `azureblobstorage.api.blobs.delete` | `destructive` | Delete a blob or a specific snapshot or version. The deleteSnapshots option controls whether the base blob or only its snapshots are removed. |
| `blobs.download` | `azureblobstorage.api.blobs.download` | `read` | Read blob contents as base64. The maximum response is 25 MiB and a byte range can read part of a larger blob. |
| `blobs.getProperties` | `azureblobstorage.api.blobs.getProperties` | `read` | Read the blob ETag, content properties and allowed metadata names. |
| `blobs.getTags` | `azureblobstorage.api.blobs.getTags` | `read` | Read the index tags for a blob and omit credential-like keys and signed values. |
| `blobs.list` | `azureblobstorage.api.blobs.list` | `read` | List blobs by prefix with an optional delimiter. Use nextMarker to fetch the next page. |
| `blobs.setMetadata` | `azureblobstorage.api.blobs.setMetadata` | `destructive` | Replace all metadata on a blob. Pass ifMatch with the current ETag to guard against a concurrent update. |
| `blobs.setTags` | `azureblobstorage.api.blobs.setTags` | `destructive` | Replace all blob index tags. An empty array clears those tags. |
| `blobs.setTier` | `azureblobstorage.api.blobs.setTier` | `destructive` | Change a block blob access tier. Archive affects online access and rehydration can incur charges. |
| `blobs.snapshot` | `azureblobstorage.api.blobs.snapshot` | `destructive` | Create a read-only snapshot. Storage for retained snapshots can incur charges. |
| `blobs.undelete` | `azureblobstorage.api.blobs.undelete` | `write` | Restore a soft-deleted blob and any soft-deleted snapshots. |
| `blobs.upload` | `azureblobstorage.api.blobs.upload` | `destructive` | Write or replace a block blob with up to 25 MiB of base64 content. Use ifNoneMatch with * to require a new blob. |
| `containers.create` | `azureblobstorage.api.containers.create` | `write` | Create a private storage container with optional metadata. |
| `containers.delete` | `azureblobstorage.api.containers.delete` | `destructive` | Delete a container and the blobs it contains. |
| `containers.getMetadata` | `azureblobstorage.api.containers.getMetadata` | `read` | List the metadata names defined on one container. |
| `containers.getProperties` | `azureblobstorage.api.containers.getProperties` | `read` | Read system properties and allowed metadata names for one container. |
| `containers.list` | `azureblobstorage.api.containers.list` | `read` | List containers by prefix and use nextMarker to fetch another page. |
| `containers.restore` | `azureblobstorage.api.containers.restore` | `write` | Restore a soft-deleted container using its deletion version. |
| `containers.setMetadata` | `azureblobstorage.api.containers.setMetadata` | `destructive` | Replace all metadata on a container. An empty object clears it. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/azureblobstorage

## License

Apache-2.0
