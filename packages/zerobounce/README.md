# @corsair-dev/zerobounce

ZeroBounce plugin for Corsair: validate email addresses one at a time or in batches of up to 100, run bulk validation, AI scoring, email finder and domain search files, check activity data, find a person's email or a company's address format, sample lists with the List Evaluator, manage allow and block rules, run inbox placement tests, run bulk jobs on files in Amazon S3 or SFTP, and manage ZeroBounce ONE Warmup (sending accounts, engagement, seeds, statistics, signed webhooks).

## Install

```bash
pnpm add @corsair-dev/zerobounce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `zerobounce.api.account.getCredits` | `read` | Get the number of validation credits left on the account. Free. |
| `account.getUsage` | `zerobounce.api.account.getUsage` | `read` | Count the API validations between two dates (YYYY-MM-DD), split by status and by every sub-status (sub_status_disposable, sub_status_greylisted and so on). Free. |
| `activity.get` | `zerobounce.api.activity.get` | `read` | Check whether ZeroBounce has seen an email address active recently: found, how many days ago (30, 60, 90, 180, 365 or 365+) and when it was first seen. |
| `domainSearch.search` | `zerobounce.api.domainSearch.search` | `read` | Find the email address format a company uses (first.last, flast and so on) from its domain or company name, with a confidence and the other formats seen there. A hit spends 20 credits or one query; a miss spends nothing. |
| `domainSearchFiles.delete` | `zerobounce.api.domainSearchFiles.delete` | `destructive` | Delete a finished bulk Domain Search file and its results. This cannot be undone; only a Complete file can be deleted. |
| `domainSearchFiles.download` | `zerobounce.api.domainSearchFiles.download` | `read` | Download the results CSV of a finished bulk Domain Search file, with the format found for each domain. The CSV comes back as text. |
| `domainSearchFiles.getStatus` | `zerobounce.api.domainSearchFiles.getStatus` | `read` | Get a bulk Domain Search file’s progress: file_status and complete_percentage. |
| `domainSearchFiles.send` | `zerobounce.api.domainSearchFiles.send` | `destructive` | Upload a CSV or TXT list of domains to find each one’s email format in bulk. Each format found spends 20 credits or one query. |
| `emailFinder.find` | `zerobounce.api.emailFinder.find` | `read` | Find a person’s email address from their first name (plus optional middle and last name) and their company’s domain or name. Answers the address and a confidence (high, medium, low), or a failure_reason when nothing was found. A hit spends 20 credits or one Email Finder query; a miss spends nothing. |
| `emailFinderFiles.delete` | `zerobounce.api.emailFinderFiles.delete` | `destructive` | Delete a finished bulk Email Finder file and its results. This cannot be undone; only a Complete file can be deleted. |
| `emailFinderFiles.download` | `zerobounce.api.emailFinderFiles.download` | `read` | Download the results CSV of a finished bulk Email Finder file, with the address found for each row. The CSV comes back as text. |
| `emailFinderFiles.getStatus` | `zerobounce.api.emailFinderFiles.getStatus` | `read` | Get a bulk Email Finder file’s progress: file_status and complete_percentage. |
| `emailFinderFiles.send` | `zerobounce.api.emailFinderFiles.send` | `destructive` | Upload a CSV or TXT file of people (a domain column plus a first-name or full-name column) to find their email addresses in bulk. Each address found spends 20 credits or one Email Finder query. |
| `filters.add` | `zerobounce.api.filters.add` | `write` | Add an allow or block rule for an email, domain, MX host or TLD, or flip an existing rule by sending the same target and value with the other rule. Matching addresses then validate as valid/allowed or do_not_mail/blocked, still at one credit each. Takes up to a minute to apply. |
| `filters.delete` | `zerobounce.api.filters.delete` | `write` | Delete an allow or block rule. Give the same rule, target and value it was added with. Answers success: false when there was no such rule. |
| `filters.list` | `zerobounce.api.filters.list` | `read` | List the account’s allow and block rules: each rule (allow or block), what it matches (email, domain, mx or tld) and the value. |
| `inboxTests.create` | `zerobounce.api.inboxTests.create` | `destructive` | Create an Inbox Placement Test and get the seed addresses to send your email to; ZeroBounce then reports whether each seed got it in the inbox, spam or elsewhere. Uses one inbox test credit. Type 3 (Auto Alias, the default) needs no extra fields; type 1 needs senderEmail. |
| `inboxTests.delete` | `zerobounce.api.inboxTests.delete` | `destructive` | Delete a finished Inbox Placement Test and its results. A running test cannot be deleted. This cannot be undone. |
| `inboxTests.get` | `zerobounce.api.inboxTests.get` | `read` | Get an Inbox Placement Test: status (running or finished), inbox, spam, other, not-delivered and pending counts, percentages, and per-seed results. |
| `inboxTests.getWebhook` | `zerobounce.api.inboxTests.getWebhook` | `read` | Get the URL ZeroBounce posts finished Inbox Placement Tests to (unsigned JSON, one URL per API key); empty when none is set. |
| `inboxTests.list` | `zerobounce.api.inboxTests.list` | `read` | List Inbox Placement Tests, newest first, filtered by status or creation date. Pages with page and page_size (up to 100); next is set while more pages remain. |
| `inboxTests.listProviders` | `zerobounce.api.inboxTests.listProviders` | `read` | List the mailbox providers and gateways (such as Mimecast and Proofpoint) an Inbox Placement Test can use, with their seed ids. |
| `inboxTests.listTypes` | `zerobounce.api.inboxTests.listTypes` | `read` | List the Inbox Placement Test types (1 Email, 2 Unique ID, 3 Auto Alias), which one is the default, the extra fields each needs and how to send for it. |
| `inboxTests.setWebhook` | `zerobounce.api.inboxTests.setWebhook` | `write` | Set the URL ZeroBounce posts each finished Inbox Placement Test to. It replaces the current one; the API cannot clear it. |
| `listEvaluator.evaluate` | `zerobounce.api.listEvaluator.evaluate` | `destructive` | Upload a list of at least 100 email addresses for ZeroBounce’s free List Evaluator, which checks a sample and estimates the share of invalid, catch-all and risky addresses. Free, but it hands the whole list to ZeroBounce. Poll the result with listEvaluator.get. |
| `listEvaluator.get` | `zerobounce.api.listEvaluator.get` | `read` | Get a List Evaluator result: status (processing or finished), progress, and the estimated invalid, catch-all, activity-data and total risky percentages, plus whether abuse, do-not-mail or spam-trap addresses turned up. |
| `listEvaluator.sendForValidation` | `zerobounce.api.listEvaluator.sendForValidation` | `destructive` | Send an evaluated list on for full bulk validation. Spends one credit per address. Returns a new file_id to follow with validationFiles.getStatus and validationFiles.download. |
| `s3Files.export` | `zerobounce.api.s3Files.export` | `write` | Write the results of a finished validation or scoring file to the saved S3 bucket, or to export_bucket. Free. |
| `s3Files.findEmails` | `zerobounce.api.s3Files.findEmails` | `destructive` | Start a bulk Email Finder job on a CSV file in the saved S3 bucket. Each address found spends 20 credits or one query; ZeroBounce calls return_url when it finishes. |
| `s3Files.list` | `zerobounce.api.s3Files.list` | `read` | List the files in the Amazon S3 bucket saved in ZeroBounce (or another bucket), optionally filtered by name: full path, size and last change. Needs S3 credentials saved in the ZeroBounce dashboard first. Free. |
| `s3Files.score` | `zerobounce.api.s3Files.score` | `destructive` | Start bulk AI scoring of a CSV file in the saved S3 bucket. One credit per address; ZeroBounce calls return_url when it finishes. |
| `s3Files.searchDomains` | `zerobounce.api.s3Files.searchDomains` | `destructive` | Start a bulk Domain Search job on a CSV file of domains in the saved S3 bucket. Each format found spends 20 credits or one query; ZeroBounce calls return_url when it finishes. |
| `s3Files.validate` | `zerobounce.api.s3Files.validate` | `destructive` | Start bulk validation of a CSV file in the saved S3 bucket. One credit per address (none for unknowns); ZeroBounce calls return_url when it finishes. Needs S3 credentials saved in the ZeroBounce dashboard. |
| `scoring.score` | `zerobounce.api.scoring.score` | `read` | Get ZeroBounce’s AI quality score for one email address, a number where higher means a better address to mail. Spends one credit. |
| `scoringFiles.delete` | `zerobounce.api.scoringFiles.delete` | `destructive` | Delete a finished bulk AI scoring file and its results. This cannot be undone; only a Complete file can be deleted. |
| `scoringFiles.download` | `zerobounce.api.scoringFiles.download` | `read` | Download the results CSV of a finished bulk AI scoring file, with a score per address. The CSV comes back as text. |
| `scoringFiles.getStatus` | `zerobounce.api.scoringFiles.getStatus` | `read` | Get a bulk AI scoring file’s progress: file_status and complete_percentage. |
| `scoringFiles.send` | `zerobounce.api.scoringFiles.send` | `destructive` | Upload a CSV or TXT list of email addresses for bulk AI scoring. Spends one credit per address scored. Returns a file_id to poll with scoringFiles.getStatus and fetch with scoringFiles.download. |
| `sftpFiles.export` | `zerobounce.api.sftpFiles.export` | `write` | Write the results of a finished validation or scoring file to the saved SFTP server, or to export_path. Free. |
| `sftpFiles.findEmails` | `zerobounce.api.sftpFiles.findEmails` | `destructive` | Start a bulk Email Finder job on a CSV file on the saved SFTP server. Each address found spends 20 credits or one query. |
| `sftpFiles.score` | `zerobounce.api.sftpFiles.score` | `destructive` | Start bulk AI scoring of a CSV file on the saved SFTP server. One credit per address; ZeroBounce calls return_url when it finishes. |
| `sftpFiles.searchDomains` | `zerobounce.api.sftpFiles.searchDomains` | `destructive` | Start a bulk Domain Search job on a CSV file of domains on the saved SFTP server. Each format found spends 20 credits or one query. |
| `sftpFiles.validate` | `zerobounce.api.sftpFiles.validate` | `destructive` | Start bulk validation of a CSV file on the SFTP server saved in ZeroBounce (file name only; the folder comes from the settings). One credit per address; ZeroBounce calls return_url when it finishes. |
| `validation.validate` | `zerobounce.api.validation.validate` | `read` | Validate one email address in real time: status (valid, invalid, catch-all, unknown, spamtrap, abuse, do_not_mail), sub-status, typo suggestion, MX record, SMTP provider, free-mail flag and, with ip_address, the sign-up location. Spends one credit, none for an unknown result; sandbox addresses such as valid@example.com are free. Takes 1 to 30 seconds, up to 60 with a longer timeout. |
| `validation.validateBatch` | `zerobounce.api.validation.validateBatch` | `read` | Validate up to 100 email addresses in one call, each with an optional sign-up IP. Answers one result per address plus a list of addresses that could not be checked. One credit per address, none for unknown results. Takes up to its timeout (10 to 120 seconds); ZeroBounce allows 30 batches a minute before blocking the key for 10 minutes. |
| `validationFiles.delete` | `zerobounce.api.validationFiles.delete` | `destructive` | Delete a finished bulk validation file and its results from ZeroBounce. This cannot be undone; only a Complete file can be deleted. |
| `validationFiles.download` | `zerobounce.api.validationFiles.download` | `read` | Download the results CSV of a finished bulk validation file, optionally with activity-data columns or only the first or second pass. The CSV comes back as text. |
| `validationFiles.getStatus` | `zerobounce.api.validationFiles.getStatus` | `read` | Get a bulk validation file’s progress: file_status (such as Queued, Processing or Complete), complete_percentage and, when a catch-all second pass ran, its status. |
| `validationFiles.send` | `zerobounce.api.validationFiles.send` | `destructive` | Upload a CSV or TXT list of email addresses for bulk validation. Spends one credit per address (none for unknowns) once processing starts. Returns a file_id to poll with validationFiles.getStatus and fetch with validationFiles.download. |
| `warmupAccounts.add` | `zerobounce.api.warmupAccounts.add` | `destructive` | Register an address for warmup. self_managed needs an engagement rule (0-4); zb_managed has ZeroBounce write and pace the mail from email_content and managed_sending. Warmup mail then goes out from the address. 409 if it is already registered (unless ignore_conflict). |
| `warmupAccounts.changeFromAddress` | `zerobounce.api.warmupAccounts.changeFromAddress` | `write` | Move a Warmup account to a new from address, keeping its history. |
| `warmupAccounts.checkDmarc` | `zerobounce.api.warmupAccounts.checkDmarc` | `read` | Check SPF, DKIM (with an optional selector) and DMARC for the domain of a from address. |
| `warmupAccounts.delete` | `zerobounce.api.warmupAccounts.delete` | `destructive` | Remove an address from Warmup. Its warmup history goes with it; this cannot be undone. |
| `warmupAccounts.get` | `zerobounce.api.warmupAccounts.get` | `read` | Get one Warmup sending account by its from address. Needs the Warmup API key. |
| `warmupAccounts.list` | `zerobounce.api.warmupAccounts.list` | `read` | List the team’s Warmup sending accounts with their status and engagement rule. Needs the Warmup API key (ZeroBounce ONE). |
| `warmupAccounts.listFromAddresses` | `zerobounce.api.warmupAccounts.listFromAddresses` | `read` | List the team’s Warmup from addresses, optionally filtered, with offset and limit (default 100). |
| `warmupAccounts.testSmtp` | `zerobounce.api.warmupAccounts.testSmtp` | `destructive` | Send one test email through an SMTP server (host, port, user name, password) to check the settings before warmup. The password goes to ZeroBounce only and is never logged. |
| `warmupAccounts.update` | `zerobounce.api.warmupAccounts.update` | `write` | Change a Warmup account’s engagement rule or status (4 pauses it, 5 disables it), and whether it turns itself back on. |
| `warmupEngagement.createCustom` | `zerobounce.api.warmupEngagement.createCustom` | `write` | Create a custom engagement rule for a from address: reply, important and click percentages. Starts a 7-day cooldown; 409 if one exists. |
| `warmupEngagement.deleteCustom` | `zerobounce.api.warmupEngagement.deleteCustom` | `write` | Delete a from address’s custom engagement rule and fall back to a standard one (1-4). |
| `warmupEngagement.getCustom` | `zerobounce.api.warmupEngagement.getCustom` | `read` | Get a from address’s custom engagement rule and whether it can be changed yet (seconds left in the 7-day cooldown). |
| `warmupEngagement.listRules` | `zerobounce.api.warmupEngagement.listRules` | `read` | List the Warmup engagement rules: -1 Custom, 0 Default, 1 Slow Pace, 2 Repair, 3 Boost, 4 Protect, each with a description. |
| `warmupEngagement.setRule` | `zerobounce.api.warmupEngagement.setRule` | `write` | Set the engagement rule (0-4) of a Warmup from address. |
| `warmupEngagement.updateCustom` | `zerobounce.api.warmupEngagement.updateCustom` | `write` | Change a from address’s custom engagement rule. Answers 429 during the 7-day cooldown. |
| `warmupSeeds.count` | `zerobounce.api.warmupSeeds.count` | `read` | Count the Warmup seed addresses ZeroBounce currently sends warmup mail to. |
| `warmupSeeds.download` | `zerobounce.api.warmupSeeds.download` | `read` | Download the Warmup seed list as CSV (seed, provider). |
| `warmupSeeds.list` | `zerobounce.api.warmupSeeds.list` | `read` | List the Warmup seed addresses and their providers. |
| `warmupStats.detailed` | `zerobounce.api.warmupStats.detailed` | `read` | Get detailed Warmup statistics for a from address. |
| `warmupStats.download` | `zerobounce.api.warmupStats.download` | `read` | Download a from address’s Warmup statistics as CSV. |
| `warmupStats.emailsPerDay` | `zerobounce.api.warmupStats.emailsPerDay` | `read` | Get the team’s daily Warmup allowance: total and remaining emails. |
| `warmupStats.fromAddress` | `zerobounce.api.warmupStats.fromAddress` | `read` | Get the summary statistics of one Warmup from address. |
| `warmupStats.get` | `zerobounce.api.warmupStats.get` | `read` | Get Warmup statistics for a from address. |
| `warmupStats.perDay` | `zerobounce.api.warmupStats.perDay` | `read` | Get a from address’s Warmup statistics per day between two dates (YYYY-MM-DD). |
| `warmupStats.progressToday` | `zerobounce.api.warmupStats.progressToday` | `read` | Get today’s Warmup progress: emails processed and today’s maximum. |
| `warmupStats.sentToday` | `zerobounce.api.warmupStats.sentToday` | `read` | Get the number of Warmup emails sent today. |
| `warmupWebhooks.create` | `zerobounce.api.warmupWebhooks.create` | `write` | Register a Warmup webhook endpoint (HTTPS, port 443, a hostname). Answers the signing secret once: save it as webhook_signature so deliveries verify. ZeroBounce sends webhook.test about a minute later; a 2xx activates it. |
| `warmupWebhooks.delete` | `zerobounce.api.warmupWebhooks.delete` | `destructive` | Delete a Warmup webhook endpoint. Deliveries stop and its secret is gone; this cannot be undone. |
| `warmupWebhooks.endPreviousSecret` | `zerobounce.api.warmupWebhooks.endPreviousSecret` | `write` | End a Warmup webhook endpoint’s previous signing secret now, after a rotation. |
| `warmupWebhooks.get` | `zerobounce.api.warmupWebhooks.get` | `read` | Get one Warmup webhook endpoint: URL, status, events and interval. |
| `warmupWebhooks.list` | `zerobounce.api.warmupWebhooks.list` | `read` | List the team’s Warmup webhook endpoints (at most 5) with their status and events. |
| `warmupWebhooks.listDeliveries` | `zerobounce.api.warmupWebhooks.listDeliveries` | `read` | List recent deliveries to a Warmup webhook endpoint with their results. |
| `warmupWebhooks.listEventTypes` | `zerobounce.api.warmupWebhooks.listEventTypes` | `read` | List the Warmup webhook event types (seeds.updated, and webhook.test, which is always sent). |
| `warmupWebhooks.rotateSecret` | `zerobounce.api.warmupWebhooks.rotateSecret` | `write` | Rotate a Warmup webhook endpoint’s signing secret. The old one keeps working for 24 hours unless expire_previous_in_hours says otherwise (0 ends it now). |
| `warmupWebhooks.sendTest` | `zerobounce.api.warmupWebhooks.sendTest` | `write` | Send a webhook.test delivery to a Warmup webhook endpoint. |
| `warmupWebhooks.update` | `zerobounce.api.warmupWebhooks.update` | `write` | Change a Warmup webhook endpoint’s URL, events, interval or description, or pause and resume it. |

## Auth

Auth: API key. Warmup operations (`warmup*`) also need the separate Warmup API key of a ZeroBounce ONE subscription, stored as `warmup_api_key`.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zerobounce

## License

Apache-2.0
