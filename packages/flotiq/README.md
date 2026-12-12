# @corsair-dev/flotiq

Manage structured content, content types, and media in Flotiq.

## Install

```bash
pnpm add @corsair-dev/flotiq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `media.delete` | `flotiq.api.media.delete` | `destructive` | Permanently delete the media record and its associated asset. |
| `media.get` | `flotiq.api.media.get` | `read` | Get metadata and the original path for an uploaded media asset. |
| `media.list` | `flotiq.api.media.list` | `read` | List the workspace media library with pagination. |
| `media.upload` | `flotiq.api.media.upload` | `destructive` | Upload a media asset to Flotiq as multipart data. Upload size and storage depend on the account plan. |
| `objects.archiveMany` | `flotiq.api.objects.archiveMany` | `destructive` | Archive the content objects with the specified IDs in one content type. |
| `objects.create` | `flotiq.api.objects.create` | `destructive` | Create a content object. Creating content may publish it or run configured webhooks. |
| `objects.createMany` | `flotiq.api.objects.createMany` | `destructive` | Insert up to 100 objects. Use updateExisting to replace objects with matching IDs. |
| `objects.delete` | `flotiq.api.objects.delete` | `destructive` | Delete a content object by ID and invoke configured Delete webhooks. |
| `objects.deleteMany` | `flotiq.api.objects.deleteMany` | `destructive` | Delete a batch of content objects by explicit IDs. |
| `objects.get` | `flotiq.api.objects.get` | `read` | Get a single content object, optionally including draft content in preview mode and hydrated relations. |
| `objects.getVersion` | `flotiq.api.objects.getVersion` | `read` | Get a specific historical version of a content object. |
| `objects.list` | `flotiq.api.objects.list` | `read` | List objects of one content type with paging, field sorting, JSON-encoded filters, and optional relation hydration. |
| `objects.listVersions` | `flotiq.api.objects.listVersions` | `read` | List the version history for a content object in page order. |
| `objects.publish` | `flotiq.api.objects.publish` | `destructive` | Publish a draft or modified object. Hydrate one level to publish related draft objects too. |
| `objects.publishMany` | `flotiq.api.objects.publishMany` | `destructive` | Publish the content objects with the specified IDs in one content type. |
| `objects.replace` | `flotiq.api.objects.replace` | `destructive` | Replace an entire content object with all required fields for its type. This can overwrite data and trigger configured webhooks. |
| `objects.unpublishMany` | `flotiq.api.objects.unpublishMany` | `destructive` | Unpublish the content objects with the specified IDs in one content type. |
| `objects.update` | `flotiq.api.objects.update` | `destructive` | Apply a partial update to a content object. Flotiq can run configured Update webhooks. |
| `schema.get` | `flotiq.api.schema.get` | `read` | Read the OpenAPI schema generated for the content types visible to the key. |
| `search.query` | `flotiq.api.search.query` | `read` | Search content with full-text matching, facet aggregations, and optional numeric and geospatial filters. |
| `types.create` | `flotiq.api.types.create` | `write` | Define a new content type using a JSON Schema and Flotiq editor configuration. |
| `types.delete` | `flotiq.api.types.delete` | `destructive` | Delete a content type and its content from the repository. |
| `types.get` | `flotiq.api.types.get` | `read` | Get a content type’s schema and editor configuration. |
| `types.list` | `flotiq.api.types.list` | `read` | List reusable content type definitions with filtering and pagination. |
| `types.update` | `flotiq.api.types.update` | `destructive` | Replace the full content type definition. Incompatible property changes can reset stored content. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/flotiq

## License

Apache-2.0
