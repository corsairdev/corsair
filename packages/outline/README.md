# @corsair-dev/outline

Outline plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/outline
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRequests.approve` | `outline.api.accessRequests.approve` | `write` | Approve an access request |
| `accessRequests.create` | `outline.api.accessRequests.create` | `destructive` | Create an access request |
| `accessRequests.dismiss` | `outline.api.accessRequests.dismiss` | `write` | Dismiss an access request |
| `accessRequests.info` | `outline.api.accessRequests.info` | `read` | Retrieve an access request |
| `apiKeys.create` | `outline.api.apiKeys.create` | `write` | Create an API key |
| `apiKeys.delete` | `outline.api.apiKeys.delete` | `destructive` | Delete an API key |
| `apiKeys.list` | `outline.api.apiKeys.list` | `read` | List API keys |
| `attachments.create` | `outline.api.attachments.create` | `write` | Create an attachment |
| `attachments.createFromUrl` | `outline.api.attachments.createFromUrl` | `write` | Create an attachment from a URL |
| `attachments.delete` | `outline.api.attachments.delete` | `destructive` | Delete an attachment |
| `attachments.list` | `outline.api.attachments.list` | `read` | List all attachments |
| `auth.config` | `outline.api.auth.config` | `read` | Retrieve auth config |
| `auth.info` | `outline.api.auth.info` | `read` | Retrieve auth |
| `collections.add_group` | `outline.api.collections.add_group` | `write` | Add a group to a collection |
| `collections.add_user` | `outline.api.collections.add_user` | `write` | Add a collection user |
| `collections.archive` | `outline.api.collections.archive` | `write` | Archive a collection |
| `collections.create` | `outline.api.collections.create` | `write` | Create a collection |
| `collections.delete` | `outline.api.collections.delete` | `destructive` | Delete a collection |
| `collections.documents` | `outline.api.collections.documents` | `read` | Retrieve a collections document structure |
| `collections.duplicate` | `outline.api.collections.duplicate` | `write` | Duplicate a collection |
| `collections.export` | `outline.api.collections.export` | `write` | Export a collection |
| `collections.export_all` | `outline.api.collections.export_all` | `write` | Export all collections |
| `collections.group_memberships` | `outline.api.collections.group_memberships` | `read` | List all collection group members |
| `collections.import` | `outline.api.collections.import` | `write` | Import documents into a new collection |
| `collections.info` | `outline.api.collections.info` | `read` | Retrieve a collection |
| `collections.list` | `outline.api.collections.list` | `read` | List all collections |
| `collections.memberships` | `outline.api.collections.memberships` | `read` | List all collection memberships |
| `collections.move` | `outline.api.collections.move` | `write` | Move a collection |
| `collections.remove_group` | `outline.api.collections.remove_group` | `write` | Remove a collection group |
| `collections.remove_user` | `outline.api.collections.remove_user` | `write` | Remove a collection user |
| `collections.restore` | `outline.api.collections.restore` | `write` | Restore an archived collection |
| `collections.update` | `outline.api.collections.update` | `write` | Update a collection |
| `comments.add_reaction` | `outline.api.comments.add_reaction` | `write` | Add a reaction to a comment |
| `comments.create` | `outline.api.comments.create` | `write` | Create a comment |
| `comments.delete` | `outline.api.comments.delete` | `destructive` | Delete a comment |
| `comments.info` | `outline.api.comments.info` | `read` | Retrieve a comment |
| `comments.list` | `outline.api.comments.list` | `read` | List all comments |
| `comments.remove_reaction` | `outline.api.comments.remove_reaction` | `write` | Remove a reaction from a comment |
| `comments.resolve` | `outline.api.comments.resolve` | `write` | Resolve a comment |
| `comments.unresolve` | `outline.api.comments.unresolve` | `write` | Unresolve a comment |
| `comments.update` | `outline.api.comments.update` | `write` | Update a comment |
| `dataAttributes.create` | `outline.api.dataAttributes.create` | `write` | Create a data attribute |
| `dataAttributes.delete` | `outline.api.dataAttributes.delete` | `destructive` | Delete a data attribute |
| `dataAttributes.info` | `outline.api.dataAttributes.info` | `read` | Retrieve a data attribute |
| `dataAttributes.list` | `outline.api.dataAttributes.list` | `read` | List all data attributes |
| `dataAttributes.update` | `outline.api.dataAttributes.update` | `write` | Update a data attribute |
| `documents.add_group` | `outline.api.documents.add_group` | `write` | Add a group to a document |
| `documents.add_user` | `outline.api.documents.add_user` | `write` | Add a document user |
| `documents.answerQuestion` | `outline.api.documents.answerQuestion` | `read` | Query documents with natural language |
| `documents.archive` | `outline.api.documents.archive` | `write` | Archive a document |
| `documents.archived` | `outline.api.documents.archived` | `read` | List all archived documents |
| `documents.create` | `outline.api.documents.create` | `write` | Create a document |
| `documents.delete` | `outline.api.documents.delete` | `destructive` | Delete a document |
| `documents.deleted` | `outline.api.documents.deleted` | `read` | List all deleted documents |
| `documents.documents` | `outline.api.documents.documents` | `read` | Retrieve a document's child structure |
| `documents.drafts` | `outline.api.documents.drafts` | `read` | List all draft documents |
| `documents.duplicate` | `outline.api.documents.duplicate` | `write` | Duplicate a document |
| `documents.empty_trash` | `outline.api.documents.empty_trash` | `destructive` | Empty trash |
| `documents.export` | `outline.api.documents.export` | `read` | Export a document. |
| `documents.group_memberships` | `outline.api.documents.group_memberships` | `read` | List document group memberships |
| `documents.import` | `outline.api.documents.import` | `write` | Import a file as a document |
| `documents.info` | `outline.api.documents.info` | `read` | Retrieve a document |
| `documents.insights` | `outline.api.documents.insights` | `read` | Retrieve insights for a document |
| `documents.list` | `outline.api.documents.list` | `read` | List all documents |
| `documents.memberships` | `outline.api.documents.memberships` | `read` | List document memberships |
| `documents.move` | `outline.api.documents.move` | `write` | Move a document |
| `documents.remove_group` | `outline.api.documents.remove_group` | `write` | Remove a group from a document |
| `documents.remove_user` | `outline.api.documents.remove_user` | `write` | Remove a document user |
| `documents.restore` | `outline.api.documents.restore` | `write` | Restore a document |
| `documents.search` | `outline.api.documents.search` | `read` | Search all documents |
| `documents.search_titles` | `outline.api.documents.search_titles` | `read` | Search document titles |
| `documents.templatize` | `outline.api.documents.templatize` | `write` | Create a template from a document |
| `documents.unpublish` | `outline.api.documents.unpublish` | `write` | Unpublish a document |
| `documents.update` | `outline.api.documents.update` | `write` | Update a document |
| `documents.users` | `outline.api.documents.users` | `read` | List document users |
| `documents.viewed` | `outline.api.documents.viewed` | `read` | List all recently viewed documents |
| `events.list` | `outline.api.events.list` | `read` | List all events |
| `fileOperations.delete` | `outline.api.fileOperations.delete` | `destructive` | Delete a file operation |
| `fileOperations.info` | `outline.api.fileOperations.info` | `read` | Retrieve a file operation |
| `fileOperations.list` | `outline.api.fileOperations.list` | `read` | List all file operations |
| `groupMemberships.list` | `outline.api.groupMemberships.list` | `read` | List group memberships |
| `groups.add_user` | `outline.api.groups.add_user` | `write` | Add a group member |
| `groups.create` | `outline.api.groups.create` | `write` | Create a group |
| `groups.delete` | `outline.api.groups.delete` | `destructive` | Delete a group |
| `groups.info` | `outline.api.groups.info` | `read` | Retrieve a group |
| `groups.list` | `outline.api.groups.list` | `read` | List all groups |
| `groups.memberships` | `outline.api.groups.memberships` | `read` | List all group members |
| `groups.remove_user` | `outline.api.groups.remove_user` | `write` | Remove a group member |
| `groups.update` | `outline.api.groups.update` | `write` | Update a group |
| `groups.update_user` | `outline.api.groups.update_user` | `write` | Update a group member |
| `notifications.list` | `outline.api.notifications.list` | `read` | List notifications |
| `notifications.update` | `outline.api.notifications.update` | `write` | Update a notification |
| `notifications.update_all` | `outline.api.notifications.update_all` | `write` | Update all notifications |
| `oauthAuthentications.list` | `outline.api.oauthAuthentications.list` | `read` | List accessible OAuth authentications |
| `oauthClients.create` | `outline.api.oauthClients.create` | `write` | Create an OAuth client |
| `oauthClients.delete` | `outline.api.oauthClients.delete` | `destructive` | Delete an OAuth client |
| `oauthClients.info` | `outline.api.oauthClients.info` | `read` | Retrieve an OAuth client |
| `oauthClients.list` | `outline.api.oauthClients.list` | `read` | List accessible OAuth clients |
| `oauthClients.rotate_secret` | `outline.api.oauthClients.rotate_secret` | `destructive` | Rotate the secret for an OAuth client |
| `oauthClients.update` | `outline.api.oauthClients.update` | `write` | Update an OAuth client |
| `pins.create` | `outline.api.pins.create` | `write` | Pin a document |
| `pins.delete` | `outline.api.pins.delete` | `write` | Delete a pin |
| `pins.info` | `outline.api.pins.info` | `read` | Retrieve a pin |
| `pins.list` | `outline.api.pins.list` | `read` | List pins |
| `pins.update` | `outline.api.pins.update` | `write` | Update a pin |
| `reactions.list` | `outline.api.reactions.list` | `read` | List reactions |
| `revisions.delete` | `outline.api.revisions.delete` | `destructive` | Delete a revision |
| `revisions.export` | `outline.api.revisions.export` | `write` | Export a revision |
| `revisions.info` | `outline.api.revisions.info` | `read` | Retrieve a revision |
| `revisions.list` | `outline.api.revisions.list` | `read` | List all revisions |
| `revisions.update` | `outline.api.revisions.update` | `write` | Update a revision |
| `shares.create` | `outline.api.shares.create` | `write` | Create a share |
| `shares.info` | `outline.api.shares.info` | `read` | Retrieve a share object |
| `shares.list` | `outline.api.shares.list` | `read` | List all shares |
| `shares.revoke` | `outline.api.shares.revoke` | `write` | Revoke a share |
| `shares.update` | `outline.api.shares.update` | `write` | Update a share |
| `stars.create` | `outline.api.stars.create` | `write` | Create a star |
| `stars.delete` | `outline.api.stars.delete` | `write` | Delete a star |
| `stars.list` | `outline.api.stars.list` | `read` | List all stars |
| `stars.update` | `outline.api.stars.update` | `write` | Update a stars order in the sidebar |
| `subscriptions.create` | `outline.api.subscriptions.create` | `write` | Create a subscription |
| `subscriptions.delete` | `outline.api.subscriptions.delete` | `write` | Delete a subscription |
| `subscriptions.info` | `outline.api.subscriptions.info` | `read` | Retrieve a subscription |
| `subscriptions.list` | `outline.api.subscriptions.list` | `read` | List subscriptions |
| `templates.create` | `outline.api.templates.create` | `write` | Create a template |
| `templates.delete` | `outline.api.templates.delete` | `write` | Delete a template |
| `templates.duplicate` | `outline.api.templates.duplicate` | `write` | Duplicate a template |
| `templates.info` | `outline.api.templates.info` | `read` | Retrieve a template |
| `templates.list` | `outline.api.templates.list` | `read` | List all templates |
| `templates.restore` | `outline.api.templates.restore` | `write` | Restore a template |
| `templates.update` | `outline.api.templates.update` | `write` | Update a template |
| `userMemberships.list` | `outline.api.userMemberships.list` | `read` | List document memberships |
| `userMemberships.update` | `outline.api.userMemberships.update` | `write` | Update a document membership |
| `users.activate` | `outline.api.users.activate` | `write` | Activate a user |
| `users.delete` | `outline.api.users.delete` | `destructive` | Delete a user |
| `users.info` | `outline.api.users.info` | `read` | Retrieve a user |
| `users.invite` | `outline.api.users.invite` | `destructive` | Invite users |
| `users.list` | `outline.api.users.list` | `read` | List all users |
| `users.notificationsSubscribe` | `outline.api.users.notificationsSubscribe` | `write` | Subscribe to a notification type |
| `users.notificationsUnsubscribe` | `outline.api.users.notificationsUnsubscribe` | `write` | Unsubscribe from a notification type |
| `users.resendInvite` | `outline.api.users.resendInvite` | `destructive` | Resend a user invite |
| `users.suspend` | `outline.api.users.suspend` | `write` | Suspend a user |
| `users.update` | `outline.api.users.update` | `write` | Update a user |
| `users.update_role` | `outline.api.users.update_role` | `write` | Change a users role |
| `views.list` | `outline.api.views.list` | `read` | List all views |
| `webhookSubscriptions.create` | `outline.api.webhookSubscriptions.create` | `write` | Create a webhook subscription |
| `webhookSubscriptions.delete` | `outline.api.webhookSubscriptions.delete` | `write` | Delete a webhook subscription |
| `webhookSubscriptions.list` | `outline.api.webhookSubscriptions.list` | `read` | List all webhook subscriptions |
| `webhookSubscriptions.update` | `outline.api.webhookSubscriptions.update` | `write` | Update a webhook subscription |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/outline

## License

Apache-2.0
