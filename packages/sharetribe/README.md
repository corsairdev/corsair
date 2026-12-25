# @corsair-dev/sharetribe

Run a Sharetribe marketplace: users, listings, transactions, messages, reviews, bookings, stock and events.

## Install

```bash
pnpm add @corsair-dev/sharetribe
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `availabilityExceptions.create` | `sharetribe.api.availabilityExceptions.create` | `destructive` | Set the free seats of a listing for some dates. 0 seats blocks them. Exceptions of a listing may not overlap. |
| `availabilityExceptions.delete` | `sharetribe.api.availabilityExceptions.delete` | `destructive` | Delete an exception, so the plan of the listing counts again on those dates. |
| `availabilityExceptions.list` | `sharetribe.api.availabilityExceptions.list` | `read` | List the dates on which a listing has other seats than its plan says. |
| `events.list` | `sharetribe.api.events.list` | `read` | Read what happened on the marketplace, oldest first: new users, listings, transactions, messages and changes to them. Pass the last sequenceId as startAfterSequenceId for more. A live marketplace keeps 90 days, a test one 7. |
| `fileAttachments.list` | `sharetribe.api.fileAttachments.list` | `read` | List where files are attached: to messages, listings or transactions. |
| `files.getDownloadUrl` | `sharetribe.api.files.getDownloadUrl` | `read` | Get a link to download a file. It works for a short time. |
| `files.list` | `sharetribe.api.files.list` | `read` | List files with the result of their malware check. |
| `files.upload` | `sharetribe.api.files.upload` | `write` | Upload a file for a user and get its ID, to attach it to a listing or the user within an hour. Sharetribe checks it for malware first, so it can be used once files.list shows the state available. |
| `images.upload` | `sharetribe.api.images.upload` | `write` | Upload an image and get its ID for a listing or a profile. Sharetribe deletes it after an hour if nothing uses it. |
| `listings.approve` | `sharetribe.api.listings.approve` | `destructive` | Approve a listing that waits for approval, which publishes it. Sharetribe emails the author, unless that notification is switched off. |
| `listings.close` | `sharetribe.api.listings.close` | `destructive` | Close a listing, so people no longer find it. It can still be opened by its ID. |
| `listings.create` | `sharetribe.api.listings.create` | `destructive` | Create a listing. Published ones are on the marketplace at once. |
| `listings.createPending` | `sharetribe.api.listings.createPending` | `write` | Create a listing that waits for approval. Nobody else sees it before listings.approve. |
| `listings.get` | `sharetribe.api.listings.get` | `read` | Read one listing. |
| `listings.list` | `sharetribe.api.listings.list` | `read` | Search listings by author, state, words, place, price, free dates or extended data, newest first. It returns 100 at a time: pass page for more. Searches by time or with minDuration return one page only. |
| `listings.open` | `sharetribe.api.listings.open` | `destructive` | Publish a closed listing again. |
| `listings.update` | `sharetribe.api.listings.update` | `destructive` | Change a listing with its price, availability, images and files. The plan, images and files you send replace the old ones, and images that are not in the list are deleted. |
| `listings.updateDetails` | `sharetribe.api.listings.updateDetails` | `write` | Change the title, description, place or extended data of a listing. A published listing shows the change at once. |
| `marketplace.get` | `sharetribe.api.marketplace.get` | `read` | Read the name of the marketplace. |
| `messages.list` | `sharetribe.api.messages.list` | `read` | Read the messages of a transaction, newest first, or up to 100 messages by ID. |
| `stock.compareAndSet` | `sharetribe.api.stock.compareAndSet` | `destructive` | Set how many items of a listing are in stock, only if the current number is oldTotal. |
| `stockAdjustments.create` | `sharetribe.api.stockAdjustments.create` | `destructive` | Add items to the stock of a listing, or take them off with a negative number. It counts at once and stays in the history. |
| `stockAdjustments.list` | `sharetribe.api.stockAdjustments.list` | `read` | List the changes to the stock of a listing, oldest first. |
| `stockReservations.get` | `sharetribe.api.stockReservations.get` | `read` | Read one stock reservation of a transaction. |
| `transactions.get` | `sharetribe.api.transactions.get` | `read` | Read one transaction with its price lines and transitions. |
| `transactions.list` | `sharetribe.api.transactions.list` | `read` | List transactions, newest first. Filter by user, listing, state, booking dates or extended data. It returns 100 at a time: pass page for more. |
| `transactions.simulateTransition` | `sharetribe.api.transactions.simulateTransition` | `read` | Try a transition without doing it, to check its parameters and see the new price lines. |
| `transactions.transition` | `sharetribe.api.transactions.transition` | `destructive` | Move a transaction on in its process, as the operator. Depending on your process this can charge, refund or pay out money, accept or cancel a booking, and email both sides. |
| `transactions.updateMetadata` | `sharetribe.api.transactions.updateMetadata` | `write` | Change the metadata of a transaction. It is joined at the top level only: fields you leave out stay, null removes one, and a nested object or list you send replaces the stored one. Both sides can see it. |
| `users.approve` | `sharetribe.api.users.approve` | `destructive` | Approve a user who waits for approval, so they are active. What they may post, buy or read still follows their permissions, see users.updatePermissions. Sharetribe emails the user, unless that notification is switched off. |
| `users.get` | `sharetribe.api.users.get` | `read` | Read one user by ID or by email address. |
| `users.list` | `sharetribe.api.users.list` | `read` | List users, newest first. Filter by sign-up time or by extended data. It returns 100 at a time: pass page for more. |
| `users.updatePermissions` | `sharetribe.api.users.updatePermissions` | `destructive` | Allow or deny a user to post listings, start transactions or read the marketplace. Permissions you leave out stay. Sharetribe emails the user, unless that notification is switched off. |
| `users.updateProfile` | `sharetribe.api.users.updateProfile` | `write` | Change the name, bio or extended data of a user. |
| `users.updateProfileFiles` | `sharetribe.api.users.updateProfileFiles` | `destructive` | Set the profile image or the attached files of a user. The old image is deleted, and the files you send replace the old list. |
| `users.verifyEmail` | `sharetribe.api.users.verifyEmail` | `destructive` | Mark a user's email address as verified without the usual check. A pending new address becomes the one they sign in with, and they get no email about it. A live marketplace needs its own SendGrid account for this. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sharetribe

## License

Apache-2.0
