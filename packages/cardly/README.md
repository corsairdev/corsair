# @corsair-dev/cardly

Send cards, manage contacts and track orders in Cardly.

## Install

```bash
pnpm add @corsair-dev/cardly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `cardly.api.account.getBalance` | `read` | This endpoint allows you to quickly query the current balance for your organisation. |
| `account.listCreditHistory` | `cardly.api.account.listCreditHistory` | `read` | Retrieve a section of balance history records pertaning to your organistaion. |
| `account.listGiftCreditHistory` | `cardly.api.account.listGiftCreditHistory` | `read` | Retrieve a section of gift credit history records pertaning to your organistaion. |
| `artwork.create` | `cardly.api.artwork.create` | `write` | Add a new piece of artwork. |
| `artwork.delete` | `cardly.api.artwork.delete` | `destructive` | Delete a piece of artwork owned by your organisation. |
| `artwork.get` | `cardly.api.artwork.get` | `read` | Retrieve information on a specific piece of artwork. |
| `artwork.list` | `cardly.api.artwork.list` | `read` | Retrieve the currently available artwork for your organisation. |
| `artwork.update` | `cardly.api.artwork.update` | `write` | Update a piece of artwork with new descriptors or images. |
| `contactLists.create` | `cardly.api.contactLists.create` | `write` | Add a new contact list, optionally with custom fields. |
| `contactLists.delete` | `cardly.api.contactLists.delete` | `destructive` | Delete a contact list, disabling any automations linked to it. |
| `contactLists.get` | `cardly.api.contactLists.get` | `read` | Retrieve information on a specific contact list. |
| `contactLists.list` | `cardly.api.contactLists.list` | `read` | Retrieve active contact lists for your organisation. |
| `contacts.create` | `cardly.api.contacts.create` | `destructive` | Add a contact to a list. Contact fields can trigger automated card sends. |
| `contacts.delete` | `cardly.api.contacts.delete` | `destructive` | Delete a contact, disabling any automations linked to it. |
| `contacts.deleteByIdentifier` | `cardly.api.contacts.deleteByIdentifier` | `destructive` | Delete a contact, disabling any automations linked to it. |
| `contacts.get` | `cardly.api.contacts.get` | `read` | Retrieve information on a specific contact from a given list, identified by Cardly's unique identifier for the record. |
| `contacts.list` | `cardly.api.contacts.list` | `read` | Retrieve active contacts in a given list. |
| `contacts.search` | `cardly.api.contacts.search` | `read` | Retrieve information on a specific contact from a given list, searching for the contact by an email address or previously supplied external identifier. |
| `contacts.sync` | `cardly.api.contacts.sync` | `destructive` | Sync a contact by external ID or email. Contact fields can trigger automated card sends. |
| `contacts.update` | `cardly.api.contacts.update` | `destructive` | Edit a contact. Updated contact fields can trigger automated card sends. |
| `doodles.list` | `cardly.api.doodles.list` | `read` | Retrieve your currently available doodles. |
| `fonts.list` | `cardly.api.fonts.list` | `read` | Retrieve your currently available fonts. |
| `invitations.create` | `cardly.api.invitations.create` | `destructive` | Invite a user to the business account with the specified permissions. |
| `invitations.delete` | `cardly.api.invitations.delete` | `destructive` | Delete an invitation by unique ID address, immediately invalidating it for acceptance. |
| `invitations.deleteByEmail` | `cardly.api.invitations.deleteByEmail` | `destructive` | Delete an invitation by email address, immediately invalidating it for acceptance. |
| `invitations.find` | `cardly.api.invitations.find` | `read` | Retrieve information on a specific invitation, searching by a provided email address. |
| `invitations.get` | `cardly.api.invitations.get` | `read` | Retrieve information on a specific invitation, identified by Cardly's unique identifier for the record. |
| `invitations.list` | `cardly.api.invitations.list` | `read` | Retrieve active invitations for your organisation. |
| `invitations.resend` | `cardly.api.invitations.resend` | `destructive` | Resend an invitation identified by Cardly's unique ID. |
| `invitations.resendByEmail` | `cardly.api.invitations.resendByEmail` | `destructive` | Resend an invitation to a specified email address if that invitation has not yet been accepted. |
| `media.list` | `cardly.api.media.list` | `read` | Retrieve the currently available media sizes for product artwork. |
| `orders.get` | `cardly.api.orders.get` | `read` | Retrieve information on a specific order. |
| `orders.list` | `cardly.api.orders.list` | `read` | Retrieve orders placed by your organisation. |
| `orders.place` | `cardly.api.orders.place` | `destructive` | Place a paid card order using the provided line items. Live keys charge the account and send physical mail. |
| `orders.preview` | `cardly.api.orders.preview` | `write` | Validate a card design and recipient and preview an order before sending. |
| `templates.list` | `cardly.api.templates.list` | `read` | Retrieve your currently available templates. |
| `users.delete` | `cardly.api.users.delete` | `destructive` | Delete a user by unique ID. |
| `users.deleteByEmail` | `cardly.api.users.deleteByEmail` | `destructive` | Delete a user by email address, immediately revoking their access to your organisation portal. |
| `users.find` | `cardly.api.users.find` | `read` | Retrieve information on a specific user, searching by a provided email address. |
| `users.get` | `cardly.api.users.get` | `read` | Retrieve information on a specific user, identified by Cardly's unique identifier for the record. |
| `users.list` | `cardly.api.users.list` | `read` | Retrieve active users for your organisation. |
| `webhooks.delete` | `cardly.api.webhooks.delete` | `destructive` | Delete a given webhook and cease all activity and event subscriptions immediately. |
| `webhooks.get` | `cardly.api.webhooks.get` | `read` | Get details on an existing webhook. |
| `webhooks.list` | `cardly.api.webhooks.list` | `read` | Retrieve any active or disabled webhooks set up for your organisation. |
| `webhooks.update` | `cardly.api.webhooks.update` | `destructive` | Update a webhook with one or more changes based on the passed properties. |
| `writingStyles.list` | `cardly.api.writingStyles.list` | `read` | Retrieve your currently available writing styles. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cardly

## License

Apache-2.0
