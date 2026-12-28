# @corsair-dev/practicebetter

Run a health and wellness practice in Practice Better: clients, sessions, session notes, measurements, medical history, forms, programs, protocols, packages, invoices, superbills and insurance claims.

## Install

```bash
pnpm add @corsair-dev/practicebetter
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bloodMeasurements.create` | `practicebetter.api.bloodMeasurements.create` | `write` | Add blood measurements for one day. Practice Better would overwrite an entry of the same day, so the plugin looks first and refuses when there is one. An entry that is saved in the same moment can still be overwritten. |
| `bloodMeasurements.delete` | `practicebetter.api.bloodMeasurements.delete` | `destructive` | Delete an entry of blood measurements. Your regulator may require you to keep this record. |
| `bloodMeasurements.get` | `practicebetter.api.bloodMeasurements.get` | `read` | Get one entry of blood measurements. Give current as measurementsId for the latest. |
| `bloodMeasurements.list` | `practicebetter.api.bloodMeasurements.list` | `read` | List the blood measurements of a client, the newest first. Values that were not measured are left out. |
| `bloodMeasurements.update` | `practicebetter.api.bloodMeasurements.update` | `write` | Change values in an entry of blood measurements. What you leave out stays, and null removes a value. An entry without any value left is deleted by Practice Better, so that is refused. |
| `bodyMeasurements.create` | `practicebetter.api.bodyMeasurements.create` | `write` | Add body measurements and vitals for one day. Practice Better would overwrite an entry of the same day, so the plugin looks first and refuses when there is one. An entry that is saved in the same moment can still be overwritten. |
| `bodyMeasurements.delete` | `practicebetter.api.bodyMeasurements.delete` | `destructive` | Delete an entry of body measurements and vitals. Your regulator may require you to keep this record. |
| `bodyMeasurements.get` | `practicebetter.api.bodyMeasurements.get` | `read` | Get one entry of body measurements and vitals. Give current as measurementsId for the latest. |
| `bodyMeasurements.list` | `practicebetter.api.bodyMeasurements.list` | `read` | List the body measurements and vitals of a client, the newest first. Values that were not measured are left out. |
| `bodyMeasurements.update` | `practicebetter.api.bodyMeasurements.update` | `write` | Change values in an entry of body measurements and vitals. What you leave out stays, and null removes a value. An entry without any value left is deleted by Practice Better, so that is refused. |
| `clientPackages.cancel` | `practicebetter.api.clientPackages.cancel` | `destructive` | Cancel the package of a client. The client is always told, and there is no way to leave that out. The record stays as cancelled. |
| `clientPackages.create` | `practicebetter.api.clientPackages.create` | `destructive` | Give a client a package. It is confirmed at once and unpaid, and no invoice is made. The client is enrolled in the programs of the package. notify decides whether they are told. The automations of the account can send the client messages, forms or tasks. |
| `clientPackages.delete` | `practicebetter.api.clientPackages.delete` | `destructive` | Delete the package of a client. Its sessions, invoices, program enrollments and recurring payments go on, so recurring payments are still charged. The account owner can bring it back in Practice Better for 60 days. Your regulator may require you to keep this record. |
| `clientPackages.get` | `practicebetter.api.clientPackages.get` | `read` | Get one package of a client with its sessions, programs and payment status. |
| `clientPackages.list` | `practicebetter.api.clientPackages.list` | `read` | List the packages clients have, the newest first, cancelled ones too. |
| `clients.create` | `practicebetter.api.clients.create` | `write` | Add a client without sending anything. The email address must not belong to another client, unless parentRecordId makes this the record of a family member. The client counts toward the limit of the subscription. For an invitation by email use clients.createAndInvite. |
| `clients.createAndInvite` | `practicebetter.api.clients.createAndInvite` | `destructive` | Add a client and email them: an invitation to the client portal, forms to fill in, or both. |
| `clients.delete` | `practicebetter.api.clients.delete` | `destructive` | Delete a client with everything that belongs to them: sessions, invoices, packages, forms, files, notes and chats. Upcoming sessions are cancelled. Settle open invoices and packages before. It runs in the background. The account owner can bring it back in Practice Better for 60 days. Your regulator may require you to keep this record. To keep the data and only close the access, use clients.setPortalAccess. |
| `clients.get` | `practicebetter.api.clients.get` | `read` | Get one client record with contact details, insurance and tags. |
| `clients.list` | `practicebetter.api.clients.list` | `read` | List client records, the newest first. Prospective clients are left out unless status asks for pendingcreate. There is no search by name or email: page through and compare. |
| `clients.setPortalAccess` | `practicebetter.api.clients.setPortalAccess` | `destructive` | Let a client into the client portal, or shut them out. Shut out, they lose access at once and cannot join telehealth sessions there, and most messages may stop. A payment plan goes on charging them, they still get forms, and they can still book on a public booking page. Their data stays, and Practice Better does not tell them. |
| `clients.update` | `practicebetter.api.clients.update` | `write` | Change the name, address, notes and other personal details of a client. What you leave out stays. A text you give, such as notes, replaces the whole text there: read clients.get first to add to it. For the email address, mobile phone, contacts, healthcare providers and insurance use clients.updateContacts. |
| `clients.updateContacts` | `practicebetter.api.clients.updateContacts` | `destructive` | Change the email address or mobile phone of a client, or the lists of contacts, healthcare providers and insurance. Invoices, forms and reminders go to the new email address, and session reminders by text to the new mobile phone. A list you give replaces the whole list there, so read clients.get first and send every entry you want to keep. |
| `clients.updateTags` | `practicebetter.api.clients.updateTags` | `destructive` | Add, remove or replace the tags of a client. Tags can decide which team members see the client, and other automations use them. set and removeall take away every tag there. |
| `consultants.getProfile` | `practicebetter.api.consultants.getProfile` | `read` | Get the account, profile and settings of a consultant. Without as_consultant it is the owner of the key. |
| `consultants.list` | `practicebetter.api.consultants.list` | `read` | List the practitioners and assistants of the practice, those without access too. |
| `consultants.updateAvailability` | `practicebetter.api.consultants.updateAvailability` | `destructive` | Change the rules for when clients can book a consultant: out of office, limits, notice and buffers. It counts for bookings at once. What you leave out stays. |
| `consultants.updateBookingSettings` | `practicebetter.api.consultants.updateBookingSettings` | `destructive` | Change cancellation rules, no-show fees, calendar options and the reminders clients get. It counts for clients at once. What you leave out stays, and a group of values you give replaces the one there. Booking pages are edited in Practice Better. |
| `consultants.updatePrintSettings` | `practicebetter.api.consultants.updatePrintSettings` | `write` | Change how PDFs of notes, forms, protocols and invoices look. What you leave out stays. |
| `consultants.updateProfile` | `practicebetter.api.consultants.updateProfile` | `destructive` | Change the name, title, biography, designations, time zone or default currency of a consultant. Clients see most of it on the public booking page at once. What you leave out stays. |
| `consultants.updateProtocolSettings` | `practicebetter.api.consultants.updateProtocolSettings` | `write` | Choose whether supplements in a protocol are added to the favorites of the consultant. |
| `consultants.updateSocialLinks` | `practicebetter.api.consultants.updateSocialLinks` | `destructive` | Change the social media names on the public profile of a consultant. What you leave out stays. |
| `consultants.updateWebAnalytics` | `practicebetter.api.consultants.updateWebAnalytics` | `destructive` | Set the Google Analytics or Facebook Pixel id of the public booking page. Visits to the page, and for Google the client portal too, are then reported to that company. What you leave out stays. |
| `dietLifestyle.create` | `practicebetter.api.dietLifestyle.create` | `write` | Add the diet and lifestyle profile of a client. Each client can have one. |
| `dietLifestyle.get` | `practicebetter.api.dietLifestyle.get` | `read` | Get the diet and lifestyle profile of a client. null means there is none yet. |
| `dietLifestyle.update` | `practicebetter.api.dietLifestyle.update` | `destructive` | Change answers in the diet and lifestyle profile of a client. What you leave out stays, and null clears an answer. A text you give replaces the whole text there, such as all dietary restrictions. Read dietLifestyle.get first and send all of it. |
| `files.download` | `practicebetter.api.files.download` | `read` | Download a file. Ids of files are in the records they belong to. |
| `files.get` | `practicebetter.api.files.get` | `read` | Get the name, type and size of a file. Ids of files are in the records they belong to. |
| `formRequests.download` | `practicebetter.api.formRequests.download` | `read` | Download a completed form as a PDF or spreadsheet, or the signature on it as an image. |
| `formRequests.get` | `practicebetter.api.formRequests.get` | `read` | Get a completed form with the answers. A form the client has not finished cannot be read. |
| `formRequests.list` | `practicebetter.api.formRequests.list` | `read` | List the forms that were sent to clients, the newest first, with whether they were filled in. |
| `formRequests.send` | `practicebetter.api.formRequests.send` | `destructive` | Send forms to clients. Each gets one message with a link to all of them, also without access to the client portal. Name the clients in one way: clientRecordId, clientRecordIds or clientRecords. tagIds in clientRecords reaches everyone with one of the tags. Practice Better does not say when it fails for a single client, so check formRequests.list. An errorCode in the reply means that a form of a connected service was not sent. |
| `forms.list` | `practicebetter.api.forms.list` | `read` | List forms, waivers, quizzes and attachments. formRequests.send needs an id from here. |
| `healthProducts.create` | `practicebetter.api.healthProducts.create` | `write` | Add a medication or supplement to the record of a client. It is a note about what they take, not a prescription. The reply is its id. |
| `healthProducts.delete` | `practicebetter.api.healthProducts.delete` | `destructive` | Delete a medication or supplement from the record of a client. To say that they stopped taking it, set endDate with healthProducts.update, or in Practice Better when the entry has a dosage. Your regulator may require you to keep this record. |
| `healthProducts.list` | `practicebetter.api.healthProducts.list` | `read` | List the medications and supplements of a client, in medicationProducts and supplementProducts. |
| `healthProducts.update` | `practicebetter.api.healthProducts.update` | `destructive` | Replace a medication or supplement on the record of a client. Everything you leave out is cleared, so look at healthProducts.list first. A save has no fields for dosage, form, route, dose, time of day and treated conditions and would clear them. So an entry that has one of them is refused: change that one in Practice Better. |
| `insuranceClaims.download` | `practicebetter.api.insuranceClaims.download` | `read` | Download an insurance claim as a PDF or as plain text. |
| `insuranceClaims.get` | `practicebetter.api.insuranceClaims.get` | `read` | Get one insurance claim (CMS-1500 form). Amounts are in cents. |
| `insuranceClaims.list` | `practicebetter.api.insuranceClaims.list` | `read` | List insurance claims (CMS-1500 forms), the newest first. |
| `invoices.download` | `practicebetter.api.invoices.download` | `read` | Download an invoice as a PDF. |
| `invoices.get` | `practicebetter.api.invoices.get` | `read` | Get one invoice with lines, payments and refunds. Amounts are in cents. |
| `invoices.list` | `practicebetter.api.invoices.list` | `read` | List invoices, the newest first, drafts too. Archived invoices are left out. Amounts are in cents. |
| `journalEntries.list` | `practicebetter.api.journalEntries.list` | `read` | List what clients wrote or tracked in their journals: food, mood, sleep, activity and data from devices. Give the clients in records. null means that there is nothing. |
| `labRequests.downloadAttachment` | `practicebetter.api.labRequests.downloadAttachment` | `read` | Download a file on a lab request, such as the results. |
| `labRequests.get` | `practicebetter.api.labRequests.get` | `read` | Get one lab request with its results. |
| `labRequests.getAttachment` | `practicebetter.api.labRequests.getAttachment` | `read` | Get the name, type and size of a file on a lab request. |
| `labRequests.list` | `practicebetter.api.labRequests.list` | `read` | List lab requests, the newest first, with those from connected labs. For Rupa labs only the PDF results are given. |
| `medicalHistory.create` | `practicebetter.api.medicalHistory.create` | `write` | Add the medical history of a client. Each client can have one. |
| `medicalHistory.get` | `practicebetter.api.medicalHistory.get` | `read` | Get the medical history of a client with conditions, allergies, medications and supplements. null means there is none yet. |
| `medicalHistory.update` | `practicebetter.api.medicalHistory.update` | `destructive` | Change parts of the medical history of a client. What you leave out stays, and null clears a part. A text you give replaces the whole text there, such as all allergies, conditions or medications. Read medicalHistory.get first and send all of it. diagnosisCodes replaces the whole list. Prescriptions and allergies that came from another system stay as they are. |
| `packages.list` | `practicebetter.api.packages.list` | `read` | List the packages you sell. clientPackages.create needs an id from here. |
| `programs.enroll` | `practicebetter.api.programs.enroll` | `destructive` | Enroll clients in a program. They get its welcome email if it has one, and its modules by its schedule. Name them with clientRecordIds or clientRecords, not both. tagIds enrolls everyone with one of the tags. Clients who are in it already are skipped. More than 20 are done in the background, and a client it fails for is not named, so check programs.listEnrollments. |
| `programs.get` | `practicebetter.api.programs.get` | `read` | Get one program with the content of its modules. |
| `programs.getEnrollment` | `practicebetter.api.programs.getEnrollment` | `read` | Get the progress of one client in a program, with the modules, forms and protocols they were given. |
| `programs.list` | `practicebetter.api.programs.list` | `read` | List programs, drafts and archived ones too. |
| `programs.listEnrollments` | `practicebetter.api.programs.listEnrollments` | `read` | List who is enrolled in a program, the newest first, archived enrollments too. |
| `programs.listForClient` | `practicebetter.api.programs.listForClient` | `read` | List the programs one client is enrolled in. |
| `programs.unenroll` | `practicebetter.api.programs.unenroll` | `destructive` | Take one client out of a program. The enrollment is deleted, and they can no longer open its modules. Forms, tasks, protocols and chat messages stay unless you ask for more. |
| `protocols.download` | `practicebetter.api.protocols.download` | `read` | Download a protocol as a PDF. |
| `protocols.downloadAttachment` | `practicebetter.api.protocols.downloadAttachment` | `read` | Download a file on a protocol. |
| `protocols.get` | `practicebetter.api.protocols.get` | `read` | Get one protocol with its food, supplement and lifestyle recommendations. |
| `protocols.getAttachment` | `practicebetter.api.protocols.getAttachment` | `read` | Get the name, type and size of a file on a protocol. |
| `protocols.list` | `practicebetter.api.protocols.list` | `read` | List protocols, the newest first, drafts and archived ones too. The recommendations are left out here. |
| `reference.listProvinces` | `practicebetter.api.reference.listProvinces` | `read` | List the provinces of Canada and the states of the US with their codes. Territories are left out. |
| `reference.listTimeZones` | `practicebetter.api.reference.listTimeZones` | `read` | List the time zone names Practice Better takes, such as Eastern Standard Time. |
| `reports.getInsuranceClaims` | `practicebetter.api.reports.getInsuranceClaims` | `read` | Add up the insurance claims of a period that were sent to a connected clearinghouse. The period is about the first day of service, not the day of the claim. |
| `reports.getPaymentHistory` | `practicebetter.api.reports.getPaymentHistory` | `read` | Add up the payments of a period in one currency, with each payment. Refunds of those payments count, whenever they were made. Amounts are in cents. |
| `reports.getSalesTax` | `practicebetter.api.reports.getSalesTax` | `read` | Add up the sales tax on the invoices of a period in one currency, by invoice date, paid or not. Amounts are in cents. |
| `reports.getStatement` | `practicebetter.api.reports.getStatement` | `read` | List payments, refunds and write-offs of a period in one currency, the oldest first. Net is what is left after refunds and write-offs. Amounts are in cents. |
| `services.list` | `practicebetter.api.services.list` | `read` | List the services people can book. sessions.book and sessions.listSlots need an id from here. |
| `sessionNotes.download` | `practicebetter.api.sessionNotes.download` | `read` | Download a session note as a PDF. |
| `sessionNotes.get` | `practicebetter.api.sessionNotes.get` | `read` | Get one session note with its text. |
| `sessionNotes.list` | `practicebetter.api.sessionNotes.list` | `read` | List session notes, the newest first, drafts included. |
| `sessions.book` | `practicebetter.api.sessions.book` | `destructive` | Book a one-on-one session on the calendar of a consultant. notify decides whether the client is told, and only a client who was invited hears of it. The automations of the account can send the client messages, forms or tasks. Group services are not supported. |
| `sessions.cancel` | `practicebetter.api.sessions.cancel` | `destructive` | Cancel a one-on-one session. It stays in the record as cancelled, and its video meeting and reminders go. notify decides whether the client is told. Group sessions are not supported. |
| `sessions.delete` | `practicebetter.api.sessions.delete` | `destructive` | Delete a session from the record, with its video meeting. A group session goes for everybody in it. Nobody is told. Of a series only this session goes. Your regulator may require you to keep this record. To keep a trace of it, use sessions.cancel. |
| `sessions.get` | `practicebetter.api.sessions.get` | `read` | Get one session. For a group session give recordId to get the notes of that client. |
| `sessions.list` | `practicebetter.api.sessions.list` | `read` | List sessions: one-on-one and group, past and future, cancelled ones too. They come by the date they were made, not by the date they take place, so filter with date_gte and date_lte. |
| `sessions.listSlots` | `practicebetter.api.sessions.listSlots` | `read` | List the open times of a consultant for one service, in the 31 days from day. Times are in UTC. null means that there are none. |
| `sessions.reschedule` | `practicebetter.api.sessions.reschedule` | `destructive` | Move a one-on-one session, or change how long it takes. The client is told when the session is now or in the future, and a confirmation they gave is lost. A session of a series leaves the series. |
| `superbills.download` | `practicebetter.api.superbills.download` | `read` | Download a superbill as a PDF. |
| `superbills.get` | `practicebetter.api.superbills.get` | `read` | Get one superbill with diagnosis codes and charges. Amounts are in cents. |
| `superbills.list` | `practicebetter.api.superbills.list` | `read` | List superbills, the newest first. |
| `tags.create` | `practicebetter.api.tags.create` | `write` | Add a tag. If there is one with this name already, that one comes back. Letters, digits, spaces, dots, hyphens and underscores are kept. |
| `tags.delete` | `practicebetter.api.tags.delete` | `destructive` | Delete a tag for good and take it off every client. An automation can no longer add it. What becomes of automatic messages that go to people with this tag is not documented, so look at the automations first. A tag that decides what team members may see cannot be deleted. |
| `tags.get` | `practicebetter.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `practicebetter.api.tags.list` | `read` | List the tags of the account, the newest first. |
| `tasks.get` | `practicebetter.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `practicebetter.api.tasks.list` | `read` | List tasks for you or for clients, the newest first. |
| `webhooks.create` | `practicebetter.api.webhooks.create` | `destructive` | Send events about clients, sessions, invoices and more to an address. Practice Better first asks the address with a GET, and it has to repeat challenge and give a timestamp. plaintextSigningSecret signs the events and is shown only here. The same address with the same events gives back the webhook that is there, without a secret. |
| `webhooks.delete` | `practicebetter.api.webhooks.delete` | `destructive` | Delete a webhook with its secret. Its address gets no more events. |
| `webhooks.get` | `practicebetter.api.webhooks.get` | `read` | Get one webhook. Of its address only the server is shown. |
| `webhooks.list` | `practicebetter.api.webhooks.list` | `read` | List webhooks with their events and state. Of each address only the server is shown. |
| `webhooks.listDeliveries` | `practicebetter.api.webhooks.listDeliveries` | `read` | List what was sent to webhooks, the newest first, with the status and what went wrong. |
| `webhooks.listEventTypes` | `practicebetter.api.webhooks.listEventTypes` | `read` | List the event names webhooks.create takes, by group. |

## Auth

The API needs a paid plan of Practice Better and their approval. Add API Access (Beta) under My Subscription, View add-ons: their team answers by email. It costs nothing during the beta and is meant to have a price afterwards. Then open Settings, API Access, choose Create key, and copy the client ID and the secret, which is shown once. Leave the IP whitelist empty, or calls from other servers are refused.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/practicebetter

## License

Apache-2.0
