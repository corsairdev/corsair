# @corsair-dev/kick

Manage Kick channels, rewards, chat, livestreams, and event subscriptions with 28 operations.

## Install

```bash
pnpm add @corsair-dev/kick
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ads.enroll` | `kick.api.ads.enroll` | `destructive` | Enroll the broadcaster in Kick ads. |
| `ads.getBreakStatus` | `kick.api.ads.getBreakStatus` | `read` | Get Ad Break Status. |
| `ads.startBreak` | `kick.api.ads.startBreak` | `destructive` | Start an ad break on the signed-in channel. |
| `bans.create` | `kick.api.bans.create` | `destructive` | Post Moderation Bans. |
| `bans.delete` | `kick.api.bans.delete` | `destructive` | Delete Moderation Bans. |
| `categories.get` | `kick.api.categories.get` | `read` | Read a Kick category and its tags by ID. |
| `categories.list` | `kick.api.categories.list` | `read` | Find Kick categories by name, tags or IDs, and follow the returned cursor. |
| `channels.list` | `kick.api.channels.list` | `read` | Find Kick channels by slug or broadcaster ID. |
| `channels.update` | `kick.api.channels.update` | `write` | Update the signed-in channel metadata. |
| `chat.delete` | `kick.api.chat.delete` | `destructive` | Delete Chat Message. |
| `chat.send` | `kick.api.chat.send` | `destructive` | Send a message to a Kick channel chat. |
| `kicks.listLeaderboard` | `kick.api.kicks.listLeaderboard` | `read` | Get KICKs Leaderboard. |
| `livestreams.getStats` | `kick.api.livestreams.getStats` | `read` | Get Livestreams Stats. |
| `livestreams.list` | `kick.api.livestreams.list` | `read` | List Kick livestreams by category or language, with cursor pagination. |
| `rewards.create` | `kick.api.rewards.create` | `write` | Create Channel Reward. |
| `rewards.delete` | `kick.api.rewards.delete` | `destructive` | Delete Channel Reward. |
| `rewards.list` | `kick.api.rewards.list` | `read` | Get Channel Rewards. |
| `rewards.redemptions.acceptMany` | `kick.api.rewards.redemptions.acceptMany` | `destructive` | Accept Channel Reward Redemptions. |
| `rewards.redemptions.list` | `kick.api.rewards.redemptions.list` | `read` | Get Channel Reward Redemptions. |
| `rewards.redemptions.rejectMany` | `kick.api.rewards.redemptions.rejectMany` | `destructive` | Reject Channel Reward Redemptions. |
| `rewards.update` | `kick.api.rewards.update` | `write` | Update Channel Reward. |
| `subscriptions.createMany` | `kick.api.subscriptions.createMany` | `write` | Post Events Subscriptions. |
| `subscriptions.deleteMany` | `kick.api.subscriptions.deleteMany` | `destructive` | Delete the specified event subscriptions. |
| `subscriptions.list` | `kick.api.subscriptions.list` | `read` | Get Events Subscriptions. |
| `tokens.introspect` | `kick.api.tokens.introspect` | `read` | Check the active Kick access token and its scopes. |
| `users.list` | `kick.api.users.list` | `read` | Get Kick users by ID, or the signed-in user when no ID is supplied. |
| `users.livestreams.list` | `kick.api.users.livestreams.list` | `read` | Get Livestreams for Users. |
| `webhookKeys.get` | `kick.api.webhookKeys.get` | `read` | Read the current Kick webhook signature public key. |

## Auth

Auth: OAuth 2.0, API key (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 10 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kick

## License

Apache-2.0
