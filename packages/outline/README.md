# @corsair-dev/outline

Outline plugin for Corsair with 149 documented operations over Outline's POST API: JSON RPC requests except for multipart `documents.import`. Every operation validates its documented request and response with Zod.

## Install and setup

Install `@corsair-dev/outline` and register `outline()` with your Corsair instance.

## Authentication and hosts

Configure an API key from **Settings > API & Apps**. The plugin sends it as `Authorization: Bearer <token>`. The hosted default is `https://app.getoutline.com/api`; self-hosted instances pass `baseUrl` ending in `/api` (HTTPS required). Keys inherit the user's permissions and may use provider read/write, namespace or operation scopes. OAuth is not implemented.

## Pagination and rate limits

Pass `limit` and `offset` in the JSON body for paginated list routes. The Outline server also accepts these fields for `documents.users` and `documents.memberships`, although they are omitted from those request schemas in the OpenAPI specification. Responses return pagination metadata and optional `nextPath`. Outline returns 429 with `Retry-After`; Corsair's shared transport owns those retries. Other writes are not replayed after failures.

## API-key compatibility

`auth.delete` and `oauthAuthentications.delete` require an Outline app session, not an API key, so the API-key-only plugin does not expose them. Use Outline's session-authenticated interface for those actions.

Structured collection, document, deleted-document and user filters accept the documented nested `AND`/`OR` form. The plugin enforces the field-specific operator subsets and requires null-check operators to omit `value`; filter objects cannot be combined with the deprecated fields named in the provider docs.

Outline error responses use `{ "ok": false, "error": "..." }`. The plugin strips provider and request bodies from propagated errors to prevent echoed resource data from leaking; `ApiError.status` and `retryAfter` are preserved for error handling.

## Background file operations

Collection exports/imports and revision exports return a `FileOperation` result. Poll it with `fileOperations.info` or `fileOperations.list`. Document export returns Markdown content directly; nested exports with `includeChildDocuments` are unsupported because they require a non-JSON `Accept` format. Collection duplication also copies its published documents asynchronously; the returned collection can appear before that copy has finished.

## Operations

| Corsair operation | Provider route | Documentation |
| --- | --- | --- |
| `accessRequests.create` | `POST /accessRequests.create` | [reference](https://getoutline.com/developers#tag/accessrequests/POST/accessRequests.create) |
| `accessRequests.info` | `POST /accessRequests.info` | [reference](https://getoutline.com/developers#tag/accessrequests/POST/accessRequests.info) |
| `accessRequests.approve` | `POST /accessRequests.approve` | [reference](https://getoutline.com/developers#tag/accessrequests/POST/accessRequests.approve) |
| `accessRequests.dismiss` | `POST /accessRequests.dismiss` | [reference](https://getoutline.com/developers#tag/accessrequests/POST/accessRequests.dismiss) |
| `apiKeys.create` | `POST /apiKeys.create` | [reference](https://getoutline.com/developers#tag/apikeys/POST/apiKeys.create) |
| `apiKeys.list` | `POST /apiKeys.list` | [reference](https://getoutline.com/developers#tag/apikeys/POST/apiKeys.list) |
| `apiKeys.delete` | `POST /apiKeys.delete` | [reference](https://getoutline.com/developers#tag/apikeys/POST/apiKeys.delete) |
| `attachments.create` | `POST /attachments.create` | [reference](https://getoutline.com/developers#tag/attachments/POST/attachments.create) |
| `attachments.delete` | `POST /attachments.delete` | [reference](https://getoutline.com/developers#tag/attachments/POST/attachments.delete) |
| `attachments.list` | `POST /attachments.list` | [reference](https://getoutline.com/developers#tag/attachments/POST/attachments.list) |
| `attachments.createFromUrl` | `POST /attachments.createFromUrl` | [reference](https://getoutline.com/developers#tag/attachments/POST/attachments.createFromUrl) |
| `auth.info` | `POST /auth.info` | [reference](https://getoutline.com/developers#tag/auth/POST/auth.info) |
| `auth.config` | `POST /auth.config` | [reference](https://getoutline.com/developers#tag/auth/POST/auth.config) |
| `collections.info` | `POST /collections.info` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.info) |
| `collections.documents` | `POST /collections.documents` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.documents) |
| `collections.list` | `POST /collections.list` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.list) |
| `collections.create` | `POST /collections.create` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.create) |
| `collections.duplicate` | `POST /collections.duplicate` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.duplicate) |
| `collections.update` | `POST /collections.update` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.update) |
| `collections.add_user` | `POST /collections.add_user` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.add_user) |
| `collections.remove_user` | `POST /collections.remove_user` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.remove_user) |
| `collections.memberships` | `POST /collections.memberships` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.memberships) |
| `collections.add_group` | `POST /collections.add_group` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.add_group) |
| `collections.remove_group` | `POST /collections.remove_group` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.remove_group) |
| `collections.group_memberships` | `POST /collections.group_memberships` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.group_memberships) |
| `collections.delete` | `POST /collections.delete` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.delete) |
| `collections.export` | `POST /collections.export` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.export) |
| `collections.export_all` | `POST /collections.export_all` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.export_all) |
| `collections.archive` | `POST /collections.archive` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.archive) |
| `collections.restore` | `POST /collections.restore` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.restore) |
| `collections.move` | `POST /collections.move` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.move) |
| `collections.import` | `POST /collections.import` | [reference](https://getoutline.com/developers#tag/collections/POST/collections.import) |
| `comments.create` | `POST /comments.create` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.create) |
| `comments.info` | `POST /comments.info` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.info) |
| `comments.update` | `POST /comments.update` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.update) |
| `comments.delete` | `POST /comments.delete` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.delete) |
| `comments.list` | `POST /comments.list` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.list) |
| `comments.resolve` | `POST /comments.resolve` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.resolve) |
| `comments.unresolve` | `POST /comments.unresolve` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.unresolve) |
| `comments.add_reaction` | `POST /comments.add_reaction` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.add_reaction) |
| `comments.remove_reaction` | `POST /comments.remove_reaction` | [reference](https://getoutline.com/developers#tag/comments/POST/comments.remove_reaction) |
| `dataAttributes.info` | `POST /dataAttributes.info` | [reference](https://getoutline.com/developers#tag/dataattributes/POST/dataAttributes.info) |
| `dataAttributes.list` | `POST /dataAttributes.list` | [reference](https://getoutline.com/developers#tag/dataattributes/POST/dataAttributes.list) |
| `dataAttributes.create` | `POST /dataAttributes.create` | [reference](https://getoutline.com/developers#tag/dataattributes/POST/dataAttributes.create) |
| `dataAttributes.update` | `POST /dataAttributes.update` | [reference](https://getoutline.com/developers#tag/dataattributes/POST/dataAttributes.update) |
| `dataAttributes.delete` | `POST /dataAttributes.delete` | [reference](https://getoutline.com/developers#tag/dataattributes/POST/dataAttributes.delete) |
| `documents.info` | `POST /documents.info` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.info) |
| `documents.insights` | `POST /documents.insights` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.insights) |
| `documents.import` | `POST /documents.import` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.import) |
| `documents.export` | `POST /documents.export` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.export) |
| `documents.list` | `POST /documents.list` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.list) |
| `documents.documents` | `POST /documents.documents` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.documents) |
| `documents.drafts` | `POST /documents.drafts` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.drafts) |
| `documents.viewed` | `POST /documents.viewed` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.viewed) |
| `documents.answerQuestion` | `POST /documents.answerQuestion` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.answerQuestion) |
| `documents.search_titles` | `POST /documents.search_titles` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.search_titles) |
| `documents.search` | `POST /documents.search` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.search) |
| `documents.create` | `POST /documents.create` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.create) |
| `documents.update` | `POST /documents.update` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.update) |
| `documents.templatize` | `POST /documents.templatize` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.templatize) |
| `documents.unpublish` | `POST /documents.unpublish` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.unpublish) |
| `documents.move` | `POST /documents.move` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.move) |
| `documents.archive` | `POST /documents.archive` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.archive) |
| `documents.restore` | `POST /documents.restore` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.restore) |
| `documents.delete` | `POST /documents.delete` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.delete) |
| `documents.users` | `POST /documents.users` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.users) |
| `documents.memberships` | `POST /documents.memberships` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.memberships) |
| `documents.add_user` | `POST /documents.add_user` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.add_user) |
| `documents.remove_user` | `POST /documents.remove_user` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.remove_user) |
| `documents.archived` | `POST /documents.archived` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.archived) |
| `documents.deleted` | `POST /documents.deleted` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.deleted) |
| `documents.duplicate` | `POST /documents.duplicate` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.duplicate) |
| `documents.add_group` | `POST /documents.add_group` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.add_group) |
| `documents.remove_group` | `POST /documents.remove_group` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.remove_group) |
| `documents.group_memberships` | `POST /documents.group_memberships` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.group_memberships) |
| `documents.empty_trash` | `POST /documents.empty_trash` | [reference](https://getoutline.com/developers#tag/documents/POST/documents.empty_trash) |
| `events.list` | `POST /events.list` | [reference](https://getoutline.com/developers#tag/events/POST/events.list) |
| `fileOperations.info` | `POST /fileOperations.info` | [reference](https://getoutline.com/developers#tag/fileoperations/POST/fileOperations.info) |
| `fileOperations.delete` | `POST /fileOperations.delete` | [reference](https://getoutline.com/developers#tag/fileoperations/POST/fileOperations.delete) |
| `fileOperations.list` | `POST /fileOperations.list` | [reference](https://getoutline.com/developers#tag/fileoperations/POST/fileOperations.list) |
| `groupMemberships.list` | `POST /groupMemberships.list` | [reference](https://getoutline.com/developers#tag/groupmemberships/POST/groupMemberships.list) |
| `groups.info` | `POST /groups.info` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.info) |
| `groups.list` | `POST /groups.list` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.list) |
| `groups.create` | `POST /groups.create` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.create) |
| `groups.update` | `POST /groups.update` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.update) |
| `groups.delete` | `POST /groups.delete` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.delete) |
| `groups.memberships` | `POST /groups.memberships` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.memberships) |
| `groups.add_user` | `POST /groups.add_user` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.add_user) |
| `groups.remove_user` | `POST /groups.remove_user` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.remove_user) |
| `groups.update_user` | `POST /groups.update_user` | [reference](https://getoutline.com/developers#tag/groups/POST/groups.update_user) |
| `notifications.list` | `POST /notifications.list` | [reference](https://getoutline.com/developers#tag/notifications/POST/notifications.list) |
| `notifications.update` | `POST /notifications.update` | [reference](https://getoutline.com/developers#tag/notifications/POST/notifications.update) |
| `notifications.update_all` | `POST /notifications.update_all` | [reference](https://getoutline.com/developers#tag/notifications/POST/notifications.update_all) |
| `oauthAuthentications.list` | `POST /oauthAuthentications.list` | [reference](https://getoutline.com/developers#tag/oauthauthentications/POST/oauthAuthentications.list) |
| `oauthClients.info` | `POST /oauthClients.info` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.info) |
| `oauthClients.list` | `POST /oauthClients.list` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.list) |
| `oauthClients.create` | `POST /oauthClients.create` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.create) |
| `oauthClients.update` | `POST /oauthClients.update` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.update) |
| `oauthClients.rotate_secret` | `POST /oauthClients.rotate_secret` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.rotate_secret) |
| `oauthClients.delete` | `POST /oauthClients.delete` | [reference](https://getoutline.com/developers#tag/oauthclients/POST/oauthClients.delete) |
| `pins.create` | `POST /pins.create` | [reference](https://getoutline.com/developers#tag/pins/POST/pins.create) |
| `pins.info` | `POST /pins.info` | [reference](https://getoutline.com/developers#tag/pins/POST/pins.info) |
| `pins.list` | `POST /pins.list` | [reference](https://getoutline.com/developers#tag/pins/POST/pins.list) |
| `pins.update` | `POST /pins.update` | [reference](https://getoutline.com/developers#tag/pins/POST/pins.update) |
| `pins.delete` | `POST /pins.delete` | [reference](https://getoutline.com/developers#tag/pins/POST/pins.delete) |
| `reactions.list` | `POST /reactions.list` | [reference](https://getoutline.com/developers#tag/reactions/POST/reactions.list) |
| `revisions.info` | `POST /revisions.info` | [reference](https://getoutline.com/developers#tag/revisions/POST/revisions.info) |
| `revisions.list` | `POST /revisions.list` | [reference](https://getoutline.com/developers#tag/revisions/POST/revisions.list) |
| `revisions.update` | `POST /revisions.update` | [reference](https://getoutline.com/developers#tag/revisions/POST/revisions.update) |
| `revisions.delete` | `POST /revisions.delete` | [reference](https://getoutline.com/developers#tag/revisions/POST/revisions.delete) |
| `revisions.export` | `POST /revisions.export` | [reference](https://getoutline.com/developers#tag/revisions/POST/revisions.export) |
| `shares.info` | `POST /shares.info` | [reference](https://getoutline.com/developers#tag/shares/POST/shares.info) |
| `shares.list` | `POST /shares.list` | [reference](https://getoutline.com/developers#tag/shares/POST/shares.list) |
| `shares.create` | `POST /shares.create` | [reference](https://getoutline.com/developers#tag/shares/POST/shares.create) |
| `shares.update` | `POST /shares.update` | [reference](https://getoutline.com/developers#tag/shares/POST/shares.update) |
| `shares.revoke` | `POST /shares.revoke` | [reference](https://getoutline.com/developers#tag/shares/POST/shares.revoke) |
| `stars.create` | `POST /stars.create` | [reference](https://getoutline.com/developers#tag/stars/POST/stars.create) |
| `stars.list` | `POST /stars.list` | [reference](https://getoutline.com/developers#tag/stars/POST/stars.list) |
| `stars.update` | `POST /stars.update` | [reference](https://getoutline.com/developers#tag/stars/POST/stars.update) |
| `stars.delete` | `POST /stars.delete` | [reference](https://getoutline.com/developers#tag/stars/POST/stars.delete) |
| `subscriptions.list` | `POST /subscriptions.list` | [reference](https://getoutline.com/developers#tag/subscriptions/POST/subscriptions.list) |
| `subscriptions.info` | `POST /subscriptions.info` | [reference](https://getoutline.com/developers#tag/subscriptions/POST/subscriptions.info) |
| `subscriptions.create` | `POST /subscriptions.create` | [reference](https://getoutline.com/developers#tag/subscriptions/POST/subscriptions.create) |
| `subscriptions.delete` | `POST /subscriptions.delete` | [reference](https://getoutline.com/developers#tag/subscriptions/POST/subscriptions.delete) |
| `templates.create` | `POST /templates.create` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.create) |
| `templates.list` | `POST /templates.list` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.list) |
| `templates.info` | `POST /templates.info` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.info) |
| `templates.update` | `POST /templates.update` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.update) |
| `templates.delete` | `POST /templates.delete` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.delete) |
| `templates.restore` | `POST /templates.restore` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.restore) |
| `templates.duplicate` | `POST /templates.duplicate` | [reference](https://getoutline.com/developers#tag/templates/POST/templates.duplicate) |
| `userMemberships.list` | `POST /userMemberships.list` | [reference](https://getoutline.com/developers#tag/usermemberships/POST/userMemberships.list) |
| `userMemberships.update` | `POST /userMemberships.update` | [reference](https://getoutline.com/developers#tag/usermemberships/POST/userMemberships.update) |
| `users.invite` | `POST /users.invite` | [reference](https://getoutline.com/developers#tag/users/POST/users.invite) |
| `users.info` | `POST /users.info` | [reference](https://getoutline.com/developers#tag/users/POST/users.info) |
| `users.list` | `POST /users.list` | [reference](https://getoutline.com/developers#tag/users/POST/users.list) |
| `users.update` | `POST /users.update` | [reference](https://getoutline.com/developers#tag/users/POST/users.update) |
| `users.update_role` | `POST /users.update_role` | [reference](https://getoutline.com/developers#tag/users/POST/users.update_role) |
| `users.suspend` | `POST /users.suspend` | [reference](https://getoutline.com/developers#tag/users/POST/users.suspend) |
| `users.activate` | `POST /users.activate` | [reference](https://getoutline.com/developers#tag/users/POST/users.activate) |
| `users.delete` | `POST /users.delete` | [reference](https://getoutline.com/developers#tag/users/POST/users.delete) |
| `users.resendInvite` | `POST /users.resendInvite` | [reference](https://getoutline.com/developers#tag/users/POST/users.resendInvite) |
| `users.notificationsSubscribe` | `POST /users.notificationsSubscribe` | [reference](https://getoutline.com/developers#tag/users/POST/users.notificationsSubscribe) |
| `users.notificationsUnsubscribe` | `POST /users.notificationsUnsubscribe` | [reference](https://getoutline.com/developers#tag/users/POST/users.notificationsUnsubscribe) |
| `views.list` | `POST /views.list` | [reference](https://getoutline.com/developers#tag/views/POST/views.list) |
| `webhookSubscriptions.list` | `POST /webhookSubscriptions.list` | [reference](https://getoutline.com/developers#tag/webhooksubscriptions/POST/webhookSubscriptions.list) |
| `webhookSubscriptions.create` | `POST /webhookSubscriptions.create` | [reference](https://getoutline.com/developers#tag/webhooksubscriptions/POST/webhookSubscriptions.create) |
| `webhookSubscriptions.update` | `POST /webhookSubscriptions.update` | [reference](https://getoutline.com/developers#tag/webhooksubscriptions/POST/webhookSubscriptions.update) |
| `webhookSubscriptions.delete` | `POST /webhookSubscriptions.delete` | [reference](https://getoutline.com/developers#tag/webhooksubscriptions/POST/webhookSubscriptions.delete) |

## Exclusions

| Route | Reason |
| --- | --- |
| `/attachments.redirect` | Returns HTTP 302 to a temporary signed URL; Corsair does not model redirects as JSON operations. |
| `/fileOperations.redirect` | Returns application/octet-stream rather than JSON; binary downloads are outside this JSON plugin. |

Inbound webhook receiver support is not included. The documented `webhookSubscriptions.*` operations manage outgoing subscriptions and are exposed as API calls; callback ingestion and signature verification are not implemented.

Sources: [Outline API reference](https://getoutline.com/developers) and [official OpenAPI spec](https://github.com/outline/openapi/blob/main/spec3.json).
