# @corsair-dev/mailersend

Send transactional email, bulk email, SMS and WhatsApp messages through MailerSend, and manage its domains, sender identities, templates, inbound routes, suppression lists, webhooks, API tokens, users, email verification and analytics through the MailerSend API v1.

## Install

```bash
pnpm add @corsair-dev/mailersend
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mailersend.api.account.get` | `read` | Retrieve the account behind your API token. |
| `activity.get` | `mailersend.api.activity.get` | `read` | Retrieve a single activity. Returns the record: `id`, `created_at`, `updated_at`, `type`, `email`. |
| `activity.list` | `mailersend.api.activity.list` | `read` | With this endpoint, you can retrieve every single data point of the activity that happened for a specific domain. Obtain a list of activities. Only activity that is still stored is returned. How long activity is stored depends on the data retention the account had when the email was sent. |
| `analytics.getByDate` | `mailersend.api.analytics.getByDate` | `read` | Retrieve data grouped by date, based on activity. |
| `analytics.getOpensByCountry` | `mailersend.api.analytics.getOpensByCountry` | `read` | Retrieve data grouped by country, based on activity. |
| `analytics.getOpensByReadingEnvironment` | `mailersend.api.analytics.getOpensByReadingEnvironment` | `read` | Retrieve data grouped by the reading environment (webmail, mobile, desktop), based on activity. |
| `analytics.getOpensByUserAgent` | `mailersend.api.analytics.getOpensByUserAgent` | `read` | Retrieve data grouped by user-agent name (browser and operating system), based on activity. |
| `apiQuota.get` | `mailersend.api.apiQuota.get` | `read` | The `/v1/api-quota` endpoint reports how many requests you have remaining and when your limit resets. Requests to this endpoint do not count toward your quota. |
| `blocklistMonitors.create` | `mailersend.api.blocklistMonitors.create` | `destructive` | Create a new blocklist monitor. Requires `address` in the body; returns the record: `id`, `name`, `address`, `type`, `in_progress`, `notify` and more. |
| `blocklistMonitors.delete` | `mailersend.api.blocklistMonitors.delete` | `destructive` | Delete a blocklist monitor. Answers 204 with no body. |
| `blocklistMonitors.get` | `mailersend.api.blocklistMonitors.get` | `read` | Retrieve information about a specific blocklist monitor. |
| `blocklistMonitors.list` | `mailersend.api.blocklistMonitors.list` | `read` | Retrieve a list of your blocklist monitors. |
| `blocklistMonitors.update` | `mailersend.api.blocklistMonitors.update` | `destructive` | Update an existing blocklist monitor. Takes `name`, `notify`, `notify_email`, `notify_address` in the body; returns the record: `id`, `name`, `address`, `type`, `in_progress`, `notify` and more. |
| `bulkEmails.getStatus` | `mailersend.api.bulkEmails.getStatus` | `read` | Get the bulk email information like validation errors, failed emails and more. Check the bulk email status. |
| `bulkEmails.send` | `mailersend.api.bulkEmails.send` | `destructive` | This endpoint allows you to send multiple asynchronous emails. It returns the status of the request sent with a `bulk_email_id` that can be used to continuously query for the status using the Email API. Prevent long waiting periods for a response, each email validation is done after the request and then the result is stored. If there is any validation error, you can query it using the `bulk_email_id` provided. Send a bulk email. Needs a Hobby plan or higher; takes up to 500 emails per call (5 on Sandbox), each counting toward the plan's sending quota. |
| `dmarcMonitors.addFavoriteIp` | `mailersend.api.dmarcMonitors.addFavoriteIp` | `write` | Mark an IP address as a favorite for a monitor. Returns a JSON array. |
| `dmarcMonitors.create` | `mailersend.api.dmarcMonitors.create` | `write` | Create a new DMARC monitor for a domain. |
| `dmarcMonitors.delete` | `mailersend.api.dmarcMonitors.delete` | `destructive` | Delete a DMARC monitor. Answers 204 with no body. |
| `dmarcMonitors.getIpReport` | `mailersend.api.dmarcMonitors.getIpReport` | `read` | Retrieve detailed DMARC reports for a specific IP address. |
| `dmarcMonitors.getReport` | `mailersend.api.dmarcMonitors.getReport` | `read` | Retrieve aggregated DMARC reports for a monitor. |
| `dmarcMonitors.list` | `mailersend.api.dmarcMonitors.list` | `read` | Retrieve information about multiple DMARC monitors. |
| `dmarcMonitors.listReportSources` | `mailersend.api.dmarcMonitors.listReportSources` | `read` | Retrieve a list of report sources for a monitor. Returns a list of items (`report_source`, `reports`). |
| `dmarcMonitors.removeFavoriteIp` | `mailersend.api.dmarcMonitors.removeFavoriteIp` | `destructive` | Remove an IP address from favorites for a monitor. Answers 204 with no body. |
| `dmarcMonitors.update` | `mailersend.api.dmarcMonitors.update` | `write` | Update a DMARC monitor. Requires `wanted_dmarc_record` in the body; returns the record: `id`, `dmarc_record`, `wanted_dmarc_record`, `dmarc_valid`, `dmarc_record_checked_at`, `spf_record` and more. |
| `domains.create` | `mailersend.api.domains.create` | `write` | Add a new domain. Requires `name` in the body; returns the record: `id`, `name`, `dkim`, `spf`, `mx`, `tracking` and more. |
| `domains.delete` | `mailersend.api.domains.delete` | `destructive` | Delete a domain name. Answers 204 with no body. |
| `domains.get` | `mailersend.api.domains.get` | `read` | Retrieve information about a single domain name. |
| `domains.getDnsRecords` | `mailersend.api.domains.getDnsRecords` | `read` | Retrieve the domain's DNS records. Returns the record: `id`, `spf`, `dkim_ms1`, `dkim_ms2`, `dkim`, `return_path` and more. |
| `domains.getVerificationStatus` | `mailersend.api.domains.getVerificationStatus` | `read` | Retrieve the verification status for a domain. Returns the record: `dkim`, `spf`, `mx`, `tracking`, `cname`, `rp_cname`. |
| `domains.list` | `mailersend.api.domains.list` | `read` | Retrieve information about multiple domains. |
| `domains.listRecipients` | `mailersend.api.domains.listRecipients` | `read` | Retrieve information (creation date, update date, deletion date) about the recipients for a domain name. |
| `domains.updateSettings` | `mailersend.api.domains.updateSettings` | `destructive` | Update the domain name settings. Takes `send_paused`, `track_clicks`, `track_opens`, `track_unsubscribe`, `track_unsubscribe_html`, `track_unsubscribe_plain` and more in the body; returns the record: `id`, `name`, `dkim`, `spf`, `tracking`, `is_verified` and more. |
| `emails.get` | `mailersend.api.emails.get` | `read` | Retrieve a single email, its content and its activity events. |
| `emails.list` | `mailersend.api.emails.list` | `read` | Retrieve the emails sent from one of your domains. `domain_id`, `date_from` and `date_to` are required. They keep every query bounded to a single domain and a single time window, which is what allows the endpoint to stay fast over large sending volumes. Emails are returned newest first. Only emails that are still stored are returned. How long an email is stored depends on the data retention the account had when it was sent. |
| `emails.send` | `mailersend.api.emails.send` | `destructive` | This endpoint allows you to send an asynchronous email. It returns the status of the email sent with an `x-message-id` that can be used to continuously query for the status using the Email API. Send an email. |
| `emailVerification.createList` | `mailersend.api.emailVerification.createList` | `destructive` | Add a new email verification list. Takes 1 to 10,000 addresses per call; with `verify: true` it also starts verification at once, spending one credit per address (up to 10,000 credits). |
| `emailVerification.getAsyncStatus` | `mailersend.api.emailVerification.getAsyncStatus` | `read` | Retrieve information about an async email verification status. |
| `emailVerification.getList` | `mailersend.api.emailVerification.getList` | `read` | Retrieve information about a single email verification list. |
| `emailVerification.getListResults` | `mailersend.api.emailVerification.getListResults` | `read` | Get the result for each individual email of an email verification list. |
| `emailVerification.listLists` | `mailersend.api.emailVerification.listLists` | `read` | Get all email verifications lists. Returns a list of items (`id`, `name`, `total`, `verification_started`, `verification_ended`, `created_at` and more) with `links` and `meta` for paging. |
| `emailVerification.verify` | `mailersend.api.emailVerification.verify` | `destructive` | Verify a single email. Requires `email` in the body; returns `status`. Spends one email verification credit per call. |
| `emailVerification.verifyAsync` | `mailersend.api.emailVerification.verifyAsync` | `destructive` | Check a single email and receive the result asynchronously to avoid delays and timeouts. Spends one email verification credit per call. |
| `emailVerification.verifyList` | `mailersend.api.emailVerification.verifyList` | `destructive` | Verify an email verification list. Returns the record: `id`, `name`, `total`, `verification_started`, `verification_ended`, `created_at` and more. Spends one email verification credit for every address in the list, and running it again on a verified list verifies (and spends) again. |
| `inboundRoutes.create` | `mailersend.api.inboundRoutes.create` | `destructive` | Add a new inbound route to a domain. Requires `domain_id`, `name`, `domain_enabled`, `match_filter`, `forwards` in the body; returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more. |
| `inboundRoutes.delete` | `mailersend.api.inboundRoutes.delete` | `destructive` | Delete an inbound route. Answers 204 with no body. |
| `inboundRoutes.get` | `mailersend.api.inboundRoutes.get` | `read` | Retrieve a single inbound route. Returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more. |
| `inboundRoutes.list` | `mailersend.api.inboundRoutes.list` | `read` | Retrieve information about multiple inbound routes. |
| `inboundRoutes.update` | `mailersend.api.inboundRoutes.update` | `destructive` | Update the information of an existing inbound route. Requires `name`, `domain_enabled`, `match_filter`, `forwards` in the body; returns the record: `id`, `name`, `address`, `domain`, `dns_checked_at`, `enabled` and more. |
| `invites.delete` | `mailersend.api.invites.delete` | `destructive` | Cancel a user invite from account. |
| `invites.get` | `mailersend.api.invites.get` | `read` | Retrieve a single invite. Returns the record: `domains`, `templates`. |
| `invites.list` | `mailersend.api.invites.list` | `read` | Retrieve information about account invited users. |
| `invites.resend` | `mailersend.api.invites.resend` | `destructive` | Resend a user invite. Returns the record: `domains`, `templates`. |
| `messages.get` | `mailersend.api.messages.get` | `read` | Retrieve a single message: one send request, with the emails it produced (one per recipient) and its domain. |
| `messages.list` | `mailersend.api.messages.list` | `read` | Retrieve the messages sent from the account. A message is one send request; its emails (one per recipient) are listed by emails.list. |
| `recipients.delete` | `mailersend.api.recipients.delete` | `destructive` | Delete a single recipient and add its email address to the domain's blocklist. The recipient is soft-deleted: it no longer appears in Get recipients, but Get a single recipient still returns it with `deleted_at` set. |
| `recipients.get` | `mailersend.api.recipients.get` | `read` | Retrieve the information of a single recipient and its domain. |
| `recipients.list` | `mailersend.api.recipients.list` | `read` | Retrieve the email addresses of recipients. |
| `scheduledMessages.delete` | `mailersend.api.scheduledMessages.delete` | `destructive` | Delete a scheduled message. Answers 204 with no body. |
| `scheduledMessages.get` | `mailersend.api.scheduledMessages.get` | `read` | Get information about a specific scheduled message, like its subject, creation date, sending date and domain. |
| `scheduledMessages.list` | `mailersend.api.scheduledMessages.list` | `read` | Get information on scheduled messages, such as subject, time of creation, and time of sending. |
| `senderIdentities.create` | `mailersend.api.senderIdentities.create` | `destructive` | Add a new sender identity from which you can send emails without having to verify a domain. |
| `senderIdentities.delete` | `mailersend.api.senderIdentities.delete` | `destructive` | Delete a sender identity. Answers 204 with no body. |
| `senderIdentities.deleteByEmail` | `mailersend.api.senderIdentities.deleteByEmail` | `destructive` | Delete a sender identity by email. Answers 202 with no body. |
| `senderIdentities.get` | `mailersend.api.senderIdentities.get` | `read` | Retrieve a single sender identity. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more. |
| `senderIdentities.getByEmail` | `mailersend.api.senderIdentities.getByEmail` | `read` | Retrieve a single sender identity by email. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more. |
| `senderIdentities.list` | `mailersend.api.senderIdentities.list` | `read` | Retrieve information about sender identities. |
| `senderIdentities.resendVerification` | `mailersend.api.senderIdentities.resendVerification` | `destructive` | Resend the verification email for a sender identity. Returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more. |
| `senderIdentities.update` | `mailersend.api.senderIdentities.update` | `destructive` | Update the information of an existing sender identity. Takes `name`, `reply_to_email`, `reply_to_name`, `add_note`, `personal_note` in the body; returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more. |
| `senderIdentities.updateByEmail` | `mailersend.api.senderIdentities.updateByEmail` | `destructive` | Update the information of an existing sender identity by email. Takes `name`, `reply_to_email`, `reply_to_name`, `add_note`, `personal_note` in the body; returns the record: `id`, `email`, `name`, `reply_to_email`, `reply_to_name`, `is_verified` and more. |
| `sms.send` | `mailersend.api.sms.send` | `destructive` | This endpoint allows you to send an asynchronous SMS. It returns the status of the SMS sent with a `X-SMS-Message-Id` that can be used to continuously query for the status using the SMS API. Send an SMS. |
| `smsActivity.list` | `mailersend.api.smsActivity.list` | `read` | With this endpoint, you can retrieve every single data point of the activity that happened for a specific phone number. Get a list of activities. |
| `smsInboundRoutes.create` | `mailersend.api.smsInboundRoutes.create` | `destructive` | Add a new SMS inbound route to a domain. Requires `sms_number_id`, `name`, `forward_url` in the body; returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at`. |
| `smsInboundRoutes.delete` | `mailersend.api.smsInboundRoutes.delete` | `destructive` | Delete an SMS inbound route. Answers 204 with no body. |
| `smsInboundRoutes.get` | `mailersend.api.smsInboundRoutes.get` | `read` | Retrieve a single SMS inbound route. Returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at` and more. |
| `smsInboundRoutes.list` | `mailersend.api.smsInboundRoutes.list` | `read` | Retrieve information about multiple SMS inbound routes. |
| `smsInboundRoutes.update` | `mailersend.api.smsInboundRoutes.update` | `destructive` | Update the information of an existing inbound route. Takes `sms_number_id`, `name`, `forward_url`, `filter`, `enabled` in the body; returns the record: `id`, `name`, `filter`, `forward_url`, `enabled`, `created_at`. |
| `smsMessages.get` | `mailersend.api.smsMessages.get` | `read` | With this endpoint, you can get every single activity data point that happened to a specific SMS message. Get a list of activities for the SMS message specified. |
| `smsMessages.list` | `mailersend.api.smsMessages.list` | `read` | Get a list of SMS messages information. Returns a list of items (`id`, `from`, `to`, `text`, `paused`, `created_at`) with `links` and `meta` for paging. |
| `smsNumbers.delete` | `mailersend.api.smsNumbers.delete` | `destructive` | Delete an SMS phone number. Answers 204 with no body. |
| `smsNumbers.get` | `mailersend.api.smsNumbers.get` | `read` | Get information about a specific SMS phone number. |
| `smsNumbers.list` | `mailersend.api.smsNumbers.list` | `read` | Get a list of SMS phone numbers information. Returns a list of items (`id`, `telephone_number`, `paused`, `created_at`) with `links` and `meta` for paging. |
| `smsNumbers.update` | `mailersend.api.smsNumbers.update` | `destructive` | Update a specific SMS phone number. Returns the record: `id`, `telephone_number`, `paused`, `created_at`. `paused: false` resumes sending from the number, and `paused: true` holds every SMS it would send. |
| `smsRecipients.get` | `mailersend.api.smsRecipients.get` | `read` | Get information about a specific SMS recipient. |
| `smsRecipients.list` | `mailersend.api.smsRecipients.list` | `read` | Get a list of SMS recipients information. Returns a list of items (`id`, `number`, `status`, `opted_out_at`, `opt_out_source`, `created_at`) with `links` and `meta` for paging. |
| `smsRecipients.update` | `mailersend.api.smsRecipients.update` | `destructive` | Update a specific SMS recipient. Returns the record: `id`, `number`, `status`, `opted_out_at`, `opt_out_source`, `created_at`. `status: active` lets SMS reach a recipient who opted out again, as removing an unsubscribe does for email. |
| `smsWebhooks.create` | `mailersend.api.smsWebhooks.create` | `destructive` | Create a SMS webhook. Requires `url`, `name`, `events`, `sms_number_id` in the body; returns the record: `id`, `url`, `events`, `name`, `enabled`, `created_at` and more. |
| `smsWebhooks.delete` | `mailersend.api.smsWebhooks.delete` | `destructive` | Delete a SMS webhook. Answers 204 with no body. |
| `smsWebhooks.get` | `mailersend.api.smsWebhooks.get` | `read` | Retrieve information about a single SMS webhook. |
| `smsWebhooks.list` | `mailersend.api.smsWebhooks.list` | `read` | Retrieve information about SMS webhooks. |
| `smsWebhooks.update` | `mailersend.api.smsWebhooks.update` | `destructive` | Update a SMS webhook. Takes `url`, `name`, `events`, `enabled` in the body; returns the record: `id`, `url`, `events`, `name`, `enabled`, `created_at` and more. |
| `smtpUsers.create` | `mailersend.api.smtpUsers.create` | `destructive` | Add a SMTP user to your domain. Requires `name` in the body; returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more. |
| `smtpUsers.delete` | `mailersend.api.smtpUsers.delete` | `destructive` | Remove SMTP user. Answers 204 with no body. |
| `smtpUsers.get` | `mailersend.api.smtpUsers.get` | `read` | Retrieve a single account SMTP user. Returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more. |
| `smtpUsers.list` | `mailersend.api.smtpUsers.list` | `read` | Retrieve information about account SMTP users. |
| `smtpUsers.update` | `mailersend.api.smtpUsers.update` | `destructive` | Update the information of an existing SMTP user. Takes `name`, `enabled` in the body; returns the record: `id`, `name`, `username`, `enabled`, `accessed_at`, `server` and more. |
| `suppressions.blocklist.add` | `mailersend.api.suppressions.blocklist.add` | `destructive` | Add a recipient to a blocklist. Takes `domain_id`, `recipients`, `patterns` in the body; returns a list of items (`id`, `type`, `pattern`, `created_at`, `updated_at`). |
| `suppressions.blocklist.deleteAll` | `mailersend.api.suppressions.blocklist.deleteAll` | `destructive` | Delete every entry in the blocklist (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list. |
| `suppressions.blocklist.deleteMany` | `mailersend.api.suppressions.blocklist.deleteMany` | `destructive` | Delete blocklist entries by id from the blocklist (the account's, or one domain's with `domain_id`). suppressions.blocklist.add puts an entry back. |
| `suppressions.blocklist.list` | `mailersend.api.suppressions.blocklist.list` | `read` | List the recipients on the blocklist. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it. |
| `suppressions.hardBounces.add` | `mailersend.api.suppressions.hardBounces.add` | `destructive` | Add a hard bounce for one or more recipients. |
| `suppressions.hardBounces.deleteAll` | `mailersend.api.suppressions.hardBounces.deleteAll` | `destructive` | Delete every entry in the hard bounce list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list. |
| `suppressions.hardBounces.deleteMany` | `mailersend.api.suppressions.hardBounces.deleteMany` | `destructive` | Delete hard bounces by id from the hard bounce list (the account's, or one domain's with `domain_id`). suppressions.hardBounces.add puts an entry back. |
| `suppressions.hardBounces.list` | `mailersend.api.suppressions.hardBounces.list` | `read` | List the hard-bounced recipients. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it. |
| `suppressions.onHoldList.deleteAll` | `mailersend.api.suppressions.onHoldList.deleteAll` | `destructive` | Delete every entry in the on-hold list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list. |
| `suppressions.onHoldList.deleteMany` | `mailersend.api.suppressions.onHoldList.deleteMany` | `destructive` | Delete on-hold recipients by id from the on-hold list (the account's, or one domain's with `domain_id`). |
| `suppressions.onHoldList.list` | `mailersend.api.suppressions.onHoldList.list` | `read` | List the recipients on hold. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it. |
| `suppressions.spamComplaints.add` | `mailersend.api.suppressions.spamComplaints.add` | `destructive` | Add a spam complaint for one or more recipients. |
| `suppressions.spamComplaints.deleteAll` | `mailersend.api.suppressions.spamComplaints.deleteAll` | `destructive` | Delete every entry in the spam complaint list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list. |
| `suppressions.spamComplaints.deleteMany` | `mailersend.api.suppressions.spamComplaints.deleteMany` | `destructive` | Delete spam complaints by id from the spam complaint list (the account's, or one domain's with `domain_id`). suppressions.spamComplaints.add puts an entry back. |
| `suppressions.spamComplaints.list` | `mailersend.api.suppressions.spamComplaints.list` | `read` | List the recipients who made a spam complaint. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it. |
| `suppressions.unsubscribes.add` | `mailersend.api.suppressions.unsubscribes.add` | `destructive` | Set one or more recipients as unsubscribed. |
| `suppressions.unsubscribes.deleteAll` | `mailersend.api.suppressions.unsubscribes.deleteAll` | `destructive` | Delete every entry in the unsubscribe list (the account's, or one domain's with `domain_id`). MailerSend then sends to those recipients again, and nothing restores the list. |
| `suppressions.unsubscribes.deleteMany` | `mailersend.api.suppressions.unsubscribes.deleteMany` | `destructive` | Delete unsubscribes by id from the unsubscribe list (the account's, or one domain's with `domain_id`). suppressions.unsubscribes.add puts an entry back. |
| `suppressions.unsubscribes.list` | `mailersend.api.suppressions.unsubscribes.list` | `read` | List the unsubscribed recipients. Pass `domain_id` for one domain's list, or leave it out for the account's; `page` and `limit` page through it. |
| `templates.create` | `mailersend.api.templates.create` | `write` | Create a new template. Requires `html`, `text` in the body; returns the record: `id`, `name`, `description`, `type`, `image_path`, `variables` and more. |
| `templates.delete` | `mailersend.api.templates.delete` | `destructive` | Delete a template. Answers 200 with no body. |
| `templates.get` | `mailersend.api.templates.get` | `read` | Retrieve the information of a single template, its category, domain, and stats. |
| `templates.list` | `mailersend.api.templates.list` | `read` | Retrieve the account templates. Returns a list of items (`id`, `name`, `description`, `type`, `image_path`, `variables` and more) with `links` and `meta` for paging. |
| `templates.update` | `mailersend.api.templates.update` | `destructive` | Update an existing template using this `PUT` request. Only templates created via API (`origin=api`) can be updated — templates created in the MailerSend app return `404`. |
| `tokens.create` | `mailersend.api.tokens.create` | `destructive` | Create an API token. Requires `name`, `scopes` in the body; returns the record: `id`, `accessToken`, `name`, `created_at`, `scopes`, `has_full` and more. |
| `tokens.delete` | `mailersend.api.tokens.delete` | `destructive` | Delete an API token. Answers 200 with no body. |
| `tokens.get` | `mailersend.api.tokens.get` | `read` | View API token. Returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`. |
| `tokens.list` | `mailersend.api.tokens.list` | `read` | List API token. Returns a list of items (`id`, `name`, `status`, `created_at`, `scopes`, `domain`) with `links` and `meta` for paging. |
| `tokens.rename` | `mailersend.api.tokens.rename` | `write` | Change an API token's name. Requires `name` in the body; returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`. Pausing or resuming the token is tokens.updateStatus. |
| `tokens.updateStatus` | `mailersend.api.tokens.updateStatus` | `destructive` | Update an API token. Takes `name`, `status` in the body; returns the record: `id`, `name`, `status`, `created_at`, `scopes`, `domain`. |
| `users.create` | `mailersend.api.users.create` | `destructive` | Add a new user to your account. |
| `users.delete` | `mailersend.api.users.delete` | `destructive` | Delete a user from account. Answers 204 with no body. |
| `users.get` | `mailersend.api.users.get` | `read` | Retrieve a single account user. Returns the record: `id`, `avatar`, `email`, `last_name`, `name`, `2fa` and more. |
| `users.list` | `mailersend.api.users.list` | `read` | Retrieve information about account users. |
| `users.update` | `mailersend.api.users.update` | `destructive` | Update the information of an existing account user. Requires `role` in the body; returns `id`, `avatar`, `email`, `last_name`, `name`, `2fa` and more. |
| `webhooks.create` | `mailersend.api.webhooks.create` | `destructive` | Create a webhook. Requires `url`, `name`, `events`, `domain_id` in the body; returns the record: `id`, `url`, `events`, `name`, `version`, `enabled` and more. |
| `webhooks.delete` | `mailersend.api.webhooks.delete` | `destructive` | Delete a webhook. Answers 204 with no body. |
| `webhooks.get` | `mailersend.api.webhooks.get` | `read` | Retrieve information about a single webhook. |
| `webhooks.list` | `mailersend.api.webhooks.list` | `read` | Retrieve information about webhooks. |
| `webhooks.update` | `mailersend.api.webhooks.update` | `destructive` | Update a webhook. Takes `url`, `name`, `events`, `enabled`, `version` in the body; returns the record: `id`, `url`, `events`, `name`, `version`, `enabled` and more. |
| `whatsapp.getInboundMessage` | `mailersend.api.whatsapp.getInboundMessage` | `read` | Get a single inbound message. Returns the record: `id`, `whatsapp_account_id`, `from`, `to`, `type`, `received_at` and more. |
| `whatsapp.getItem` | `mailersend.api.whatsapp.getItem` | `read` | Get a single item, together with its recipient and every status it moved through. |
| `whatsapp.getMessage` | `mailersend.api.whatsapp.getMessage` | `read` | Get a single WhatsApp message, together with the delivery to each of its recipients. |
| `whatsapp.getRecipient` | `mailersend.api.whatsapp.getRecipient` | `read` | Get information about a specific WhatsApp recipient, together with their latest deliveries. |
| `whatsapp.getTemplate` | `mailersend.api.whatsapp.getTemplate` | `read` | Get a single WhatsApp template. Returns the record: `id`, `whatsapp_account_id`, `name`, `readable_name`, `category`, `language` and more. |
| `whatsapp.listActivities` | `mailersend.api.whatsapp.listActivities` | `read` | Get a list of the status events of your WhatsApp messages. Activities are returned newest first. To get the activity of one item in status order (`queued`, `sent`, `delivered`, `read`, `failed`), use `GET` /v1/whatsapp/items/\\{item_id\\}. |
| `whatsapp.listInboundMessages` | `mailersend.api.whatsapp.listInboundMessages` | `read` | Get a list of the WhatsApp messages received by your phone numbers. Inbound messages are returned newest first. |
| `whatsapp.listItems` | `mailersend.api.whatsapp.listItems` | `read` | Get a list of the deliveries of your WhatsApp messages. Items are returned newest first. |
| `whatsapp.listMessages` | `mailersend.api.whatsapp.listMessages` | `read` | Get a list of the WhatsApp messages sent from your account. Messages are returned newest first. The list does not include `items`; use `GET` /v1/whatsapp/messages/\\{message_id\\} or `GET` /v1/whatsapp/items for the delivery to each recipient. |
| `whatsapp.listRecipients` | `mailersend.api.whatsapp.listRecipients` | `read` | Get a list of WhatsApp recipients. Recipients are returned newest first. |
| `whatsapp.listTemplates` | `mailersend.api.whatsapp.listTemplates` | `read` | Get a list of your WhatsApp templates. Templates are returned newest first. Templates of a deleted sender are not listed. |
| `whatsapp.send` | `mailersend.api.whatsapp.send` | `destructive` | This endpoint sends an asynchronous WhatsApp message to up to 10 recipients. It returns the ID of the created message in the response body and in the `X-Message-Id` header. Send a WhatsApp message. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 32 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailersend

## License

Apache-2.0
