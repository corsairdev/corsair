# @corsair-dev/ownerrez

Run vacation rentals with OwnerRez: bookings, blocks and quotes, guests and contacts, calendars and nightly rates, messages, payments, expenses, tasks, listings and reviews.

## Install

```bash
pnpm add @corsair-dev/ownerrez
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `ownerrez.api.account.get` | `read` | Get the person behind this sign-in, with their name, email and time zone. |
| `agreements.list` | `ownerrez.api.agreements.list` | `read` | List the rental agreements of the account, without their text. |
| `attachments.create` | `ownerrez.api.attachments.create` | `write` | Attach a file from files.upload to a task, note or expense. The file has to be uploaded for the same kind of record. |
| `attachments.delete` | `ownerrez.api.attachments.delete` | `destructive` | Take a file off a task, note or expense. OwnerRez keeps the file. A file on a message cannot be removed. |
| `attachments.get` | `ownerrez.api.attachments.get` | `read` | Get one attachment. |
| `attachments.list` | `ownerrez.api.attachments.list` | `read` | List the files on a task, note or expense, newest first. |
| `attachments.update` | `ownerrez.api.attachments.update` | `write` | Change the caption of an attachment. |
| `bookings.cancel` | `ownerrez.api.bookings.cancel` | `destructive` | Cancel a booking or block and open its dates. The guest, the owner and others get the cancellation messages that the account has switched on. Charges stay as they are and no money is moved, while scheduled emails and pending scheduled payments are removed. Bookings from a channel, or with payments, refunds, deposits or insurance, are refused: cancel those in OwnerRez. |
| `bookings.changeStay` | `ownerrez.api.bookings.changeStay` | `destructive` | Change the dates, property, guest or number of guests of a booking. Only what you send changes, and the charges stay unless generate_charges is true, which replaces all of them. The account's triggers may message the guest. Dates and property of a canceled booking, or of one linked to a channel, cannot be changed. |
| `bookings.create` | `ownerrez.api.bookings.create` | `destructive` | Create a guest booking, an owner stay or a block, and close the dates on the connected channels. A guest booking has no charges unless generate_charges is true, and takes no payment. For a stay the guest pays online, use quotes.create. The account's triggers may message the guest. After an unclear answer, look with bookings.list before you try again. |
| `bookings.delete` | `ownerrez.api.bookings.delete` | `destructive` | Delete a booking or block with its charges, agreements, reviews and expenses, and open its dates. Owners and others can get an alert, and the account's triggers may send messages. Bookings from a channel or with payments are refused. A booking from a calendar feed comes back with the next import, so use bookings.cancel for it, and also to keep a record. |
| `bookings.get` | `ownerrez.api.bookings.get` | `read` | Get one booking with its charges, guest, door codes, tags and custom fields. |
| `bookings.list` | `ownerrez.api.bookings.list` | `read` | List bookings, blocks and holds, newest first. type tells them apart. Charges, tags, custom fields, guest names, agreements and door codes come only with their include option. from and to go by the days of the stay, since_utc by the last change. |
| `bookings.update` | `ownerrez.api.bookings.update` | `write` | Change the title, notes, check-in and check-out times, cleaning date or listing site of a booking. Only what you send changes. For dates, property, guest, number of guests or charges use bookings.changeStay. The account's triggers may message the guest. |
| `calendar.get` | `ownerrez.api.calendar.get` | `read` | Get the nights of one property with rate, stay rules and whether they are free. |
| `calendar.list` | `ownerrez.api.calendar.list` | `read` | List the nights of several properties with rate, stay rules and whether they are free. |
| `contacts.create` | `ownerrez.api.contacts.create` | `write` | Add a contact. It always makes a new one, also when the email is known, so look with contacts.list first. Its id is the guest_id of a booking or quote. |
| `contacts.delete` | `ownerrez.api.contacts.delete` | `destructive` | Delete a contact. It is refused while the contact has bookings or is used as an owner or vendor. |
| `contacts.deleteAddress` | `ownerrez.api.contacts.deleteAddress` | `destructive` | Delete an address of a contact. |
| `contacts.deleteEmail` | `ownerrez.api.contacts.deleteEmail` | `destructive` | Delete an email address of a contact. |
| `contacts.deletePhone` | `ownerrez.api.contacts.deletePhone` | `destructive` | Delete a phone number of a contact. |
| `contacts.get` | `ownerrez.api.contacts.get` | `read` | Get one contact with emails, phones, addresses, tags and custom fields. |
| `contacts.list` | `ownerrez.api.contacts.list` | `read` | List contacts, newest first: guests, owners and vendors. q finds every contact whose details hold each of its words, so compare the email yourself. |
| `contacts.setAddresses` | `ownerrez.api.contacts.setAddresses` | `destructive` | Set the emails, phones or addresses of a contact. OwnerRez does not say whether a list replaces the stored one or adds to it, so give every entry that must stay and compare with contacts.get afterwards. To take one away, use contacts.deleteEmail, contacts.deletePhone or contacts.deleteAddress. |
| `contacts.setConsent` | `ownerrez.api.contacts.setConsent` | `destructive` | Set whether a contact gets marketing emails, marketing texts and booking texts, or ban them. Change it only when the person asked for it. |
| `contacts.update` | `ownerrez.api.contacts.update` | `write` | Change the name, company, notes or language of a contact, or whether they are a vendor. Only what you send changes. For emails, phones and addresses use contacts.setAddresses. |
| `deposits.get` | `ownerrez.api.deposits.get` | `read` | Get one security deposit. |
| `deposits.list` | `ownerrez.api.deposits.list` | `read` | List security deposits, newest first. |
| `discounts.create` | `ownerrez.api.discounts.create` | `destructive` | Create a discount. Unless active is false, it can lower the price of new quotes and bookings at once. |
| `discounts.delete` | `ownerrez.api.discounts.delete` | `destructive` | Delete a discount. |
| `discounts.get` | `ownerrez.api.discounts.get` | `read` | Get one discount. |
| `discounts.list` | `ownerrez.api.discounts.list` | `read` | List discounts. |
| `discounts.update` | `ownerrez.api.discounts.update` | `destructive` | Change a discount, which changes prices of new quotes and bookings. amounts replaces all stored steps. property_ids, listing_site_ids and season_ids count only when their scope is include or exclude, so send the scope too unless discounts.get shows it. |
| `expenseCategories.create` | `ownerrez.api.expenseCategories.create` | `write` | Create an expense category. |
| `expenseCategories.delete` | `ownerrez.api.expenseCategories.delete` | `destructive` | Delete an expense category of your own. It is refused while something uses it. |
| `expenseCategories.get` | `ownerrez.api.expenseCategories.get` | `read` | Get one expense category. |
| `expenseCategories.list` | `ownerrez.api.expenseCategories.list` | `read` | List expense categories, newest first. |
| `expenseCategories.update` | `ownerrez.api.expenseCategories.update` | `write` | Rename an expense category of your own. |
| `expenses.create` | `ownerrez.api.expenses.create` | `write` | Record an expense of a booking, property or owner. It can lower what the owner gets on the next statement. No money is moved. |
| `expenses.delete` | `ownerrez.api.expenses.delete` | `destructive` | Delete an expense. One that is on a statement is voided instead, and voided_utc in the reply says so. |
| `expenses.get` | `ownerrez.api.expenses.get` | `read` | Get one expense. |
| `expenses.list` | `ownerrez.api.expenses.list` | `read` | List expenses, newest first. |
| `expenses.update` | `ownerrez.api.expenses.update` | `write` | Change an expense. Only what you send changes. It can change the next statement of the owner. |
| `fees.get` | `ownerrez.api.fees.get` | `read` | Get one booking fee. |
| `fees.list` | `ownerrez.api.fees.list` | `read` | List booking fees, newest first. |
| `fieldDefinitions.create` | `ownerrez.api.fieldDefinitions.create` | `write` | Create a custom field for bookings, properties, owners, contacts or the account. |
| `fieldDefinitions.delete` | `ownerrez.api.fieldDefinitions.delete` | `destructive` | Delete a custom field. |
| `fieldDefinitions.get` | `ownerrez.api.fieldDefinitions.get` | `read` | Get one custom field. |
| `fieldDefinitions.list` | `ownerrez.api.fieldDefinitions.list` | `read` | List the custom fields of the account. |
| `fieldDefinitions.update` | `ownerrez.api.fieldDefinitions.update` | `write` | Change a custom field. Templates use its code, so a new code can break them. |
| `fields.create` | `ownerrez.api.fields.create` | `write` | Give a record a value for a custom field. |
| `fields.delete` | `ownerrez.api.fields.delete` | `destructive` | Delete a custom field value. |
| `fields.deleteByDefinition` | `ownerrez.api.fields.deleteByDefinition` | `destructive` | Delete the value of one custom field from a record. |
| `fields.get` | `ownerrez.api.fields.get` | `read` | Get one custom field value. |
| `fields.list` | `ownerrez.api.fields.list` | `read` | List the custom field values of one record. |
| `fields.update` | `ownerrez.api.fields.update` | `write` | Change a custom field value. |
| `files.discard` | `ownerrez.api.files.discard` | `destructive` | Discard an uploaded file that is not attached to anything. |
| `files.download` | `ownerrez.api.files.download` | `read` | Download a file. Files of messages are not available with a personal access token. |
| `files.get` | `ownerrez.api.files.get` | `read` | Get the name, type and size of a file. |
| `files.upload` | `ownerrez.api.files.upload` | `write` | Upload a file of up to 28 MB to attach to a task, note, expense or message. It shows up nowhere until you attach it. Tasks, notes and messages take images and documents, expenses also audio and video. |
| `inquiries.get` | `ownerrez.api.inquiries.get` | `read` | Get one inquiry. |
| `inquiries.list` | `ownerrez.api.inquiries.list` | `read` | List inquiries, newest first. |
| `listings.get` | `ownerrez.api.listings.get` | `read` | Get one property listing. With a personal access token it needs the WordPress Plugin + Integrated Websites premium. |
| `listings.list` | `ownerrez.api.listings.list` | `read` | List property listings. Rooms, amenities, images and descriptions come with their include options. With a personal access token it needs the WordPress Plugin + Integrated Websites premium. |
| `listingSites.get` | `ownerrez.api.listingSites.get` | `read` | Get one listing site. |
| `listingSites.list` | `ownerrez.api.listingSites.list` | `read` | List the sites a booking can come from. The id is the listing_site_id of a booking or quote. |
| `messages.get` | `ownerrez.api.messages.get` | `read` | Get one message. Not available with a personal access token. |
| `messages.list` | `ownerrez.api.messages.list` | `read` | List the messages of one conversation. For a file, take its file id from attachments and use files.download. Not available with a personal access token. |
| `messages.send` | `ownerrez.api.messages.send` | `destructive` | Send a message in a conversation with a guest. Not available with a personal access token. |
| `notes.create` | `ownerrez.api.notes.create` | `write` | Add a note to a task. |
| `notes.delete` | `ownerrez.api.notes.delete` | `destructive` | Delete a note. |
| `notes.get` | `ownerrez.api.notes.get` | `read` | Get one note. |
| `notes.list` | `ownerrez.api.notes.list` | `read` | List the notes on a task. |
| `notes.update` | `ownerrez.api.notes.update` | `write` | Change a note, or pin it. |
| `owners.get` | `ownerrez.api.owners.get` | `read` | Get one owner. |
| `owners.list` | `ownerrez.api.owners.list` | `read` | List the owners of the properties. |
| `payments.get` | `ownerrez.api.payments.get` | `read` | Get one payment. |
| `payments.list` | `ownerrez.api.payments.list` | `read` | List payments, newest first. |
| `properties.get` | `ownerrez.api.properties.get` | `read` | Get one property. |
| `properties.list` | `ownerrez.api.properties.list` | `read` | List properties. Rules, tags and custom fields come with their include options. |
| `properties.search` | `ownerrez.api.properties.search` | `read` | Find properties that are free for dates and fit the number of guests, bedrooms or price. |
| `quotes.create` | `ownerrez.api.quotes.create` | `write` | Create a quote, priced by the rules of the property. The reply has payment_form, the link where the guest reviews, pays and books. OwnerRez does not email it, and the dates stay open until quotes.setHold holds them. |
| `quotes.delete` | `ownerrez.api.quotes.delete` | `destructive` | Delete a quote. If it holds dates, they open again. |
| `quotes.get` | `ownerrez.api.quotes.get` | `read` | Get one quote. |
| `quotes.list` | `ownerrez.api.quotes.list` | `read` | List quotes, newest first. |
| `quotes.preview` | `ownerrez.api.quotes.preview` | `read` | Price a stay and check it against the rules of the property, without saving anything. |
| `quotes.setHold` | `ownerrez.api.quotes.setHold` | `destructive` | Hold the dates of an open quote on the calendar, or let them go. A hold closes the dates until the quote is booked, declined or expired. The charges of the quote stay as they are. |
| `quotes.update` | `ownerrez.api.quotes.update` | `destructive` | Change a quote, also one the guest already has. Only what you send changes. The charges stay as they are unless generate_charges is true, which replaces all of them, also prices set by hand. If the quote holds its dates, the hold moves with it. |
| `refunds.get` | `ownerrez.api.refunds.get` | `read` | Get one refund. |
| `refunds.list` | `ownerrez.api.refunds.list` | `read` | List refunds, newest first. |
| `reviews.get` | `ownerrez.api.reviews.get` | `read` | Get one review. With a personal access token it needs the WordPress Plugin + Integrated Websites premium. |
| `reviews.list` | `ownerrez.api.reviews.list` | `read` | List guest reviews and host reviews. With a personal access token it needs the WordPress Plugin + Integrated Websites premium. |
| `spotRates.list` | `ownerrez.api.spotRates.list` | `read` | List nightly rates and rules that were set for single days. |
| `spotRates.update` | `ownerrez.api.spotRates.update` | `destructive` | Set the nightly rate or the stay rules of single days. New quotes and the connected channels use them. |
| `surcharges.create` | `ownerrez.api.surcharges.create` | `destructive` | Create a surcharge. Unless active is false, it can raise the price of new quotes and bookings at once. |
| `surcharges.delete` | `ownerrez.api.surcharges.delete` | `destructive` | Delete a surcharge. |
| `surcharges.get` | `ownerrez.api.surcharges.get` | `read` | Get one surcharge. |
| `surcharges.list` | `ownerrez.api.surcharges.list` | `read` | List surcharges, such as cleaning and pet fees. |
| `surcharges.update` | `ownerrez.api.surcharges.update` | `destructive` | Change a surcharge, which changes prices of new quotes and bookings. amounts replaces all stored steps. property_ids, listing_site_ids and season_ids count only when their scope is include or exclude, so send the scope too unless surcharges.get shows it. |
| `tagDefinitions.create` | `ownerrez.api.tagDefinitions.create` | `write` | Create a tag. |
| `tagDefinitions.delete` | `ownerrez.api.tagDefinitions.delete` | `destructive` | Delete a tag from the account. |
| `tagDefinitions.get` | `ownerrez.api.tagDefinitions.get` | `read` | Get one tag of the account. |
| `tagDefinitions.list` | `ownerrez.api.tagDefinitions.list` | `read` | List the tags of the account. |
| `tagDefinitions.update` | `ownerrez.api.tagDefinitions.update` | `write` | Change a tag. |
| `tags.create` | `ownerrez.api.tags.create` | `write` | Put a tag on a record. A name that does not exist yet becomes a new tag. The account's automations can react to a tag and message the guest. |
| `tags.get` | `ownerrez.api.tags.get` | `read` | Get one tag on a record. |
| `tags.list` | `ownerrez.api.tags.list` | `read` | List the tags on one record. |
| `tags.remove` | `ownerrez.api.tags.remove` | `write` | Take a tag off a record. The account's automations can react to it. |
| `tags.removeByName` | `ownerrez.api.tags.removeByName` | `write` | Take a tag off a record by its name. The account's automations can react to it. |
| `tasks.create` | `ownerrez.api.tasks.create` | `write` | Create a task, such as a cleaning or a repair, and assign it to a team member. |
| `tasks.delete` | `ownerrez.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `ownerrez.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `ownerrez.api.tasks.list` | `read` | List tasks, newest first. |
| `tasks.update` | `ownerrez.api.tasks.update` | `write` | Change a task, assign it or mark it as completed. Only what you send changes. |
| `threads.get` | `ownerrez.api.threads.get` | `read` | Get one conversation. Not available with a personal access token. |
| `threads.list` | `ownerrez.api.threads.list` | `read` | List conversations, newest first. Not available with a personal access token. |
| `users.get` | `ownerrez.api.users.get` | `read` | Get one team member, without their email. |
| `users.list` | `ownerrez.api.users.list` | `read` | List the account owner and the team members. |
| `webhookSubscriptions.create` | `ownerrez.api.webhookSubscriptions.create` | `destructive` | Send one kind of change to an address. Each delivery holds the whole record, guest details included. Not available with a personal access token. |
| `webhookSubscriptions.delete` | `ownerrez.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook subscription. Its address gets no more changes. |
| `webhookSubscriptions.get` | `ownerrez.api.webhookSubscriptions.get` | `read` | Get one webhook subscription, with its address only as far as its host. |
| `webhookSubscriptions.list` | `ownerrez.api.webhookSubscriptions.list` | `read` | List the webhook subscriptions of your OAuth app, with each address only as far as its host. |
| `webhookSubscriptions.listCategories` | `ownerrez.api.webhookSubscriptions.listCategories` | `read` | List the categories a subscription can be limited to, by kind of record. |

## Auth

Sign in with OAuth. In OwnerRez, open Settings > Developer/API, create an OAuth app with your callback address and copy its client ID and client secret. For your own account only, a personal access token from the same page works too, together with the email you sign in with.

## Webhooks

Handles 38 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ownerrez

## License

Apache-2.0
