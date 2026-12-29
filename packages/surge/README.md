# @corsair-dev/surge

Send SMS and MMS, manage contacts, audiences, campaigns and numbers, and track delivery with Surge.

## Install

```bash
pnpm add @corsair-dev/surge
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.archive` | `surge.api.accounts.archive` | `destructive` | Archive an account. |
| `accounts.checkStatus` | `surge.api.accounts.checkStatus` | `read` | Check account status. |
| `accounts.create` | `surge.api.accounts.create` | `destructive` | Create an account. |
| `accounts.get` | `surge.api.accounts.get` | `read` | Retrieve an account. |
| `accounts.getUsage` | `surge.api.accounts.getUsage` | `read` | Retrieve account usage. |
| `accounts.list` | `surge.api.accounts.list` | `read` | List accounts. |
| `accounts.update` | `surge.api.accounts.update` | `write` | Update an account. |
| `audiences.addContact` | `surge.api.audiences.addContact` | `write` | Add a contact to an audience. |
| `audiences.create` | `surge.api.audiences.create` | `write` | Create an audience. |
| `audiences.listContacts` | `surge.api.audiences.listContacts` | `read` | List audience contacts. |
| `blasts.send` | `surge.api.blasts.send` | `destructive` | Send a blast. |
| `blockedContacts.create` | `surge.api.blockedContacts.create` | `destructive` | Block a contact. |
| `blockedContacts.delete` | `surge.api.blockedContacts.delete` | `destructive` | Unblock a contact. |
| `blockedContacts.list` | `surge.api.blockedContacts.list` | `read` | List blocked contacts. |
| `campaigns.create` | `surge.api.campaigns.create` | `destructive` | Create a campaign. |
| `campaigns.get` | `surge.api.campaigns.get` | `read` | Retrieve a campaign. |
| `campaigns.list` | `surge.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.resendVerification` | `surge.api.campaigns.resendVerification` | `destructive` | Resend brand verification OTP. |
| `campaigns.update` | `surge.api.campaigns.update` | `destructive` | Update a campaign. |
| `contacts.create` | `surge.api.contacts.create` | `write` | Create a contact. |
| `contacts.get` | `surge.api.contacts.get` | `read` | Retrieve a contact. |
| `contacts.list` | `surge.api.contacts.list` | `read` | List contacts. |
| `contacts.update` | `surge.api.contacts.update` | `write` | Update a contact. |
| `messages.get` | `surge.api.messages.get` | `read` | Retrieve a message. |
| `messages.list` | `surge.api.messages.list` | `read` | List messages. |
| `messages.send` | `surge.api.messages.send` | `destructive` | Create a message. |
| `phoneNumbers.get` | `surge.api.phoneNumbers.get` | `read` | Retrieve a phone number. |
| `phoneNumbers.list` | `surge.api.phoneNumbers.list` | `read` | List phone numbers. |
| `phoneNumbers.listAvailable` | `surge.api.phoneNumbers.listAvailable` | `read` | List available phone numbers. |
| `phoneNumbers.purchase` | `surge.api.phoneNumbers.purchase` | `destructive` | Purchase a phone number. |
| `phoneNumbers.release` | `surge.api.phoneNumbers.release` | `destructive` | Release a phone number. |
| `phoneNumbers.update` | `surge.api.phoneNumbers.update` | `write` | Update a phone number. |
| `recordings.delete` | `surge.api.recordings.delete` | `destructive` | Delete a recording. |
| `recordings.get` | `surge.api.recordings.get` | `read` | Retrieve a recording. |
| `recordings.list` | `surge.api.recordings.list` | `read` | List recordings. |
| `tollFreeCampaigns.create` | `surge.api.tollFreeCampaigns.create` | `destructive` | Create a toll-free campaign. |
| `tollFreeCampaigns.get` | `surge.api.tollFreeCampaigns.get` | `read` | Retrieve a toll-free campaign. |
| `tollFreeCampaigns.list` | `surge.api.tollFreeCampaigns.list` | `read` | List toll-free campaigns. |
| `tollFreeCampaigns.update` | `surge.api.tollFreeCampaigns.update` | `destructive` | Update a toll-free campaign. |
| `users.create` | `surge.api.users.create` | `write` | Create a user. |
| `users.delete` | `surge.api.users.delete` | `destructive` | Delete a user. |
| `users.get` | `surge.api.users.get` | `read` | Retrieve a user. |
| `users.list` | `surge.api.users.list` | `read` | List users. |
| `users.update` | `surge.api.users.update` | `write` | Update a user. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 22 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/surge

## License

Apache-2.0
