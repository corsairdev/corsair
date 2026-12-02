# @corsair-dev/dialmycalls

DialMyCalls plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/dialmycalls
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessAccounts.add` | `dialmycalls.api.accessAccounts.add` | `write` | Create a sub-account with account access |
| `accessAccounts.delete` | `dialmycalls.api.accessAccounts.delete` | `destructive` | Delete an access account |
| `accessAccounts.get` | `dialmycalls.api.accessAccounts.get` | `read` | Retrieve one access account |
| `accessAccounts.list` | `dialmycalls.api.accessAccounts.list` | `read` | List access accounts with optional Range pagination |
| `accessAccounts.update` | `dialmycalls.api.accessAccounts.update` | `write` | Update an access account name, email, or password |
| `account.get` | `dialmycalls.api.account.get` | `read` | Retrieve account credit balance and creation details |
| `callerIds.add` | `dialmycalls.api.callerIds.add` | `write` | Add a caller ID to the account |
| `callerIds.addUnverified` | `dialmycalls.api.callerIds.addUnverified` | `destructive` | Start caller ID verification by phone |
| `callerIds.delete` | `dialmycalls.api.callerIds.delete` | `destructive` | Delete a caller ID |
| `callerIds.get` | `dialmycalls.api.callerIds.get` | `read` | Retrieve one caller ID |
| `callerIds.list` | `dialmycalls.api.callerIds.list` | `read` | List caller IDs with optional Range pagination |
| `callerIds.update` | `dialmycalls.api.callerIds.update` | `write` | Update a caller ID display name |
| `callerIds.verify` | `dialmycalls.api.callerIds.verify` | `write` | Verify a caller ID using its PIN |
| `calls.cancel` | `dialmycalls.api.calls.cancel` | `destructive` | Cancel an outbound call broadcast |
| `calls.create` | `dialmycalls.api.calls.create` | `destructive` | Schedule or send a credit-consuming outbound call broadcast |
| `calls.get` | `dialmycalls.api.calls.get` | `read` | Retrieve an outbound call broadcast |
| `calls.list` | `dialmycalls.api.calls.list` | `read` | List call broadcasts with optional Range pagination |
| `calls.listRecipients` | `dialmycalls.api.calls.listRecipients` | `read` | List recipients and delivery results for a call |
| `contacts.add` | `dialmycalls.api.contacts.add` | `write` | Add a contact and optional group memberships |
| `contacts.delete` | `dialmycalls.api.contacts.delete` | `destructive` | Permanently delete a contact |
| `contacts.get` | `dialmycalls.api.contacts.get` | `read` | Retrieve one contact |
| `contacts.list` | `dialmycalls.api.contacts.list` | `read` | List contacts with optional Range pagination |
| `contacts.listInGroup` | `dialmycalls.api.contacts.listInGroup` | `read` | List group contacts with optional Range pagination |
| `contacts.update` | `dialmycalls.api.contacts.update` | `write` | Update a contact |
| `doNotContacts.list` | `dialmycalls.api.doNotContacts.list` | `read` | List do-not-contact entries with optional Range pagination |
| `groups.add` | `dialmycalls.api.groups.add` | `write` | Create a contact group |
| `groups.delete` | `dialmycalls.api.groups.delete` | `destructive` | Permanently delete a contact group |
| `groups.get` | `dialmycalls.api.groups.get` | `read` | Retrieve one contact group |
| `groups.list` | `dialmycalls.api.groups.list` | `read` | List groups with optional Range pagination |
| `groups.update` | `dialmycalls.api.groups.update` | `write` | Rename a contact group |
| `keywords.delete` | `dialmycalls.api.keywords.delete` | `destructive` | Delete an SMS keyword |
| `keywords.get` | `dialmycalls.api.keywords.get` | `read` | Retrieve one SMS keyword |
| `keywords.list` | `dialmycalls.api.keywords.list` | `read` | List keywords with optional Range pagination |
| `recordings.createByPhone` | `dialmycalls.api.recordings.createByPhone` | `destructive` | Place a recording prompt call to the supplied phone number |
| `recordings.createFromUrl` | `dialmycalls.api.recordings.createFromUrl` | `write` | Create a recording from an MP3 or WAV URL |
| `recordings.createTts` | `dialmycalls.api.recordings.createTts` | `write` | Create a text-to-speech recording from supplied text |
| `recordings.delete` | `dialmycalls.api.recordings.delete` | `destructive` | Permanently delete a recording |
| `recordings.get` | `dialmycalls.api.recordings.get` | `read` | Retrieve one recording |
| `recordings.list` | `dialmycalls.api.recordings.list` | `read` | List recordings with optional Range pagination |
| `recordings.update` | `dialmycalls.api.recordings.update` | `write` | Rename a recording |
| `texts.cancel` | `dialmycalls.api.texts.cancel` | `destructive` | Cancel an outbound text broadcast |
| `texts.create` | `dialmycalls.api.texts.create` | `destructive` | Schedule or send a credit-consuming outbound text broadcast |
| `texts.deleteIncoming` | `dialmycalls.api.texts.deleteIncoming` | `destructive` | Delete one received text message |
| `texts.get` | `dialmycalls.api.texts.get` | `read` | Retrieve an outbound text broadcast |
| `texts.getIncoming` | `dialmycalls.api.texts.getIncoming` | `read` | Retrieve one received text message |
| `texts.list` | `dialmycalls.api.texts.list` | `read` | List outgoing text broadcasts with optional Range pagination |
| `texts.listIncoming` | `dialmycalls.api.texts.listIncoming` | `read` | List received text messages with optional Range pagination |
| `texts.listRecipients` | `dialmycalls.api.texts.listRecipients` | `read` | List recipients and delivery results for a text |
| `texts.listShortcodes` | `dialmycalls.api.texts.listShortcodes` | `read` | List available shortcodes with optional Range pagination |
| `vanityNumbers.delete` | `dialmycalls.api.vanityNumbers.delete` | `destructive` | Delete a vanity number |
| `vanityNumbers.deleteVoicemail` | `dialmycalls.api.vanityNumbers.deleteVoicemail` | `destructive` | Delete a vanity number voicemail |
| `vanityNumbers.get` | `dialmycalls.api.vanityNumbers.get` | `read` | Retrieve one vanity number |
| `vanityNumbers.getVoicemail` | `dialmycalls.api.vanityNumbers.getVoicemail` | `read` | Retrieve the documented voicemail result list for a vanity number |
| `vanityNumbers.list` | `dialmycalls.api.vanityNumbers.list` | `read` | List vanity numbers with optional Range pagination |
| `vanityNumbers.listVoicemails` | `dialmycalls.api.vanityNumbers.listVoicemails` | `read` | List voicemail recordings for a vanity number |
| `vanityNumbers.update` | `dialmycalls.api.vanityNumbers.update` | `write` | Change call handling options for a vanity number |

## Provider API v2 route matrix

All implemented routes use `https://api.dialmycalls.com/2.0`. The [official DialMyCalls API v2 reference](https://www.dialmycalls.com/api-documentation) documents HTTP Basic authentication using the API key as the URL username; this plugin sends the equivalent `Authorization: Basic base64(API_KEY:)` header so the key never appears in a URL.

| Method | Path | Corsair operation | Provider source |
|---|---|---|---|
| GET | `/account` | `account.get` | [Account](https://www.dialmycalls.com/api-documentation#account-get) |
| POST | `/callerid` | `callerIds.add` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-add) |
| POST | `/verify/callerid` | `callerIds.addUnverified` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-add-unverified) |
| PUT | `/verify/callerid/{CalleridId}` | `callerIds.verify` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-verify) |
| GET | `/callerid/{CalleridId}` | `callerIds.get` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-get) |
| PUT | `/callerid/{CalleridId}` | `callerIds.update` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-update) |
| DELETE | `/callerid/{CalleridId}` | `callerIds.delete` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerid-delete) |
| GET | `/callerids` | `callerIds.list` | [Caller IDs](https://www.dialmycalls.com/api-documentation#callerids-get) |
| POST | `/service/call` | `calls.create` | [Calls](https://www.dialmycalls.com/api-documentation#call-create) |
| GET | `/service/call/{CallId}` | `calls.get` | [Calls](https://www.dialmycalls.com/api-documentation#call-get) |
| DELETE | `/service/call/{CallId}` | `calls.cancel` | [Calls](https://www.dialmycalls.com/api-documentation#call-cancel) |
| GET | `/service/call/{CallId}/recipients` | `calls.listRecipients` | [Calls](https://www.dialmycalls.com/api-documentation#call-get-recipients) |
| GET | `/service/calls` | `calls.list` | [Calls](https://www.dialmycalls.com/api-documentation#calls-get) |
| POST | `/contact` | `contacts.add` | [Contacts](https://www.dialmycalls.com/api-documentation#contact-add) |
| GET | `/contact/{ContactId}` | `contacts.get` | [Contacts](https://www.dialmycalls.com/api-documentation#contact-get) |
| PUT | `/contact/{ContactId}` | `contacts.update` | [Contacts](https://www.dialmycalls.com/api-documentation#contact-update) |
| DELETE | `/contact/{ContactId}` | `contacts.delete` | [Contacts](https://www.dialmycalls.com/api-documentation#contact-delete) |
| GET | `/contacts` | `contacts.list` | [Contacts](https://www.dialmycalls.com/api-documentation#contacts-get) |
| GET | `/contacts/{GroupId}` | `contacts.listInGroup` | [Contacts](https://www.dialmycalls.com/api-documentation#contacts-get-group) |
| POST | `/group` | `groups.add` | [Groups](https://www.dialmycalls.com/api-documentation#group-add) |
| GET | `/group/{GroupId}` | `groups.get` | [Groups](https://www.dialmycalls.com/api-documentation#group-get) |
| PUT | `/group/{GroupId}` | `groups.update` | [Groups](https://www.dialmycalls.com/api-documentation#group-update) |
| DELETE | `/group/{GroupId}` | `groups.delete` | [Groups](https://www.dialmycalls.com/api-documentation#group-delete) |
| GET | `/groups` | `groups.list` | [Groups](https://www.dialmycalls.com/api-documentation#groups-get) |
| GET | `/keyword/{KeywordId}` | `keywords.get` | [Keywords](https://www.dialmycalls.com/api-documentation#keyword-get) |
| DELETE | `/keyword/{KeywordId}` | `keywords.delete` | [Keywords](https://www.dialmycalls.com/api-documentation#keyword-delete) |
| GET | `/keywords` | `keywords.list` | [Keywords](https://www.dialmycalls.com/api-documentation#keywords-get) |
| POST | `/recording/tts` | `recordings.createTts` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-create-tts) |
| POST | `/recording/url` | `recordings.createFromUrl` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-create-url) |
| POST | `/recording/phone` | `recordings.createByPhone` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-create-phone) |
| GET | `/recording/{RecordingId}` | `recordings.get` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-get) |
| PUT | `/recording/{RecordingId}` | `recordings.update` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-update) |
| DELETE | `/recording/{RecordingId}` | `recordings.delete` | [Recordings](https://www.dialmycalls.com/api-documentation#recording-delete) |
| GET | `/recordings` | `recordings.list` | [Recordings](https://www.dialmycalls.com/api-documentation#recordings-get) |
| POST | `/service/text` | `texts.create` | [Outgoing Texts](https://www.dialmycalls.com/api-documentation#text-create) |
| GET | `/service/text/{TextId}` | `texts.get` | [Outgoing Texts](https://www.dialmycalls.com/api-documentation#text-get) |
| DELETE | `/service/text/{TextId}` | `texts.cancel` | [Outgoing Texts](https://www.dialmycalls.com/api-documentation#text-cancel) |
| GET | `/service/text/{TextId}/recipients` | `texts.listRecipients` | [Outgoing Texts](https://www.dialmycalls.com/api-documentation#text-get-recipients) |
| GET | `/service/texts` | `texts.list` | [Outgoing Texts](https://www.dialmycalls.com/api-documentation#texts-get) |
| GET | `/incoming/text/{TextId}` | `texts.getIncoming` | [Incoming Texts](https://www.dialmycalls.com/api-documentation#incomingtext-get) |
| DELETE | `/incoming/text/{TextId}` | `texts.deleteIncoming` | [Incoming Texts](https://www.dialmycalls.com/api-documentation#incomingtext-delete) |
| GET | `/incoming/texts` | `texts.listIncoming` | [Incoming Texts](https://www.dialmycalls.com/api-documentation#incomingtexts-get) |
| GET | `/vanitynumber/{VanityNumberId}` | `vanityNumbers.get` | [Vanity Numbers](https://www.dialmycalls.com/api-documentation#vanitynumber-get) |
| PUT | `/vanitynumber/{VanityNumberId}` | `vanityNumbers.update` | [Vanity Numbers](https://www.dialmycalls.com/api-documentation#vanitynumber-update) |
| DELETE | `/vanitynumber/{VanityNumberId}` | `vanityNumbers.delete` | [Vanity Numbers](https://www.dialmycalls.com/api-documentation#vanitynumber-delete) |
| GET | `/vanitynumbers` | `vanityNumbers.list` | [Vanity Numbers](https://www.dialmycalls.com/api-documentation#vanitynumbers-get) |
| GET | `/vanitynumber/{VanityNumberId}/voicemails` | `vanityNumbers.listVoicemails` | [Vanity Voicemails](https://www.dialmycalls.com/api-documentation#vanity-voicemails-get) |
| GET | `/vanitynumber/{VanityNumberId}/voicemail/{VanityVoicemailId}` | `vanityNumbers.getVoicemail` | [Vanity Voicemails](https://www.dialmycalls.com/api-documentation#vanity-voicemail-get) |
| DELETE | `/vanitynumber/{VanityNumberId}/voicemail/{VanityVoicemailId}` | `vanityNumbers.deleteVoicemail` | [Vanity Voicemails](https://www.dialmycalls.com/api-documentation#vanity-voicemail-delete) |
| POST | `/accessaccount` | `accessAccounts.add` | [Access Accounts](https://www.dialmycalls.com/api-documentation#accessaccount-add) |
| GET | `/accessaccount/{AccessAccountId}` | `accessAccounts.get` | [Access Accounts](https://www.dialmycalls.com/api-documentation#accessaccount-get) |
| PUT | `/accessaccount/{AccessAccountId}` | `accessAccounts.update` | [Access Accounts](https://www.dialmycalls.com/api-documentation#accessaccount-update) |
| DELETE | `/accessaccount/{AccessAccountId}` | `accessAccounts.delete` | [Access Accounts](https://www.dialmycalls.com/api-documentation#accessaccount-delete) |
| GET | `/accessaccounts` | `accessAccounts.list` | [Access Accounts](https://www.dialmycalls.com/api-documentation#accessaccounts-get) |
| GET | `/donotcontacts` | `doNotContacts.list` | [Do Not Contacts](https://www.dialmycalls.com/api-documentation#donotcontacts-get) |
| GET | `/shortcodes` | `texts.listShortcodes` | [Shortcodes](https://www.dialmycalls.com/api-documentation#shortcodes-get) |

## Request behavior and scope

- List operations accept optional `range: 'records=start-end'`, sent as the `Range` header. The API limits a request to at most 100 records; responses retain the documented `{ results, meta }` envelope.
- Corsair's shared HTTP transport owns 429 retries and honors `Retry-After`. Other failures are not replayed by this plugin; outbound and credit-affecting writes are not retried on server or network failures.
- Outbound calls/texts, caller-ID verification calls, phone-based recording calls, and deletions have destructive risk metadata. The broadcast response documents `credit_cost`; this reference does not specify costs for other write operations.
- API v2 documents JSON and XML; this plugin uses JSON. The reference does not document raw audio download routes, so voicemail and recording URLs are returned as provider metadata only.
- Webhook receiver support is excluded as requested. No callback or webhook fields are accepted by endpoint request schemas.
- Caller-ID verification follows the documented `PUT` method and `pin` body, despite the page's inconsistent `POST` example. The `call_options` documentation says array but shows a named boolean object; the plugin follows the example. Polling add-on option items are modeled as strings per the official SDK because the API reference does not define their item shape. The two single-voicemail operations preserve the reference's stated list response shape.

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is used as the HTTP Basic username with an empty password and is sent only in the Authorization header.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dialmycalls

## License

Apache-2.0
