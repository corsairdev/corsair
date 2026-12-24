# @corsair-dev/drupal

Read, publish and update Drupal content, manage relationships and upload files through JSON:API.

## Install

```bash
pnpm add @corsair-dev/drupal
```

## Setup

For a moderated bundle pass moderationState as draft for creation or published for publication. To take a page offline, nodes.unpublish looks for an unpublished default revision state in the bundle workflow. If settings are private or there are multiple choices, supply the machine name in moderationState. Use archived in Editorial. Draft leaves the public revision online. Unmoderated sites use status and require administer nodes or the Drupal 11 administer node published status permission. Check livePublished on the result. True means the page is still published. Null means the default revision could not be verified. Check the site before retrying. The PATCH response is in receipt. Drupal may reject updates to an entity with a pending draft.

Configure Simple OAuth directly in the SDK with drupal({ authType: 'oauth_2', serverUrl: 'https://cms.example.org' }). Site-specific sign-in through Hub is unconfirmed. Use Basic for Hub setup.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.get` | `drupal.api.comments.get` | `read` | Get one comment by UUID. |
| `comments.list` | `drupal.api.comments.list` | `read` | Browse comments with filters, includes and pagination. |
| `files.get` | `drupal.api.files.get` | `read` | Get one file by UUID. |
| `files.list` | `drupal.api.files.list` | `read` | Browse files with filters, includes and pagination. |
| `files.upload` | `drupal.api.files.upload` | `write` | Upload a file for later use in a new resource, without editing an existing entity. |
| `files.uploadToEntity` | `drupal.api.files.uploadToEntity` | `destructive` | Upload a file and update the live entity field. |
| `media.get` | `drupal.api.media.get` | `read` | Get one media by UUID. |
| `media.list` | `drupal.api.media.list` | `read` | Browse media with filters, includes and pagination. |
| `nodes.createDraft` | `drupal.api.nodes.createDraft` | `write` | Create an unpublished node without changing access or existing content. |
| `nodes.get` | `drupal.api.nodes.get` | `read` | Get one node by UUID. |
| `nodes.list` | `drupal.api.nodes.list` | `read` | Browse nodes with filters, includes and pagination. |
| `nodes.publish` | `drupal.api.nodes.publish` | `destructive` | Publish a node by UUID. |
| `nodes.unpublish` | `drupal.api.nodes.unpublish` | `destructive` | Take the default revision offline. Use an unpublished default state such as archived for Editorial. A draft leaves the published page live. Check livePublished after the update. |
| `relationships.add` | `drupal.api.relationships.add` | `destructive` | Append links to a to-many field. |
| `relationships.get` | `drupal.api.relationships.get` | `read` | Read linkage identifiers. |
| `relationships.related` | `drupal.api.relationships.related` | `read` | Read the related entities themselves. |
| `relationships.remove` | `drupal.api.relationships.remove` | `destructive` | Remove links from a to-many relationship without deleting the linked entities. |
| `relationships.replace` | `drupal.api.relationships.replace` | `destructive` | Replace a relationship, or clear a to-one relationship with null. |
| `resources.create` | `drupal.api.resources.create` | `destructive` | Create a resource. This can publish content or grant access. |
| `resources.delete` | `drupal.api.resources.delete` | `destructive` | Delete an entity and all its translations. |
| `resources.get` | `drupal.api.resources.get` | `read` | Fetch a resource by UUID, optionally including related entities or a revision. |
| `resources.list` | `drupal.api.resources.list` | `read` | Filter, sort and page through a resource collection. |
| `resources.update` | `drupal.api.resources.update` | `destructive` | Update fields or replace relationships. This can publish content or grant access. |
| `site.discover` | `drupal.api.site.discover` | `read` | List resource links and verify the signed-in Drupal user. |
| `terms.get` | `drupal.api.terms.get` | `read` | Get one taxonomy term by UUID. |
| `terms.list` | `drupal.api.terms.list` | `read` | Browse terms with filters, includes and pagination. |
| `users.get` | `drupal.api.users.get` | `read` | Get one user by UUID. |
| `users.list` | `drupal.api.users.list` | `read` | Browse users with filters, includes and pagination. |

## Auth

Use a dedicated Drupal account with HTTP Basic Authentication or a confidential Simple OAuth consumer on your site.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/drupal

## License

Apache-2.0

## Site setup

Set serverUrl to the trusted site or an admin, user, node or JSON:API address. HTTP is accepted only for loopback. Use username and key for HTTP Basic Authentication. Alternatively, set authType to oauth_2, register a confidential Simple OAuth consumer on the same site with S256 PKCE, and pass the scopes defined on that site. Enable the refresh grant for renewal. Save server_url with the account. Use separate plugin configurations for separate OAuth issuers.

Enable JSON:API writes only if required. Discover entity--bundle names with site.discover and use the UUID from data.id on edits. Choose nodes.createDraft for unpublished text. Follow links.next even after short pages. Uploads are limited to 100 MiB or the lower site limit. The [Drupal guide](https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module) describes the supported filters, relationships and revisions.
