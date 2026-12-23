# @corsair-dev/googlebusinessprofile

Manage Business Profile accounts, location information, access, and notification settings.

## Install

```bash
pnpm add @corsair-dev/googlebusinessprofile
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.admins.create` | `googlebusinessprofile.api.accounts.admins.create` | `destructive` | Invites the specified user to become an administrator for the specified account. The invitee must accept the invitation in order to be granted access to the account. See AcceptInvitation to programmatically accept an invitation. |
| `accounts.admins.delete` | `googlebusinessprofile.api.accounts.admins.delete` | `destructive` | Removes the specified admin from the specified account. |
| `accounts.admins.list` | `googlebusinessprofile.api.accounts.admins.list` | `read` | Lists the admins for the specified account. |
| `accounts.admins.patch` | `googlebusinessprofile.api.accounts.admins.patch` | `destructive` | Updates the Admin for the specified Account Admin. |
| `accounts.create` | `googlebusinessprofile.api.accounts.create` | `write` | Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups. |
| `accounts.get` | `googlebusinessprofile.api.accounts.get` | `read` | Gets the specified account. Returns `NOT_FOUND` if the account does not exist or if the caller does not have access rights to it. |
| `accounts.list` | `googlebusinessprofile.api.accounts.list` | `read` | Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights. |
| `accounts.patch` | `googlebusinessprofile.api.accounts.patch` | `write` | Updates the specified business account. Personal accounts cannot be updated using this method. |
| `attributes.getGoogleUpdated` | `googlebusinessprofile.api.attributes.getGoogleUpdated` | `read` | Retrieves attributes for a location as they appear live on Google Maps and Search. This consumer-facing view may have been updated by Google or user-generated content and may differ from the merchant's version. |
| `attributes.list` | `googlebusinessprofile.api.attributes.list` | `read` | Returns the list of attributes that would be available for a location with the given primary category and country. |
| `categories.batchGet` | `googlebusinessprofile.api.categories.batchGet` | `read` | Returns a list of business categories for the provided language and GConcept ids. |
| `categories.list` | `googlebusinessprofile.api.categories.list` | `read` | Returns a list of business categories. Search will match the category name but not the category ID. Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant'). |
| `chains.get` | `googlebusinessprofile.api.chains.get` | `read` | Gets the specified chain. Returns `NOT_FOUND` if the chain does not exist. |
| `chains.search` | `googlebusinessprofile.api.chains.search` | `read` | Searches the chain based on chain name. |
| `googleLocations.search` | `googlebusinessprofile.api.googleLocations.search` | `read` | Search all of the possible locations that are a match to the specified request. |
| `invitations.accept` | `googlebusinessprofile.api.invitations.accept` | `destructive` | Accepts the specified invitation. |
| `invitations.decline` | `googlebusinessprofile.api.invitations.decline` | `destructive` | Declines the specified invitation. |
| `invitations.list` | `googlebusinessprofile.api.invitations.list` | `read` | Lists pending invitations for the specified account. |
| `locations.admins.create` | `googlebusinessprofile.api.locations.admins.create` | `destructive` | Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation. |
| `locations.admins.delete` | `googlebusinessprofile.api.locations.admins.delete` | `destructive` | Removes the specified admin as a manager of the specified location. |
| `locations.admins.list` | `googlebusinessprofile.api.locations.admins.list` | `read` | Lists all of the admins for the specified location. |
| `locations.admins.patch` | `googlebusinessprofile.api.locations.admins.patch` | `destructive` | Updates the Admin for the specified location. Only the AdminRole of the Admin can be updated. |
| `locations.create` | `googlebusinessprofile.api.locations.create` | `destructive` | Creates a new Location that will be owned by the logged in user. |
| `locations.delete` | `googlebusinessprofile.api.locations.delete` | `destructive` | Deletes a location. If this location cannot be deleted using the API and it is marked so in the `google.mybusiness.businessinformation.v1.LocationState`, use the [Google Business Profile](https://business.google.com/manage/) website. |
| `locations.get` | `googlebusinessprofile.api.locations.get` | `read` | Returns the specified location as last set by the merchant. It may not reflect updates from Google or user-generated content that are live on Google Maps. |
| `locations.getAttributes` | `googlebusinessprofile.api.locations.getAttributes` | `read` | Retrieves attributes for a location as last set by the merchant. It may not reflect updates from Google or user-generated content that are live on Google Maps. |
| `locations.getGoogleUpdated` | `googlebusinessprofile.api.locations.getGoogleUpdated` | `read` | Returns the specified location as it appears live on Google Maps and Search. This consumer-facing view may have been updated by Google or user-generated content and may differ from the merchant's version. The returned GoogleUpdatedLocation contains masks that indicate which fields differ from the merchant's information. |
| `locations.list` | `googlebusinessprofile.api.locations.list` | `read` | Lists the locations for the specified account. |
| `locations.patch` | `googlebusinessprofile.api.locations.patch` | `destructive` | Updates the specified location. |
| `locations.transfer` | `googlebusinessprofile.api.locations.transfer` | `destructive` | Moves a location from an account that the user owns to another account that the same user administers. The user must be an owner of the account the location is currently associated with and must also be at least a manager of the destination account. |
| `locations.updateAttributes` | `googlebusinessprofile.api.locations.updateAttributes` | `write` | Update attributes for a given location. |
| `notificationSettings.get` | `googlebusinessprofile.api.notificationSettings.get` | `read` | Returns the pubsub notification settings for the account. |
| `notificationSettings.update` | `googlebusinessprofile.api.notificationSettings.update` | `destructive` | Sets the pubsub notification setting for the account informing Google which topic to send pubsub notifications for. Use the notification_types field within notification_setting to manipulate the events an account wants to subscribe to. An account will only have one notification setting resource, and only one pubsub topic can be set. To delete the setting, update with an empty notification_types |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googlebusinessprofile

## License

Apache-2.0
