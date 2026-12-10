# @corsair-dev/clearout

Verify emails, discover contacts, and manage Clearout bulk jobs.

## Install

```bash
pnpm add @corsair-dev/clearout
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `clearout.api.account.getCredits` | `read` | Retrieve the total remaining credit balance along with a categorized breakdown (subscription, pay-as-you-go, and bonus credits) for both individual and organization accounts. |
| `account.getLimits` | `clearout.api.account.getLimits` | `read` | Retrieve the account's active rate limits (Requests Per Minute) and parallel processing constraints for both real-time and bulk verification services. |
| `account.getPlans` | `clearout.api.account.getPlans` | `read` | Retrieve details about the account's active subscription plan and any associated add-ons, including pricing and upcoming billing renewal cycles |
| `companies.lookupByDomain` | `clearout.api.companies.lookupByDomain` | `read` | Retrieve company lead information from a domain name |
| `companies.suggestDomains` | `clearout.api.companies.suggestDomains` | `read` | Clearout's Autocomplete API is a free API that effectively identifies the corresponding website domains for a given company name, accompanied with the corporate logo and a confidence score |
| `domains.lookupMx` | `clearout.api.domains.lookupMx` | `read` | Convenience API to find and return the MX records for domain in higher priority order |
| `domains.lookupWhois` | `clearout.api.domains.lookupWhois` | `read` | Convenience API to find and return the Whois record for domain in JSON format |
| `emailFinder.find` | `clearout.api.emailFinder.find` | `read` | Instantly discover email address of any person giving their name and domain or company name A non-role match costs up to 4 credits. A role-based match costs 2 credits. With queue enabled, a 524 error may include body.additional_info.queue_id. Pass that ID as qid to emailFinder.getQueuedResult. |
| `emailFinder.getQueuedResult` | `clearout.api.emailFinder.getQueuedResult` | `read` | To know the email finder request status in queue |
| `emailVerifier.checkBusiness` | `clearout.api.emailVerifier.checkBusiness` | `read` | Verify email address belongs to business (a.k.a work) account |
| `emailVerifier.checkCatchAll` | `clearout.api.emailVerifier.checkCatchAll` | `read` | Verify email address for Catch-All, since certain servers accept all the emails for that domain and never bounces it back to the sender, those email addresses are flagged as catch-all emails |
| `emailVerifier.checkDisposable` | `clearout.api.emailVerifier.checkDisposable` | `read` | Verify email address for Disposable, generally these email addresses live for short period of time and used for account activation or confirmation emails for sites like forums, e-shopping etc. so it is highly recommended not to send email to disposable addresses |
| `emailVerifier.checkFree` | `clearout.api.emailVerifier.checkFree` | `read` | Verify email address for free mail service such as Gmail, Yahoo!, AOL, Mail.ru etc. In many cases, it is perfectly acceptable to send email to a user of a free email service. However, in certain contexts, businesses can receive better open/response rates when only sending to non-free / business email addresses |
| `emailVerifier.checkGibberish` | `clearout.api.emailVerifier.checkGibberish` | `read` | Verify email address for gibberish account, typically these addresses are not used by the genuine users, so its highly adviceable not to accept such email addresses |
| `emailVerifier.checkRole` | `clearout.api.emailVerifier.checkRole` | `read` | Verify email address for role account, typically these addresses are associated with a role or group (postmaster, support, sales, etc.) account instead of a person. In some instances, mailing to a role address can lead to a decreased open rate and is generally advised against while sending an email |
| `emailVerifier.verify` | `clearout.api.emailVerifier.verify` | `read` | Instant verification API can be seamlessly integrated into your signup or onboarding process with just a single request. Use this API to verify Email Address without going through queue If your account's default verification mode is Deep Verify, the email is deep verified only when you have an active webhook subscribed to the `email_verifier.instant.completed` event, otherwise it is verified with Highest Accuracy. A Deep Verify check can take longer than the request `timeout`, in that case the API responds with 524 and the result is delivered to your webhook once the check completes. A definitive verification costs 1 credit. |
| `finderLists.cancel` | `clearout.api.finderLists.cancel` | `destructive` | Cancel running bulk finder list |
| `finderLists.delete` | `clearout.api.finderLists.delete` | `destructive` | Remove your bulk finder contact list |
| `finderLists.download` | `clearout.api.finderLists.download` | `destructive` | Retrieve the signed download URL for the completed contact export. |
| `finderLists.getStatus` | `clearout.api.finderLists.getStatus` | `read` | To know the overall progress status of the bulk finder request |
| `finderLists.list` | `clearout.api.finderLists.list` | `read` | The Get Email Finder List endpoint allows you to retrieve your email finder bulk lists. It supports filtering results and utilizes cursor-based pagination for navigating through large sets of data |
| `finderLists.start` | `clearout.api.finderLists.start` | `destructive` | Upload a CSV queue of up to 100 contacts for email discovery. Up to 4 credits per match and 400 credits total. Clearout sends its bulk completion email. |
| `leads.lookupByEmail` | `clearout.api.leads.lookupByEmail` | `read` | Retrieve lead information from an email address Up to 4 credits per email and 2 credits per phone result. |
| `leads.lookupByProfile` | `clearout.api.leads.lookupByProfile` | `read` | Retrieve lead information from a LinkedIn profile URL Up to 4 credits per email and 2 credits per phone result. |
| `names.validate` | `clearout.api.names.validate` | `read` | Instantly verify the legitimacy of a person's name to ensure clean data at the point of capture. A definitive name result costs 2 credits. |
| `verificationLists.cancel` | `clearout.api.verificationLists.cancel` | `destructive` | Cancel running bulk verify contact list Results of the emails verified up to the point of cancellation are saved, the remaining emails are marked as unknown. |
| `verificationLists.delete` | `clearout.api.verificationLists.delete` | `destructive` | Bulk verify result removal |
| `verificationLists.download` | `clearout.api.verificationLists.download` | `destructive` | Retrieve a signed URL for the completed verification export. For a Deep Verify list the result is available once its `progress_status` is `completed`. The Billable Mode column shows `deep_verify` for emails charged at the Deep Verify rate. |
| `verificationLists.getStatus` | `clearout.api.verificationLists.getStatus` | `read` | To know the overall progress status of bulk verify request For a Deep Verify list, `progress_status` changes to `deep_verify_in_progress` once the standard verification pass is done, while the risky emails are being deep verified. `percentile` stays at or near 100 during this phase, so wait for `progress_status` to be `completed` before downloading the result. A Deep Verify list rejected after upload is reported here with error code 3025 or 3024. |
| `verificationLists.list` | `clearout.api.verificationLists.list` | `read` | The Get Email Verifier List endpoint allows you to retrieve your Email Verifier bulk lists. It supports filtering results and utilizes cursor-based pagination for navigating through large sets of data |
| `verificationLists.start` | `clearout.api.verificationLists.start` | `destructive` | Upload a CSV queue of up to 100 addresses for standard verification. Up to 1 credit per definitive result and 100 credits total. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/clearout

## License

Apache-2.0
