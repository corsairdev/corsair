# @corsair-dev/zerobounce

ZeroBounce plugin for Corsair: validate email addresses one at a time or in batches of up to 100, run bulk validation, AI scoring, email finder and domain search files, check activity data, find a person's email or a company's address format, sample lists with the List Evaluator, manage allow and block rules, and run inbox placement tests.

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
| `inboxTests.list` | `zerobounce.api.inboxTests.list` | `read` | List Inbox Placement Tests, newest first, filtered by status or creation date. Pages with page and page_size (up to 100); next is set while more pages remain. |
| `inboxTests.listProviders` | `zerobounce.api.inboxTests.listProviders` | `read` | List the mailbox providers and gateways (such as Mimecast and Proofpoint) an Inbox Placement Test can use, with their seed ids. |
| `inboxTests.listTypes` | `zerobounce.api.inboxTests.listTypes` | `read` | List the Inbox Placement Test types (1 Email, 2 Unique ID, 3 Auto Alias), which one is the default, the extra fields each needs and how to send for it. |
| `listEvaluator.evaluate` | `zerobounce.api.listEvaluator.evaluate` | `destructive` | Upload a list of at least 100 email addresses for ZeroBounce’s free List Evaluator, which checks a sample and estimates the share of invalid, catch-all and risky addresses. Free, but it hands the whole list to ZeroBounce. Poll the result with listEvaluator.get. |
| `listEvaluator.get` | `zerobounce.api.listEvaluator.get` | `read` | Get a List Evaluator result: status (processing or finished), progress, and the estimated invalid, catch-all, activity-data and total risky percentages, plus whether abuse, do-not-mail or spam-trap addresses turned up. |
| `listEvaluator.sendForValidation` | `zerobounce.api.listEvaluator.sendForValidation` | `destructive` | Send an evaluated list on for full bulk validation. Spends one credit per address. Returns a new file_id to follow with validationFiles.getStatus and validationFiles.download. |
| `scoring.score` | `zerobounce.api.scoring.score` | `read` | Get ZeroBounce’s AI quality score for one email address, a number where higher means a better address to mail. Spends one credit. |
| `scoringFiles.delete` | `zerobounce.api.scoringFiles.delete` | `destructive` | Delete a finished bulk AI scoring file and its results. This cannot be undone; only a Complete file can be deleted. |
| `scoringFiles.download` | `zerobounce.api.scoringFiles.download` | `read` | Download the results CSV of a finished bulk AI scoring file, with a score per address. The CSV comes back as text. |
| `scoringFiles.getStatus` | `zerobounce.api.scoringFiles.getStatus` | `read` | Get a bulk AI scoring file’s progress: file_status and complete_percentage. |
| `scoringFiles.send` | `zerobounce.api.scoringFiles.send` | `destructive` | Upload a CSV or TXT list of email addresses for bulk AI scoring. Spends one credit per address scored. Returns a file_id to poll with scoringFiles.getStatus and fetch with scoringFiles.download. |
| `validation.validate` | `zerobounce.api.validation.validate` | `read` | Validate one email address in real time: status (valid, invalid, catch-all, unknown, spamtrap, abuse, do_not_mail), sub-status, typo suggestion, MX record, SMTP provider, free-mail flag and, with ip_address, the sign-up location. Spends one credit, none for an unknown result; sandbox addresses such as valid@example.com are free. Takes 1 to 30 seconds, up to 60 with a longer timeout. |
| `validation.validateBatch` | `zerobounce.api.validation.validateBatch` | `read` | Validate up to 100 email addresses in one call, each with an optional sign-up IP. Answers one result per address plus a list of addresses that could not be checked. One credit per address, none for unknown results. Can take up to 70 seconds; ZeroBounce allows 30 batches a minute before blocking the key for 10 minutes. |
| `validationFiles.delete` | `zerobounce.api.validationFiles.delete` | `destructive` | Delete a finished bulk validation file and its results from ZeroBounce. This cannot be undone; only a Complete file can be deleted. |
| `validationFiles.download` | `zerobounce.api.validationFiles.download` | `read` | Download the results CSV of a finished bulk validation file, optionally with activity-data columns or only the first or second pass. The CSV comes back as text. |
| `validationFiles.getStatus` | `zerobounce.api.validationFiles.getStatus` | `read` | Get a bulk validation file’s progress: file_status (such as Queued, Processing or Complete), complete_percentage and, when a catch-all second pass ran, its status. |
| `validationFiles.send` | `zerobounce.api.validationFiles.send` | `destructive` | Upload a CSV or TXT list of email addresses for bulk validation. Spends one credit per address (none for unknowns) once processing starts. Returns a file_id to poll with validationFiles.getStatus and fetch with validationFiles.download. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zerobounce

## License

Apache-2.0
