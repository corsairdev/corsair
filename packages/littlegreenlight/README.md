# @corsair-dev/littlegreenlight

Donor management in Little Green Light: constituents with their contact details and relationships, gifts and pledges, notes and contact reports, appeals, campaigns, funds, events, memberships and volunteer hours.

## Install

```bash
pnpm add @corsair-dev/littlegreenlight
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appealRequests.create` | `littlegreenlight.api.appealRequests.create` | `write` | Put a constituent into an appeal, with the amount to ask for. It is the record: a letter or email is sent from a mailing in Little Green Light. |
| `appealRequests.delete` | `littlegreenlight.api.appealRequests.delete` | `destructive` | Take a constituent out of an appeal for good. |
| `appealRequests.get` | `littlegreenlight.api.appealRequests.get` | `read` | Get one appeal request. |
| `appealRequests.listForAppeal` | `littlegreenlight.api.appealRequests.listForAppeal` | `read` | List who is in an appeal, with what they are asked for and what they gave. |
| `appealRequests.listForConstituent` | `littlegreenlight.api.appealRequests.listForConstituent` | `read` | List the appeals one constituent is in. |
| `appealRequests.update` | `littlegreenlight.api.appealRequests.update` | `write` | Change an appeal request. What you leave out stays. |
| `appeals.create` | `littlegreenlight.api.appeals.create` | `write` | Add an appeal. |
| `appeals.delete` | `littlegreenlight.api.appeals.delete` | `destructive` | Delete an appeal for good. It is taken off every gift that has it, and off every constituent who was added to it. To close it and keep the numbers, set is_active to false with appeals.update. |
| `appeals.get` | `littlegreenlight.api.appeals.get` | `read` | Get one appeal. |
| `appeals.list` | `littlegreenlight.api.appeals.list` | `read` | List appeals. |
| `appeals.update` | `littlegreenlight.api.appeals.update` | `write` | Change an appeal. What you leave out stays. |
| `attributes.list` | `littlegreenlight.api.attributes.list` | `read` | List the custom attributes of constituents or invitations. Searches and custom_attrs take their key. |
| `campaigns.create` | `littlegreenlight.api.campaigns.create` | `write` | Add a campaign. |
| `campaigns.delete` | `littlegreenlight.api.campaigns.delete` | `destructive` | Delete a campaign for good. The reference does not say what happens to its gifts. To close it, set is_active to false with campaigns.update. |
| `campaigns.get` | `littlegreenlight.api.campaigns.get` | `read` | Get one campaign. |
| `campaigns.list` | `littlegreenlight.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.update` | `littlegreenlight.api.campaigns.update` | `write` | Change a campaign. What you leave out stays. |
| `categories.create` | `littlegreenlight.api.categories.create` | `write` | Add a category: a custom field whose values are keywords. |
| `categories.delete` | `littlegreenlight.api.categories.delete` | `destructive` | Delete a category for good. In Little Green Light its keywords have to be deleted before that. |
| `categories.get` | `littlegreenlight.api.categories.get` | `read` | Get one category. |
| `categories.list` | `littlegreenlight.api.categories.list` | `read` | List the categories of an account with their keywords. Pick the kind with item_type. |
| `categories.update` | `littlegreenlight.api.categories.update` | `write` | Change a category. What you leave out stays. |
| `classAffiliations.create` | `littlegreenlight.api.classAffiliations.create` | `write` | Add a class affiliation to a constituent. It ties them to a year, as an alum or a parent. |
| `classAffiliations.delete` | `littlegreenlight.api.classAffiliations.delete` | `destructive` | Delete a class affiliation for good. |
| `classAffiliations.get` | `littlegreenlight.api.classAffiliations.get` | `read` | Get one class affiliation. |
| `classAffiliations.list` | `littlegreenlight.api.classAffiliations.list` | `read` | List the class affiliations of one constituent. |
| `classAffiliations.update` | `littlegreenlight.api.classAffiliations.update` | `write` | Change a class affiliation. What you leave out stays. |
| `classAffiliationTypes.list` | `littlegreenlight.api.classAffiliationTypes.list` | `read` | List the class affiliation types, such as Alum or Parent. |
| `constituents.addKeyword` | `littlegreenlight.api.constituents.addKeyword` | `write` | Give a constituent a keyword. If the account is linked to Mailchimp or Constant Contact, a linked category changes there too, and the category Mailchimp status decides who gets its emails: change that one only when the person asked for it. The keyword Do not email does not unsubscribe the person in Mailchimp: do that there. |
| `constituents.create` | `littlegreenlight.api.constituents.create` | `write` | Add a person or organization, with contact details, relationships, keywords and groups if you have them. Look with constituents.search first, so that nobody is in the database twice. |
| `constituents.delete` | `littlegreenlight.api.constituents.delete` | `destructive` | Delete a constituent with everything that belongs to them: gifts, tasks, notes, event attendance and appeals. Little Green Light keeps bulk deletions for six months. Whether one made here can be brought back is not documented. The person stays in a linked Mailchimp audience and still gets its emails, so take them out there too. |
| `constituents.get` | `littlegreenlight.api.constituents.get` | `read` | Get one constituent with contact details, relationships, keywords, groups and custom attributes. |
| `constituents.list` | `littlegreenlight.api.constituents.list` | `read` | List all active constituents, without contact details. To find somebody use constituents.search. |
| `constituents.listCategories` | `littlegreenlight.api.constituents.listCategories` | `read` | List the categories of one constituent with the keywords they have in each. |
| `constituents.removeKeyword` | `littlegreenlight.api.constituents.removeKeyword` | `destructive` | Take a keyword off a constituent. The keyword itself stays. Marks such as Do not email are keywords too: take one off only when the person asked for it. If the account is linked to Mailchimp or Constant Contact, a linked category changes there too. |
| `constituents.replaceDetails` | `littlegreenlight.api.constituents.replaceDetails` | `destructive` | Remove all email addresses, phone numbers, addresses, web addresses, relationships, class affiliations or groups of a constituent, and put new ones in their place. Each remove_previous value takes away every earlier entry of its kind. Read constituents.get first. |
| `constituents.replaceKeywords` | `littlegreenlight.api.constituents.replaceKeywords` | `destructive` | Replace the keywords a constituent has in a category. The earlier ones there are taken off. Marks such as Do not email are keywords too, so read constituents.listCategories first and send everything that stays. Take such a mark off only when the person asked for it. |
| `constituents.search` | `littlegreenlight.api.constituents.search` | `read` | Find active constituents by name, email, phone, address, keyword, membership, group, list or custom attribute. Every term has to match. expand adds contact details and more to each result. |
| `constituents.update` | `littlegreenlight.api.constituents.update` | `write` | Change a constituent. What you leave out stays. Email addresses, phone numbers, addresses, relationships and groups you give are added to those there: to change one of them use its own operation, such as emailAddresses.update. Keywords are added too: constituents.replaceKeywords and constituents.removeKeyword take them off. |
| `contactReports.create` | `littlegreenlight.api.contactReports.create` | `write` | Add a contact report to a constituent: a call, meeting or email that took place. |
| `contactReports.delete` | `littlegreenlight.api.contactReports.delete` | `destructive` | Delete a contact report for good. |
| `contactReports.get` | `littlegreenlight.api.contactReports.get` | `read` | Get one contact report. |
| `contactReports.list` | `littlegreenlight.api.contactReports.list` | `read` | List the contact reports of the whole account. |
| `contactReports.listForConstituent` | `littlegreenlight.api.contactReports.listForConstituent` | `read` | List the contact reports of one constituent. |
| `contactReports.search` | `littlegreenlight.api.contactReports.search` | `read` | Find contact reports by name, text, type, date or constituent. Every term has to match. |
| `contactReports.update` | `littlegreenlight.api.contactReports.update` | `write` | Change a contact report. What you leave out stays. |
| `emailAddresses.create` | `littlegreenlight.api.emailAddresses.create` | `write` | Add an email address to a constituent. If the account is linked to Mailchimp, a new preferred address takes the place of the old one there. The same goes for people on Constant Contact lists that are managed in Little Green Light. |
| `emailAddresses.delete` | `littlegreenlight.api.emailAddresses.delete` | `destructive` | Delete an email address for good. To keep it without using it, set not_current with emailAddresses.update. |
| `emailAddresses.get` | `littlegreenlight.api.emailAddresses.get` | `read` | Get one email address. |
| `emailAddresses.list` | `littlegreenlight.api.emailAddresses.list` | `read` | List the email addresses of one constituent. |
| `emailAddresses.update` | `littlegreenlight.api.emailAddresses.update` | `write` | Change an email address. What you leave out stays. To keep an old address without using it, set not_current. If the account is linked to Mailchimp, a new preferred address takes the place of the old one there. The same goes for people on Constant Contact lists that are managed in Little Green Light. |
| `events.create` | `littlegreenlight.api.events.create` | `write` | Add an event to keep a list of invited people, RSVPs and gifts for. |
| `events.delete` | `littlegreenlight.api.events.delete` | `destructive` | Delete an event for good. The reference does not say what happens to its invitations and gifts. To close it, set is_active to false with events.update. |
| `events.get` | `littlegreenlight.api.events.get` | `read` | Get one event. |
| `events.list` | `littlegreenlight.api.events.list` | `read` | List events. |
| `events.update` | `littlegreenlight.api.events.update` | `write` | Change an event. What you leave out stays. |
| `funds.create` | `littlegreenlight.api.funds.create` | `write` | Add a fund. |
| `funds.delete` | `littlegreenlight.api.funds.delete` | `destructive` | Delete a fund for good. The reference does not say what happens to its gifts. To close it, set is_active to false with funds.update. |
| `funds.get` | `littlegreenlight.api.funds.get` | `read` | Get one fund. |
| `funds.list` | `littlegreenlight.api.funds.list` | `read` | List funds. |
| `funds.update` | `littlegreenlight.api.funds.update` | `write` | Change a fund. What you leave out stays. |
| `giftCategories.list` | `littlegreenlight.api.giftCategories.list` | `read` | List the gift categories, such as Donation or Grant. |
| `gifts.create` | `littlegreenlight.api.gifts.create` | `write` | Record a gift, pledge, in-kind gift or other income of a constituent. No payment is taken. A template in ack_template_name puts an acknowledgment among the drafts, and a person sends it from there. Relationships with automatic soft credit can credit a second person. With a tribute, a related gift is added to the honored person when they are a constituent, and a notification template puts a message to the recipient among the drafts. |
| `gifts.delete` | `littlegreenlight.api.gifts.delete` | `destructive` | Delete a gift for good. It no longer counts for the donor or the campaign. No money is given back. If it was sent to QuickBooks, look there too: the reference does not say that it follows. |
| `gifts.get` | `littlegreenlight.api.gifts.get` | `read` | Get one gift. |
| `gifts.list` | `littlegreenlight.api.gifts.list` | `read` | List the gifts of one constituent in short, with amount and date. gifts.search and gifts.get have all fields. |
| `gifts.search` | `littlegreenlight.api.gifts.search` | `read` | Find gifts by date, amount, type, fund, campaign, appeal, event or category. Every term has to match. expand adds names and contact details of the donor. |
| `gifts.update` | `littlegreenlight.api.gifts.update` | `write` | Change a gift. What you leave out stays. A gift that is in QuickBooks already is not sent there again, so correct it in QuickBooks too. If it was acknowledged before, check that as well: the reference does not say that it follows. |
| `giftTypes.list` | `littlegreenlight.api.giftTypes.list` | `read` | List the gift types: gift, pledge, in kind, other income and more. |
| `groupMemberships.create` | `littlegreenlight.api.groupMemberships.create` | `write` | Put a constituent into a group. |
| `groupMemberships.delete` | `littlegreenlight.api.groupMemberships.delete` | `destructive` | Take a constituent out of a group for good. To keep the history, set date_end and is_current with groupMemberships.update. |
| `groupMemberships.get` | `littlegreenlight.api.groupMemberships.get` | `read` | Get one group membership. |
| `groupMemberships.list` | `littlegreenlight.api.groupMemberships.list` | `read` | List the group memberships of one constituent. |
| `groupMemberships.update` | `littlegreenlight.api.groupMemberships.update` | `write` | Change a group membership. What you leave out stays. |
| `groups.create` | `littlegreenlight.api.groups.create` | `write` | Add a group, such as Board member or Volunteer. groupMemberships.create puts people into it. |
| `groups.delete` | `littlegreenlight.api.groups.delete` | `destructive` | Delete a group for good. The reference does not say what happens to the memberships in it, so look at the people first. |
| `groups.get` | `littlegreenlight.api.groups.get` | `read` | Get one group. |
| `groups.list` | `littlegreenlight.api.groups.list` | `read` | List groups. |
| `groups.update` | `littlegreenlight.api.groups.update` | `write` | Change a group. What you leave out stays. |
| `invitations.create` | `littlegreenlight.api.invitations.create` | `write` | Put a constituent, or a guest of one, on the list of an event. The invitation is a record of RSVP and attendance: an email or letter is sent from a mailing in Little Green Light. |
| `invitations.delete` | `littlegreenlight.api.invitations.delete` | `destructive` | Take a constituent or guest off the list of an event for good, with their RSVP and attendance. |
| `invitations.get` | `littlegreenlight.api.invitations.get` | `read` | Get one event invitation with RSVP, attendance and guests. |
| `invitations.listForConstituent` | `littlegreenlight.api.invitations.listForConstituent` | `read` | List the events one constituent is on the list of. |
| `invitations.listForEvent` | `littlegreenlight.api.invitations.listForEvent` | `read` | List who is on the list of an event, with RSVP and attendance. |
| `invitations.update` | `littlegreenlight.api.invitations.update` | `write` | Change an event invitation, such as the RSVP or attendance. What you leave out stays. |
| `keywords.create` | `littlegreenlight.api.keywords.create` | `write` | Add a keyword to a category. |
| `keywords.deactivate` | `littlegreenlight.api.keywords.deactivate` | `destructive` | Take a keyword out of use. It is removed from the records that have it, and no search finds it. It can be made active again in Little Green Light, under Settings, Menu items. |
| `keywords.delete` | `littlegreenlight.api.keywords.delete` | `destructive` | Delete a keyword for good and take it off every record that has it. To be able to bring it back, use keywords.deactivate. |
| `keywords.get` | `littlegreenlight.api.keywords.get` | `read` | Get one keyword. |
| `keywords.list` | `littlegreenlight.api.keywords.list` | `read` | List the keywords of one category. They are the values people or gifts can have. |
| `keywords.update` | `littlegreenlight.api.keywords.update` | `write` | Change a keyword. What you leave out stays. A new name shows on every record that has it. |
| `lists.list` | `littlegreenlight.api.lists.list` | `read` | List the saved constituent lists. constituents.search takes their ids in lists. |
| `lists.search` | `littlegreenlight.api.lists.search` | `read` | Find saved constituent lists by name or type. |
| `mailingTemplates.list` | `littlegreenlight.api.mailingTemplates.list` | `read` | List the templates for mailings and acknowledgments. gifts.create takes the name of one in ack_template_name. |
| `membershipLevels.create` | `littlegreenlight.api.membershipLevels.create` | `write` | Add a membership level. |
| `membershipLevels.delete` | `littlegreenlight.api.membershipLevels.delete` | `destructive` | Delete a membership level for good. The reference does not say what happens to memberships that have it. |
| `membershipLevels.get` | `littlegreenlight.api.membershipLevels.get` | `read` | Get one membership level. |
| `membershipLevels.list` | `littlegreenlight.api.membershipLevels.list` | `read` | List membership levels. |
| `membershipLevels.update` | `littlegreenlight.api.membershipLevels.update` | `write` | Change a membership level. What you leave out stays. |
| `memberships.create` | `littlegreenlight.api.memberships.create` | `write` | Add a membership to a constituent. It is only the record: no gift is made and no payment is taken. |
| `memberships.delete` | `littlegreenlight.api.memberships.delete` | `destructive` | Delete a membership for good. |
| `memberships.get` | `littlegreenlight.api.memberships.get` | `read` | Get one membership. |
| `memberships.list` | `littlegreenlight.api.memberships.list` | `read` | List the memberships of one constituent. |
| `memberships.update` | `littlegreenlight.api.memberships.update` | `write` | Change a membership. What you leave out stays. |
| `notes.create` | `littlegreenlight.api.notes.create` | `write` | Add a note to a constituent. |
| `notes.delete` | `littlegreenlight.api.notes.delete` | `destructive` | Delete a note for good. |
| `notes.get` | `littlegreenlight.api.notes.get` | `read` | Get one note. |
| `notes.list` | `littlegreenlight.api.notes.list` | `read` | List the notes of the whole account. |
| `notes.listForConstituent` | `littlegreenlight.api.notes.listForConstituent` | `read` | List the notes of one constituent. |
| `notes.update` | `littlegreenlight.api.notes.update` | `write` | Change a note. What you leave out stays. |
| `paymentTypes.list` | `littlegreenlight.api.paymentTypes.list` | `read` | List the ways a gift can be paid, such as check or credit card. |
| `phoneNumbers.create` | `littlegreenlight.api.phoneNumbers.create` | `write` | Add a phone number to a constituent. |
| `phoneNumbers.delete` | `littlegreenlight.api.phoneNumbers.delete` | `destructive` | Delete a phone number for good. To keep it without using it, set not_current with phoneNumbers.update. |
| `phoneNumbers.get` | `littlegreenlight.api.phoneNumbers.get` | `read` | Get one phone number. |
| `phoneNumbers.list` | `littlegreenlight.api.phoneNumbers.list` | `read` | List the phone numbers of one constituent. |
| `phoneNumbers.update` | `littlegreenlight.api.phoneNumbers.update` | `write` | Change a phone number. What you leave out stays. |
| `relationships.create` | `littlegreenlight.api.relationships.create` | `write` | Add a relationship to a constituent. It links them to another constituent, such as a spouse or an employer. |
| `relationships.delete` | `littlegreenlight.api.relationships.delete` | `destructive` | Delete a relationship for good. |
| `relationships.get` | `littlegreenlight.api.relationships.get` | `read` | Get one relationship. |
| `relationships.list` | `littlegreenlight.api.relationships.list` | `read` | List the relationships of one constituent. |
| `relationships.update` | `littlegreenlight.api.relationships.update` | `write` | Change a relationship. What you leave out stays. |
| `relationshipTypes.list` | `littlegreenlight.api.relationshipTypes.list` | `read` | List the relationship types, with whether they give an automatic soft credit. |
| `streetAddresses.create` | `littlegreenlight.api.streetAddresses.create` | `write` | Add a street address to a constituent. |
| `streetAddresses.delete` | `littlegreenlight.api.streetAddresses.delete` | `destructive` | Delete a street address for good. To keep it without using it, set not_current with streetAddresses.update. |
| `streetAddresses.get` | `littlegreenlight.api.streetAddresses.get` | `read` | Get one street address. |
| `streetAddresses.list` | `littlegreenlight.api.streetAddresses.list` | `read` | List the street addresses of one constituent. |
| `streetAddresses.update` | `littlegreenlight.api.streetAddresses.update` | `write` | Change a street address. What you leave out stays. |
| `teamMembers.list` | `littlegreenlight.api.teamMembers.list` | `read` | List the team members of the account, with their role and email address. |
| `types.get` | `littlegreenlight.api.types.get` | `read` | List the values of one menu, such as note_types or email_address_types. |
| `types.list` | `littlegreenlight.api.types.list` | `read` | List the other menus of the account with their values, such as note types and email address types. |
| `volunteerTimes.create` | `littlegreenlight.api.volunteerTimes.create` | `write` | Record volunteer hours of a constituent. |
| `volunteerTimes.delete` | `littlegreenlight.api.volunteerTimes.delete` | `destructive` | Delete a volunteer time for good. |
| `volunteerTimes.get` | `littlegreenlight.api.volunteerTimes.get` | `read` | Get one volunteer time. |
| `volunteerTimes.list` | `littlegreenlight.api.volunteerTimes.list` | `read` | List the volunteer times of the whole account. |
| `volunteerTimes.listForConstituent` | `littlegreenlight.api.volunteerTimes.listForConstituent` | `read` | List the volunteer times of one constituent. |
| `volunteerTimes.search` | `littlegreenlight.api.volunteerTimes.search` | `read` | Find volunteer hours by date, description, category or constituent. Every term has to match. |
| `volunteerTimes.update` | `littlegreenlight.api.volunteerTimes.update` | `write` | Change a volunteer time. What you leave out stays. |
| `webAddresses.create` | `littlegreenlight.api.webAddresses.create` | `write` | Add a web address to a constituent. |
| `webAddresses.delete` | `littlegreenlight.api.webAddresses.delete` | `destructive` | Delete a web address for good. |
| `webAddresses.get` | `littlegreenlight.api.webAddresses.get` | `read` | Get one web address. |
| `webAddresses.list` | `littlegreenlight.api.webAddresses.list` | `read` | List the web addresses of one constituent. |
| `webAddresses.update` | `littlegreenlight.api.webAddresses.update` | `write` | Change a web address. What you leave out stays. |

## Auth

In Little Green Light, an administrator opens Settings, Integration settings, LGL API and creates an API key. During the free trial the API has to be requested on that page first.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/littlegreenlight

## License

Apache-2.0
