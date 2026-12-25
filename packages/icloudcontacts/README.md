# @corsair-dev/icloudcontacts

Find, add and edit iCloud contacts and groups: names, phones, emails, addresses, birthdays, notes and photos.

## Install

```bash
pnpm add @corsair-dev/icloudcontacts
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `icloudcontacts.api.account.get` | `read` | Get the account owner's name |
| `contacts.create` | `icloudcontacts.api.contacts.create` | `write` | Add a contact. Needs a name, company, email or phone number. Search first: iCloud does not merge duplicates |
| `contacts.delete` | `icloudcontacts.api.contacts.delete` | `destructive` | Delete a contact from iCloud, its groups and all the owner's devices. Send the etag you read with it, so that only that version is deleted |
| `contacts.deletePhoto` | `icloudcontacts.api.contacts.deletePhoto` | `destructive` | Remove a contact's photo |
| `contacts.export` | `icloudcontacts.api.contacts.export` | `read` | Get contacts as one .vcf file, to hand to another app. For photos too, ask for 25 contacts at most: with more, the file has none. photosMissing lists whose photo is not in it |
| `contacts.get` | `icloudcontacts.api.contacts.get` | `read` | Get one contact |
| `contacts.getPhoto` | `icloudcontacts.api.contacts.getPhoto` | `read` | Get a contact's photo as a file |
| `contacts.import` | `icloudcontacts.api.contacts.import` | `write` | Add the contacts of a .vcf file. Each becomes a new contact, even when the person is there already. leftOut names what could not come along |
| `contacts.list` | `icloudcontacts.api.contacts.list` | `read` | List contacts, all or those in one group, a page at a time. To find someone, use contacts.search |
| `contacts.search` | `icloudcontacts.api.contacts.search` | `read` | Find contacts by name, email, phone number, company, place or note. Accents, case and phone formats do not matter. A full email finds only who has it. A full phone number also finds one that differs only by a missing country or area code, and three to seven digits match anywhere in a number. Check the name before you write to or call someone |
| `contacts.update` | `icloudcontacts.api.contacts.update` | `write` | Change a contact. Only the fields you send change, and null clears one. A list you send, such as phones, replaces the whole list: read the contact first to add to it |
| `contacts.updatePhoto` | `icloudcontacts.api.contacts.updatePhoto` | `write` | Set or replace a contact's photo |
| `groups.addContacts` | `icloudcontacts.api.groups.addContacts` | `write` | Put contacts in a group |
| `groups.create` | `icloudcontacts.api.groups.create` | `write` | Add a contact group, empty or with people in it |
| `groups.delete` | `icloudcontacts.api.groups.delete` | `destructive` | Delete a contact group. The people in it stay |
| `groups.list` | `icloudcontacts.api.groups.list` | `read` | List the contact groups (Apple also calls them lists) and how many people each has |
| `groups.removeContacts` | `icloudcontacts.api.groups.removeContacts` | `write` | Take contacts out of a group. The contacts themselves stay. For someone who was deleted, send the uid that contacts.delete returned, in uids |
| `groups.update` | `icloudcontacts.api.groups.update` | `write` | Rename a contact group |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/icloudcontacts

## License

Apache-2.0
