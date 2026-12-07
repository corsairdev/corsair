# @corsair-dev/vivaengage

Connect Viva Engage to Corsair with 29 operations.

## Install

```bash
pnpm add @corsair-dev/vivaengage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `groups.listForUser` | `vivaengage.api.groups.listForUser` | `read` | List communities the user belongs to. |
| `memberships.add` | `vivaengage.api.memberships.add` | `destructive` | Add or invite a user to a community. |
| `memberships.remove` | `vivaengage.api.memberships.remove` | `destructive` | Remove a user from a community. |
| `messages.delete` | `vivaengage.api.messages.delete` | `destructive` | Delete one message in Viva Engage using the documented API. |
| `messages.like` | `vivaengage.api.messages.like` | `write` | Like one message in Viva Engage using the documented API. |
| `messages.list` | `vivaengage.api.messages.list` | `read` | List public messages in the current network. |
| `messages.listAboutTopic` | `vivaengage.api.messages.listAboutTopic` | `read` | List posts about the requested topic. |
| `messages.listFeed` | `vivaengage.api.messages.listFeed` | `read` | List messages in the signed-in user’s feed. |
| `messages.listFollowing` | `vivaengage.api.messages.listFollowing` | `read` | List posts from the people and topics the user follows. |
| `messages.listInGroup` | `vivaengage.api.messages.listInGroup` | `read` | List posts in a community. |
| `messages.listInThread` | `vivaengage.api.messages.listInThread` | `read` | List messages in a conversation. |
| `messages.listPrivate` | `vivaengage.api.messages.listPrivate` | `read` | List the signed-in user’s private messages. |
| `messages.listReceived` | `vivaengage.api.messages.listReceived` | `read` | List messages received by the signed-in user. |
| `messages.listSent` | `vivaengage.api.messages.listSent` | `read` | List messages sent by the signed-in user. |
| `messages.listTop` | `vivaengage.api.messages.listTop` | `read` | List the network’s top conversations. |
| `messages.send` | `vivaengage.api.messages.send` | `destructive` | Post a message or reply. |
| `messages.unlike` | `vivaengage.api.messages.unlike` | `destructive` | Remove a like from one message. |
| `networks.getCurrent` | `vivaengage.api.networks.getCurrent` | `read` | Get the current Viva Engage network. |
| `search.query` | `vivaengage.api.search.query` | `read` | Search for conversations, people, communities, and topics. |
| `subscriptions.listForTopic` | `vivaengage.api.subscriptions.listForTopic` | `read` | List subscriptions to a topic. |
| `threads.get` | `vivaengage.api.threads.get` | `read` | Get a conversation’s metadata. |
| `topics.get` | `vivaengage.api.topics.get` | `read` | Get details for one topic. |
| `users.delete` | `vivaengage.api.users.delete` | `destructive` | Suspend, delete, or anonymize a user. |
| `users.get` | `vivaengage.api.users.get` | `read` | Get a user by ID in Viva Engage using the documented API. |
| `users.getCurrent` | `vivaengage.api.users.getCurrent` | `read` | Get the signed-in user’s profile. |
| `users.list` | `vivaengage.api.users.list` | `read` | List users in the Viva Engage network. |
| `users.listByEmail` | `vivaengage.api.users.listByEmail` | `read` | Find users by email address. |
| `users.listInGroup` | `vivaengage.api.users.listInGroup` | `read` | List users in a community. |
| `users.listReactions` | `vivaengage.api.users.listReactions` | `read` | List users who liked a message. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vivaengage

## License

Apache-2.0
